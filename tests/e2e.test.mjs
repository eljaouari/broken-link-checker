// End-to-end test of a deployed site, in headless Chrome (Chrome DevTools Protocol, no dependencies).
//   BASE=https://broken.link.checker.report node tests/e2e.test.mjs
// CHROME can point to another Chrome/Chromium binary.
// RESOLVE=203.0.113.10 makes Chrome and the HTTP checks reach that server for the BASE host name
// (to test a server before its DNS record exists; use an http:// BASE in that case).
// CHROME_MAP=203.0.113.10 only maps the host name inside Chrome (HTTPS keeps working).
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BASE = (process.env.BASE || 'https://broken.link.checker.report').replace(/\/$/, '');
const FIXTURE = 'https://raw.githubusercontent.com/eljaouari/broken-link-checker/main/tests/fixture.html';
const CHROME = process.env.CHROME || {darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', win32: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'}[process.platform] || 'google-chrome';
let failures = 0;
const ok = (cond, msg) => { console.log(`  ${cond ? '✓' : '✗'} ${msg}`); if (!cond) failures++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- HTTP checks ---------- */
console.log(`HTTP checks on ${BASE}`);
const HOST = new URL(BASE).host, RESOLVE = process.env.RESOLVE;
const ORIGIN = RESOLVE ? BASE.replace(HOST, RESOLVE) : BASE;     // plain HTTP only when RESOLVE is used
const status = async (p, opt = {}) => (await fetch(ORIGIN + p, {redirect: 'manual', ...opt, headers: {...(RESOLVE ? {host: HOST} : {}), ...(opt.headers || {})}}));
ok((await status('/')).status === 200, 'homepage returns 200');
ok((await status('/this-page-does-not-exist/')).status === 404, 'unknown page returns a real 404');
const r301 = await status('/faq');
ok(r301.status === 301 && /\/faq\/$/.test(r301.headers.get('location') || ''), '/faq redirects to /faq/');
ok((await status('/index.html')).status === 301, '/index.html redirects to /');
const api = await status('/check.php?url=' + encodeURIComponent('https://example.com/'));
ok(api.status === 200 && /noindex/.test(api.headers.get('x-robots-tag') || ''), 'checker API answers with X-Robots-Tag: noindex');
ok((await (await status('/check.php?url=' + encodeURIComponent('http://127.0.0.1/'))).json()).error === 'Internal address refused', 'checker refuses internal addresses');
ok((await status('/check.php?url=x', {headers: {origin: 'https://other-site.example'}})).status === 403, 'checker refuses calls from other websites');
const home = await (await status('/')).text();
ok(/<link rel="canonical" href="https:\/\/broken\.link\.checker\.report\/">/.test(home), 'canonical on the homepage');

/* ---------- Browser ---------- */
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'blc-e2e-'));
const args = ['--headless=new', '--remote-debugging-port=9334', `--user-data-dir=${profile}`, '--no-first-run'];
if (RESOLVE || process.env.CHROME_MAP) args.push(`--host-resolver-rules=MAP ${new URL(BASE).hostname} ${RESOLVE || process.env.CHROME_MAP}`);
if (BASE.startsWith('http:')) args.push('--disable-features=HttpsUpgrades,HttpsFirstModeV2,HttpsFirstModeV2ForEngagedSites,HttpsFirstBalancedModeAutoEnable');
const chrome = spawn(CHROME, [...args, 'about:blank'], {stdio: 'ignore'});
const exited = new Promise(r => chrome.on('exit', r));
let ws, id = 0;
const pending = new Map(), problems = [];
try {
  let tabs; for (let i = 0; i < 60 && !tabs; i++) { await sleep(250); try { tabs = await (await fetch('http://127.0.0.1:9334/json')).json(); } catch {} }
  ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (pending.has(m.id)) { pending.get(m.id)(m.result || m.error); pending.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') problems.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !/favicon/.test(m.params.entry.url || '')) problems.push(m.params.entry.text + ' ' + (m.params.entry.url || ''));
  };
  const send = (method, params = {}) => new Promise(r => { pending.set(++id, r); ws.send(JSON.stringify({id, method, params})); });
  const js = async expr => (await send('Runtime.evaluate', {expression: expr, awaitPromise: true, returnByValue: true})).result?.value;
  const open = async url => { await send('Page.navigate', {url}); for (let i = 0; i < 40; i++) { await sleep(250); if (await js('document.readyState') === 'complete') break; } };
  const waitDone = async (max = 600) => { for (let i = 0; i < max; i++) { await sleep(500); if (await js('!document.getElementById("go").disabled')) return true; } return false; };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {width: 390, height: 844, deviceScaleFactor: 2, mobile: true});

  console.log('Checker: single page with known broken links');
  await open(BASE + '/');
  ok(await js('document.documentElement.scrollWidth <= window.innerWidth'), 'no horizontal scroll on mobile (390px)');
  await js(`localStorage.clear(); document.getElementById('u').value = ${JSON.stringify(FIXTURE)};
    document.querySelector('input[name=scope][value=page]').checked = true; document.getElementById('ext').checked = true;
    document.getElementById('go').click(); true`);
  ok(await js('!!document.getElementById("u")'), 'checker page loaded');
  ok(await waitDone(120), 'scan finishes');
  const res = JSON.parse(await js(`JSON.stringify({broken: document.getElementById('sBroken').textContent, pills: [...document.querySelectorAll('#list .pill')].map(p => p.textContent).sort()})`));
  ok(res.broken === '3', `3 broken links found (got ${res.broken})`);
  ok(res.pills.join() === '404,404,DNS', `errors are 404, 404 and DNS (got ${res.pills.join()})`);
  ok(await js('!document.getElementById("copyb").disabled && !document.getElementById("csv").disabled'), 'copy and CSV export are enabled');

  // Before DNS exists the server can't resolve its own name, so it scans itself through the IP address.
  const SELF = RESOLVE ? `http://${RESOLVE}/` : BASE + '/';
  console.log(`Checker: whole-site scan of ${SELF} (internal and external links)`);
  await open(BASE + '/');
  await js(`document.getElementById('u').value = ${JSON.stringify(SELF)};
    document.querySelector('input[name=scope][value=site]').checked = true; document.getElementById('ext').checked = true;
    document.getElementById('go').click(); true`);
  ok(await waitDone(), 'scan finishes');
  const site = JSON.parse(await js(`JSON.stringify({broken: +document.getElementById('sBroken').textContent, pages: +document.getElementById('sPages').textContent, links: +document.getElementById('sLinks').textContent, rows: [...document.querySelectorAll('#list tr')].map(t => t.innerText.replace(/\\s+/g, ' '))})`));
  ok(site.pages >= 13, `all 13 indexable pages crawled (${site.pages})`);
  ok(site.links >= 18, `all unique links checked (${site.links})`);
  ok(site.broken === 0, `no broken links on the site${site.broken ? ': ' + site.rows.join(' | ') : ''}`);

  console.log('Translations');
  await open(BASE + '/ar/');
  ok(await js('document.documentElement.dir === "rtl" && document.documentElement.lang === "ar"'), 'Arabic page is right-to-left');
  ok(await js('document.getElementById("go").textContent === "افحص الروابط"'), 'Arabic call to action');
  await open(BASE + '/fr/');
  await js(`document.getElementById('u').value = 'not a url'; document.getElementById('go').click(); true`); await sleep(300);
  ok(await js('document.getElementById("msg").textContent.startsWith("Saisissez une URL valide")'), 'French validation message');

  ok(problems.length === 0, `no JavaScript errors or CSP violations${problems.length ? ': ' + problems.join(' | ') : ''}`);
} finally {
  try { ws?.close(); } catch {}
  chrome.kill();
  await Promise.race([exited, sleep(5000)]);
  fs.rmSync(profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 200});
}
console.log(failures ? `${failures} check(s) failed` : 'All end-to-end checks passed');
process.exit(failures ? 1 : 0);
