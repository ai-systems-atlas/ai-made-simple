// The dynamic games of lessons 1, 2, 3, 4, 9, 10 and 12: win, lose, fix, try again, start over in the middle, no X in a win.
const { chromium } = require('playwright'),
  { SITE, LANG, ONLY: only, PLACE, LESSONS, leftovers, words: t } = require('./where');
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
  const MODES = [
    {},
    { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, colorScheme: 'dark' },
    { reducedMotion: 'reduce', colorScheme: 'dark' },
    { reducedMotion: 'reduce', viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true },
  ];
  for (const [mi, o] of MODES.entries()) {
    const M = LANG + ' ' + ['pc', 'phone', 'still', 'still phone'][mi];
    const open = async L => {
      const x = await b.newContext({ viewport: { width: 1100, height: 950 }, ...o }),
        p = await x.newPage();
      p.L = M + ' ' + L;
      p.on('pageerror', e => ok(p.L + ' error ' + e.message, false));
      p.on('console', m => m.type() == 'error' && ok(p.L + ' console ' + m.text(), false));
      await p.clock.install();
      await p.goto(SITE + `${PLACE}${L}.html`);
      await p.waitForTimeout(80);
      p.R = p.R || '#game ';
      p.tap = s => p.dispatchEvent(p.R + s, 'click');
      p.go = () => p.tap('.now .go');
      p.txt = s => p.textContent(p.R + s);
      p.run = async ms => {
        await p.clock.runFor(ms);
        await p.waitForTimeout(p.L.includes('neural') ? 60 : 8);
      };
      p.ready = async () => {
        for (let i = 0; i < 200; i++) {
          if (
            await p.evaluate(R => {
              const g = document.querySelector(R + '.now .go');
              return !g.hidden && !g.disabled;
            }, p.R)
          )
            return;
          await p.run(300);
        }
        ok(p.L + ' never ready', false);
      };
      p.end = async () => {
        for (let i = 0; i < 200 && !(await p.isVisible(p.R + '.report')); i++) await p.run(300);
        await p.run(100);
        await p.look('end');
        return p.txt('.report');
      };
      p.rows = () =>
        p.$$eval(p.R + '.report li', a =>
          a.map(l => {
            const m = l.querySelector('.mark');
            return m.classList.contains('yes') ? 1 : m.classList.contains('no') ? 0 : null;
          }),
        );
      p.win = async m => {
        const r = await p.rows();
        ok(
          p.L + ' win ' + m,
          (await p.$(p.R + '.report.good')) && !r.includes(0) && !(await p.$(p.R + '.tip')),
          r + (await p.txt('.report')),
        );
        ok(p.L + ' now after win ' + m, t.won.test(await p.txt('.now p span')), await p.txt('.now p span'));
      };
      p.lose = async m => {
        ok(p.L + ' lose ' + m, !(await p.$(p.R + '.report.good')) && !!(await p.$(p.R + '.tip')), await p.txt('.report'));
      };
      p.look = async m => {
        const r = await p.evaluate(R => {
          const g = document
            .querySelector(R)
            .querySelectorAll('.note,.bubble,.now button,.brick,.paper,.thing,.missions li,#exam li,.report,.basket b');
          const v = e => e.offsetWidth && getComputedStyle(e).visibility != 'hidden' && !e.closest('.inside');
          return [
            document.documentElement.scrollWidth - innerWidth,
            ...[...g]
              .filter(v)
              .filter(
                e =>
                  e.scrollWidth > e.clientWidth + 2 ||
                  (e.scrollHeight > e.clientHeight + 2 && !e.matches('.bubble,.small') && !e.closest('.missions')),
              )
              .map(
                e =>
                  e.className +
                  ':' +
                  e.textContent.slice(0, 40) +
                  (e.scrollWidth - e.clientWidth) +
                  '/' +
                  (e.scrollHeight - e.clientHeight),
              ),
          ];
        }, p.R.trim());
        ok(p.L + ' overflow ' + m, r[0] <= 0, r[0]);
        ok(p.L + ' text fits ' + m, r.length == 1, r.slice(1));
        ok(p.L + ' goal ' + m, (await p.txt('.goal')).length > 20);
        const l = await leftovers(p, p.R.trim());
        ok(p.L + ' in English ' + m, !l.length, l);
      };
      p.over = async (m, sig) => {
        ok(p.L + ' start over there ' + m, (await p.isVisible(p.R + '.again')) && (await p.txt('.again')).includes(t.over));
        await p.tap('.again');
        const s = await sig();
        for (let i = 0; i < 25; i++) await p.run(400);
        ok(p.L + ' start over stays ' + m, (await sig()) == s && !(await p.isVisible(p.R + '.report')));
        ok(p.L + ' start over hides ' + m, !(await p.isVisible(p.R + '.again')));
      };
      p.retry = async m => {
        ok(p.L + ' try again ' + m, (await p.txt('.again')).includes(t.again));
        await p.tap('.again');
        await p.run(100);
        ok(p.L + ' reset ' + m, !(await p.isVisible(p.R + '.report')) && !(await p.isVisible(p.R + '.again')));
      };
      await p.look('start');
      return p;
    };
    const run = async (L, f) => {
      if (only && !L.includes(only)) return;
      if (!LESSONS.includes(L)) return mi || console.log('not in', LANG, 'yet:', L);
      const p = await open(L);
      try {
        await f(p);
      } catch (e) {
        ok(p.L + ' ' + e.message, false);
      }
      await p.context().close();
    };

    await run('how-does-a-machine-learn', async p => {
      const w1 = t.learn,
        W = w1.clues,
        part = c => c.split(' ').pop();
      const shelf = () => p.$$eval('#shelf .thing', a => a.map(b => b.getAttribute('aria-label').split(', ')));
      const put = async (i, w, honest = true) => {
        const has = (await shelf())[i].includes(w);
        await p.tap(`#shelf .thing:nth-child(${i + 1})`);
        await p.tap(has == honest ? '#yes' : '#no');
        await p.run(30);
      };
      const ready = async () => w1.ready.test(await p.txt('.now p span'));
      const count = () => p.$$eval('.inside .thing', a => a.length);
      let most = 0;
      for (let r = 0; r < (mi ? 6 : 18); r++) {
        const w = W[r % 6],
          they = w1.they[r % 6];
        ok(
          p.L + ' asks for a rule',
          (await p.$$eval('#rules button', a => a.length)) == 6 &&
            !(await p.isVisible('#shelf')) &&
            !(await p.isVisible('#game .go')),
        );
        await p.tap(`[data-rule="${r % 6}"]`);
        await p.run(30);
        ok(p.L + ' rule stays visible', (await p.txt('#rule')).includes(they));
        await p.look('rule ' + w);
        await put(0, w, false);
        ok(
          p.L + ' wrong basket comes back',
          (await count()) == 0 && (await shelf()).length == 6 && w1.otherBasket.test(await p.txt('.bubble')),
          await p.txt('.bubble'),
        );
        await put(0, w);
        ok(p.L + ' says what it believes', w1.doubts.test(await p.txt('.bubble')), await p.txt('.bubble'));
        ok(p.L + ' six to choose', (await shelf()).length == 6);
        if (r == 1) (await p.over('teaching', count), await put(0, w));
        if (!(await ready())) {
          await put(0, w);
        }
        if (!(await ready())) {
          const bel = w1.idea(await p.txt('.now p span'));
          ok(p.L + ' never believes only the rule and doubts', part(bel) != part(w));
          await p.go();
          if (r == 0) {
            await p.run(2500);
            await p.over('testing', count);
            await put(0, w);
            await put(0, w);
            await p.go();
          }
          const said = await p.end();
          ok(p.L + ' five rows', (await p.rows()).length == 5);
          if (await p.$('#game .report.good')) {
            await p.win('early');
            await p.go();
            await p.run(30);
            continue;
          }
          await p.lose(w);
          ok(p.L + ' says both ideas', w1.both.test(said) && said.includes(they), said);
          await p.go();
          await p.run(30);
          ok(p.L + ' remembers', !(await p.isDisabled('#game .go')));
        }
        // follow the advice
        let k = (await count()) + 2;
        for (let g = 0; g < 12 && !(await ready()); g++) {
          const m = w1.idea(await p.txt('.now p span')),
            l = await shelf(),
            i = l.findIndex(c => c.includes(m) != c.includes(w));
          ok(p.L + ' the shelf has the example it asks for', i >= 0, m + l);
          await put(i, w);
          k++;
          if (r < 3) await p.look('teach');
        }
        most = Math.max(most, k);
        ok(p.L + ' gets there', await ready());
        ok(p.L + ' one dial on', (await p.$$eval('#knobs .on', a => a.length)) == 1);
        await p.go();
        await p.end();
        await p.win(w);
        if (r % 6 == 2) {
          await p.retry(w);
          ok(p.L + ' same rule', (await p.txt('#rule')).includes(they));
          for (let g = 0; g < 25 && !(await ready()); g++) await put(Math.floor(Math.random() * 6), w);
          ok(p.L + ' random picks get there too', await ready());
          await p.go();
          await p.end();
          await p.win('random');
        }
        await p.go();
        await p.run(30);
      }
      console.log(p.L, 'most examples', most);
    });

    await run('what-is-a-neural-network', async p => {
      const set = async v => {
        for (let i = 0; i < 3; i++)
          await p.$eval(
            `#dials label:nth-child(${i + 1}) input`,
            (e, v) => {
              e.value = v;
              e.dispatchEvent(new Event('input', { bubbles: true }));
            },
            v[i],
          );
      };
      const A = { cat: [1, 1, 0], dog: [1, 1, 1], rabbit: [0, 1, 0], owl: [1, 0, 0] };
      const w2 = t.network;
      for (let r = 0; r < 4; r++) {
        const goal = await p.txt('.goal');
        const t = w2.animals.find(([, w]) => w.test(goal))[0];
        await set([5, 5, 5]);
        await p.go();
        await p.run(900);
        if (!r) {
          await p.over('testing', () => p.$eval('#dials output', e => e.textContent));
          await set([5, 5, 5]);
          await p.go();
        }
        await p.end();
        await p.lose(t);
        ok(p.L + ' first mistake', w2.first.test(await p.txt('.report')), await p.txt('.report'));
        let sol;
        for (let a = -5; a < 6; a++)
          for (let b = -5; b < 6; b++)
            for (let c = -5; c < 6; c++)
              if (!sol && Object.entries(A).every(([k, h]) => h[0] * a + h[1] * b + h[2] * c > 3 == (k == t))) sol = [a, b, c];
        ok(p.L + ' solvable ' + t, sol);
        await set(sol);
        await p.tap('[data-animal=cat]');
        for (let i = 0; i < 20 && !w2.tried.test(await p.txt('.bubble')); i++) await p.run(400);
        ok(p.L + ' the sum', w2.tried.test(await p.txt('.bubble')), await p.txt('.bubble'));
        await p.look('tried');
        await p.go();
        await p.end();
        await p.win(t);
        if (r == 1) {
          await p.retry('');
          await set(sol);
          await p.go();
          await p.end();
          await p.win('again');
        }
        await p.go();
        await p.run(50);
      }
    });

    await run('what-is-a-token', async p => {
      const put = async (t, s = true) => {
        await p.fill('#text', t);
        await p.setChecked('#space', s);
        await p.go();
        await p.run(2500);
      };
      const done = () => p.$$eval('.missions .done', a => a.length);
      ok(p.L + ' closed', await p.isDisabled('#game .go'));
      const T = { 'I like jellyfish': 4, ' butterfly': 1, ' hippopotamus': 3, butterfly: 3 };
      for (const [t, c] of Object.entries(T)) ok(p.L + ' tokens ' + t, (await p.evaluate(t => tokens(t).length, t)) == c);
      for (const w of await p.$$eval('[data-idea]', a => a.map(b => b.dataset.idea))) {
        await p.tap(`[data-idea=${w}]`);
        await p.run(2500);
        await p.look(w);
        if (await done()) break;
      }
      ok(p.L + ' first by idea', (await done()) == 1);
      await p.over('mission 2', done);
      await put('cat');
      ok(p.L + ' too short', (await done()) == 0 && /only 3 letters/.test(await p.txt('.bubble')));
      await put('jellyfish');
      ok(p.L + ' two bricks', (await done()) == 0);
      await put('butterfly');
      ok(p.L + ' m1', (await done()) == 1);
      await put('rhinoceros');
      ok(p.L + ' m2', (await done()) == 2);
      await put('chocolat');
      ok(p.L + ' other word no', (await done()) == 2 && /Use “butterfly”/.test(await p.txt('.bubble')));
      await p.fill('#text', 'butterfly');
      await p.uncheck('#space');
      await p.press('#text', 'Enter');
      await p.end();
      await p.win('space');
      ok(p.L + ' why', /took away the space/.test(await p.txt('.report')));
      await put('<b>Ana</b> 🙂');
      ok(p.L + ' escape', !(await p.$('#bricks b b')) && (await p.$('.brick')));
      await p.look('free');
      await p.retry('');
      await put('strawberry');
      await put('supercalifragilistic');
      await p.look('six');
      await put('strawbery');
      await p.end();
      await p.win('letters');
      ok(p.L + ' why2', /changed the letters/.test(await p.txt('.report')));
      await p.retry('2');
      for (const w of ['elephant', 'abracadabra', 'Elephant']) {
        await put(w);
      }
      if (await p.isVisible('#game .report')) await p.win('capital');
      else console.log('note: Elephant with a space is one brick');
    });

    if (LESSONS.includes('how-does-ai-write') && (!only || 'how-does-ai-write'.includes(only))) {
      const p = await open('how-does-ai-write');
      try {
        p.R = '#guess ';
        let wins = 0;
        const pick = async w => {
          await p.tap(`[data-word="${w}"]`);
          await p.run(900);
        };
        const play = async best => {
          let node = await p.evaluate(() => TREE);
          for (let i = 0; i < 6; i++) {
            const k = best ? 0 : node.o.length - 1;
            ok(p.L + ' options shown', (await p.$$eval('#words .note', a => a.length)) == node.o.length);
            await p.look('turn ' + i);
            await pick(node.o[k][0]);
            const w = node.o[k][0];
            node = node.c?.[k];
            if (await p.isVisible('#guess .report')) return p.run(100);
            await p.go();
            await p.run(50);
          }
        };
        await play(true);
        await p.waitForTimeout(600);
        await p.look('end');
        await p.win('favorites');
        ok(
          p.L + ' all yes',
          (await p.rows()).every(r => r === 1),
        );
        await p.retry('');
        await play(false);
        await p.waitForTimeout(600);
        await p.look('end');
        await p.lose('last ones');
        ok(p.L + ' no X for a possible word', !(await p.rows()).includes(0));
        await p.tap('.again');
        await p.run(50);
        await pick(await p.evaluate(() => TREE.o[1][0]));
        await p.over('', () => p.txt('#sentence'));
        p.R = '#dial ';
        const H = v =>
          p.$eval(
            '#heat',
            (e, v) => {
              e.value = v;
              e.dispatchEvent(new Event('input', { bubbles: true }));
            },
            v,
          );
        const W = async () => {
          await p.go();
          await p.ready();
        };
        const done = () => p.$$eval('#dial .missions .done', a => a.length);
        await W();
        ok(p.L + ' one is not enough', (await done()) == 0);
        await W();
        ok(p.L + ' same', (await done()) == 1);
        await H(2);
        await p.go();
        await p.run(700);
        await p.over('writing', () => p.txt('#ending'));
        await W();
        await W();
        await H(1);
        await W();
        await H(2);
        await W();
        for (let i = 0; i < 4 && (await done()) < 2; i++) await W();
        ok(p.L + ' different', (await done()) == 2);
        ok(p.L + ' no nonsense button at medium', !(await p.isVisible('#dial .more')));
        for (const v of [3, 4])
          for (let i = 0; i < 5; i++) {
            await H(v);
            await W();
            await p.look('heat ' + v);
          }
        await p.tap('.more');
        await p.end();
        await p.win('dial');
        await W();
        ok(p.L + ' free play', await p.isEnabled('#dial .go'));
        await p.retry('dial');
      } catch (e) {
        ok(p.L + ' ' + e.message, false);
      }
      await p.context().close();
    }

    await run('what-is-rag', async p => {
      const RIGHT = /this year|Library rules|library card|^The market|Horses at/;
      const page = async good => {
        const l = await p.$$eval('#pages .page', a => a.map(b => [b.dataset.page, b.textContent]));
        const x = good === 'none' ? ['none'] : l.find(([k, t]) => k != 'none' && RIGHT.test(t) == good);
        await p.tap(`#pages [data-page="${x[0]}"]`);
        await p.ready();
        await p.look('page');
      };
      const seen = new Set();
      await p.tap('.page');
      await p.run(500);
      await p.over('reading', () => p.$$eval('#pages .page', a => a.length));
      for (let r = 0; r < 4; r++) {
        for (let i = 0; i < 3; i++) {
          seen.add((await p.txt('#question')).slice(16));
          await page(r == 0 ? false : r == 1 ? (i == 1 ? 'none' : true) : true);
          if (r == 0) {
            await page(true);
            await page(false);
          }
          ok(p.L + ' sure', /I’m sure/.test(await p.txt('.bubble')));
          await p.go();
          await p.run(50);
        }
        await p.end();
        const rows = await p.rows();
        if (r < 2) {
          await p.lose('r' + r);
          ok(p.L + ' right rows', rows.join() == (r ? '1,0,1' : '0,0,0'), rows);
          await p.go();
          await p.run(50);
          ok(p.L + ' warns', (await p.$$eval('.tried', a => a.length)) == 1);
          for (let i = 0; i < (r ? 1 : 3); i++) {
            await page(true);
            await p.go();
            await p.run(50);
          }
          await p.end();
        }
        await p.win('r' + r);
        if (r == 3) {
          const q = await p.txt('#exam');
          await p.retry('');
          ok(p.L + ' same questions', (await p.txt('#exam li span')) == q.split('?')[0] + '?');
        } else {
          await p.go();
          await p.run(50);
        }
      }
      ok(p.L + ' six questions', seen.size == 6, [...seen]);
    });

    await run('what-is-an-agent', async p => {
      const T = ['calendar', 'weather', 'trains', 'mail', 'card', 'calculator'],
        NEED = [
          ['calendar', 'weather'],
          ['trains', 'mail'],
          ['trains', 'calculator'],
        ];
      const pack = async l => {
        for (const k of T) {
          const inside = !!(await p.$(`#box [data-tool=${k}]`));
          if (inside != l.includes(k)) {
            await p.tap(`[data-tool=${k}]`);
            await p.run(20);
          }
        }
      };
      const asks = async v => {
        if ((await p.isChecked('#asks')) != v) await p.evaluate(() => asks.click());
      };
      const trip = async (yes = true) => {
        await p.go();
        for (let i = 0; i < 200 && !(await p.isVisible('#game .report')); i++) {
          await p.run(300);
          if (await p.isVisible('#game .more')) {
            await p.look('asks');
            await p.tap(yes ? '.go' : '.more');
            await p.run(20);
            trip.asked = (trip.asked || 0) + 1;
          }
        }
        await p.look('end');
        return p.txt('.report');
      };
      ok(p.L + ' closed', await p.isDisabled('#game .go'));
      for (let m = 0; m < 3; m++) {
        ok(p.L + ' mission', (await p.txt('.goal')).includes(`Mission ${m + 1} of 3`));
        for (let bits = 1; bits < 64; bits++) {
          if (mi && bits % 5) continue;
          for (const a of [true, false]) {
            const box = T.filter((_, i) => (bits >> i) & 1);
            await pack(box);
            await asks(a);
            trip.asked = 0;
            const t = await trip();
            const need = NEED[m],
              miss = need.find(k => !box.includes(k)),
              extra = box.filter(k => !need.includes(k)),
              card = box.includes('card'),
              reach = need.filter(k => k != 'calendar')[0],
              paid = card && !need.slice(0, need.indexOf(reach) + 1).some(k => !box.includes(k)),
              mail = m == 1 && !miss;
            const id = `${p.L} ${m} ${box} ${a} `;
            const win = !miss && !extra.length && (m != 1 || a);
            ok(id + 'win', !!(await p.$('.report.good')) == win, t);
            const r = await p.rows();
            ok(id + 'marks', win ? !r.includes(0) : r.includes(0));
            ok(id + 'stuck', /is stuck/.test(t) == !!miss);
            ok(id + 'bought', /It bought/.test(t) == (paid && !a), t);
            ok(id + 'asked', trip.asked == (a ? +mail + +paid : 0), trip.asked);
            ok(id + 'Emma', /went to Emma/.test(t) == (mail && !a));
            ok(id + 'spare', r.filter(x => x === 0).length == extra.length + (miss ? 1 : 0) + (mail && !a ? 1 : 0), r);
          }
        }
        if (m == 1) {
          await pack(['trains', 'mail']);
          await asks(true);
          ok(p.L + ' says Emma', /you said Emma/.test(await trip(false)));
          await pack(['trains', 'mail', 'card']);
          await trip(false);
          ok(p.L + ' says yes', /You said yes/.test(await p.txt('.report')));
        }
        await p.retry('');
        await pack(NEED[m]);
        if (m == 1) await asks(true);
        await p.go();
        await p.run(2500);
        await p.over('walking', () => p.$$eval('#kit .tool', a => a.length));
        await pack(NEED[m]);
        if (m == 1) {
          await asks(true);
          await p.go();
          await p.ready();
          await p.over('asking', () => p.$$eval('#kit .tool', a => a.length));
          await pack(NEED[m]);
          await asks(true);
        }
        await trip();
        await p.win('m' + m);
        await p.go();
        await p.run(50);
      }
      ok(p.L + ' back to 1', (await p.txt('.goal')).includes('Mission 1 of 3'));
    });

    await run('how-do-we-know-it-did-well', async p => {
      const good = t => /Saturday/.test(t) && /at 10|, 10/.test(t) && /water/.test(t);
      for (let r = 0; r < (mi ? 4 : 8); r++) {
        const all = [];
        for (let i = 0; i < 4; i++) {
          const t = await p.txt('.holder .letter span'),
            g = good(t);
          all.push(g);
          await p.look('letter');
          await p.tap('.holder .letter');
          await p.tap((r % 4 == 0 ? true : r % 4 == 1 ? false : r % 4 == 2 ? g : !g) ? '#send' : '#fix');
          await p.run(50);
          if (r == 0 && i == 1 && !p.once) {
            p.once = 1;
            await p.over('feeling', () => p.$$eval('.inside .letter', a => a.length));
            all.length = 0;
            i = -1;
          }
        }
        const N = all.filter(Boolean).length;
        ok(p.L + ' mix', N >= 1 && N <= 2, N);
        await p.go();
        await p.ready();
        await p.look('sam');
        const now = await p.txt('.now p span'),
          sentBad = r % 4 == 0 || r % 4 == 3 ? 4 - N : 0;
        ok(
          p.L + ' trouble',
          sentBad ? now.includes(sentBad > 1 ? sentBad + ' letters' : 'One letter') : /No trouble/.test(now),
          now,
        );
        await p.go();
        await p.run(50);
        for (let i = 0; i < 4; i++) {
          const t = await p.txt('.holder .letter span'),
            c = [/Saturday/.test(t), /at 10|, 10/.test(t), /water/.test(t)];
          await p.look('list');
          for (let k = 0; k < 3; k++) {
            const s = v => `[data-check="${k}"][data-is="${+v}"]`;
            await p.tap(s(!c[k]));
            ok(p.L + ' look again', /^Look again/.test(await p.txt('.bubble')) && !(await p.$('.stamped' + s(!c[k]))));
            await p.tap(s(c[k]));
          }
          await p.run(1300);
          await p.run(1300);
        }
        const t = await p.end();
        await p.win('r' + r);
        const rows = await p.rows(),
          felt = all.map(g => (r % 4 == 0 ? true : r % 4 == 1 ? false : r % 4 == 2 ? g : !g));
        ok(p.L + ' rows', rows.join() == all.map((g, i) => (g == felt[i] ? 1 : null)).join(), rows);
        ok(p.L + ' title', r % 4 == 2 ? /Perfect/.test(t) : t.includes(`changed ${rows.filter(x => x === null).length} of 4`), t);
        ok(p.L + ' trays', (await p.$$eval('#send .letter', a => a.length)) == N);
        await p.retry('');
      }
    });
  }
  await b.close();
  console.log(n - bad, 'of', n);
  process.exitCode = bad || !n ? 1 : 0;
})();
