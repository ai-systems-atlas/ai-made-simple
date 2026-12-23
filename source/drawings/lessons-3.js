// Drawings of lessons 7, 8 and 9. setSeed picks how the crayon lines shake: see generate.js.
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
  tagW,
  say,
  says,
  yes,
  no,
  arrow,
  lesson,
  strip,
  dog,
  photo,
  cat,
  save,
  book,
} = K;
setSeed(247);
const paper = (x, y, w, h, lines, { c = 'sheet', z = 42, t } = {}) =>
  box(x, y, w, h, c, 6) +
  (t ? T(x + 20, y + 50, t, z, { f: C }) : '') +
  lines.map((l, i) => T(x + 20, y + 50 + (i + (t ? 1 : 0)) * z * 1.25, l, z)).join('');
// text in cards that wrap inside the drawing
const line = (x0, y0, max, ws, z = 46) => {
  let x = x0,
    y = y0;
  return ws
    .map(([w, c]) => {
      const q = tagW(w, z);
      if (x + q > max) {
        x = x0;
        y += z * 1.5 + 14;
      }
      const o =
        c == 'gap'
          ? box(x, y, 90, z * 1.5, 'sheet', 12, 1) + T(x + 45, y + z * 1.08, '?', z, { a: 0.5 })
          : tag(x, y, w, c || 'sheet', z);
      x += q + 10;
      return o;
    })
    .join('');
};
const mars = at(
  1095,
  345,
  1.1,
  s(el(0, 0, 48), 'red', { gap: 4.5 }),
  s(el(-14, -12, 9), '', { w: 2 }),
  s(el(16, 14, 6), '', { w: 2 }),
);
const qcard = at(
  268,
  108,
  1,
  s(rr(-24, -36, 48, 60, 6), ''),
  L('M-9 -14C-9 -28 12 -28 11 -13C10 -5 1 -6 1 4', { w: 4.4, ink: 'red' }),
  '<circle cx="1" cy="13" r="3.4" fill="var(--red)"/>',
);
const pad = at(268, 108, 1, s(rr(-24, -34, 48, 58, 4), 'yellow', { gap: 5 }), L('M-14 -18H14M-14 -6H14M-14 6H6', { w: 3 }));
const heldBook = at(232, 86, 0.78, book());
const shelf = (x, y, hot) =>
  [
    ['red', 46, 190],
    ['blue', 54, 210],
    ['green', 40, 176],
    ['yellow', 58, 204],
    ['red', 42, 186],
    ['blue', 50, 200],
    ['green', 56, 212],
  ]
    .map(([c, w, h], i) => {
      const o = s(rr(x, y + 214 - h, w, h, 5), c, { gap: 6 }) + L(`M${x + 10} ${y + 240 - h}H${x + w - 10}`, { w: 3 });
      const q = i === hot ? g('', `<g transform="translate(0 -34)">${o}</g>`) : o;
      x += w + 6;
      return q;
    })
    .join('') + L(`M${x - 420} ${y + 218}H${x + 20}`, { w: 8 });
module.exports = {
  'why-does-ai-make-things-up'() {
    // GPT-2 answered in English. The Spanish drawing shows that answer translated, and the lesson says so.
    const { start, adds, max } = byLang({
      en: { start: 'The first person to walk on Mars was', adds: 'a man named', max: 1000 },
      es: { start: 'La primera persona que caminó en Marte fue', adds: 'un hombre llamado', max: 1150 },
    });
    const cards = (text, color) => text.split(' ').map(t => [own(t), color]);
    const W1 = cards(start),
      name = ['John', 'Glenn', '.'].map(t => [own(t), 'bad']);
    const base = (extra = [], y = 60) => line(430, y, max, [...W1, ...extra], 44);
    lesson(
      'why-does-ai-make-things-up',
      'Nobody has walked on Mars. The robot continues the sentence anyway and writes the name John Glenn, which sounds right but is false.',
      qcard,
      [
        ['Nobody has walked on Mars.', mars + T(430, 180, 'People there so far:', 52) + T(Math.max(840, 455 + W('People there so far:', 52)), 196, '0', 110, { f: C })],
        ['But the sentence is not finished.', mars + base([['?', 'gap']])],
        [
          'The robot adds what sounds right.',
          mars +
            base(cards(adds, 'hot')),
        ],
        [
          'A real astronaut. A false story.',
          mars + base([...cards(adds), ...name]),
        ],
        [
          'It sounds just as sure as a fact.',
          mars + base([...cards(adds), ...name]) + no(960, 315, 1.8),
        ],
        ['Better: "I don\'t know."', mars + say(520, 150, "Nobody has. Or: I don't know!", 'ok', 44)],
      ],
      { key: 3 },
    );
    const sw = (a, y = 108, z = 42) => line(34, y, 552, a, z);
    strip(
      'why-does-ai-make-things-up',
      'Nobody has walked on Mars, but the robot finishes the sentence with John Glenn. It is false.',
      qcard,
      [
        [
          'Nobody walked on Mars.',
          at(
            150,
            205,
            1.7,
            s(el(0, 0, 48), 'red', { gap: 4.5 }),
            s(el(-14, -12, 9), '', { w: 2 }),
            s(el(16, 14, 6), '', { w: 2 }),
          ) +
            T(270, 190, 'People there', 46) +
            T(270, 246, 'so far: 0', 46),
        ],
        ['A sentence needs an end.', sw([['The first person'], ['to walk on Mars'], ['was'], ['?', 'gap']], 108, 40)],
        [
          'It adds what sounds right.',
          sw([['...'], ['a man named', 'sheet'], ['John Glenn', 'hot']], 130, 46) + say(275, 365, 'Easy!', 'sheet', 46),
        ],
        [
          'But it is false.',
          tag(70, 150, 'John Glenn', 'bad', 56) +
            no(450, 195, 1.7) +
            T(290, 390, 'Better:', 46) +
            tag(290, 414, '"I don\'t know"', 'ok', 42),
        ],
      ],
    );
    const c = (y, n, t) => tag(60, y, n, 'hot', 46) + T(150, y + 50, t, 46);
    save(
      'one-is-false',
      1200,
      380,
      'A: Octopuses have three hearts. B: You can see the Great Wall of China from the Moon. C: Bees can see colors that you cannot.',
      'sun',
      T(60, 80, 'One of these is false', 50, { f: C }) +
        c(120, 'A', 'Octopuses have three hearts.') +
        c(205, 'B', 'You can see the Great Wall of China from the Moon.') +
        c(290, 'C', 'Bees can see colors that you cannot.'),
    );
  },
  'what-does-ai-remember'() {
    const desk = L('M430 372H1150', { w: 16, ink: 'ink' }) + L('M470 380V424M1110 380V424', { w: 12 });
    const N = [
      ["I'm Ana.", 'yellow'],
      ['Hi, Ana!', 'sheet'],
      ['I have a', 'sheet'],
      ['a joke?', 'sheet'],
    ];
    const note = (i, l, c = 'sheet', dy = 0, rot = 0) =>
      `<g transform="translate(${446 + i * 178} ${210 + dy}) rotate(${rot} 80 70)">${box(0, 0, 166, 150, c, 6)}${l.map((t, j) => T(83, 62 + j * 50, t, 40, { a: 0.5 })).join('')}</g>`;
    const n1 = ["I'm Ana."],
      n2 = ['Hello!'],
      n3 = ['I have', 'a dog.'],
      n4 = ['Nice', 'dog!'],
      n5 = ['What is', 'my name?'];
    lesson(
      'what-does-ai-remember',
      'A small desk with room for four notes. When a fifth note arrives, the first one, with the name Ana, falls off.',
      pad,
      [
        ['AI works at a small desk.', desk],
        ['Your message goes on the desk.', desk + note(0, n1, 'hot')],
        ['Its answers go there too.', desk + note(0, n1) + note(1, n2, 'hot')],
        ['Soon the desk is full.', desk + note(0, n1) + note(1, n2) + note(2, n3) + note(3, n4)],
        [
          'A new note in, an old note out.',
          desk +
            note(0, n1, 'bad', -166, -12) +
            arrow(650, 150, 730, 90) +
            note(0, n2) +
            note(1, n3) +
            note(2, n4) +
            note(3, n5, 'hot'),
        ],
        [
          '"Your name? I can\'t see it."',
          desk + note(0, n2) + note(1, n3) + note(2, n4) + note(3, n5) + say(560, 60, "Sorry, I don't know!", 'sheet', 46),
        ],
      ],
      { key: 4 },
    );
    const dk = L('M34 296H552', { w: 12 }) + L('M62 302V326M524 302V326', { w: 9 }),
      nt = (i, l, c = 'sheet') =>
        box(42 + i * 128, 176, 118, 112, c, 6) +
        l.map((t, j) => T(101 + i * 128, (l.length > 1 ? 222 : 242) + j * 42, t, W(t, 33) > 104 ? 29 : 33, { a: 0.5 })).join('');
    strip('what-does-ai-remember', 'A desk with room for four notes. When a new note arrives, the oldest one falls off.', pad, [
      ['You write on its desk.', dk + nt(0, n1, 'hot')],
      ['Its answers go there too.', dk + nt(0, n1) + nt(1, n2, 'hot') + nt(2, n3) + nt(3, n4, 'hot')],
      [
        'New note in, old one out.',
        dk +
          nt(0, n2) +
          nt(1, n3) +
          nt(2, n4) +
          nt(3, n5, 'hot') +
          `<g transform="translate(330 400) rotate(-14)">${box(0, 0, 150, 112, 'bad', 6)}${T(75, 66, "I'm Ana.", 40, { a: 0.5 })}</g>`,
      ],
      [
        "It can't see your name.",
        dk + nt(0, n2) + nt(1, n3) + nt(2, n4) + nt(3, n5) + say(275, 365, "I don't know!", 'sheet', 44),
      ],
    ]);
    const r = (i, t) => {
      const x = 60 + (i % 3) * 370,
        y = 130 + Math.floor(i / 3) * 130;
      return box(x, y, 350, 104, 'sheet', 6) + T(x + 18, y + 64, i + 1 + '. ' + t, 40);
    };
    save(
      'full-desk',
      1200,
      400,
      'Five notes in order: 1 I am Leo. 2 I cannot eat nuts. 3 I like blue. 4 I turn 8. 5 Plan my cake. The desk only has room for three.',
      'sun',
      T(60, 82, 'This desk has room for three notes', 50, { f: C }) +
        r(0, "I'm Leo.") +
        r(1, "I can't eat nuts.") +
        r(2, 'I like blue.') +
        r(3, 'I turn 8.') +
        r(4, 'Plan my cake.'),
    );
  },
  'what-is-rag'() {
    const page = (x, y, c = 'sheet') => paper(x, y, 330, 210, ['Library', 'Open 9 to 5', 'Saturday: closed'], { c, z: 40 });
    const Q = say(470, 40, 'When does the library open?', 'sheet', 42);
    lesson(
      'what-is-rag',
      'The robot is asked when the library opens. Instead of guessing, it looks for the right page, reads it, answers and shows the source.',
      heldBook,
      [
        ['You ask about your town.', Q],
        ['From memory, it could only guess.', Q + say(470, 200, 'Maybe at 8? Or at 10?', 'bad', 42)],
        [
          'So first it looks in the books.',
          shelf(480, 150, 3) + at(860, 250, 1.4, L('M22 22L52 54', { w: 10 }), s(el(0, 0, 32), '', { clear: 1, w: 5 })),
        ],
        ['The right page goes on its desk.', page(560, 110, 'hot') + L('M430 400H1150', { w: 14 })],
        ['Now it answers from the page.', page(440, 90) + say(810, 120, 'At 9!', 'ok', 56)],
        [
          'And it shows where it read it.',
          page(440, 90) + say(810, 80, 'At 9!', 'ok', 56) + tag(810, 270, 'Town guide, p. 4', 'hot', 40),
        ],
      ],
      { key: 4 },
    );
    strip(
      'what-is-rag',
      'The robot is asked when the library opens. It finds the right page, reads it, answers, and shows the source.',
      heldBook,
      [
        ['You ask a question.', says(80, 116, ['When does the', 'library open?'], 'sheet', 50)],
        [
          'It looks for the page.',
          at(80, 124, 0.7, shelf(60, 10, 3)) +
            at(400, 430, 1.5, L('M22 22L52 54', { w: 10 }), s(el(0, 0, 32), '', { clear: 1, w: 5 })),
        ],
        ['The page goes on its desk.', at(150, 96, 0.9, page(0, 0, 'hot')) + L('M80 300H506', { w: 12 })],
        [
          'It answers from the page.',
          at(150, 96, 0.9, page(0, 0)) + say(275, 365, 'At 9!', 'ok', 54) + tag(262, 488, 'Town guide, p. 4', 'hot', 36),
        ],
      ],
      { rx: 14 },
    );
    const p = (x, n, l) =>
      box(x, 120, 340, 250, 'sheet', 6) +
      T(x + 22, 176, n, 50, { f: C }) +
      l.map((t, i) => T(x + 22, 236 + i * 52, t, 40)).join('');
    save(
      'which-page',
      1200,
      410,
      'Question: can I bring my dog to the library? Page A: Library, open 9 to 5, Saturday closed. Page B: Pets, only guide dogs can come in. Page C: Shop, dog food and dog toys.',
      'sun',
      T(60, 82, '"Can I bring my dog to the library?"', 50, { f: C }) +
        p(60, 'A', ['Library hours:', '9 to 5']) +
        p(430, 'B', ['Library rules:', 'only guide dogs', 'can come in']) +
        p(800, 'C', ['Dog shop:', 'dog food,', 'dog toys']),
    );
  },
};
