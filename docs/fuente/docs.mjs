// node docs/fuente/docs.mjs: arma las imágenes del README desde docs.html (el archivo sin sufijo es el inglés).
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path';
const { chromium } = createRequire(resolve(process.env.PLAYWRIGHT_DIR || '.', 'package.json'))('playwright');
const OUT = resolve(import.meta.dirname, '../imagenes'), SRC = pathToFileURL(resolve(import.meta.dirname, 'docs.html'));
const b = await chromium.launch({ executablePath: process.env.CHROMIUM });
for (const [n, w, h, l] of [['portada', 2400, 1260], ['pantallas', 2400, 1260], ['paleta', 1600, 640], ['marca', 1600, 640]].flatMap((x) => ['en', 'es', 'zh'].map((l) => [...x, l]))) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto(`${SRC}?img=${n}&lang=${l}`); await p.evaluate('window.listo'); await p.waitForTimeout(300);
  await p.screenshot({ path: `${OUT}/${n}${l === 'en' ? '' : '-' + l}.png` }); await p.close();
}
await b.close();
