// The larger view of the drawings, on a phone.
const { chromium } = require('playwright'),
  { SITE, LANG, PLACE, LESSONS } = require('./where');
(async () => {
  const b = await chromium.launch();
  const R = SITE;
  const x = await b.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }),
    p = await x.newPage();
  p.on('pageerror', e => console.log('ERR', e.message));
  let bad = 0,
    n = 0;
  const ok = (m, c) => {
    n++;
    if (!c) {
      bad++;
      console.log('FAIL', m);
    }
  };
  for (const f of [
    PLACE.replace('lessons/', 'index.html'),
    ...LESSONS.map(l => `${PLACE}${l}.html`),
  ]) {
    await p.goto(R + f);
    const before = await p.evaluate(() => document.querySelector('main').innerHTML.length);
    const k = await p.$$('.enlarge:not(.comic)');
    ok(f + ' has', k.length >= 1);
    for (const e of k) {
      await e.scrollIntoViewIfNeeded();
      const top = await e.evaluate(e => [scrollY, e.getBoundingClientRect().top]);
      await e.click();
      await p.waitForTimeout(60);
      const r = await p.evaluate(() => {
        const s = document.querySelector('.stage'),
          v = s.querySelector('svg[role=img],img');
        return [
          document.querySelector('dialog').open,
          v && v.getBoundingClientRect().width,
          s.clientWidth,
          s.scrollWidth,
          s.scrollHeight,
          s.clientHeight,
        ];
      });
      ok(f + ' open ' + r, r[0] && r[1] >= r[2] - 2);
      await p.click('#larger');
      const w2 = await p.evaluate(() => document.querySelector('.stage svg[role=img],.stage img').getBoundingClientRect().width);
      ok(f + ' larger ' + r[1] + ' ' + w2, w2 > r[1]);
      await p.keyboard.press('Escape');
      await p.waitForTimeout(60);
      const t2 = await e.evaluate(e => [scrollY, e.getBoundingClientRect().top]);
      ok(f + ' back ' + top + ' ' + t2, Math.abs(top[1] - t2[1]) < 3);
      ok('focus', await e.evaluate(e => document.activeElement === e));
    }
    ok(f + ' tidy', (await p.evaluate(() => document.querySelectorAll('.stage *').length)) == 0);
    ok(f + ' overflow', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const st = await p.evaluate(() => {
      const i = [...document.images].find(i => /steps/.test(i.currentSrc));
      return i && [i.currentSrc.split('/').pop(), i.getBoundingClientRect().width];
    });
    if (st) ok(f + ' ' + st, /tall/.test(st[0]));
  }
  await p.goto(`${R}${PLACE}${LESSONS.find(l => l == 'what-is-a-token') ?? LESSONS[0]}.html`);
  await p.click('.enlarge');
  await p.click('#next');
  await p.click('#next');
  await p.waitForTimeout(100);
  await p.keyboard.press('Escape');
  await p.click('.enlarge:not(.comic) >> nth=-1');
  await p.waitForTimeout(100);
  await p.keyboard.press('Escape');
  console.log(n - bad, 'of', n);
  await b.close();
  process.exitCode = bad || !n ? 1 : 0;
})();
