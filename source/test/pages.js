// Every page: nothing overflows, links and drawings exist, the player and the agent message work.
const { chromium } = require('playwright'),
  { SITE, FOLDER, PICTURES } = require('./where'),
  fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const R = SITE;
  const pages = ['index.html', ...fs.readdirSync(FOLDER + 'lessons').map(f => 'lessons/' + f)];
  let bad = 0,
    n = 0;
  const ok = (m, c) => {
    n++;
    if (!c) {
      bad++;
      console.log('FAIL', m);
    }
  };
  await Promise.all(
    [
      ['d', 1100, 900, 'light'],
      ['m', 360, 740, 'dark'],
    ].map(async ([k, w, h, c]) => {
      const x = await b.newContext({ viewport: { width: w, height: h }, colorScheme: c, isMobile: w < 500, hasTouch: w < 500 }),
        p = await x.newPage();
      let cur;
      p.on('pageerror', e => {
        ok(cur + ' error ' + e.message);
      });
      p.on('requestfailed', q => ok(cur + ' missing ' + q.url()));
      for (const f of pages) {
        cur = k + ' ' + f;
        await p.goto(R + f);
        await p.waitForTimeout(200);
        ok(cur + ' overflow', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        const links = await p.$$eval('a', a => a.map(x => x.href));
        for (const l of links) if (l.startsWith('file:')) ok(cur + ' link ' + l, fs.existsSync(l.slice(7).split('#')[0]));
        ok(cur + ' md link', !links.some(l => /\.md/.test(l)));
        await p.evaluate(() => document.querySelectorAll('img').forEach(i => (i.loading = 'eager')));
        ok(cur + ' images', await p.evaluate(() => [...document.images].every(i => i.complete && i.naturalWidth)));
        if (f != 'index.html') {
          const on = () =>
            p.evaluate(() => [...document.querySelectorAll('.f')].filter(f => +getComputedStyle(f).opacity).length);
          const t = await p.textContent('#count'),
            N = +t.split(' of ')[1];
          const seen = new Set();
          for (let i = 0; i < N; i++) {
            await p.click('#next');
            ok(cur + ' one frame', (await on()) == 1);
            seen.add(await p.textContent('#say'));
          }
          ok(cur + ' says', seen.size == N);
          ok(cur + ' loop', (await p.textContent('#count')) == t);
          await p.click('#back');
          ok(cur + ' back', (await p.textContent('#count')).startsWith(N + ' '));
        }
        await p.screenshot({
          path: PICTURES + `${k == 'd' ? 'computer' : 'phone'}-${f.replace(/.*\/|\.html/g, '')}.png`,
          fullPage: true,
        });
      }
      await x.close();
    }),
  );
  const p = await b.newPage({ viewport: { width: 1000, height: 900 } }),
    g = async s => {
      await p.goto(R + 'lessons/' + s + '.html');
    },
    res = () => p.textContent('#result');
  await g('create-your-own-agent');
  console.log(await p.textContent('#message'));
  await p.fill('#point0', '');
  await p.click('#copy');
  console.log(await res());
  await p.fill('#point0', 'sort my\nphotos');
  await p.click('#copy');
  console.log(await res());
  ok('msg', (await p.textContent('#message')).includes('1. The job: sort my photos\n2.'));
  await p.click('#reset');
  console.log(n - bad, 'of', n);
  await b.close();
  process.exitCode = bad || !n ? 1 : 0;
})();
