// node docs/fuente/capturar.mjs: captura el popup real (claro, oscuro y ajustes) con datos de ejemplo, a escala 2.
// Usa el Playwright de otro proyecto: PLAYWRIGHT_DIR=<carpeta con node_modules/playwright>.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, resolve } from 'node:path';
const RAIZ = resolve(import.meta.dirname, '../..'), OUT = resolve(import.meta.dirname, 'capturas');
const { chromium } = createRequire(resolve(process.env.PLAYWRIGHT_DIR || '.', 'package.json'))('playwright');
const TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = createServer(async (q, r) => {
  try { const f = resolve(RAIZ, '.' + new URL(q.url, 'http://x').pathname); if (!f.startsWith(RAIZ)) throw 0; r.writeHead(200, { 'content-type': TIPO[extname(f)] || 'application/octet-stream' }); r.end(await readFile(f)); }
  catch { r.writeHead(404); r.end(); }
}).listen(0);
const URL0 = `http://127.0.0.1:${srv.address().port}/popup.html`;

// Datos de ejemplo (canales y títulos inventados), fechas relativas a hoy para que la meta y la racha salgan reales.
const DEMO = [['How to build a local RAG with Ollama', 'Sample Channel', 'youtube', 0, 2.4], ['Obsidian guide to linked notes', 'Sample Channel', 'youtube', 0], ['Homemade bread in five steps', 'kitchen.demo', 'instagram', 1, 3.1],
  ['Three Excel tricks that save time', 'office.demo', 'tiktok', 1, 2.2], ['Recap of this month\u2019s design meetup', 'Design Demo', 'facebook', 2], ['Morning routine for deep work', 'Sample Channel', 'youtube', 2],
  ['Ten-minute stretching', 'move.demo', 'instagram', 3, 2.8], ['Prompting small local models', 'Sample Channel', 'youtube', 3], ['Street food tour', 'travel.demo', 'tiktok', 4, 4.0],
  ['Notes app compared', 'Sample Channel', 'youtube', 4], ['Plant care basics', 'green.demo', 'instagram', 5, 2.1], ['Markdown in five minutes', 'Sample Channel', 'youtube', 5]];
const stub = (demo) => {
  const hist = {}; const hoy = new Date();
  demo.forEach(([title, channel, platform, d, outlier], i) => { const f = new Date(hoy); f.setDate(f.getDate() - d); f.setHours(10 - i % 3); hist['demo' + i] = { title, channel, platform, date: f.toISOString(), outlier: outlier ?? null, url: '', filePath: '' }; });
  const store = { exportedVideos: hist, downloadsBase: 'Downloads', settings: { dest: 'downloads', timestamps: false, goal: 30 } };
  const ok = async () => ({});
  globalThis.chrome = {
    tabs: { getCurrent: async () => undefined, query: async () => [{ id: 1, url: 'https://www.youtube.com/watch?v=demo', title: 'How to build a local RAG with Ollama' }], create: ok, sendMessage: ok },
    storage: { local: { get: async (k) => (typeof k === 'string' ? { [k]: store[k] } : Object.fromEntries((k || Object.keys(store)).map((x) => [x, store[x]]))), set: ok, remove: ok } },
    runtime: { getURL: (p) => p, sendMessage: ok }, commands: { getAll: async () => [{ name: '_execute_action', shortcut: '' }, { name: 'exportar', shortcut: 'Alt+Shift+M' }] }, downloads: { search: async () => [] },
  };
};
const b = await chromium.launch({ executablePath: process.env.CHROMIUM });
for (const [nombre, tema, ajustes] of [['claro', 'light', false], ['oscuro', 'dark', false], ['ajustes', 'light', true]]) {
  const p = await b.newPage({ viewport: { width: 380, height: 600 }, deviceScaleFactor: 2, colorScheme: tema });
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.addInitScript(stub, DEMO);
  await p.goto(URL0); await p.waitForTimeout(500); await p.evaluate(() => document.fonts.ready);
  if (ajustes) await p.evaluate(() => { document.querySelector('#ajustes').open = true; });
  await p.waitForTimeout(150);
  const alto = await p.evaluate(() => document.querySelector('main').getBoundingClientRect().bottom + scrollY);
  await p.screenshot({ path: `${OUT}/${nombre}.png`, fullPage: true, clip: { x: 0, y: 0, width: 380, height: Math.ceil(alto) } });
  await p.close();
}
await b.close(); srv.close();
console.log('ok');
