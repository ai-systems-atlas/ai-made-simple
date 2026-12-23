// Makes the picture that appears when someone shares the site: assets/share.png and assets/es/share.png.
// It is the cover, with bigger words, because LinkedIn and WhatsApp show it small. They need a PNG of 1200 by 630.
//   npm run share --prefix source        it uses the browser of the tests
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const d = require('./drawings/crayon');
const { T, C, pal } = require('./drawings/scene');
const { ASSETS } = require('./files');
const { LANGS, setLang, tr, own, folder } = require('./text/languages');

const W = 1200,
  H = 630;
const lines = (n, line) => Array.from({ length: Math.ceil(n / 40) }, (_, i) => line(i * 40 + 20)).join('');

function draw() {
  d.setSeed(232);
  const tagline = tr('Complex concepts. Simple explanations.').split(/(?<=\.) /);
  const letters = d.letters(
    [
      ['AI', 18, 138, 'red', -4],
      ['Made', 190, 130, 'blue', 2],
      ['Simple', 30, 300, 'yellow', -2],
    ],
    168,
  );
  const body =
    `<rect width="${W}" height="${H}" fill="var(--paper)"/><path d="${lines(W, x => `M${x} 0V${H}`)}${lines(H, y => `M0 ${y}H${W}`)}" stroke="var(--grid)" stroke-width="1.5"/>` +
    `<g transform="translate(70 42) scale(1.14)">${letters}</g>` +
    tagline.map((t, i) => T(92, 502 + i * 70, own(t), 66, { f: C })).join('') +
    `<g transform="translate(748 76) scale(1.46)">${d.robotG({}).replace(/ class="[^"]*"/g, '')}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`.replace(/var\(--(\w+)\)/g, (_, k) => pal.light[k]);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  for (const lang of ['en', ...Object.keys(LANGS)]) {
    setLang(lang);
    await page.setContent(`<style>body{margin:0}svg{display:block}</style>${draw()}`);
    const file = path.join(ASSETS, folder(), 'share.png');
    await page.screenshot({ path: file });
    console.log(`wrote ${path.relative(process.cwd(), file)}, ${Math.round(fs.statSync(file).size / 1000)} KB`);
  }
  await browser.close();
})();
