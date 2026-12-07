// Usage: node tools/shot.mjs <url> <out.png> [width] [height] [js-to-run-before-the-screenshot]  (mobile emulation via Chrome DevTools Protocol)
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const [url, out, w = 390, h = 844, before] = process.argv.slice(2);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${fs.mkdtempSync(path.join(os.tmpdir(), 'blc-shot-'))}`, 'about:blank'], {stdio: 'ignore'});
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tabs; for (let i = 0; i < 50 && !tabs; i++) { await sleep(200); try { tabs = await (await fetch('http://127.0.0.1:9333/json')).json(); } catch {} }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pending = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise(r => { pending.set(++id, r); ws.send(JSON.stringify({id, method, params})); });
await send('Emulation.setDeviceMetricsOverride', {width: +w, height: +h, deviceScaleFactor: 2, mobile: true});
await send('Page.navigate', {url}); await sleep(2500);
const m = await send('Runtime.evaluate', {expression: 'JSON.stringify({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})', returnByValue: true});
console.log('scrollWidth/clientWidth', m.result.value);
if (before) { await send('Runtime.evaluate', {expression: before}); await sleep(300); }
const shot = await send('Page.captureScreenshot', {format: 'png'});
fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
ws.close(); chrome.kill();
