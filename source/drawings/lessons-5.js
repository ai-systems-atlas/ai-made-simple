// Drawings of "Create your own agent": the rule and the lock. setSeed picks how the crayon lines shake: see generate.js.
const K = require('./scene');
const { perLang } = require('../text/languages');
const { setSeed, s, L, rr, el, at, T, C, box, save, robotG } = K;
setSeed(331);
const cookie = (x, y) =>
  at(
    x,
    y,
    1,
    s(el(0, 0, 25), 'yellow', { gap: 3.6 }),
    ...[
      [-9, -7],
      [8, -10],
      [10, 8],
      [-6, 10],
    ].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.6" fill="var(--ink)"/>`),
  );
const jar = [
  s(rr(-92, -96, 184, 204, 34), ''),
  ...[
    [-52, 74],
    [2, 78],
    [54, 72],
    [-26, 34],
    [30, 34],
    [-56, -4],
    [4, -8],
    [56, -4],
  ].map(c => cookie(...c)),
  L(rr(-92, -96, 184, 204, 34), { w: 4 }),
  s(rr(-74, -132, 148, 36, 8), 'red', { gap: 4 }),
].join('');
const lock = at(
  0,
  -10,
  1,
  L('M-24 -8V-32Q-24 -62 0 -62Q24 -62 24 -32V-8', { w: 9 }),
  s(rr(-40, -10, 80, 66, 8), 'blue', { gap: 3.6 }),
  s(el(0, 18, 8), 'ink', { gap: 2 }),
  L('M0 22V38', { w: 6 }),
);
const bot = k => robotG({ hold: '', ...k }, 0).replace(/ class="[^"]*"/g, '');
const panel = (x, bg, t, sub, ...b) =>
  `<g transform="translate(${x} 4)">${box(0, 0, 586, 552, bg, 24)}${T(293, 70, t, 52, { f: C, a: 0.5 })}${b.join('')}${T(293, 520, sub, 46, { a: 0.5 })}</g>`;
const note = perLang(() => `<g transform="translate(-68 -34) rotate(-5)">${box(0, 0, 150, 96, 'sheet', 4)}${T(75, 42, 'Please', 38, { a: 0.5 })}${T(75, 80, "don't eat", 38, { a: 0.5 })}</g>`);
module.exports = {
  'rule-or-lock'() {
    save(
      'rule-or-lock',
      1200,
      560,
      "Two cookie jars. One has a note that says please don't eat, and the other one has a padlock.",
      '',
      panel(4, 'sun', 'A rule asks.', 'It can forget.', at(400, 280, 1.35, jar, note()), at(20, 130, 1, bot({}))) +
        panel(610, 'sky', 'A lock stops.', "It can't open it alone.", at(400, 280, 1.35, jar, lock), at(20, 130, 1, bot({}))),
    );
  },
};
