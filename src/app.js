/* Free Broken Link Checker, MIT License. https://github.com/eljaouari/broken-link-checker */
'use strict';

/* ---------- Menus (header): close on outside click and Escape ---------- */
document.addEventListener('click', e => {
  document.querySelectorAll('details.dd[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
});
document.addEventListener('keydown', e => {
  const open = document.querySelector('details.dd[open]');
  if (!open) return;
  const items = [...open.querySelectorAll('.menu a')], i = items.indexOf(document.activeElement);
  if (e.key === 'Escape') { open.open = false; open.querySelector('summary').focus(); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
});

/* ---------- Language: remember the visitor's choice ---------- */
const LANG_KEY = 'broken-links-lang';
const saveLang = l => { try { localStorage.setItem(LANG_KEY, l); } catch {} };
document.querySelectorAll('.langm a').forEach(a => a.addEventListener('click', () => saveLang(a.lang)));

/* ---------- Checker (only on pages that include the tool) ---------- */
const form = document.getElementById('f');
if (form) {
const L = JSON.parse(document.getElementById('i18n').textContent);

/* Suggest the homepage in the browser's language, until the visitor picks one or closes the suggestion. */
(() => {
  const here = document.documentElement.lang;
  let saved = null; try { saved = localStorage.getItem(LANG_KEY); } catch {}
  if (saved) return;
  for (const t of navigator.languages || [navigator.language || '']) {
    const alt = L.alt.find(a => a[0] === t.slice(0, 2).toLowerCase());
    if (!alt) continue;
    if (alt[0] === here) return;
    const [lang, path, text, dir] = alt;
    const p = document.createElement('p'), a = document.createElement('a'), x = document.createElement('button');
    p.className = 'sug';
    a.href = path; a.lang = lang; a.hreflang = lang; a.dir = dir; a.textContent = text + (dir === 'rtl' ? ' ←' : ' →');
    a.addEventListener('click', () => saveLang(lang));
    x.type = 'button'; x.setAttribute('aria-label', L.close); x.textContent = '×';
    x.addEventListener('click', () => { saveLang(here); p.remove(); });
    p.append(a, x);
    document.querySelector('.hero h1').after(p);
    return;
  }
})();
const API = '/check.php';     // server script that fetches pages and links
const CONCURRENCY = 6;        // parallel requests
const MAX_PAGES = 200;        // max pages crawled in “Whole site” mode
const SKIP = /\.(pdf|jpe?g|png|gif|svg|webp|avif|ico|bmp|zip|rar|7z|gz|tar|mp4|mp3|webm|mov|avi|wav|ogg|css|js|json|xml|txt|rss|docx?|xlsx?|pptx?|odt|csv|woff2?|ttf|eot|exe|dmg|apk)$/i;
// Codes often sent to bots even though the page exists: never counted as broken.
const BLOCKED = [401, 403, 429, 999];
// The only proof an external link is dead: the page doesn't exist (anymore), or the domain is gone.
const DEAD = [404, 410];
const RETRY_DELAY = 2000;     // ms before checking a failed link a second time

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const trunc = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;
const fmt = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => k in v ? v[k] : m);
const rules = new Intl.PluralRules(document.documentElement.lang);
const count = (n, forms) => fmt(forms[rules.select(n)] ?? forms.other, {n: n.toLocaleString(document.documentElement.lang)});

const input = $('#u'), ext = $('#ext'), img = $('#img'), go = $('#go');
const panel = $('#panel'), prog = $('#prog'), track = $('#track'), bar = $('#bar'), ptxt = $('#ptxt');
const rhead = $('#rhead'), tools = $('#tools'), list = $('#list'), note = $('#note'), msg = $('#msg'), toast = $('#toast');

let running = false, ctrl = null, rows = [], checked = 0, pagesDone = 0, pageUrl = '', raf = 0;
const titles = new Map(), pageOrder = new Map();

const isBroken = r => r.status === 0 ? r.error === 'Domain not found'
  : DEAD.includes(r.status) || (!r.ext && r.status >= 400 && !BLOCKED.includes(r.status));
const errText = e => L.errors[e] || e || L.errors.Unreachable;
const reason = r => r.status === 0 ? errText(r.error) : (L.reasons[r.status] || (r.status >= 500 ? L.reasons[500] : L.error));
const sameHost = (a, b) => new URL(a).hostname.replace(/^www\./, '') === new URL(b).hostname.replace(/^www\./, '');
const short = href => { const u = new URL(href); return pageUrl && sameHost(href, pageUrl) ? u.pathname + u.search : u.host + u.pathname + u.search; };

const scopeSite = () => (document.querySelector('input[name=scope]:checked') || {}).value !== 'page';
try {
  const p = JSON.parse(localStorage.getItem('broken-links') || '{}');
  if (p.u) input.value = p.u; if ('e' in p) ext.checked = p.e; if ('i' in p) img.checked = p.i;
  if (p.s === 'page') document.querySelector('input[name=scope][value=page]').checked = true;
} catch (e) {}
const save = () => { try { localStorage.setItem('broken-links', JSON.stringify({u: input.value, e: ext.checked, i: img.checked, s: scopeSite() ? 'site' : 'page'})); } catch (e) {} };

function normalize(v) {
  v = v.trim(); if (!v) return null;
  if (!/^https?:\/\//i.test(v)) v = 'https://' + v.replace(/^\/+/, '');
  try { const u = new URL(v); return u.hostname.includes('.') ? u.href : null; } catch (e) { return null; }
}
function showMsg(text, info) { msg.textContent = text; msg.className = info ? 'info' : ''; msg.hidden = false; }
function flash(text) { toast.textContent = text; toast.classList.add('on'); clearTimeout(flash.t); flash.t = setTimeout(() => toast.classList.remove('on'), 1800); }
function setProg(done, all, text) {
  track.classList.toggle('ind', !all);
  bar.style.width = all ? (done / all * 100) + '%' : '';
  ptxt.textContent = text || fmt(L.checkingN, {done, all: count(all, L.links)});
}
const sleep = ms => new Promise(res => setTimeout(res, ms));

async function api(url, mode, signal) {
  const p = new URLSearchParams({url}); if (mode) p.set('mode', mode);
  for (let i = 0; ; i++) {
    const r = await fetch(API + '?' + p, {signal, cache: 'no-store'});
    // Over the per-minute limit: wait and try again rather than skip the link.
    if (r.status === 429 && i < 12) { await sleep(5000); continue; }
    return r.json();
  }
}

// The sentence around the link, like SEO tools show: “… text [anchor] text …”
function context(el, text) {
  const box = el.closest('p,li,td,dd,blockquote,figcaption');
  if (!box || !text) return '';
  const all = box.textContent.replace(/\s+/g, ' ').trim();
  const i = all.indexOf(text);
  if (i < 0 || all.length <= text.length + 3) return '';
  const a = Math.max(0, i - 90), b = Math.min(all.length, i + text.length + 90);
  return (a ? '…' : '') + all.slice(a, b) + (b < all.length ? '…' : '');
}

function extract(html, base, opt) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  let root = base;
  const b = doc.querySelector('base[href]');
  if (b) try { root = new URL(b.getAttribute('href'), base).href; } catch (e) {}
  const out = [];
  const add = (el, raw, text, kind) => {
    raw = (raw || '').trim();
    if (!raw || /^(#|mailto:|tel:|sms:|javascript:|data:|about:)/i.test(raw)) return;
    let u; try { u = new URL(raw, root); } catch (e) { return; }
    if (!/^https?:$/.test(u.protocol)) return;
    // Cloudflare's own paths, e.g. /cdn-cgi/l/email-protection: an e-mail address its script turns into a mailto: link.
    if (u.pathname.startsWith('/cdn-cgi/')) return;
    u.hash = '';
    const isExt = !sameHost(u.href, base);
    if (isExt && !opt.external) return;
    out.push({url: u.href, text, kind, ext: isExt, ctx: kind === 'link' ? context(el, text) : ''});
  };
  doc.querySelectorAll('a[href]').forEach(a => add(a, a.getAttribute('href'),
    (a.textContent || a.getAttribute('aria-label') || a.title || (a.querySelector('img') || {}).alt || '').replace(/\s+/g, ' ').trim(), 'link'));
  if (opt.images) doc.querySelectorAll('img[src]').forEach(i => add(i, i.getAttribute('src'), (i.alt || '').trim(), 'image'));
  return {links: out, title: (doc.title || '').replace(/\s+/g, ' ').trim()};
}

async function start() {
  const url = normalize(input.value);
  if (!url) { showMsg(L.invalidUrl); input.focus(); return; }
  input.value = url; pageUrl = url; save();
  msg.hidden = true; ctrl = new AbortController(); running = true;
  rows = []; checked = 0; pagesDone = 0; titles.clear(); pageOrder.clear();
  panel.hidden = false; prog.hidden = false; rhead.hidden = true; tools.hidden = true; $('#clean').hidden = true; list.innerHTML = '';
  go.disabled = true; go.textContent = L.checking;
  setProg(0, 0, L.reading);

  const sig = ctrl.signal, site = scopeSite(), opt = {external: ext.checked, images: img.checked};
  const links = new Map(), known = new Map(), pages = [url], queued = new Set([url]);
  const getPage = pu => api(pu, 'page', sig);

  const take = (page, pu) => {
    known.set(pu, page); pagesDone++;
    if (!page.html || page.status >= 400) return;
    const base = page.finalUrl || pu;
    if (!sameHost(base, pageUrl)) return;
    const {links: found, title} = extract(page.html, base, opt);
    titles.set(base, title); if (!pageOrder.has(base)) pageOrder.set(base, pageOrder.size);
    for (const l of found) {
      let it = links.get(l.url);
      if (!it) links.set(l.url, it = {url: l.url, kind: l.kind, ext: l.ext, refs: []});
      const ref = it.refs.find(x => x.page === base && x.text === l.text);
      if (ref) ref.n++; else it.refs.push({page: base, text: l.text, ctx: l.ctx, n: 1});
      if (site && !l.ext && l.kind === 'link' && queued.size < MAX_PAGES && !queued.has(l.url) && !SKIP.test(new URL(l.url).pathname)) { queued.add(l.url); pages.push(l.url); }
    }
  };

  try {
    const first = await getPage(url);
    if (first.error && !first.status) throw new Error(errText(first.error));
    if (!first.html || first.status >= 400) throw new Error(first.status ? fmt(L.pageError, {code: first.status, reason: reason(first)}) : fmt(L.unreachable, {error: errText(first.error)}));
    pageUrl = first.finalUrl || url;
    take(first, url);
  } catch (err) {
    return finish(err.name === 'AbortError' ? null : (err instanceof TypeError || err instanceof SyntaxError ? L.serviceDown : err.message));
  }

  if (site) {
    let i = 1, active = 0;
    const crawl = async () => {
      while (!sig.aborted) {
        if (i >= pages.length) { if (!active) return; await sleep(40); continue; }
        const pu = pages[i++]; active++;
        try { take(await getPage(pu), pu); }
        catch (e) { if (e.name === 'AbortError') return; known.set(pu, {status: 0, error: 'Checker service unavailable'}); }
        finally { active--; }
        setProg(0, 0, fmt(L.crawling, {pages: count(pagesDone, L.pages), links: count(links.size, L.links)}));
      }
    };
    await Promise.all(Array.from({length: CONCURRENCY}, crawl));
  }

  const all = [...links.values()], total = all.length;
  if (!total && !sig.aborted) return finish(L.noLinks + (ext.checked ? '' : ' ' + L.noLinksExt), true);
  rhead.hidden = false; tools.hidden = false; render();

  const settle = (it, r) => {
    it.status = r.status | 0; it.error = r.error || ''; checked++;
    if (isBroken(it)) it.refs.forEach(x => rows.push({page: x.page, text: x.text, ctx: x.ctx, n: x.n, url: it.url, kind: it.kind, status: it.status, error: it.error}));
    setProg(checked, total); schedule();
  };
  const todo = [];
  for (const it of all) { const k = known.get(it.url); if (k) settle(it, k); else todo.push(it); }
  let j = 0;
  const check = async () => {
    while (j < todo.length && !sig.aborted) {
      const it = todo[j++]; let r;
      try {
        r = await api(it.url, '', sig);
        // A link is reported only if it fails twice: a second try, a moment later, rules out passing errors.
        if (isBroken({...r, ext: it.ext, status: r.status | 0})) { await sleep(RETRY_DELAY); r = await api(it.url, '', sig); }
      }
      catch (e) { if (e.name === 'AbortError') return; r = {status: 0, error: 'Checker service unavailable'}; }
      settle(it, r);
    }
  };
  await Promise.all(Array.from({length: Math.min(CONCURRENCY, todo.length)}, check));
  finish();
}

function finish(text, info) {
  running = false; go.disabled = false; go.textContent = L.check; prog.hidden = true;
  if (text) { panel.hidden = true; showMsg(text, info); return; }
  render(true);
}

const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); }); };
const sorted = () => rows.slice().sort((a, b) => (pageOrder.get(a.page) ?? 1e9) - (pageOrder.get(b.page) ?? 1e9) || a.url.localeCompare(b.url));

function render(done) {
  const n = rows.length;
  $('#sBroken').textContent = n; $('#sPages').textContent = pagesDone; $('#sLinks').textContent = checked;
  note.textContent = ctrl.signal.aborted ? L.stopped : '';
  $('#copyb').disabled = $('#csv').disabled = !n; $('#intro').style.visibility = n ? '' : 'hidden';
  const showClean = done && !n;
  $('#clean').hidden = !showClean; tools.hidden = showClean;
  if (showClean) $('#cleantxt').textContent = fmt(L.allGood, {pages: count(pagesDone, L.pages)});
  list.innerHTML = n ? sorted().map(row).join('') : `<tr><td colspan="3" class="wait">${done ? '' : esc(L.looking)}</td></tr>`;
}

const EXT = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const full = href => { const u = new URL(href); return u.protocol + '//' + u.host + u.pathname + u.search; };
const wrapSlashes = t => t.split(/(?<=[/?&=])/).map(esc).join('<wbr>');
const pageLabel = page => { const p = short(page); return p === '/' ? L.homepage : p; };

function row(r) {
  const anchor = r.text ? esc(fmt(L.linkText, {t: trunc(r.text, 80)})) : esc(r.kind === 'image' ? L.imgNoAlt : L.linkNoText);
  const title = titles.get(r.page) || '';
  return `<tr>
    <td><a class="bu" dir="ltr" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${wrapSlashes(full(r.url).slice(0, -6))}<span class="nw">${esc(full(r.url).slice(-6))}${EXT}</span></a>
      <span class="an">${anchor}${r.n > 1 ? esc(fmt(L.times, {n: r.n})) : ''}</span></td>
    <td class="pg" data-l="${esc(L.foundOn)}"><a dir="ltr" href="${esc(r.page)}" target="_blank" rel="noopener noreferrer"${title ? ` title="${esc(title)}"` : ''}>${wrapSlashes(pageLabel(r.page))}${EXT}</a></td>
    <td class="er"><span class="pill">${r.status || 'DNS'}</span><span>${esc(reason(r))}</span></td>
  </tr>`;
}

async function copy(text) {
  try { await navigator.clipboard.writeText(text); }
  catch (e) { const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select(); try { document.execCommand('copy'); } catch (x) {} t.remove(); }
  flash(L.copied);
}
function copyText() {
  const by = new Map();
  sorted().forEach(r => { if (!by.has(r.page)) by.set(r.page, []); by.get(r.page).push(r); });
  return [...by].map(([page, rs]) => page + '\n' + rs.map(r => `  ${r.status || 'ERR'}  ${r.url}${r.text ? `  (“${r.text}”)` : ''}`).join('\n')).join('\n\n');
}

function exportCsv() {
  const lines = [L.csv].concat(sorted().map(r => [r.page, titles.get(r.page) || '', r.text, r.ctx, r.url, r.status || '', reason(r), r.n]));
  const csv = lines.map(a => a.map(v => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(',')).join('\r\n');
  const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + csv], {type: 'text/csv;charset=utf-8'}));
  a.download = `broken-links-${new URL(pageUrl).hostname}-${day}.csv`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

form.addEventListener('submit', e => { e.preventDefault(); if (!running) start(); });
input.addEventListener('input', () => { msg.hidden = true; });
$('#more').addEventListener('click', e => { const o = $('#opts'); o.hidden = !o.hidden; e.currentTarget.setAttribute('aria-expanded', !o.hidden); });
$('#opts').addEventListener('change', save);
$('#stop').addEventListener('click', () => ctrl && ctrl.abort());
$('#copyb').addEventListener('click', () => copy(copyText()));
$('#csv').addEventListener('click', exportCsv);
$('#more').hidden = false;
if (!input.value) input.focus();
}
