// Drawings of lessons 1 and 4. setSeed picks how the crayon lines shake: see generate.js.
const K = require('./scene');
const { own, byLang } = require('../text/languages');
const {
  setSeed,
  s,
  L,
  rr,
  el,
  at,
  g,
  star,
  T,
  W,
  C,
  box,
  tag,
  say,
  yes,
  no,
  arrow,
  lesson,
  strip,
  dog,
  photo,
  cat,
  save,
  pencil,
} = K;
const dials = (a, hot) =>
  T(430, 408, 'its dials', 38) +
  a
    .map((q, i) => {
      const x = 640 + i * 110,
        r = (q * Math.PI) / 180;
      return (
        `<circle cx="${x}" cy="394" r="38" fill="var(--${hot ? 'hot' : 'sheet'})" stroke="var(--ink)" stroke-width="3.5"/>` +
        L(`M${x} 394L${(x + 28 * Math.sin(r)).toFixed(1)} ${(394 - 28 * Math.cos(r)).toFixed(1)}`, { w: 6, ink: 'red' })
      );
    })
    .join('');
const blip = (x, y, z, c, tail, shape) =>
  at(
    x,
    y,
    z,
    tail ? L('M24 14C44 10 50 -8 38 -14C28 -18 24 -4 34 -2', { w: 4 }) : '',
    s(shape == 'b' ? rr(-28, -26, 54, 52, 10) : shape == 't' ? 'M0 -32L32 26H-32Z' : el(0, 0, 29), c, { gap: 4 }),
    `<circle cx="-9" cy="2" r="4" fill="var(--ink)"/><circle cx="9" cy="2" r="4" fill="var(--ink)"/>`,
  );
module.exports = {
  'how-does-a-machine-learn'() {
    const c1 = photo(530, 180, 2.5, cat(0, 0, 1), 'blue', -3),
      d1 = photo(530, 180, 2.5, dog(0, 0, 1), 'green', 3),
      new1 = photo(530, 180, 2.5, cat(0, 0, 1, 'green'), 'yellow', 4);
    lesson(
      'how-does-a-machine-learn',
      'A robot learns to recognize cats: it guesses, gets corrected, turns its dials and tries again.',
      at(268, 114, 0.62, photo(0, 0, 1, cat(0, 0, 1), 'blue', 6)),
      [
        ['You show it a photo.', c1 + dials([-60, 20, -20])],
        ['It guesses.', c1 + say(700, 110, 'Dog?') + dials([-60, 20, -20])],
        ['Wrong. Its dials turn a little.', c1 + say(700, 110, 'Dog?') + no(Math.max(925, 818 + W('Dog?')), 150, 1.5) + dials([-35, 5, 10], 1)],
        [
          'It tries again with many photos.',
          photo(500, 170, 1.7, dog(0, 0, 1), 'green', -8) +
            photo(640, 190, 1.7, cat(0, 0, 1, 'yellow'), 'red', 5) +
            photo(780, 170, 1.7, cat(0, 0, 1), 'blue', -4) +
            photo(920, 190, 1.7, dog(0, 0, 1, 'blue'), 'yellow', 7) +
            photo(1060, 170, 1.7, cat(0, 0, 1, 'blue'), 'green', -6) +
            dials([5, -30, 45], 1),
        ],
        ['Then, a cat it has never seen.', new1 + dials([30, -50, 70])],
        ['It found the pattern!', new1 + say(700, 110, 'Cat!', 'ok') + yes(925, 150, 1.4) + dials([30, -50, 70])],
      ],
      { key: 2 },
    );
    const kn = (a, hot) =>
      a
        .map((q, i) =>
          at(
            320 + i * 92,
            455,
            1,
            `<circle r="37" fill="var(--${hot ? 'hot' : 'sheet'})" stroke="var(--ink)" stroke-width="3.5"/>`,
            L(`M0 0L${(27 * Math.sin((q * Math.PI) / 180)).toFixed(1)} ${(-27 * Math.cos((q * Math.PI) / 180)).toFixed(1)}`, {
              w: 6,
              ink: 'red',
            }),
          ),
        )
        .join('');
    const ph = (w, bg, a) => photo(293, 206, 2.2, w, bg, a);
    strip(
      'how-does-a-machine-learn',
      'A robot sees a cat photo, guesses dog, is corrected, and after many photos says cat.',
      at(268, 114, 0.62, photo(0, 0, 1, cat(0, 0, 1), 'blue', 6)),
      [
        ['You show it a photo.', ph(cat(0, 0, 1), 'blue', -3) + kn([-60, 20, -20])],
        ['It guesses.', ph(cat(0, 0, 1), 'blue', -3) + say(275, 345, 'Dog?')],
        ['Wrong. Its dials turn.', ph(cat(0, 0, 1), 'blue', -3) + no(450, 200, 1.6) + kn([-35, 5, 10], 1)],
        ['After many photos...', ph(cat(0, 0, 1, 'green'), 'yellow', 4) + say(275, 345, 'Cat!', 'ok') + yes(500, 390, 1.3)],
      ],
    );
    const row = (y, t, a) => T(50, y + 18, t, 48, { f: C }) + a;
    setSeed(580);
    save(
      'blips',
      1200,
      470,
      'Three blips, each with a curly tail. Three shapes that are not blips, with no tail. A new blue square with a curly tail: is it a blip?',
      'sun',
      T(50, 100, 'Blips', 50, { f: C }) +
        [
          ['yellow', 'o'],
          ['red', 't'],
          ['green', 'b'],
        ]
          .map(([c, h], i) => blip(110 + i * 150, 190, 1.35, c, 1, h))
          .join('') +
        T(50, 310, 'Not blips', 50, { f: C }) +
        [
          ['red', 'b'],
          ['green', 'o'],
          ['yellow', 't'],
        ]
          .map(([c, h], i) => blip(110 + i * 150, 395, 1.35, c, 0, h))
          .join('') +
        L('M600 60V420', { w: 3 }) +
        T(690, 100, 'Is this a blip?', 50, { f: C }) +
        blip(850, 270, 2.8, 'blue', 1, 'b'),
    );
  },
  'how-does-ai-write'() {
    const { base, turns, size, row } = byLang(require('./next-word')),
      [[first, high], [second, low]] = turns[0];
    const words = (ws, hot) => {
      let x = 34,
        y = row.top,
        o = '';
      for (const w of ws) {
        const q = w == '?',
          wd = q ? 80 : Math.max(56, W(own(w), size) + 34);
        if (x + wd > 545) {
          x = 34;
          y += row.step;
        }
        o += box(x, y, wd, row.height, w == hot ? 'hot' : 'sheet', 12, q) + T(x + wd / 2, y + row.text, own(w), size, { a: 0.5 });
        x += wd + 12;
      }
      return o;
    };
    const cloud = (x, y, rx, ry, w, p, z, c = 'sheet') =>
      `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="var(--${c})" stroke="var(--ink)" stroke-width="3.5"/>` +
      T(x, y + 2, own(w), z * Math.min(1, (rx * 1.75) / W(own(w), z)), { a: 0.5 }) +
      T(x, y + 40, p, 40, { a: 0.5 });
    const P = [
      ['It reads the sentence.', 'sky', words([...base, '?']) + say(275, 345, 'Hmm...')],
      [
        'It guesses what fits next.',
        'sun',
        words([...base, '?']) + cloud(335, 365, 88, 70, first, high + '%', 60) + cloud(450, 482, 100, 58, second, low + '%', 42),
      ],
      [
        'It adds one word.',
        'sun',
        words([...base, first], first) +
          cloud(335, 365, 88, 70, first, high + '%', 60, 'hot') +
          cloud(450, 482, 100, 58, second, low + '%', 42),
      ],
      [
        'It reads everything again.',
        'sky',
        words([...base, first, '?']) + T(290, 420, 'And back to', 48) + T(290, 474, 'step 2!', 48),
      ],
    ];
    const robot = `<defs><g id="r">${K.robotG({ pencil: 0 }, 0).replace(/ class="[^"]*"/g, '')}</g></defs>`;
    save(
      'how-ai-writes-steps',
      1200,
      1176,
      'Four numbered comic panels: the robot reads the sentence, guesses what fits next, adds one word, and reads everything again.',
      '',
      robot +
        P.map(
          ([c, bg, b], i) =>
            `<g transform="translate(${4 + (i % 2) * 606} ${4 + (i >> 1) * 594})">${box(0, 0, 586, 574, bg, 24)}${s(el(54, 56, 31), '', { under: 'hot', w: 3.4 })}${T(54, 72, i + 1, 46, { f: C, a: 0.5 })}${T(98, 73, c, 43, { f: C })}${b}<use href="#r" transform="translate(22 312) scale(.8)"/></g>`,
        ).join(''),
    );
  },
};
