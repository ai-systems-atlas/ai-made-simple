// Real hands: the mouse, a finger and the keyboard, in the games where you move things.
// games.js plays every game to the end with quick clicks. Here the events come from the browser, as with a person.
// The desk of lesson 8 has its own test, in desk-game.js.
const { chromium } = require('playwright'),
  { SITE, LANG, ONLY, PLACE, LESSONS, words: t } = require('./where');
(async () => {
  const b = await chromium.launch();
  let n = 0,
    bad = 0;
  const ok = (m, c, i = '') => {
    n++;
    if (!c) {
      bad++;
      console.log('FAIL', m, String(i).slice(0, 300));
    }
  };
  const PHONE = { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true };
  const open = async (slug, o = {}) => {
    const x = await b.newContext({ viewport: { width: 1100, height: 950 }, ...o }),
      p = await x.newPage();
    p.on('pageerror', e => ok(slug + ' error ' + e.message, false));
    await p.clock.install();
    await p.goto(SITE + `${PLACE}${slug}.html`);
    await p.waitForTimeout(100);
    const G = s => '#game ' + s;
    p.n = s => p.$$eval(G(s), a => a.length);
    // Lets the movements finish, both the ones of the clock and the ones of the browser.
    p.rest = async (ms = 700) => {
      await p.clock.runFor(ms);
      await p.waitForTimeout(ms);
    };
    p.mid = async s => {
      const r = await p.locator(G(s)).first().boundingBox();
      return [r.x + r.width / 2, r.y + r.height / 2];
    };
    // Puts both things on the screen, and gives their places.
    p.both = async (a, z) => {
      await p.evaluate(
        ([a, z]) => {
          const [t, u] = [a, z].map(s => document.querySelector(s).getBoundingClientRect());
          scrollTo({ top: scrollY + (Math.min(t.top, u.top) + Math.max(t.bottom, u.bottom)) / 2 - innerHeight / 2, behavior: 'instant' });
        },
        [G(a), G(z)],
      );
      return [await p.mid(a), await p.mid(z)];
    };
    p.drag = async (a, z, up = true) => {
      const [from, to] = await p.both(a, z);
      await p.mouse.move(...from);
      await p.mouse.down();
      await p.mouse.move(...to, { steps: 10 });
      if (!up) return;
      await p.mouse.up();
      await p.rest();
    };
    p.swipe = async (a, z) => {
      const c = (p.cdp ??= await x.newCDPSession(p)),
        [from, to] = await p.both(a, z);
      const T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type == 'touchEnd' ? [] : [{ x, y }] });
      const y0 = await p.evaluate(() => scrollY);
      await T('touchStart', ...from);
      for (let i = 1; i <= 12; i++) {
        await T('touchMove', from[0] + ((to[0] - from[0]) * i) / 12, from[1] + ((to[1] - from[1]) * i) / 12);
        await p.waitForTimeout(16);
      }
      const moved = Math.abs((await p.evaluate(() => scrollY)) - y0);
      await T('touchEnd');
      await p.waitForTimeout(100);
      await p.rest();
      return moved;
    };
    // Only the Tab key: if it doesn't arrive, a person with a keyboard doesn't either.
    p.reach = async s => {
      for (let i = 0; i < 80; i++) {
        if (await p.evaluate(s => document.activeElement.matches(s), G(s))) return true;
        await p.keyboard.press('Tab');
      }
      ok(slug + ' the keyboard reaches ' + s, false);
    };
    p.enter = async s => {
      await p.reach(s);
      await p.keyboard.press('Enter');
      await p.rest(300);
    };
    // The keyboard shows where it is.
    p.ring = async m => ok(slug + ' ring ' + m, await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle != 'none'));
    return p;
  };
  const each = async (slug, f) => {
    if (ONLY && !slug.includes(ONLY)) return;
    if (!LESSONS.includes(slug)) return console.log('not in', LANG, 'yet:', slug);
    for (const [how, o] of [
      ['mouse', {}],
      ['finger', { ...PHONE, colorScheme: 'dark' }],
      ['keyboard', {}],
    ]) {
      const p = await open(slug, o);
      try {
        await f[how](p, m => `${LANG} ${slug} ${how}: ${m}`);
      } catch (e) {
        ok(`${LANG} ${slug} ${how} ${e.message}`, false);
      }
      await p.context().close();
    }
  };

  // Lesson 1. The rule is "zorps are blue": the first of the six.
  const blue = t.learn.clues[0];
  const things = p => p.$$eval('#shelf .thing', a => a.map(b => b.getAttribute('aria-label').split(', ')));
  const basket = async p => ((await things(p))[0].includes(blue) ? ['#yes', '#no'] : ['#no', '#yes']);
  await each('how-does-a-machine-learn', {
    async mouse(p, m) {
      await p.click('[data-rule="0"]');
      let [good, wrong] = await basket(p);
      await p.drag('#shelf .thing', good, false);
      ok(m('held'), (await p.n('.thing.held')) == 1);
      ok(m('the basket glows'), (await p.n(good + '.over')) == 1 && (await p.n('.over')) == 1);
      await p.keyboard.press('Escape');
      await p.mouse.up();
      await p.rest();
      ok(m('escape leaves it there'), (await p.n('#shelf .thing')) == 6 && !(await p.n('.inside .thing')) && !(await p.n('.held')));
      await p.drag('#shelf .thing', '.goal');
      ok(m('outside goes back'), (await p.n('#shelf .thing')) == 6 && !(await p.n('.inside .thing')));
      await p.drag('#shelf .thing', wrong);
      ok(m('wrong basket goes back'), !(await p.n('.inside .thing')) && t.learn.otherBasket.test(await p.textContent('#game .bubble')));
      ok(m('and it is clean'), await p.$eval('#shelf .thing', e => !e.style.translate && !e.classList.contains('held')));
      await p.drag('#shelf .thing', good);
      ok(m('right basket keeps it'), (await p.n(good + ' .inside .thing')) == 1 && (await p.n('#shelf .thing')) == 6);
      [good] = await basket(p);
      await p.click('#shelf .thing');
      await p.click(good);
      await p.rest();
      ok(m('click and click'), (await p.n('.inside .thing')) == 2);
    },
    async finger(p, m) {
      await p.tap('[data-rule="0"]');
      let [good, wrong] = await basket(p);
      await p.swipe('#shelf .thing', wrong);
      ok(m('wrong basket goes back'), !(await p.n('.inside .thing')) && t.learn.otherBasket.test(await p.textContent('#game .bubble')));
      const moved = await p.swipe('#shelf .thing', good);
      ok(m('right basket keeps it'), (await p.n(good + ' .inside .thing')) == 1);
      ok(m('the page stays still'), moved < 2, moved);
      [good] = await basket(p);
      await p.tap('#shelf .thing');
      ok(m('tap picks it up'), (await p.getAttribute('#shelf .thing', 'aria-pressed')) == 'true');
      await p.tap(good);
      await p.rest();
      ok(m('tap and tap'), (await p.n('.inside .thing')) == 2);
    },
    // A whole game, from the rule to the win, without a mouse.
    async keyboard(p, m) {
      await p.focus('[data-rule="0"]');
      await p.keyboard.press('Enter');
      await p.rest(300);
      ok(m('starts on a creature'), await p.evaluate(() => document.activeElement.matches('#shelf .thing')));
      await p.ring('creature');
      const now = () => p.textContent('#game .now p span');
      for (let i = 0; i < 14 && !t.learn.ready.test(await now()); i++) {
        const l = await things(p),
          idea = i && t.learn.idea(await now()),
          k = i ? l.findIndex(c => c.includes(idea) != c.includes(blue)) : 0;
        await p.focus('#shelf .thing');
        await p.enter(`#shelf .thing:nth-child(${k + 1})`);
        await p.enter(l[k].includes(blue) ? '#yes' : '#no');
        ok(m('keeps ' + i), (await p.n('.inside .thing')) == i + 1);
      }
      ok(m('gets there'), t.learn.ready.test(await now()), await now());
      ok(m('goes to the test button'), await p.evaluate(() => document.activeElement.matches('#game .now .go')));
      await p.ring('test');
      await p.keyboard.press('Enter');
      for (let i = 0; i < 60 && !(await p.isVisible('#game .report')); i++) await p.rest(300);
      ok(m('wins'), (await p.n('.report.good')) == 1 && t.won.test(await now()));
      ok(m('goes to the result'), await p.evaluate(() => document.activeElement.matches('#game .report')));
      await p.enter('.now .again');
      ok(m('starts again'), !(await p.isVisible('#game .report')) && (await p.n('#shelf .thing')) == 6);
    },
  });

  // Lesson 9: one page on the desk of the robot.
  const onDesk = p => p.n('#open .page');
  const page = '#pages .page:nth-child(2)';
  await each('what-is-rag', {
    async mouse(p, m) {
      await p.drag(page, '.goal');
      ok(m('outside goes back'), !(await onDesk(p)) && (await p.n('#pages .page')) == 4);
      await p.drag(page, '.table');
      ok(m('stays on the desk'), (await onDesk(p)) == 1);
    },
    async finger(p, m) {
      const moved = await p.swipe(page, '.table');
      ok(m('stays on the desk'), (await onDesk(p)) == 1);
      ok(m('the page stays still'), moved < 2, moved);
    },
    async keyboard(p, m) {
      for (let i = 0; i < 3; i++) {
        await p.focus('#game .page');
        await p.enter('#pages .page:nth-child(2)');
        ok(m('stays on the desk ' + i), (await onDesk(p)) == 1);
        for (let k = 0; k < 20 && !(await p.evaluate(() => document.activeElement.matches('#game .now .go:enabled'))); k++) await p.rest(200);
        await p.ring('go');
        await p.enter('.now .go');
      }
      for (let i = 0; i < 40 && !(await p.isVisible('#game .report')); i++) await p.rest(300);
      ok(m('gets to the result'), (await p.n('.report li')) == 3);
    },
  });

  // Lesson 10: a tool goes in the box, and it can come out again.
  const inBox = p => p.n('#box .tool');
  await each('what-is-an-agent', {
    async mouse(p, m) {
      await p.drag('#kit .tool', '.goal');
      ok(m('outside goes back'), !(await inBox(p)) && (await p.n('#kit .tool')) == 6);
      await p.drag('#kit .tool', '.toolbox');
      ok(m('goes in'), (await inBox(p)) == 1);
      await p.drag('#box .tool', '#kit');
      ok(m('comes out'), !(await inBox(p)));
    },
    async finger(p, m) {
      const moved = await p.swipe('#kit .tool', '.toolbox');
      ok(m('goes in'), (await inBox(p)) == 1);
      ok(m('the page stays still'), moved < 2, moved);
      await p.tap('#box .tool');
      await p.rest();
      ok(m('a tap takes it out'), !(await inBox(p)));
    },
    async keyboard(p, m) {
      await p.focus('#game .tool');
      await p.enter('[data-tool=calendar]');
      await p.focus('#game .tool');
      await p.enter('[data-tool=weather]');
      ok(m('goes in'), (await inBox(p)) == 2);
      await p.enter('.now .go');
      for (let i = 0; i < 60 && !(await p.isVisible('#game .report')); i++) await p.rest(300);
      ok(m('wins'), (await p.n('.report.good')) == 1);
    },
  });

  // Lesson 12: letters go in one of two trays.
  const letter = '.holder .letter';
  const trays = async p => [await p.n('#send .letter'), await p.n('#fix .letter')].join();
  await each('how-do-we-know-it-did-well', {
    async mouse(p, m) {
      await p.drag(letter, '.goal');
      ok(m('outside goes back'), (await trays(p)) == '0,0' && (await p.n(letter)) == 1);
      await p.drag(letter, '#send');
      await p.drag(letter, '#fix');
      ok(m('stays in its tray'), (await trays(p)) == '1,1');
    },
    async finger(p, m) {
      const moved = await p.swipe(letter, '#fix');
      ok(m('stays in its tray'), (await trays(p)) == '0,1');
      ok(m('the page stays still'), moved < 2, moved);
    },
    async keyboard(p, m) {
      await p.focus('#game .letter');
      for (let i = 0; i < 4; i++) {
        await p.enter(letter);
        await p.enter(i % 2 ? '#fix' : '#send');
      }
      ok(m('all in their trays'), (await trays(p)) == '2,2');
      await p.ring('go');
    },
  });

  // Lesson 2 has dials: the browser moves them with the mouse, a finger or the arrow keys.
  const dial = '#dials label:nth-child(1) input',
    points = p => p.textContent('#dials label:nth-child(1) output');
  const pull = async (p, m) => {
    const box = await p.locator('#game ' + dial).boundingBox();
    await (p.touchscreen && m('').includes('finger') ? p.touchscreen.tap : p.mouse.click).call(m('').includes('finger') ? p.touchscreen : p.mouse, box.x + box.width - 4, box.y + box.height / 2);
    ok(m('the dial moves'), (await points(p)) == '+5', await points(p));
  };
  await each('what-is-a-neural-network', {
    mouse: async (p, m) => (await p.locator('#game ' + dial).scrollIntoViewIfNeeded(), await pull(p, m)),
    finger: async (p, m) => (await p.locator('#game ' + dial).scrollIntoViewIfNeeded(), await pull(p, m)),
    async keyboard(p, m) {
      await p.focus('#game .thing');
      await p.reach(dial);
      await p.ring('dial');
      for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight');
      ok(m('the arrows move the dial'), (await points(p)) == '+3', await points(p));
      await p.keyboard.press('ArrowLeft');
      ok(m('and back'), (await points(p)) == '+2');
      await p.enter('.now .go');
      for (let i = 0; i < 60 && !(await p.isVisible('#game .report')); i++) await p.rest(300);
      ok(m('tests'), (await p.n('.report li')) == 4);
      await p.enter('.now .again');
      ok(m('starts again'), (await points(p)) == '0');
    },
  });

  await b.close();
  console.log(n - bad, 'of', n);
  process.exitCode = bad || !n ? 1 : 0;
})();
