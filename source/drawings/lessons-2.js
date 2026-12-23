// Drawings of lessons 2, 3, 5 and 6. setSeed picks how the crayon lines shake: see generate.js.
const K = require('./scene');
const { perLang, own, byLang } = require('../text/languages');
const { setSeed, s, L, rr, el, at, g, star, T, W, C, box, tag, tagW, say, yes, no, arrow, lesson, strip, dog, photo, cat, save } =
  K;
setSeed(232);
const pale = x => x.replace(/var\(--(red|blue|yellow|green)\)/g, 'var(--pale)');
const bulb = at(
  268,
  112,
  1,
  s('M-16 -20C-16 -46 20 -46 20 -20C20 -8 10 -4 10 6H-6C-6 -4 -16 -8 -16 -20Z', 'yellow', { gap: 3 }),
  L('M-5 13H9M-3 20H7', { w: 3 }),
);
const brick = (x, y, t, c, z = 44) => {
  const w = W(t, z) + 56;
  return (
    s(rr(x + 16, y - 14, 26, 18, 4), c, { gap: 4 }) +
    s(rr(x + w - 42, y - 14, 26, 18, 4), c, { gap: 4 }) +
    s(rr(x, y, w, 86, 6), c, { gap: 7, fw: 3.4 }) +
    `<rect x="${x + 13}" y="${y + 14}" width="${w - 26}" height="58" rx="12" fill="var(--sheet)"/>` +
    T(x + w / 2, y + 58, t, z, { a: 0.5 })
  );
};
const brickW = (t, z = 44) => W(t, z) + 56;
const wall = (x, y, a) =>
  a
    .map(([t, c]) => {
      const o = brick(x, y, t, c);
      x += brickW(t) + 6;
      return o;
    })
    .join('');
const num = (x, y, t, n) => T(x + brickW(t) / 2, y, n, 40, { a: 0.5 });
// The words of the token lesson. The pieces and numbers are the real ones of GPT-2, so each language needs its own words.
// site/tokenizer.test.js checks them with the tokenizer of the game.
const TOKENS = require('./tokens');
const bricks = (word, colors) => word.map((t, i) => [own(t), colors[i]]);
const heldBrick = perLang(() => at(238, 86, 0.42, brick(0, 0, own(byLang(TOKENS).sentence.at(-1)), 'blue')));
module.exports = {
  'what-is-a-neural-network'() {
    const Y = [92, 204, 316],
      cx = [690, 860, 1040],
      pic = at(530, 204, 2.5, cat(0, 0, 1));
    const mark = [
      [L('M-14 14L14 -14', { w: 5 }), L('M-14 -14L14 14', { w: 5 }), L('M-18 0H18', { w: 5 })],
      [L('M-16 14L0 -16L16 14', { w: 5 }), L('M-18 -10H18M-18 2H18M-18 14H18', { w: 4 }), `<circle r="9" fill="var(--ink)"/>`],
    ];
    const node = (c, i, hot) =>
      `<circle cx="${cx[c]}" cy="${c == 2 ? 204 : Y[i]}" r="${c == 2 ? 54 : 42}" fill="var(--${hot ? 'hot' : 'sheet'})" stroke="var(--ink)" stroke-width="3.5"/>` +
      (c < 2 ? at(cx[c], Y[i], 1, mark[c][i]) : T(1040, 218, 'cat?', 40 * Math.min(1, 86 / W('cat?', 40)), { a: 0.5 }));
    const net = (hot, wide) => {
      let o = '';
      for (const a of [0, 1, 2])
        for (const b of [0, 1, 2])
          o += `<path d="M${cx[0] + 42} ${Y[a]}L${cx[1] - 42} ${Y[b]}" stroke="var(--${wide && (a + b) % 2 ? 'red' : 'ink'})" stroke-width="${wide && (a + b) % 2 ? 8 : hot == 1 ? 5 : 2.5}"/>`;
      for (const a of [0, 1, 2])
        o += `<path d="M${cx[1] + 42} ${Y[a]}L${cx[2] - 50} 204" stroke="var(--${wide && a != 1 ? 'red' : 'ink'})" stroke-width="${wide && a != 1 ? 8 : hot == 2 ? 6 : 2.5}"/>`;
      for (const c of [0, 1]) for (const i of [0, 1, 2]) o += node(c, i, hot == c);
      return (
        o +
        node(2, 0, hot == 2) +
        T(cx[0], 412, 'lines', 40, { a: 0.5 }) +
        T(cx[1], 412, 'parts', 40, { a: 0.5 }) +
        T(cx[2], 412, 'answer', 40, { a: 0.5 })
      );
    };
    lesson(
      'what-is-a-neural-network',
      'A cat drawing passes through a small team. The first row finds lines, the second row finds parts, and the last helper gives the answer: cat.',
      bulb,
      [
        ['A drawing arrives.', pic + net()],
        ['The first row only sees lines.', pic + net(0)],
        ['The next row joins them into parts.', pic + net(1)],
        ['The last one adds up the clues.', pic + net(2)],
        ['Together they say: cat!', pic + net(2) + say(960, 60, 'Cat!', 'ok', 44)],
        ['Wrong? Some links get stronger.', pic + net(-1, 1)],
      ],
      { key: 3 },
    );
    const trio = (c, l) =>
      [0, 1, 2]
        .map(
          i =>
            at(
              120 + i * 173,
              190,
              1.35,
              `<circle r="42" fill="var(--sheet)" stroke="var(--ink)" stroke-width="2.6"/>` + mark[c][i],
            ) + (l ? T(120 + i * 173, 296, l[i], 40, { a: 0.5 }) : ''),
        )
        .join('');
    strip(
      'what-is-a-neural-network',
      'A cat drawing passes through a team of helpers: lines, then parts, then the answer, cat.',
      bulb,
      [
        ['A drawing arrives.', at(293, 205, 2.9, cat(0, 0, 1)) + T(300, 430, 'Who is it?', 48)],
        ['First helpers: lines.', trio(0) + T(300, 410, '"I see', 46) + T(300, 464, 'a line!"', 46)],
        [
          'Next helpers: parts.',
          trio(1, ['ear', 'whiskers', 'eye']) + T(300, 410, '"The lines', 46) + T(300, 464, 'make an ear!"', 46),
        ],
        [
          'The last one adds them up.',
          T(293, 190, 'ear + whiskers + eye', 52, { a: 0.5 }) + arrow(293, 216, 293, 290) + say(275, 345, 'Cat!', 'ok', 56),
        ],
      ],
    );
    const row = (y, n, v, a, b) =>
      T(60, y, n, 46) + T(560, y, v, 46, { a: 0.5 }) + (a ? yes : no)(790, y - 14, 1.1) + (b ? yes : no)(1040, y - 14, 1.1);
    setSeed(700);
    save(
      'one-helper',
      1200,
      440,
      'One helper adds clues: pointed ears plus 2, whiskers plus 2, barks minus 5. Animal A has ears and whiskers and does not bark. Animal B has all three.',
      'sun',
      T(60, 86, 'Clue', 46, { f: C }) +
        T(560, 86, 'Points', 46, { f: C, a: 0.5 }) +
        T(790, 86, 'Animal A', 46, { f: C, a: 0.5 }) +
        T(1040, 86, 'Animal B', 46, { f: C, a: 0.5 }) +
        L('M60 112H1140', { w: 3 }) +
        row(180, 'pointed ears', '+2', 1, 1) +
        row(260, 'whiskers', '+2', 1, 1) +
        row(340, 'barks', '-5', 0, 1) +
        T(60, 410, 'It says "cat" when the total is more than 3.', 42),
    );
  },
  'what-is-a-token'() {
    const { word, sentence, ids, build, guess } = byLang(TOKENS),
      Se = bricks(sentence, ['green', 'yellow', 'red', 'blue']),
      J = Se.slice(2);
    const nums = y => {
      let x = 430;
      return Se.map(([t], i) => {
        const o = num(x, y, t, ids[i]);
        x += brickW(t) + 6;
        return o;
      }).join('');
    };
    let x = 430;
    const holes = ids
      .map(n => {
        const w = tagW(n, 46),
          o = tag(x, 190, n, 'sheet', 46);
        x += w + 14;
        return o;
      })
      .join('');
    lesson(
      'what-is-a-token',
      'The word jellyfish is split into two bricks, jelly and fish. Every brick has a number, and the same bricks build other words.',
      heldBrick(),
      [
        ['You write a word.', tag(430, 150, own(word), 'sheet', 70)],
        ['The machine splits it into pieces.', wall(430, 160, J)],
        ['Common words stay in one piece.', wall(430, 160, Se)],
        ['Every piece has a number.', wall(430, 160, Se) + nums(310)],
        ['The machine only sees the numbers.', holes],
        [
          'The same pieces build new words.',
          wall(430, 60, bricks(build[0], ['green', 'blue'])) +
            wall(800, 60, bricks(build[1], ['yellow', 'blue'])) +
            wall(430, 220, bricks(build[2], ['red', 'green'])) +
            wall(800, 220, bricks(build[3], ['red', 'yellow'])),
        ],
      ],
      { key: 3 },
    );
    const mid = a => 293 - a.reduce((q, [t]) => q + brickW(t) + 6, -6) / 2;
    strip(
      'what-is-a-token',
      'The word jellyfish is split into two bricks with numbers, and the bricks build other words.',
      heldBrick(),
      [
        ['You write a word.', at(293, 160, 1, tag(-tagW(own(word), 70) / 2, 0, own(word), 'sheet', 70))],
        ['It is split into pieces.', wall(mid(J), 170, J)],
        [
          'Each piece has a number.',
          wall(mid(J), 140, J) +
            (() => {
              let x = mid(J);
              return J.map(([t], i) => {
                const o = num(x, 274, t, ids[i + 2]);
                x += brickW(t) + 6;
                return o;
              }).join('');
            })() +
            T(290, 400, 'AI only sees', 44) +
            T(290, 454, 'the numbers.', 44),
        ],
        [
          'Pieces build new words.',
          wall(60, 120, bricks(build[0], ['green', 'blue'])) + wall(282, 240, bricks(build[2], ['red', 'green'])),
        ],
      ],
    );
    save(
      'guess-the-pieces',
      1200,
      330,
      'How many pieces? cat, butterfly, snowman, hippopotamus.',
      'sun',
      T(60, 90, 'How many pieces?', 50, { f: C }) +
        (() => {
          let x = 60;
          return guess
            .map(pieces => {
              const w = own(pieces.join(''));
              const o = tag(x, 160, w, 'sheet', 50);
              x += tagW(w, 50) + 28;
              return o;
            })
            .join('');
        })(),
    );
    setSeed(946);
    save(
      'the-pieces',
      1200,
      500,
      'cat is 1 piece, butterfly is 1 piece, snowman is 2 pieces: snow and man, hippopotamus is 3 pieces: hipp, opot and amus.',
      'sun',
      [
        [bricks(guess[0], ['red']), 1, 60, 50],
        [bricks(guess[1], ['blue']), 1, 620, 50],
        [bricks(guess[2], ['green', 'yellow']), 2, 60, 200],
        [bricks(guess[3], ['red', 'blue', 'green']), 3, 60, 350],
      ]
        .map(
          ([w, n, x, y]) => wall(x, y + 14, w) + T(x + w.reduce((a, q) => a + brickW(q[0]) + 6, 0) + 24, y + 78, n, 64, { f: C }),
        )
        .join(''),
    );
  },
  'what-is-an-embedding'() {
    const P = {
      cat: [-0.47, 0.14],
      dog: [-0.26, 0.12],
      kitten: [-0.4, -0.16],
      puppy: [-0.23, -0.09],
      rabbit: [-0.27, -0.38],
      car: [0.09, 0.45],
      truck: [0.21, 0.26],
      bus: [0.4, 0.32],
      pizza: [0.17, -0.25],
      bread: [0.39, -0.37],
      cheese: [0.1, -0.46],
      banana: [0.44, -0.09],
    };
    const XY = ([a, b]) => [800 + a * 640, 232 - b * 350];
    const map =
      box(430, 36, 735, 390, 'sheet', 18) + L('M675 38V424M920 38V424M432 166H1163M432 296H1163', { w: 1.6, ink: 'faint' });
    const w = (n, c = 'sheet') => {
      const [x, y] = XY(P[n]),
        z = 36,
        q = tagW(n, z);
      return box(x - q / 2, y - 26, q, 52, c) + T(x, y + 12, n, z, { a: 0.5 });
    };
    const pets = ['cat', 'dog'],
      mach = ['car', 'truck', 'bus'],
      food = ['pizza', 'bread', 'cheese', 'banana'],
      all = [...pets, ...mach, ...food];
    const f = (a, h = [], c = 'hot') => map + a.map(n => w(n, h.includes(n) ? c : 'sheet')).join('');
    const hold = at(
      268,
      112,
      0.62,
      s('M-40 -34L-14 -42L14 -34L40 -42V34L14 42L-14 34L-40 42Z', 'green', { gap: 6 }),
      L('M-14 -42V34M14 -34V42', { w: 2.4 }),
      s(el(0, -4, 9), 'red', { gap: 3 }),
    );
    lesson(
      'what-is-an-embedding',
      'A map of words. Cat and dog are close together, vehicles are in another corner, and food is in a third one. Puppy lands next to dog.',
      hold,
      [
        ['Every word gets a place on a map.', f(['cat'], ['cat'])],
        ['Dog lives next to cat.', f(pets, ['dog'])],
        ['Vehicles live in another corner.', f([...pets, ...mach], mach)],
        ['Food has its own corner too.', f(all, food)],
        ['Puppy? It lands next to dog.', f([...all, 'puppy'], ['puppy'], 'ok')],
        [
          'An address is a list of numbers.',
          tag(430, 80, 'cat', 'hot', 60) +
            T(570, 148, 'lives at', 50) +
            tag(430, 220, '0.010, 0.037, 0.164, -0.219 ...', 'sheet', 50) +
            T(430, 370, 'and 764 numbers more', 46),
        ],
      ],
      { key: 4 },
    );
    const mini = box(34, 100, 518, 208, 'sheet', 14) + L('M207 102V306M380 102V306M36 204H550', { w: 1.6, ink: 'faint' }),
      q = (x, y, n, c = 'sheet') => {
        const v = tagW(n, 38);
        return box(x - v / 2, y - 26, v, 52, c) + T(x, y + 13, n, 38, { a: 0.5 });
      };
    const arr2 = (x1, x2, y, c) => arrow((x1 + x2) / 2, y, x1, y, c, 5) + arrow((x1 + x2) / 2, y, x2, y, c, 5);
    strip(
      'what-is-an-embedding',
      'A map where cat, dog and puppy are close, and car and truck are far. Each place is a list of numbers.',
      hold,
      [
        ['A word gets a place.', mini + q(110, 170, 'cat', 'hot')],
        [
          'Similar words live close.',
          mini +
            q(100, 150, 'cat') +
            q(Math.max(200, 104 + (tagW('cat', 38) + tagW('dog', 38)) / 2), 190, 'dog', 'hot') +
            q(118, 262, 'puppy', 'hot') +
            q(420, 160, 'car') +
            q(480, 236, 'truck'),
        ],
        [
          'The address is numbers.',
          tag(34, 110, 'cat', 'hot', 50) + T(Math.max(150, 46 + tagW('cat', 50)), 164, 'lives at', 46) + tag(34, 212, '0.010, 0.037, 0.164 ...', 'sheet', 46),
        ],
        [
          'So it can measure.',
          q(80, 140, 'cat') +
            arr2(125, 205, 140, 'green') +
            q(252, 140, 'dog') +
            T(320, 154, 'close', 44) +
            q(80, 232, 'cat') +
            arr2(125, 395, 232, 'red') +
            q(436, 232, 'car') +
            T(500, 246, 'far', 44),
        ],
      ],
    );
    const bar = (y, n, p, c) =>
      T(60, y + 44, n, 48) +
      s(rr(260, y, p * 1200, 58, 8), c, { gap: 7, fw: 4.4, w: 3.6 }) +
      T(260 + p * 1200 + 20, y + 44, p.toFixed(2), 46);
    setSeed(541);
    save(
      'near-happy',
      1200,
      400,
      'How close each word is to happy: sad 0.55, smile 0.45, puppy 0.33, cake 0.31.',
      'sun',
      T(60, 76, 'How close to "happy"?', 48, { f: C }) +
        bar(110, 'sad', 0.55, 'red') +
        bar(180, 'smile', 0.449, 'yellow') +
        bar(250, 'puppy', 0.33499, 'yellow') +
        bar(320, 'cake', 0.309, 'yellow'),
    );
  },
  'what-does-a-transformer-do'() {
    // "It" has no twin in Spanish, so that sentence asks who is tired. In English the 83% is real, in Spanish it is an example.
    // `asks` is the word that looks back, `second` the first word of the second row, and `links` what the other words look at.
    const { ws, asks, second, links } = byLang({
      en: {
        ws: ['The', 'cat', 'slept', 'all', 'day', 'because', 'it', 'was', 'tired'],
        asks: 6,
        second: 5,
        links: [[2, 1, 90], [4, 3, 70], [4, 2, 120], [1, 0, 60], [8, 7, 55], [8, 6, 95], [6, 5, 70]],
      },
      es: {
        ws: ['El', 'gato', 'durmió', 'todo', 'el', 'día', 'porque', 'estaba', 'cansado'],
        asks: 8,
        second: 6,
        links: [[2, 1, 90], [5, 4, 60], [5, 2, 120], [1, 0, 60], [8, 7, 55], [8, 6, 95]],
      },
    });
    const pos = [];
    let x = 430,
      y = 190;
    ws.forEach((w, i) => {
      const q = tagW(own(w), 44);
      if (i == second) {
        x = 430;
        y = 340;
      }
      pos.push([x, y, q]);
      x += q + 18;
    });
    const cards = (h = {}) =>
      ws.map((w, i) => (h.only && i > h.only ? '' : tag(pos[i][0], pos[i][1], own(w), h[i] || 'sheet', 44))).join('');
    const mid = i => pos[i][0] + pos[i][2] / 2;
    const look = (i, w, c = 'red') =>
      `<path d="M${mid(asks)} ${pos[asks][1] - 4}C${mid(asks)} 285 ${mid(i)} 300 ${mid(i)} ${pos[i][1] + 72}" fill="none" stroke="var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
    const before = ws.map((_, i) => i).slice(0, second);
    const back = ws
      .map((_, i) => i)
      .slice(second, asks)
      .map(
        i =>
          `<path d="M${mid(asks) - 10} ${pos[asks][1] - 4}C${mid(asks) - 20} 318 ${mid(i)} 318 ${mid(i)} ${pos[i][1] - 4}" fill="none" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>`,
      )
      .join('');
    const glass = at(268, 108, 0.9, L('M10 10L30 34', { w: 8 }), s(el(-4, -6, 21), '', { w: 4 }));
    const arcs = (a, b, h) =>
      `<path d="M${mid(a)} ${pos[a][1] - 4}C${mid(a)} ${pos[a][1] - h} ${mid(b)} ${pos[b][1] - h} ${mid(b)} ${pos[b][1] - 4}" fill="none" stroke="var(--red)" stroke-width="4"/>`;
    lesson(
      'what-does-a-transformer-do',
      'In the sentence The cat slept all day because it was tired, the word it looks at the words before it, and mostly at cat.',
      glass,
      [
        ['Every word sits in a class.', cards()],
        ['"It" asks: who am I?', cards({ [asks]: 'hot', only: asks }) + say(840, 40, 'Who am I?', 'sheet', 44)],
        ['It looks at the words before.', before.map(i => look(i, 3)).join('') + back + cards({ [asks]: 'hot', only: asks })],
        [
          'One word matters most: cat.',
          look(1, 14) +
            look(0, 4) +
            look(2, 3) +
            cards({ [asks]: 'hot', 1: 'hot', only: asks }) +
            T(mid(1), 160, '83%', 50, { f: C, a: 0.5 }),
        ],
        [
          'Now "it" knows about the cat.',
          cards({ [asks]: 'ok', 1: 'ok', only: asks }) + at(mid(1), 120, 1.5, cat(0, 0, 1)) + at(mid(asks), 452 - 150, 0.9, cat(0, 0, 1)),
        ],
        [
          'Every word does this, many times.',
          links.map(l => arcs(...l)).join('') + cards(),
        ],
      ],
      { key: 3 },
    );
    const sp = [];
    {
      let a = 34,
        b = 110;
      ws.forEach((w, i) => {
        const v = W(own(w), 40) + 22;
        if (i == second) {
          a = 70;
          b = 236;
        }
        sp.push([a, b, v]);
        a += v + 9;
      });
    }
    const sc = (h = {}) =>
        ws
          .map(
            (w, i) =>
              box(sp[i][0], sp[i][1], sp[i][2], 60, h[i] || 'sheet', 10) +
              T(sp[i][0] + sp[i][2] / 2, sp[i][1] + 43, own(w), 40, { a: 0.5 }),
          )
          .join(''),
      sm = i => sp[i][0] + sp[i][2] / 2;
    const sl = (i, w) =>
      `<path d="M${sm(asks)} 236C${sm(asks)} 200 ${sm(i)} 205 ${sm(i)} 170" fill="none" stroke="var(--red)" stroke-width="${w}" stroke-linecap="round"/>`;
    strip(
      'what-does-a-transformer-do',
      'In The cat slept all day because it was tired, the word it looks at the words before it, mostly at cat.',
      glass,
      [
        ['"It" needs help.', sc({ [asks]: 'hot' }) + say(275, 365, 'Who is "it"?', 'sheet', 44)],
        ['It looks at the others.', before.map(i => sl(i, 3)).join('') + sc({ [asks]: 'hot' })],
        [
          'One word matters most.',
          sl(1, 12) + sl(0, 3) + sl(2, 3) + sc({ [asks]: 'hot', 1: 'hot' }) + T(300, 420, 'cat: 83%', 56, { f: C }),
        ],
        ['Now it knows.', sc({ [asks]: 'ok', 1: 'ok' }) + at(410, 430, 1.9, cat(0, 0, 1))],
      ],
    );
    save(
      'who-is-it',
      1200,
      330,
      'The bear did not fit in the tent because it was too big. The bear did not fit in the tent because it was too small.',
      'sun',
      T(60, 86, 'Who is "it"?', 50, { f: C }) +
        T(60, 176, '1.  The bear did not fit in the tent because it was too big.', 45) +
        T(60, 262, '2.  The bear did not fit in the tent because it was too small.', 45),
    );
  },
};
