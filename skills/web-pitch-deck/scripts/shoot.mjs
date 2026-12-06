#!/usr/bin/env node
// Screenshot every slide of a web pitch deck with headless Chrome or Edge.
// Usage: node shoot.mjs <url-or-html-file> <outDir> [1600x900] [secondsPerSlide=3]
// Needs Node 22+ (built-in WebSocket). Set BROWSER=/path/to/chrome to choose the browser.
// The deck must expose window.deck = {go(n), count} (the template does).
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const [target, outDir, size = '1600x900', perSlide = '3'] = process.argv.slice(2);
if (!target || !outDir) {
  console.error('Usage: node shoot.mjs <url-or-html-file> <outDir> [1600x900] [secondsPerSlide]');
  process.exit(1);
}
const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(path.resolve(target)).href;
const [width, height] = size.split('x').map(Number);

const candidates = [
  process.env.BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
].filter(Boolean);
const browser = candidates.find(p => fs.existsSync(p));
if (!browser) { console.error('No Chrome/Edge found. Set BROWSER=/path/to/browser.'); process.exit(1); }

const port = 9300 + Math.floor(Math.random() * 500);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-shoot-'));
const proc = spawn(browser, [
  '--headless=new', `--remote-debugging-port=${port}`, '--remote-allow-origins=*', `--user-data-dir=${profile}`,
  `--window-size=${width},${height}`, '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', 'about:blank',
], {stdio: 'ignore'});

const sleep = ms => new Promise(r => setTimeout(r, ms));
const stop = code => { try { proc.kill(); } catch {} setTimeout(() => process.exit(code), 300); };
const deadline = setTimeout(() => { console.error('Timed out.'); stop(1); }, 120000 + 4000 * 60);

try {
  let pages;
  for (let i = 0; i < 50 && !pages; i++) {
    try { pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { await sleep(200); }
  }
  const page = pages.find(p => p.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r, {once: true}));
  let id = 0;
  const waiting = new Map();
  ws.addEventListener('message', e => {
    const msg = JSON.parse(e.data);
    if (msg.id && waiting.has(msg.id)) { waiting.get(msg.id)(msg); waiting.delete(msg.id); }
  });
  const send = (method, params = {}) => new Promise(r => { const n = ++id; waiting.set(n, r); ws.send(JSON.stringify({id: n, method, params})); });
  const evaluate = async expression => (await send('Runtime.evaluate', {expression, returnByValue: true})).result?.result?.value;

  await send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: false});
  await send('Page.navigate', {url});
  let count;
  for (let i = 0; i < 60 && !count; i++) { await sleep(250); count = await evaluate('window.deck && window.deck.count'); }
  if (!count) throw new Error('window.deck.count not found: is this a deck page?');

  fs.mkdirSync(outDir, {recursive: true});
  for (let n = 0; n < count; n++) {
    await evaluate(`window.deck.go(${n})`);
    await sleep(Number(perSlide) * 1000);
    // Report anything that sticks out of the screen, so you don't rely on eyeballing alone.
    const clipped = await evaluate(`[...document.querySelectorAll('.slide.active *')].filter(el => {
      const r = el.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.left < -1 || r.top < -1);
    }).slice(0, 5).map(el => el.className || el.tagName).join(', ')`);
    const shot = await send('Page.captureScreenshot', {format: 'png'});
    const file = path.join(outDir, `slide-${String(n + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
    console.log(file + (clipped ? `   OFF-SCREEN: ${clipped}` : ''));
  }
  clearTimeout(deadline);
  ws.close();
  stop(0);
} catch (err) {
  console.error(err.message);
  stop(1);
}
