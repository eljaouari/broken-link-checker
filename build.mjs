// Static site generator: node build.mjs → dist/
// Every page is prerendered HTML (content, metadata, JSON-LD); JavaScript only powers the checker.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import {fileURLToPath} from 'node:url';
import en from './src/i18n/en.mjs';
import fr from './src/i18n/fr.mjs';
import es from './src/i18n/es.mjs';
import de from './src/i18n/de.mjs';
import pt from './src/i18n/pt.mjs';
import ar from './src/i18n/ar.mjs';
import {updated, faqPage, pages, posts, blogIndex, notFound} from './src/pages.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
export const SITE = 'https://broken.link.checker.report';
export const REPO = 'https://github.com/eljaouari/broken-link-checker';
const LINKS = {
  repo: REPO, issues: REPO + '/issues', license: REPO + '/blob/main/LICENSE', contrib: REPO + '/blob/main/CONTRIBUTING.md',
  google: 'https://developers.google.com/search/docs/crawling-indexing/http-network-errors', home: '/'
};
const NAME = 'Free Broken Link Checker';
const MIT = 'https://opensource.org/licenses/MIT';
const OG = SITE + '/og.png';
export const LANGS = [en, es, fr, de, pt, ar];          // order of the language selector
const YEAR = updated.slice(0, 4);

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fill = s => s.replace(/\{(repo|issues|license|contrib|google|home)\}/g, (m, k) => LINKS[k]);
const text = html => fill(html).replace(/<[^>]+>/g, '').replace(/&lt;|&gt;/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const hash = buf => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
const write = (rel, data) => { const f = path.join(DIST, rel); fs.mkdirSync(path.dirname(f), {recursive: true}); fs.writeFileSync(f, data); };
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');

/* ---------- assets ---------- */
fs.rmSync(DIST, {recursive: true, force: true});
fs.mkdirSync(DIST, {recursive: true});
for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'og.png']) fs.copyFileSync(path.join(ROOT, 'src/static', f), path.join(DIST, f));
fs.copyFileSync(path.join(ROOT, 'server/check.php'), path.join(DIST, 'check.php'));

const fontBuf = fs.readFileSync(path.join(ROOT, 'src/static/assets/dm-sans-latin.woff2'));
const FONT = `dm-sans-latin.${hash(fontBuf)}.woff2`;
write('assets/' + FONT, fontBuf);
const monoBuf = fs.readFileSync(path.join(ROOT, 'src/static/assets/jetbrains-mono-latin.woff2'));
const MONO = `jetbrains-mono-latin.${hash(monoBuf)}.woff2`;
write('assets/' + MONO, monoBuf);

let js = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8');
try {
  const esbuild = await import('esbuild');
  js = (await esbuild.transform(js, {minify: true, target: 'es2020', legalComments: 'inline'})).code;
} catch (e) { console.warn('esbuild not installed: app.js is not minified (run npm install)'); }
const APP = `app.${hash(js)}.js`;
write('assets/' + APP, js);

const css = fs.readFileSync(path.join(ROOT, 'src/style.css'), 'utf8')
  .replace('__FONT__', FONT).replace('__MONO__', MONO)
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};,])\s*/g, '$1').replace(/;}/g, '}');

/* ---------- icons ---------- */
const I = {
  logo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  help: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.9.8c0 1.7-2.5 2.2-2.5 3.6"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>',
  globe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.8 6 3.8 9.5s-1.2 6.7-3.8 9.5c-2.6-2.8-3.8-6-3.8-9.5S9.4 5.3 12 2.5"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>',
  dl: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  ok: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="m8 12.5 2.6 2.6L16 9.7"/></svg>'
};

/* ---------- layout ---------- */
function head(p) {
  const url = SITE + p.path;
  const alt = p.alternates ? LANGS.map(l => `<link rel="alternate" hreflang="${l.lang}" href="${SITE + l.path}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${SITE}/">` : '';
  const ogAlt = p.alternates ? LANGS.filter(l => l !== p.L).map(l => `<meta property="og:locale:alternate" content="${l.locale}">`).join('') : '';
  return `<!DOCTYPE html>
<html lang="${p.L.lang}" dir="${p.L.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
${p.description ? `<meta name="description" content="${esc(p.description)}">` : ''}
<meta name="robots" content="${p.noindex ? 'noindex, follow' : 'index, follow'}">
${p.noindex ? '' : `<link rel="canonical" href="${url}">`}
${alt}
<meta name="theme-color" content="#4f46e5">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${p.L.lang === 'ar' ? '' : `<link rel="preload" href="/assets/${FONT}" as="font" type="font/woff2" crossorigin>`}
${p.noindex ? '' : `<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.L.ogAlt)}">
<meta property="og:locale" content="${p.L.locale}">${ogAlt}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${OG}">
<meta name="twitter:image:alt" content="${esc(p.L.ogAlt)}">`}
${p.article ? `<meta property="article:published_time" content="${p.article.date}">` : ''}
<style>${css}</style>
${p.jsonld ? `<script type="application/ld+json">${json(p.jsonld)}</script>` : ''}
<script src="/assets/${APP}" defer></script>
</head>`.replace(/\n{2,}/g, '\n');
}

function header(L, current) {
  // Original design: logo + one "?" button whose menu holds the useful links (now real links) and the languages.
  const n = L.nav, en = L.lang !== 'en' ? ' hreflang="en"' : '';
  const cur = p => p === current ? ' aria-current="page"' : '';
  const own = [['/faq/', n.faq], ['/how-it-works/', n.howItWorks], ['/blog/', n.blog], ['/about/', n.about], ['/privacy/', n.privacy]];
  const langs = LANGS.map(l => `<a href="${l.path}" hreflang="${l.lang}" lang="${l.lang}"${l === L && current === L.path ? ' aria-current="page"' : ''}>${l.native}</a>`).join('');
  return `<header class="top">
<a class="logo" href="${L.path}"><i>${I.logo}</i><b dir="ltr">broken<span>.links</span></b></a>
<details class="mw dd"><summary class="ico" aria-label="${esc(n.help)}">${I.help}</summary>
<nav class="menu" aria-label="${esc(n.help)}">
${own.map(([h, t]) => `<a href="${h}"${en}${cur(h)}>${esc(t)}</a>`).join('')}
<hr>
<a href="${LINKS.issues}">${esc(n.feedback)}</a>
<a href="${LINKS.repo}">${esc(n.sourceCode)}</a>
<hr>
<div class="langs" role="group" aria-label="${esc(n.language)}">${langs}</div>
<hr>
<small><bdi>© broken.links ${YEAR}</bdi></small>
</nav>
</details>
</header>`;
}

function footer(L, current) {
  const n = L.nav, en = L.lang !== 'en' ? ' hreflang="en"' : '';
  const own = [['/how-it-works/', n.howItWorks], ['/faq/', n.faq], ['/blog/', n.blog], ['/about/', n.about], ['/privacy/', n.privacy]];
  const ext = [[LINKS.repo, n.sourceCode], [LINKS.license, n.license], [LINKS.contrib, n.contribute], [LINKS.issues, n.bugs]];
  return `<footer class="foot"><div class="in">
<p>${esc(n.tagline)}</p>
<nav aria-label="${esc(n.menu)}"><a href="${L.path}">${esc(n.home)}</a>${own.map(([h, t]) => `<a href="${h}"${en}${h === current ? ' aria-current="page"' : ''}>${esc(t)}</a>`).join('')}</nav>
<nav aria-label="GitHub">${ext.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join('')}</nav>
<nav class="langs" aria-label="${esc(n.language)}">${LANGS.map(l => `<a href="${l.path}" hreflang="${l.lang}" lang="${l.lang}"${l === L && current === L.path ? ' aria-current="page"' : ''}>${l.native}</a>`).join('')}</nav>
<p>© ${YEAR} ${NAME} · <a href="${LINKS.license}">${esc(n.license)}</a></p>
</div></footer>`;
}

/* ---------- homepage (one per language) ---------- */
function tool(L) {
  const u = L.ui;
  return `<form class="card" id="f" novalidate aria-labelledby="tool-title">
<h2 id="tool-title">${esc(u.cardTitle)}</h2>
<div class="field">
<input id="u" type="url" inputmode="url" autocomplete="url" spellcheck="false" placeholder="example.com" aria-label="${esc(u.inputLabel)}" required>
<button id="go" type="submit">${esc(L.js.check)}</button>
</div>
<button class="more" id="more" type="button" aria-expanded="false" aria-controls="opts" hidden>${esc(u.options)}</button>
<div class="opts" id="opts" hidden>
<span class="grp2" role="radiogroup" aria-label="${esc(u.options)}">
<label><input type="radio" name="scope" value="site" checked> ${esc(u.scopeSite)}</label>
<label><input type="radio" name="scope" value="page"> ${esc(u.scopePage)}</label>
</span>
<label><input type="checkbox" id="ext" checked> ${esc(u.ext)}</label>
<label><input type="checkbox" id="img"> ${esc(u.img)}</label>
</div>
<p id="msg" role="alert" hidden></p>
<noscript><p>${esc(u.noscript)}</p></noscript>
</form>
<section class="panel" id="panel" hidden aria-label="${esc(u.results)}">
<div id="prog"><div class="ptop"><span id="ptxt">${esc(L.js.reading)}</span><button class="btn" id="stop" type="button">${esc(u.stop)}</button></div><div class="track" id="track"><div id="bar"></div></div></div>
<div id="rhead" hidden>
<div class="stats"><div class="sx hot" id="sxb"><span>${esc(u.statBroken)}</span><b id="sBroken">0</b></div><div class="sx"><span>${esc(u.statPages)}</span><b id="sPages">0</b></div><div class="sx"><span>${esc(u.statLinks)}</span><b id="sLinks">0</b></div></div>
<p id="note" aria-live="polite"></p>
<div class="rbar"><p class="intro" id="intro">${esc(u.intro)}</p><div class="acts"><button class="b2" id="copyb" type="button">${I.copy}${esc(u.copy)}</button><button class="b2" id="csv" type="button">${I.dl}${esc(u.csv)}</button></div></div>
</div>
<div id="tools" hidden><div class="tw"><table class="res"><thead><tr><th scope="col">${esc(u.thLink)}</th><th scope="col">${esc(u.thPage)}</th><th scope="col">${esc(u.thError)}</th></tr></thead><tbody id="list"></tbody></table></div></div>
<div class="clean" id="clean" hidden>${I.ok}<b>${esc(u.clean)}</b><span id="cleantxt"></span></div>
</section>`;
}

function homeJsonld(L) {
  const url = SITE + L.path;
  return {'@context': 'https://schema.org', '@graph': [
    {'@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: NAME, inLanguage: 'en'},
    {'@type': 'WebPage', '@id': url + '#webpage', url, name: L.title, description: L.description, inLanguage: L.lang,
      isPartOf: {'@id': SITE + '/#website'}, about: {'@id': url + '#app'}, primaryImageOfPage: {'@type': 'ImageObject', url: OG, width: 1200, height: 630}},
    {'@type': 'WebApplication', '@id': url + '#app', name: NAME, ...(L.lang !== 'en' ? {alternateName: L.h1} : {}), url,
      description: L.description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript and a modern web browser', isAccessibleForFree: true,
      offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'}, inLanguage: L.lang, featureList: L.features,
      image: OG, license: MIT, isBasedOn: {'@id': SITE + '/#source'}},
    {'@type': 'SoftwareSourceCode', '@id': SITE + '/#source', name: NAME, codeRepository: REPO, license: MIT,
      programmingLanguage: ['JavaScript', 'PHP'], runtimePlatform: 'PHP 7.4+ with the cURL extension'},
    {'@type': 'FAQPage', '@id': url + '#faq', inLanguage: L.lang, mainEntity: L.faq.map(f => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: text(f.a)}}))}
  ]};
}

function faqHtml(list, h = 'h3') {
  return list.map(f => `<details><summary><${h}>${esc(f.q)}</${h}></summary><p>${fill(f.a)}</p></details>`).join('\n');
}

function home(L) {
  const en = L.lang !== 'en' ? ' hreflang="en"' : '';
  const html = `${head({L, path: L.path, title: L.title, description: L.description, alternates: true, jsonld: homeJsonld(L)})}
<body>
<a class="skip" href="#u">${esc(L.ui.skip)}</a>
${header(L, L.path)}
<main>
<div class="wrap">
<section class="hero">
<h1>${esc(L.h1)}</h1>
<p class="lead">${esc(L.lead)}</p>
<ul class="trust">${L.trust.map(t => `<li>${I.check}${esc(t)}</li>`).join('')}</ul>
${tool(L)}
</section>
</div>
<div class="prose">
${L.sections.map(s => `<section id="${s.id}" aria-labelledby="${s.id}-h"><h2 id="${s.id}-h">${esc(s.h2)}</h2>${fill(s.html)}</section>`).join('\n')}
<section id="faq" class="faq" aria-labelledby="faq-h"><h2 id="faq-h">${esc(L.faqTitle)}</h2>
${faqHtml(L.faq)}
<p><a href="/faq/"${en}>${esc(L.faqMore)}</a></p>
</section>
</div>
</main>
${footer(L, L.path)}
<div id="toast" role="status"></div>
<script type="application/json" id="i18n">${json(L.js)}</script>
</body>
</html>`;
  write(L.path.slice(1) + 'index.html', html);
}

/* ---------- English content pages ---------- */
function crumbs(items) {
  return {'@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({'@type': 'ListItem', position: i + 1, name, item: SITE + p}))};
}
function page({path: p, title, description, h1, body, nav, meta, trail, jsonld = [], ogType, article}) {
  const L = en, url = SITE + p;
  trail = trail || [[en.nav.home, '/'], [h1, p]];
  const graph = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'WebPage', '@id': url + '#webpage', url, name: title, description, inLanguage: 'en', isPartOf: {'@id': SITE + '/#website'}, dateModified: updated},
    crumbs(trail), ...jsonld]};
  const html = `${head({L, path: p, title, description, jsonld: graph, ogType, article})}
<body>
${header(L, p)}
<main class="prose">
<nav class="crumbs" aria-label="Breadcrumb">${trail.slice(0, -1).map(([n, h]) => `<a href="${h}">${esc(n)}</a> › `).join('')}<span aria-current="page">${esc(trail.at(-1)[0])}</span></nav>
<h1>${esc(h1)}</h1>
${meta ? `<p class="meta">${meta}</p>` : ''}
${fill(body)}
</main>
${footer(L, p)}
</body>
</html>`;
  write(p.slice(1) + 'index.html', html);
}

/* ---------- build ---------- */
LANGS.forEach(home);

page({...faqPage, body: `<p>${fill(faqPage.intro)}</p><section class="faq">${faqHtml(faqPage.faq, 'h2')}</section>`,
  jsonld: [{'@type': 'FAQPage', '@id': SITE + faqPage.path + '#faq', inLanguage: 'en', mainEntity: faqPage.faq.map(f => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: text(f.a)}}))}]});
pages.forEach(p => page({...p, body: p.html}));

const fmtDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'});
const author = {'@type': 'Organization', name: NAME, url: SITE + '/'};
page({...blogIndex,
  body: `<p>${blogIndex.intro}</p><ul class="posts">${posts.map(b => `<li><a href="/blog/${b.slug}/">${esc(b.title)}</a><p><time datetime="${b.date}">${fmtDate(b.date)}</time> · ${esc(b.excerpt)}</p></li>`).join('')}</ul>`,
  jsonld: [{'@type': 'Blog', '@id': SITE + '/blog/#blog', name: NAME + ' Blog', url: SITE + '/blog/', inLanguage: 'en', publisher: author,
    blogPost: posts.map(b => ({'@type': 'BlogPosting', headline: b.title, url: `${SITE}/blog/${b.slug}/`, datePublished: b.date}))}]});
posts.forEach(b => {
  const p = `/blog/${b.slug}/`;
  page({path: p, title: b.title, description: b.description, h1: b.h1, nav: 'blog', ogType: 'article', article: b,
    meta: `<time datetime="${b.date}">${fmtDate(b.date)}</time>`,
    body: b.html + `<p><a href="/blog/">← All articles</a></p>`,
    trail: [[en.nav.home, '/'], ['Blog', '/blog/'], [b.h1, p]],
    jsonld: [{'@type': 'BlogPosting', '@id': SITE + p + '#article', headline: b.title, description: b.description, datePublished: b.date, dateModified: b.date,
      inLanguage: 'en', image: OG, author, publisher: author, mainEntityOfPage: {'@id': SITE + p + '#webpage'}}]});
});

// 404 (served by Nginx with a real 404 status)
write('404.html', `${head({L: en, path: '/404.html', title: notFound.title, noindex: true})}
<body>
${header(en, '')}
<main class="prose"><h1>${esc(notFound.h1)}</h1>${notFound.html}</main>
${footer(en, '')}
</body>
</html>`);

// robots.txt and sitemap.xml
write('robots.txt', `User-agent: *\nDisallow: /check.php\n\nSitemap: ${SITE}/sitemap.xml\n`);
const alternates = LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${l.lang}" href="${SITE + l.path}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`;
const urls = [
  ...LANGS.map(l => ({loc: l.path, alt: true})),
  ...[faqPage, ...pages, blogIndex].map(p => ({loc: p.path})),
  ...posts.map(b => ({loc: `/blog/${b.slug}/`, lastmod: b.date}))
];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(u => `<url><loc>${SITE + u.loc}</loc><lastmod>${u.lastmod || updated}</lastmod>${u.alt ? alternates : ''}</url>`).join('\n')}
</urlset>
`);

// Precompressed copies for Nginx gzip_static
const walk = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(DIST)) if (/\.(html|js|css|svg|xml|txt|ico)$/.test(f)) fs.writeFileSync(f + '.gz', zlib.gzipSync(fs.readFileSync(f), {level: 9}));

const files = walk(DIST).filter(f => !f.endsWith('.gz'));
console.log(`Built ${files.length} files in dist/ (${files.filter(f => f.endsWith('.html')).length} HTML pages)`);
