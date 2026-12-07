<?php
/**
 * check.php — checking service for the Broken Link Checker.
 * Put it in the same folder as index.html. Requires PHP 7.4+ with the cURL extension.
 * MIT License. https://github.com/eljaouari/broken-link-checker
 *
 *   check.php?ping=1                 → {"pong":true}
 *   check.php?url=…&mode=page        → status + HTML of the page to scan
 *   check.php?url=…                  → status of one link (redirects followed)
 *
 * Security: only http/https on web ports is accepted, internal addresses
 * (127.0.0.1, 10.x, 192.168.x…) are refused at every redirect, calls from
 * other websites are blocked, and each visitor is limited to RATE_PER_MIN
 * requests per minute.
 */
declare(strict_types=1);

const TIMEOUT        = 10;          // seconds per request
const MAX_REDIRECTS  = 5;
const MAX_PAGE_BYTES = 3000000;     // max size of a scanned page
const RATE_PER_MIN   = 3000;        // requests per minute per visitor
const USER_AGENT     = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');       // responses are scan data, never pages to index

function out(array $data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

if (isset($_GET['ping'])) out(['pong' => true]);

// Refuse calls sent from any website other than yours.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST)) {
    out(['status' => 0, 'error' => 'Origin not allowed.'], 403);
}

// Simple per-IP, per-minute limit: a counter file named after a hash of the IP and the minute.
$minute = intdiv(time(), 60);
$bucket = sys_get_temp_dir() . '/lc_' . md5($_SERVER['REMOTE_ADDR'] ?? '') . '_' . $minute;
$hits = (int)@file_get_contents($bucket) + 1;
@file_put_contents($bucket, (string)$hits, LOCK_EX);
// Now and then, delete the counters of past minutes.
if (mt_rand(1, 50) === 1) {
    foreach (glob(sys_get_temp_dir() . '/lc_*_*') ?: [] as $f) {
        if ((int)substr(strrchr($f, '_'), 1) < $minute - 1) @unlink($f);
    }
}
if ($hits > RATE_PER_MIN) out(['status' => 0, 'error' => 'Too many checks, please wait a minute.'], 429);

$url  = trim((string)($_GET['url'] ?? ''));
$page = ($_GET['mode'] ?? '') === 'page';
if ($url === '' || strlen($url) > 2048) out(['status' => 0, 'error' => 'URL missing or too long.'], 400);

/** Validates the URL and returns [host, port, public IP], or throws. */
function target(string $url): array {
    $p = parse_url($url);
    if (!$p || empty($p['scheme']) || empty($p['host'])) throw new RuntimeException('Invalid URL');
    $scheme = strtolower($p['scheme']);
    if (!in_array($scheme, ['http', 'https'], true)) throw new RuntimeException('Unsupported protocol');
    $host = strtolower(trim($p['host'], '[]'));
    $port = (int)($p['port'] ?? ($scheme === 'https' ? 443 : 80));
    if (!in_array($port, [80, 443, 8080, 8443], true)) throw new RuntimeException('Port not allowed');

    $ips = [];
    if (filter_var($host, FILTER_VALIDATE_IP)) {
        $ips = [$host];
    } else {
        // DNS lookups sometimes fail for a moment: try again before calling a domain unknown.
        for ($try = 0; $try < 2 && !$ips; $try++) {
            if ($try) usleep(700000);
            $ips = gethostbynamel($host) ?: [];
            if (!$ips) foreach (@dns_get_record($host, DNS_AAAA) ?: [] as $r) if (!empty($r['ipv6'])) $ips[] = $r['ipv6'];
        }
    }
    if (!$ips) throw new RuntimeException('Domain not found');
    foreach ($ips as $ip) {
        if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
            throw new RuntimeException('Internal address refused');
        }
    }
    return [$host, $port, $ips[0]];
}

/** One HTTP request, without following redirects, pinned to the validated IP. */
function request(string $url, string $method, bool $wantBody): array {
    [$host, $port, $ip] = target($url);
    $headers = [];
    $body = '';
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RESOLVE        => ["$host:$port:" . (strpos($ip, ':') !== false ? "[$ip]" : $ip)],
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_PROTOCOLS      => CURLPROTO_HTTP | CURLPROTO_HTTPS,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT        => TIMEOUT,
        CURLOPT_USERAGENT      => USER_AGENT,
        CURLOPT_HTTPHEADER     => ['Accept: text/html,application/xhtml+xml,*/*;q=0.8', 'Accept-Language: en,fr;q=0.7'],
        CURLOPT_ENCODING       => '',
        CURLOPT_NOBODY         => $method === 'HEAD',
        CURLOPT_HEADERFUNCTION => function ($ch, $line) use (&$headers) {
            $i = strpos($line, ':');
            if ($i !== false) $headers[strtolower(trim(substr($line, 0, $i)))] = trim(substr($line, $i + 1));
            return strlen($line);
        },
        CURLOPT_WRITEFUNCTION  => function ($ch, $chunk) use (&$body, $wantBody) {
            if (!$wantBody) return 0;                       // the status code is enough: stop right away
            $body .= $chunk;
            return strlen($body) > MAX_PAGE_BYTES ? 0 : strlen($chunk);
        },
    ]);
    curl_exec($ch);
    $errno  = curl_errno($ch);
    $status = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    if ($errno === CURLE_WRITE_ERROR) $errno = 0;           // intentional cut-off
    return ['status' => $errno ? 0 : $status, 'errno' => $errno, 'location' => $headers['location'] ?? null,
            'type' => $headers['content-type'] ?? '', 'body' => $body];
}

function absolutize(string $loc, string $base): string {
    if (preg_match('~^https?://~i', $loc)) return $loc;
    $b = parse_url($base);
    if (strpos($loc, '//') === 0) return $b['scheme'] . ':' . $loc;
    $origin = $b['scheme'] . '://' . $b['host'] . (isset($b['port']) ? ':' . $b['port'] : '');
    if (($loc[0] ?? '') === '/') return $origin . $loc;
    return $origin . preg_replace('~/[^/]*$~', '/', $b['path'] ?? '/') . $loc;
}

function errorText(int $errno): string {
    switch ($errno) {
        case 6:  return 'Domain not found';
        case 7:  return 'Connection refused';
        case 28: return 'Timed out';
        case 35: case 51: case 58: case 60: return 'Invalid SSL certificate';
        case 47: return 'Too many redirects';
        default: return 'Unreachable';
    }
}

$t0 = microtime(true);
$hops = [];
$current = $url;
try {
    for ($i = 0; $i <= MAX_REDIRECTS; $i++) {
        $r = request($current, $page ? 'GET' : 'HEAD', $page);
        // Many servers answer HEAD badly: retry with GET.
        if (!$page && !$r['errno'] && ($r['status'] >= 400 || $r['status'] === 0)) $r = request($current, 'GET', false);

        if ($r['status'] >= 300 && $r['status'] < 400 && $r['location']) {
            $hops[] = ['status' => $r['status'], 'url' => $current];
            $current = absolutize($r['location'], $current);
            continue;
        }
        $res = ['status' => $r['status'], 'error' => $r['errno'] ? errorText($r['errno']) : '',
                'finalUrl' => $current, 'redirects' => $hops, 'ms' => (int)round((microtime(true) - $t0) * 1000)];
        if ($page) {
            $html = $r['body'];
            if (preg_match('~charset=["\']?([\w-]+)~i', $r['type'] . ' ' . substr($html, 0, 2048), $m) && strcasecmp($m[1], 'utf-8') !== 0) {
                try { $html = mb_convert_encoding($html, 'UTF-8', $m[1]); } catch (\Throwable $e) {}
            }
            $res['html'] = $html;
        }
        out($res);
    }
    out(['status' => 0, 'error' => 'Too many redirects', 'finalUrl' => $current, 'redirects' => $hops,
         'ms' => (int)round((microtime(true) - $t0) * 1000)]);
} catch (RuntimeException $e) {
    out(['status' => 0, 'error' => $e->getMessage(), 'finalUrl' => $current, 'redirects' => $hops,
         'ms' => (int)round((microtime(true) - $t0) * 1000)]);
}
