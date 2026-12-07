import { createRequire } from 'node:module'; import { mkdirSync } from 'node:fs';
const pw = createRequire(import.meta.url)('playwright'); const out = process.argv[2]; mkdirSync(out, { recursive: true });
const b = await pw.chromium.launch({ args: ['--force-color-profile=srgb'] }); const p = await b.newPage({ viewport: { width: 1170, height: 2532 } });
const N = ['', 'Preto_Dourado', 'Dourado', 'Minimal'];
for (const v of [1, 2, 3]) { await p.goto(`http://127.0.0.1:8870/wp.html?v=${v}`); await p.waitForFunction(() => window.ready === true); await p.locator('#p').screenshot({ path: `${out}/V4_FabricaGov_wallpaper_iPhone12_${v}_${N[v]}.png` }); }
await b.close();
