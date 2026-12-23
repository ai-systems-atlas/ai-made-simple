// The desk game of lesson 8: mouse, finger, keyboard, less movement, every place for the food note, every friend.
const { chromium } = require('playwright'),
  { SITE, LANG, PLACE, LESSONS, leftovers, words } = require('./where');
const t = words.desk;
(async () => {
  if (!LESSONS.includes('what-does-ai-remember')) return console.log('not in', LANG, 'yet');
  const b = await chromium.launch();
  const U = SITE + PLACE + 'what-does-ai-remember.html';
  let n = 0,
    bad = 0;
  const ok = (m, c, i = '') => {
    n++;
    if (!c) {
      bad++;
      console.log('FAIL', m, i);
    }
  };
  const open = async (o = {}) => {
    const x = await b.newContext({ viewport: { width: 1100, height: 950 }, ...o }),
      p = await x.newPage();
    p.on('pageerror', e => ok('error ' + e.message, false));
    p.on('console', m => m.type() == 'error' && ok('console ' + m.text(), false));
    await p.clock.install();
    await p.goto(U);
    await p.waitForTimeout(100);
    await (await p.$('#desk')).scrollIntoViewIfNeeded();
    return p;
  };
  const go = async (p, ms) => {
    await p.clock.runFor(ms);
    if (ms >= 900) await p.waitForTimeout(ms);
  };
  const where = (p, k) =>
    p.evaluate(k => {
      const e = document.querySelector(`[data-note=${k}]`);
      return e.closest('#wall,#desk,#floor').id + (e.closest('#desk') ? [...desk.children].indexOf(e.parentNode) : '');
    }, k);

  const wide = (p, m) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth).then(v => ok(m + ' overflow', v));
  const cut = async (p, m) => {
    const c = await p.evaluate(() =>
      [...document.querySelectorAll('.note')]
        .filter(e => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1)
        .map(e =>
          [
            e.textContent,
            e.closest('#wall,#desk,#floor').id,
            e.scrollHeight - e.clientHeight,
            e.scrollWidth - e.clientWidth,
          ].join(),
        ),
    );
    ok(m + ' text fits', !c.length, c);
  };

  const CAKE = ['food', 'color', 'name', 'loves'],
    CHAT = ['cat', 'sun', 'ball', 'bike'],
    ALL = [...CAKE, ...CHAT];
  const tap = (p, s) => p.dispatchEvent(s, 'click');
  const done = async p => {
    for (let i = 0; i < 300 && !(await p.isVisible('#report')); i++) {
      await p.waitForTimeout(15);
      await go(p, 500);
    }
    await p.waitForTimeout(80);
    return p.textContent('#report');
  };
  const now = p => p.textContent('#now');
  const rand = a =>
    a
      .map(v => [Math.random(), v])
      .sort((x, y) => x[0] - y[0])
      .map(v => v[1]);
  for (const o of [
    {},
    { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, colorScheme: 'dark' },
    { reducedMotion: 'reduce' },
  ]) {
    const p = await open(o),
      m = JSON.stringify(o).slice(0, 28),
      phone = !!o.isMobile;
    const who = new Set();
    for (let r = 0; r < 9; r++) {
      // r = place of the food note; the rest in a random order
      const rest = rand(ALL.slice(1));
      const seq = r == 8 ? [...CHAT, ...rand(CAKE)] : [...rest.slice(0, r), 'food', ...rest.slice(r)];
      const t0 = m + ' ' + seq.join() + ' ';
      who.add((await p.textContent('#goal')).match(/not[ea]/) && (await p.textContent('#for')).match(t.who)[1]);
      ok(t0 + 'eight', (await p.$$eval('#wall .note', a => a.length)) == 8);
      ok(t0 + 'goal seen', await p.isVisible('#goal'));
      ok(t0 + 'bake closed', await p.isDisabled('#bake'));
      const h = await p.evaluate(() => scene.offsetHeight);
      for (let i = 0; i < 8; i++) {
        const left = 8 - i;
        const n0 = await now(p);
        ok(
          t0 + 'count ' + i,
          i == 0 ? t.first.test(n0) : n0.includes(t.left(left)),
          n0,
        );
        const text = k => p.textContent(`[data-note=${k}]`);
        if (i >= 4)
          ok(
            t0 + 'warns ' + i,
            n0.includes(await text(seq[i - 4])) && (await p.$eval('#desk', e => e.classList.contains('full'))),
            n0,
          );
        await tap(p, `[data-note=${seq[i]}]`);
        await go(p, 60);
        await cut(p, t0 + i);
        await wide(p, t0 + i);
        if (!phone) ok(t0 + 'height', Math.abs((await p.evaluate(() => scene.offsetHeight)) - h) < 2);
        if (i >= 4) {
          ok(t0 + 'fell ' + i, (await where(p, seq[i - 4])) == 'floor');
          ok(t0 + 'counter', (await p.textContent('#lost')).startsWith(`${t.forgotten}: ${i - 3}.`));
        }
      }
      ok(t0 + 'can bake', (await p.isEnabled('#bake')) && t.bake.test(await now(p)));
      ok(t0 + 'focus', (await p.evaluate(() => document.activeElement.id)) == 'bake');
      let desk = seq.slice(4),
        fell = Object.fromEntries(seq.slice(0, 4).map((k, i) => [k, seq[i + 4]]));
      const check = async () => {
        const said = await done(p);
        const left = await leftovers(p, '#game');
        ok(t0 + 'in English', !left.length, left);
        const n = CAKE.filter(k => desk.includes(k)).length,
          safe = n == 4,
          eat = desk.includes('food');
        ok(t0 + 'title', said.includes(t.titles[safe ? 0 : eat ? 1 : 2]), said);
        ok(t0 + 'no X when won', !safe || !(await p.$('#report .no')));
        ok(t0 + 'tip', !!(await p.$('#report .tip')) == !safe);
        ok(
          t0 + 'order marks',
          (await p.$$eval('#order li', a => a.map(l => l.dataset.good))).join() == CAKE.map(k => desk.includes(k)).join(),
        );
        ok(t0 + 'score', said.includes(t.score(n)), said);
        const rows = await p.$$eval('#report li', a =>
          a.map(l => [
            l.querySelector('.mark').className.includes('yes'),
            l.querySelector('.sr').textContent,
            l.querySelector('small').textContent,
          ]),
        );
        ok(t0 + 'five rows', rows.length == 4);
        for (let i = 0; i < 4; i++) {
          const k = CAKE[i],
            on = desk.includes(k);
          ok(
            t0 + 'row ' + k,
            rows[i][0] == on &&
              rows[i][1] == t.marks[on ? 0 : 1] &&
              (on
                ? t.onDesk.test(rows[i][2])
                : rows[i][2].includes(t.arrived('“' + (await p.textContent(`[data-note=${fell[k]}]`)) + '”'))),
            rows[i],
          );
        }
        for (const k of CHAT)
          ok(
            t0 + 'chat ' + k,
            said
              .split(t.found)[0]
              .match(t.chat)[1]
              .includes(await p.textContent(`[data-note=${k}]`)) == desk.includes(k),
          );
        ok(t0 + 'friend button', (await p.isVisible('#friend')) == safe);
        ok(
          t0 + 'face',
          (await p.getAttribute('.cast .actor:last-child', 'data-mood')) == (safe ? 'happy' : eat ? 'calm' : 'worried'),
        );
        ok(t0 + 'piece', (await p.$eval('.piece.food', e => e.classList.contains('on'))) == !eat);
        await wide(p, t0 + 'end');
        await cut(p, t0 + 'end');
        const s = await now(p);
        ok(
          t0 + 'what now',
          safe ? words.won.test(s) : t.back.test(s) && (await p.$$eval('.note.help', a => a.length)) == 4 - n,
          s,
        );
        return safe;
      };
      await p.keyboard.press('Enter');
      await go(p, 60);
      ok(t0 + 'locked', await p.isDisabled('#bake'));
      if (!(await check())) {
        for (let g = 0; g < 9 && !CAKE.every(k => desk.includes(k)); g++) {
          const k = await p.$eval('.note.help', e => e.dataset.note);
          await tap(p, `[data-note=${k}]`);
          fell[desk[0]] = k;
          desk = [...desk.slice(1), k];
        }
        ok(t0 + 'report closes', !(await p.isVisible('#report')));
        await tap(p, '#bake');
        ok(t0 + 'saved', await check());
      }
      if (r == 8)
        ok(t0 + 'perfect first', (await p.textContent('#report')).includes(t.score(4)) && !seq.slice(4).some(k => CHAT.includes(k)));
      if (r % 2 == 0) {
        const a = await p.textContent('#goal');
        ok(t0 + 'try again', (await p.isVisible('#again')) && (await p.textContent('#again')) == words.again);
        await tap(p, '#again');
        await go(p, 200);
        ok(
          t0 + 'same friend',
          (await p.textContent('#goal')) == a &&
            (await p.$$eval('#wall .note', a => a.length)) == 8 &&
            !(await p.isVisible('#report')) &&
            !(await p.isVisible('#again')),
        );
        for (const k of seq.slice(0, 5)) await tap(p, `[data-note=${k}]`);
        ok(t0 + 'start over', (await p.isVisible('#again')) && (await p.textContent('#again')) == words.over);
        await wide(p, t0 + 'mid');
        await tap(p, '#again');
        await go(p, 200);
        ok(t0 + 'mid reset', (await p.$$eval('#wall .note', a => a.length)) == 8);
        for (const k of seq) await tap(p, `[data-note=${k}]`);
        await tap(p, '#bake');
        await go(p, 2500);
        ok(t0 + 'again while baking', await p.isVisible('#again'));
        await tap(p, '#again');
        for (let i = 0; i < 30; i++) await go(p, 500);
        await p.waitForTimeout(30);
        ok(
          t0 + 'old cake stopped',
          !(await p.isVisible('#report')) && (await p.$$eval('.piece.on', a => a.length)) == 0 && (await p.isDisabled('#bake')),
        );
        for (const k of [...ALL].reverse()) await tap(p, `[data-note=${k}]`);
        await tap(p, '#bake');
        await done(p);
      }
      await tap(p, '#friend');
      await go(p, 200);
      ok(
        t0 + 'reset',
        (await p.$$eval('#desk .note,#floor .note,.piece.on', a => a.length)) == 0 && !(await p.isVisible('#report')),
      );
    }
    ok('three friends', who.size == 3);
  }
  // mouse drag
  {
    const p = await open();
    const mid = async s => {
      const r = await (await p.$(s)).boundingBox();
      return [r.x + r.width / 2, r.y + r.height / 2];
    };
    const drag = async (k, to, up = true) => {
      await p.mouse.move(...(await mid(`[data-note=${k}]`)));
      await p.mouse.down();
      await p.mouse.move(...to, { steps: 8 });
      if (up) await p.mouse.up();
      await go(p, 1000);
    };
    await drag('bike', await mid('#desk'), false);
    ok('glows', await p.$eval('#desk', e => e.classList.contains('over')));
    ok('held', await p.$eval('[data-note=bike]', e => e.classList.contains('held')));
    await p.mouse.up();
    await go(p, 1000);
    ok('mouse drop', (await where(p, 'bike')) == 'desk0');
    await drag('name', [20, 300]);
    ok('outside goes back', (await where(p, 'name')) == 'wall');
    ok('clean', await p.$eval('[data-note=name]', e => !e.style.translate && !e.classList.contains('held')));
    await drag('name', await mid('#desk'), false);
    await p.keyboard.press('Escape');
    await p.mouse.up();
    await go(p, 200);
    ok('escape', (await where(p, 'name')) == 'wall');
    await go(p, 200);
    await tap(p, '[data-note=name]');
    ok('click after', (await where(p, 'name')) == 'desk1');
    await go(p, 1000);
    for (const k of ['food', 'color', 'loves']) await drag(k, await mid('#desk'));
    ok('age fell', (await where(p, 'bike')) == 'floor');
    for (const k of CHAT.slice(0, 3)) await drag(k, await mid('#desk'));
    await tap(p, '#bake');
    await done(p);
    await go(p, 2000);
    await p.evaluate(() => desk.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await drag('bike', await mid('#desk'));
    ok('floor to desk', (await where(p, 'bike')).startsWith('desk'));
    ok('sound off', (await p.textContent('#sound')) == words.sound[0]);
    await p.click('#sound');
    ok('sound on', (await p.textContent('#sound')) == words.sound[1]);
    await tap(p, '#bake');
    await done(p);
    await p.click('#sound');
    ok('sound off again', (await p.getAttribute('#sound', 'aria-pressed')) == 'false');
  }
  // finger
  {
    const p = await open({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true });
    const c = await p.context().newCDPSession(p);
    const T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type == 'touchEnd' ? [] : [{ x, y }] });
    const mid = async s => {
      const r = await (await p.$(s)).boundingBox();
      return [r.x + r.width / 2, r.y + r.height / 2];
    };
    const swipe = async (a, z) => {
      await T('touchStart', ...a);
      for (let i = 1; i <= 10; i++) {
        await T('touchMove', a[0] + ((z[0] - a[0]) * i) / 10, a[1] + ((z[1] - a[1]) * i) / 10);
        await p.waitForTimeout(16);
      }
      await T('touchEnd');
      await p.waitForTimeout(300);
      await go(p, 1000);
    };
    await p.evaluate(() =>
      scrollTo({ top: desk.getBoundingClientRect().bottom + scrollY - innerHeight + 70, behavior: 'instant' }),
    );
    const y0 = await p.evaluate(() => scrollY);
    const s0 = await mid('[data-note=food]');
    await swipe(s0, await mid('#desk'));
    ok('finger drop', (await where(p, 'food')) == 'desk0');
    ok('page did not move', Math.abs((await p.evaluate(() => scrollY)) - y0) < 2);
    const c0 = await mid('.cast');
    await swipe(c0, [c0[0], c0[1] - 200]);
    ok('page scrolls outside the notes', (await p.evaluate(() => scrollY)) > y0 + 50);
    await p.evaluate(() => scrollTo({ top: scene.getBoundingClientRect().top + scrollY - 20, behavior: 'instant' }));
    await p.touchscreen.tap(...(await mid('[data-note=bike]')));
    await go(p, 900);
    ok('tap', (await where(p, 'bike')) == 'desk1');
  }
  await b.close();
  console.log(n - bad, 'of', n);
  process.exitCode = bad || !n ? 1 : 0;
})();
