// Static checks of the built site (dist/): SEO metadata, canonical, hreflang, JSON-LD,
// sitemap, robots.txt, internal links and translations. Run: npm test  (add --external to check external links too)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import en from '../src/i18n/en.mjs';
import fr from '../src/i18n/fr.mjs';
import es from '../src/i18n/es.mjs';
import de from '../src/i18n/de.mjs';
import pt from '../src/i18n/pt.mjs';
import ar from '../src/i18n/ar.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://broken.link.checker.report';
const LANGS = [en, fr, es, de, pt, ar];
let failures = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { failures++; console.error('  ✗ ' + msg); } };

const walk = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
// Search engine verification files (google…html) are not pages.
const htmlFiles = walk(DIST).filter(f => f.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(path.basename(f)));
const urlPath = f => '/' + path.relative(DIST, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'g')) || [];
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const pages = new Map();
for (const f of htmlFiles) pages.set(urlPath(f), fs.readFileSync(f, 'utf8'));
const resolve = p => { const f = path.join(DIST, p.endsWith('/') ? p + 'index.html' : p); return fs.existsSync(f) && fs.statSync(f).isFile() ? f : null; };

console.log(`Checking ${pages.size} HTML pages`);
const external = new Set();
const hreflangOf = new Map();

for (const [p, html] of pages) {
  const is404 = p === '/404.html';
  const metas = tags(html, 'meta'), links = tags(html, 'link');
  const meta = n => metas.find(m => attr(m, 'name') === n || attr(m, 'property') === n);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  ok(/^<!DOCTYPE html>/.test(html), `${p}: doctype`);
  ok(/<html lang="(en|fr|es|de|pt|ar)" dir="(ltr|rtl)">/.test(html), `${p}: <html lang dir>`);
  ok(title && title.length >= 20, `${p}: title present`);
  if (title && title.length > 70) console.warn(`  ! ${p}: title is ${title.length} characters (may be truncated in results)`);
  ok((html.match(/<h1[\s>]/g) || []).length === 1, `${p}: exactly one <h1>`);
  ok(!meta('keywords'), `${p}: no meta keywords`);
  ok(meta('viewport'), `${p}: viewport`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  ok(ids.length === new Set(ids).size, `${p}: duplicate id ${ids.find((x, i) => ids.indexOf(x) !== i)}`);

  if (is404) { ok(attr(meta('robots'), 'content') === 'noindex, follow', `${p}: noindex`); }
  else {
    const desc = attr(meta('description') || '', 'content');
    ok(desc && desc.length >= 70 && desc.length <= 170, `${p}: meta description length (${desc && desc.length})`);
    ok(attr(meta('robots'), 'content') === 'index, follow', `${p}: robots index, follow`);
    const canon = links.filter(l => attr(l, 'rel') === 'canonical');
    ok(canon.length === 1 && attr(canon[0], 'href') === SITE + p, `${p}: self-referencing canonical`);
    for (const n of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type', 'og:locale', 'twitter:card', 'twitter:image']) ok(meta(n), `${p}: ${n}`);
    ok(attr(meta('og:url'), 'content') === SITE + p, `${p}: og:url = canonical`);
    ok(attr(meta('twitter:card'), 'content') === 'summary_large_image', `${p}: large twitter card`);
    hreflangOf.set(p, links.filter(l => attr(l, 'rel') === 'alternate' && attr(l, 'hreflang')).map(l => [attr(l, 'hreflang'), attr(l, 'href')]));
  }
  ok(links.some(l => attr(l, 'href') === '/favicon.svg') && links.some(l => attr(l, 'href') === '/favicon.ico') && links.some(l => attr(l, 'rel') === 'apple-touch-icon'), `${p}: favicons`);

  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data; try { data = JSON.parse(m[1]); } catch (e) { ok(false, `${p}: JSON-LD parses (${e.message})`); continue; }
    const graph = data['@graph'] || [data];
    ok(data['@context'] === 'https://schema.org', `${p}: JSON-LD context`);
    for (const node of graph) {
      ok(node['@type'], `${p}: JSON-LD node has @type`);
      if (node['@type'] === 'WebApplication') {
        ok(node.name === 'Free Broken Link Checker' && node.applicationCategory === 'UtilitiesApplication' && node.operatingSystem === 'Any'
          && node.isAccessibleForFree === true && node.offers?.price === '0' && node.offers?.priceCurrency === 'USD' && node.url === SITE + p
          && node.inLanguage && node.license && Array.isArray(node.featureList), `${p}: WebApplication properties`);
        ok(!('aggregateRating' in node) && !('review' in node), `${p}: no ratings or reviews`);
      }
      if (node['@type'] === 'FAQPage') {
        ok(node.mainEntity.length > 0 && node.mainEntity.every(q => q.name && q.acceptedAnswer?.text && !/<|\{/.test(q.acceptedAnswer.text)), `${p}: FAQPage questions`);
        const visible = (html.match(/<summary><h[23]>([^<]*)<\/h[23]>/g) || []).length;
        ok(visible === node.mainEntity.length, `${p}: FAQ JSON-LD matches visible questions (${visible}/${node.mainEntity.length})`);
      }
      if (node['@type'] === 'SoftwareSourceCode') ok(node.codeRepository?.startsWith('https://github.com/') && node.license, `${p}: SoftwareSourceCode`);
      if (node['@type'] === 'BlogPosting' && node.headline) ok(node.datePublished && node.author && node.image, `${p}: BlogPosting`);
    }
  }

  // Links
  for (const t of [...tags(html, 'a'), ...tags(html, 'link'), ...tags(html, 'script'), ...tags(html, 'img')]) {
    const h = decode(attr(t, 'href') || attr(t, 'src') || '');
    if (!h || attr(t, 'rel') === 'canonical' || attr(t, 'rel') === 'alternate' || attr(t, 'property')) continue;
    if (/^https?:/.test(h)) { if (!h.startsWith(SITE)) external.add(h); continue; }
    if (h.startsWith('#')) { ok(ids.includes(h.slice(1)), `${p}: anchor ${h} exists`); continue; }
    ok(h.startsWith('/'), `${p}: internal link ${h} is root-relative`);
    const [target, anchor] = h.split('#');
    ok(!/\/[^/.]+$/.test(target), `${p}: link ${h} ends with a slash (no redirect)`);
    const f = resolve(target);
    ok(f, `${p}: internal link ${h} resolves`);
    if (f && anchor) ok(fs.readFileSync(f, 'utf8').includes(`id="${anchor}"`), `${p}: anchor ${h} exists`);
  }
  ok(!/fonts\.googleapis|fonts\.gstatic/.test(html), `${p}: no third-party fonts`);
}

// hreflang: every homepage lists all languages + x-default, and the set is reciprocal
const expected = LANGS.map(l => [l.lang, SITE + l.path]).concat([['x-default', SITE + '/']]).map(x => x.join(' ')).sort().join('|');
for (const l of LANGS) {
  const set = (hreflangOf.get(l.path) || []).map(x => x.join(' ')).sort().join('|');
  ok(set === expected, `${l.path}: hreflang set complete and reciprocal`);
  ok(pages.get(l.path).includes(`<html lang="${l.lang}" dir="${l.dir}">`), `${l.path}: lang=${l.lang} dir=${l.dir}`);
}
for (const [p, h] of hreflangOf) if (!LANGS.some(l => l.path === p)) ok(h.length === 0, `${p}: no hreflang on single-language page`);

// Translations: same keys as English, no leftover English UI on translated pages
const keys = (o, pre = '') => Object.entries(o).flatMap(([k, v]) => v && typeof v === 'object' && !Array.isArray(v) ? keys(v, pre + k + '.') : [pre + k]);
const plural = k => /^js\.(pages|links)\./.test(k);
const enKeys = keys(en).filter(k => !plural(k)).sort().join();
for (const l of LANGS) {
  ok(keys(l).filter(k => !plural(k)).sort().join() === enKeys, `${l.lang}: same translation keys as English`);
  ok(/<h1 style="--w:[\d.]+;--W:[\d.]+">/.test(pages.get(l.path)), `${l.lang}: H1 width set (one line)`);
  ok(l.banner && l.nav.close, `${l.lang}: language suggestion text`);
  ok(l.js.pages.other && l.js.links.other, `${l.lang}: plural forms`);
  if (l !== en) ok(!pages.get(l.path).includes('>Check broken links<'), `${l.lang}: CTA translated`);
}

// sitemap.xml and robots.txt
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const indexable = [...pages.keys()].filter(p => p !== '/404.html').map(p => SITE + p).sort();
ok(sitemap.startsWith('<?xml') && sitemap.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'), 'sitemap: valid header');
ok(locs.slice().sort().join() === indexable.join(), `sitemap: lists exactly the ${indexable.length} indexable pages`);
ok((sitemap.match(/hreflang="x-default"/g) || []).length === LANGS.length, 'sitemap: hreflang alternates on homepages');
const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`) && robots.includes('Disallow: /check.php') && !/Disallow: \/\s*$/m.test(robots), 'robots.txt');

// Images
const png = fs.readFileSync(path.join(DIST, 'og.png'));
ok(png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630, 'og.png is 1200×630');
const touch = fs.readFileSync(path.join(DIST, 'apple-touch-icon.png'));
ok(touch.readUInt32BE(16) === 180, 'apple-touch-icon is 180×180');
ok(fs.readFileSync(path.join(DIST, 'favicon.ico')).readUInt16BE(0) === 0, 'favicon.ico header');
ok(fs.readFileSync(path.join(DIST, 'check.php'), 'utf8').includes("X-Robots-Tag: noindex"), 'check.php sends noindex');

// External links (optional, needs network)
if (process.argv.includes('--external')) {
  console.log(`Checking ${external.size} external links`);
  for (const u of external) {
    let s = 0;
    try { s = (await fetch(u, {redirect: 'follow', headers: {'user-agent': 'Mozilla/5.0 link-test'}})).status; } catch (e) {}
    ok(s >= 200 && s < 400, `external link ${u} → ${s || 'network error'}`);
  }
}

console.log(`${checks - failures}/${checks} checks passed`);
process.exit(failures ? 1 : 0);
