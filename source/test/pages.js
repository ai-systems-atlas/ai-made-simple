// Every page: nothing overflows, links and drawings exist, the player and the agent message work.
const { chromium } = require('playwright'),
  { SITE, FOLDER, PICTURES, LANG, PLACE, LESSONS, leftovers, words: t } = require('./where'),
  fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const R = SITE;
  const pages = [PLACE.replace('lessons/', 'index.html'), ...LESSONS.map(l => `${PLACE}${l}.html`)];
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
      ['dark', 1100, 900, 'dark'],
      ['mlight', 360, 740, 'light'],
    ].map(async ([k, w, h, c]) => {
      const x = await b.newContext({ viewport: { width: w, height: h }, colorScheme: c, isMobile: w < 500, hasTouch: w < 500 }),
        p = await x.newPage();
      let cur;
      p.on('pageerror', e => {
        ok(cur + ' error ' + e.message, false);
      });
      p.on('requestfailed', q => ok(cur + ' missing ' + q.url(), false));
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
        // Also while the player is in pause, with its other word.
        const cut = () =>
          p.$$eval('button,.langs>*,nav a', a =>
            a
              .filter(e => {
                const r = document.createRange();
                r.selectNodeContents(e);
                const [t, b] = [r, e].map(x => x.getBoundingClientRect());
                // A word can go out on the left too, and scrollWidth doesn't see it.
                return e.offsetWidth && !e.matches('.small') && (e.scrollWidth > e.clientWidth + 1 || t.left < b.left + 2 || t.right > b.right - 2);
              })
              .map(e => e.textContent),
          );
        const wide = [...(await cut()), ...(f.endsWith('index.html') ? [] : (await p.click('#play'), await cut()))];
        ok(cur + ' buttons ' + wide, !wide.length);
        const l = await leftovers(p);
        ok(cur + ' in English ' + l.join(' / '), !l.length);
        if (!f.endsWith('index.html')) {
          const on = () =>
            p.evaluate(() => [...document.querySelectorAll('.f')].filter(f => +getComputedStyle(f).opacity).length);
          const c = await p.textContent('#count'),
            N = +c.split(t.of)[1];
          const seen = new Set();
          for (let i = 0; i < N; i++) {
            await p.click('#next');
            ok(cur + ' one frame', (await on()) == 1);
            seen.add(await p.textContent('#say'));
          }
          ok(cur + ' says', seen.size == N);
          ok(cur + ' loop', (await p.textContent('#count')) == c);
          await p.click('#back');
          ok(cur + ' back', (await p.textContent('#count')).startsWith(N + ' '));
        }
        await p.screenshot({
          path: PICTURES + `${LANG == 'en' ? '' : LANG + '-'}${{ d: 'computer', m: 'phone', dark: 'computer-dark', mlight: 'phone-light' }[k]}-${f.replace(/.*\/|\.html/g, '')}.png`,
          fullPage: true,
        });
      }
      await x.close();
    }),
  );
  const p = await b.newPage({ viewport: { width: 1000, height: 900 } }),
    g = async s => {
      await p.goto(R + PLACE + s + '.html');
    },
    res = () => p.textContent('#result');
  if (LESSONS.includes('create-your-own-agent')) {
    await g('create-your-own-agent');
    const message = () => p.textContent('#message'),
      example = await message(),
      flat = s => s.replace(/\s+/g, ' ').trim();
    ok('the message is the one of the lesson', flat(example) == flat(await p.textContent('main pre code')));
    ok('five answers', (await p.$$eval('#sheet textarea', a => a.filter(x => x.value).length)) == 5);
    await p.fill('#point0', '');
    await p.click('#copy');
    ok('says what is empty ' + (await res()), t.agent.empty.test(await res()));
    await p.fill('#point0', 'sort my\nphotos');
    await p.click('#copy');
    await p.waitForFunction(() => document.querySelector('#result').textContent);
    ok('copied ' + (await res()), t.agent.copied.test(await res()));
    ok('msg', (await message()).includes(t.agent.job + 'sort my photos\n2.'));
    await p.click('#reset');
    ok('the example comes back', (await message()) == example);
  }
  console.log(n - bad, 'of', n);
  await b.close();
  process.exitCode = bad || !n ? 1 : 0;
})();
