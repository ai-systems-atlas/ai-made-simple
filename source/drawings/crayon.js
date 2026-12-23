// The crayon: turns a plain shape into a scribbled one. The robot, the letters and the small drawings are here too.
const rough = require('roughjs'),
  ot = require('opentype.js'),
  fs = require('fs');
const fontFile = n => fs.readFileSync(require.resolve(`@fontsource/${n}/files/${n}-latin-400-normal.woff`));
const { perLang, byLang } = require('../text/languages');
const gen = rough.generator();
const rnd = n => n.replace(/-?\d+\.\d+/g, m => String(+(+m).toFixed(1)));
let seed = 7;
const setSeed = n => {
  seed = n;
};
const V = c => (c && c !== 'none' ? `var(--${c})` : 'none');
// one crayon shape: paper underlay, scribble fill, wobbly outline in two frames
function s(d, fill, o = {}) {
  const sd = o.seed || (seed += 3),
    out = [];
  const w = o.w || 2.6;
  if (!o.open && !o.clear) out.push(`<path d="${d}" fill="${V(o.under || 'sheet')}"/>`);
  if (fill)
    for (const p of gen.toPaths(
      gen.path(d, {
        seed: sd,
        stroke: 'none',
        fill: 'x',
        fillStyle: 'hachure',
        hachureGap: o.gap || 4.2,
        hachureAngle: o.ang ?? -38,
        fillWeight: o.fw || 2.6,
        roughness: 1.3,
        combineNestedSvgPaths: true,
      }),
    ))
      if (p.d)
        out.push(
          `<path d="${rnd(p.d)}" fill="none" stroke="${V(fill)}" stroke-width="${o.fw || 2.6}" stroke-linecap="round" opacity=".9"/>`,
        );
  if (o.line !== 0)
    for (const f of o.boil ? [1, 2] : [0]) {
      const p = gen.toPaths(
        gen.path(d, { seed: sd + f * 50, stroke: 'x', roughness: o.r ?? 0.9, bowing: 1, preserveVertices: true }),
      )[0];
      out.push(
        `<path ${f ? `class="b${f}" ` : ''}d="${rnd(p.d)}" fill="none" stroke="${V(o.ink || 'ink')}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
      );
    }
  return out.join('');
}
const L = (d, o = {}) => s(d, o.fill, { open: 1, ...o });
const rr = (x, y, w, h, r = 8) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
const k = 0.5523,
  el = (x, y, a, b = a) =>
    `M${x - a} ${y}C${x - a} ${y - b * k} ${x - a * k} ${y - b} ${x} ${y - b}C${x + a * k} ${y - b} ${x + a} ${y - b * k} ${x + a} ${y}C${x + a} ${y + b * k} ${x + a * k} ${y + b} ${x} ${y + b}C${x - a * k} ${y + b} ${x - a} ${y + b * k} ${x - a} ${y}Z`;
const star = (x, y, r) => {
  let p = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      q = i % 2 ? r * 0.45 : r;
    p += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1);
  }
  return p + 'Z';
};
const PH = ot.parse(new Uint8Array(fontFile('patrick-hand')).buffer);
const T = (x, y, t, z = 16) =>
  `<path d="${PH.getPath(t, x - PH.getAdvanceWidth(t, z) / 2, y, z).toPathData(1)}" fill="var(--ink)"/>`;
const g = (c, ...a) => `<g class="${c}">${a.join('')}</g>`;
const at = (x, y, z, ...a) => `<g transform="translate(${x} ${y}) scale(${z})">${a.join('')}</g>`;

const pencil = () =>
  s('M0 0L10 -20H22V-92H-2V-20Z'.replace('M0 0L10 -20H22', 'M10 0L22 -20'), 'yellow', { gap: 3.4 }) +
  s('M10 0L22 -20H-2Z', '', {}) +
  s('M10 0L14 -7H6Z', 'ink', { gap: 2 }) +
  s(rr(-2, -106, 24, 14, 4), 'red', { gap: 3 });
const book = () =>
  s('M0 12C16 0 34 2 46 12V62C34 52 16 52 0 62Z', 'blue') +
  s('M92 12C76 0 58 2 46 12V62C58 52 76 52 92 62Z', 'blue') +
  L('M9 22Q24 15 38 23M9 34Q24 27 38 35M54 23Q68 15 83 22M54 35Q68 27 83 34', { w: 2 });

function robot(kit = {}, boil = 1) {
  const o = { boil },
    p = [];
  p.push(`<ellipse cx="130" cy="312" rx="78" ry="8" fill="var(--shade)"/>`);
  if (kit.pack) p.push(s(rr(62, 176, 136, 84, 22), 'green', o));
  // legs
  p.push(L('M108 262Q102 278 106 292', { w: 7 }), L('M152 262Q158 278 154 292', { w: 7 }));
  p.push(s('M82 308Q82 288 104 288Q118 288 118 308Z', 'red', o), s('M142 308Q142 288 156 288Q178 288 178 308Z', 'red', o));
  // left arm
  p.push(
    g(
      'armL',
      L('M88 200Q58 206 52 230T36 250', { w: 7 }),
      s(el(34, 256, 13, 12), 'yellow', o),
      kit.book ? at(-22, 238, 0.8, book()) : '',
    ),
  );
  // body
  p.push(s('M94 178H166Q176 178 178 190L184 250Q184 266 168 266H92Q76 266 76 250L82 190Q84 178 94 178Z', 'blue', o));
  p.push(s(rr(104, 196, 52, 36, 9), '', o));
  p.push(
    kit.star
      ? s(star(130, 215, 15), 'yellow', { gap: 2.6 })
      : L('M112 215H120L126 204L134 226L140 215H149', { w: 2.6, ink: 'red' }),
  );
  if (kit.belt)
    p.push(
      s('M78 242H182V256H78Z', 'red', { gap: 3 }),
      s(rr(88, 246, 18, 20, 3), 'yellow', { gap: 3 }),
      s(rr(152, 246, 18, 20, 3), 'green', { gap: 3 }),
    );
  // right arm
  const arm = L('M172 202Q222 220 238 196T252 168', { w: 7 });
  p.push(
    g(
      'armR',
      arm,
      kit.hold !== undefined ? kit.hold : kit.pencil !== 0 ? `<g transform="translate(268 66) rotate(188)">${pencil()}</g>` : '',
      s(el(254, 160, 14, 13), 'yellow', o),
    ),
  );
  // antenna
  p.push(g('ant', L('M130 62Q118 50 132 42T130 22', { w: 3.4 }), s(el(130, 14, 11), 'red', { ...o, gap: 3 })));
  // ears
  p.push(s(rr(28, 102, 20, 36, 8), 'blue', { gap: 3.4 }), s(rr(212, 102, 20, 36, 8), 'blue', { gap: 3.4 }));
  // head: a loaf
  p.push(
    s('M42 126C34 74 70 60 130 60C190 60 226 74 218 126C216 164 192 176 130 176C68 176 44 164 42 126Z', 'yellow', {
      ...o,
      w: 3.2,
    }),
  );
  p.push(
    s(el(78, 140, 13, 8), 'red', { line: 0, clear: 1, gap: 3 }),
    s(el(184, 140, 13, 8), 'red', { line: 0, clear: 1, gap: 3 }),
  );
  p.push(
    g(
      'eyes',
      s(el(98, 112, 23), '', { ...o, under: 'eye', ink: 'pupil' }),
      s(el(160, 114, 18), '', { ...o, under: 'eye', ink: 'pupil' }),
      `<g class="look"><circle cx="102" cy="114" r="10" fill="var(--pupil)"/><circle cx="163" cy="116" r="8.5" fill="var(--pupil)"/><circle cx="105" cy="110" r="3.2" fill="#fff"/><circle cx="166" cy="112" r="2.8" fill="#fff"/></g>`,
    ),
  );
  p.push(L('M108 148Q130 168 152 147', { w: 3.6 }));
  return p.join('');
}
const cat = (x, y, z, c = 'red') =>
  at(
    x,
    y,
    z,
    s('M-24 -8L-22 -32L-8 -20H8L22 -32L24 -8C28 14 14 24 0 24C-14 24 -28 14 -24 -8Z', c, { gap: 3.6 }),
    `<circle cx="-9" cy="-2" r="3" fill="var(--ink)"/><circle cx="9" cy="-2" r="3" fill="var(--ink)"/>`,
    L('M-6 8Q-3 12 0 8Q3 12 6 8M-14 6L-30 3M-14 10L-29 13M14 6L30 3M14 10L29 13', { w: 1.8 }),
  );
const card = (x, y, w, t, c) =>
  s(rr(x, y, w, 26, 5), c, { gap: 5, fw: 2 }) +
  `<g style="paint-order:stroke" stroke="var(--sheet)" stroke-width="5">${T(x + w / 2, y + 19, t, 17)}</g>`;
// The words of the small drawings, and in the sixth one the place and the width of each card.
const ICON_WORDS = {
  en: { bricks: ['jelly', 'fish'], word: 'jellyfish', map: ['cat', 'dog', 'car'], cards: [[4, 46, 'cat'], [54, 30, 'is'], [88, 48, 'sleepy']], sum: '2 + 2 = 5!' },
  es: { bricks: ['med', 'usa'], word: 'medusa', map: ['gato', 'perro', 'auto'], cards: [[2, 42, 'gato'], [47, 40, 'está'], [90, 48, 'feliz']], sum: '¡2 + 2 = 5!' },
};
const drawIcons = w => [
  g(
    'sway',
    `<g transform="rotate(-9 50 60)">${s(rr(10, 20, 66, 78, 3), '')}${s(rr(17, 27, 52, 50, 2), 'blue', { gap: 5, fw: 2 })}${cat(43, 55, 0.72)}</g>`,
  ) +
    `<g transform="rotate(8 100 70)">${s(rr(68, 36, 58, 68, 3), '')}${s(rr(74, 42, 46, 42, 2), 'green', { gap: 5, fw: 2 })}${cat(97, 66, 0.6, 'yellow')}</g>`,
  L('M26 34L70 24M26 34L70 62M26 34L70 100M26 88L70 24M26 88L70 62M26 88L70 100M70 24L114 62M70 62L114 62M70 100L114 62', {
    w: 1.8,
  }) +
    s(el(26, 34, 13), 'blue', { gap: 3.4 }) +
    s(el(26, 88, 13), 'blue', { gap: 3.4 }) +
    [24, 62, 100].map(y => s(el(70, y, 13), 'yellow', { gap: 3.4 })).join('') +
    g('pop', s(el(114, 62, 16), 'red', { gap: 3.4 })),
  [
    ['red', 6, 64, 64, w.bricks[0]],
    ['blue', 72, 64, 58, w.bricks[1]],
  ]
    .map(([c, x, y, w, t], i) =>
      g(
        i ? 'nudge' : '',
        s(rr(x + 9, y - 9, 14, 12, 3), c, { gap: 3 }) +
          s(rr(x + w - 23, y - 9, 14, 12, 3), c, { gap: 3 }) +
          s(rr(x, y, w, 38, 3), c, { gap: 6, fw: 2.4 }) +
          `<rect x="${x + 9}" y="${y + 8}" width="${w - 18}" height="22" rx="6" fill="var(--sheet)"/>` +
          T(x + w / 2, y + 26, t, 20),
      ),
    )
    .join('') +
    T(70, 34, w.word, 22) +
    L('M70 40V50', { w: 2 }),
  s(rr(10, 30, 104, 72, 4), '') +
    L('M22 52H92M22 68H80', { w: 2.2 }) +
    L('M22 86H50', { w: 2.2, ink: 'red' }) +
    g('write', `<g transform="translate(46 88) rotate(38) scale(.72)">${pencil()}</g>`),
  s('M12 26L48 16L90 26L128 16V96L90 106L48 96L12 106Z', 'green', { gap: 7, fw: 2 }) +
    L('M48 16V96M90 26V106', { w: 1.8 }) +
    g('pop', s(el(40, 56, 9), 'red', { gap: 3 }) + s(el(62, 68, 9), 'red', { gap: 3 })) +
    s(el(112, 40, 9), 'blue', { gap: 3 }) +
    `<g style="paint-order:stroke" stroke="var(--sheet)" stroke-width="5">${T(34, 42, w.map[0], 17)}${T(68, 92, w.map[1], 17)}${T(108, 66, w.map[2], 17)}</g>`,
  L('M28 72C32 26 60 22 68 68M28 72C40 -6 104 -2 112 68', { w: 2.6, ink: 'red' }) +
    w.cards.map(([x, width, t], i) => card(x, 74, width, t, i == 1 ? '' : 'yellow')).join('') +
    L('M62 60L68 70L74 60M105 60L112 70L118 59', { w: 2.4, ink: 'red' }),
  s('M14 18H126Q132 18 132 26V74Q132 82 124 82H66L46 104L48 82H16Q8 82 8 74V26Q8 18 14 18Z', 'yellow', { gap: 7 }) +
    `<rect x="22" y="34" width="94" height="32" rx="8" fill="var(--sheet)"/>` +
    T(69, 58, w.sum, 23),
  s('M8 60H112V70H8Z', 'red', { gap: 3.4 }) +
    L('M18 70V106M102 70V106', { w: 4 }) +
    s(rr(16, 42, 34, 18, 2), 'blue', { gap: 4 }) +
    s(rr(54, 34, 30, 26, 2), 'yellow', { gap: 4 }) +
    s(rr(24, 24, 30, 18, 2), 'green', { gap: 4 }) +
    g('fall', `<g transform="rotate(18 124 60)">${s(rr(110, 46, 24, 30, 2), '')}${L('M115 55H128M115 62H126', { w: 1.6 })}</g>`),
  at(10, 32, 1.25, book()) + g('sway', L('M100 74L122 100', { w: 6 }) + s(el(88, 58, 20), '', { clear: 1, w: 3.4 })),
  L('M50 48V34Q50 26 58 26H84Q92 26 92 34V48', { w: 4 }) +
    L('M34 50L24 18M112 50L118 14', { w: 5 }) +
    s(el(118, 16, 9), 'yellow', { gap: 3 }) +
    s(rr(14, 48, 114, 54, 6), 'red', { gap: 5 }) +
    s(rr(60, 62, 22, 16, 3), 'yellow', { gap: 3 }),
  s('M22 58H112V88Q112 106 94 106H40Q22 106 22 88Z', 'blue', { gap: 4.6 }) +
    L('M12 66H22M112 66H124M20 58H114', { w: 4 }) +
    g('steam', L('M48 48Q42 40 48 32T48 16M68 48Q62 40 68 32T68 12M88 48Q82 40 88 32T88 16', { w: 2.4, ink: 'red' })),
  s(rr(24, 14, 82, 94, 5), '') +
    [36, 60, 84]
      .map(
        (y, i) =>
          s(rr(34, y - 9, 16, 16, 2), '') +
          L(`M58 ${y}H${[94, 86, 92][i]}`, { w: 2.2 }) +
          (i < 2 ? L(`M36 ${y - 1}L42 ${y + 5}L54 ${y - 13}`, { w: 3.2, ink: 'green' }) : ''),
      )
      .join('') +
    g('pop', s(star(108, 92, 20), 'yellow', { gap: 3 })),
];
// Every language has the same crayon lines, so each copy starts from the same number.
const start = seed;
const icons = perLang(() => {
  seed = start;
  return drawIcons(byLang(ICON_WORDS));
});
const font = ot.parse(new Uint8Array(fontFile('chewy')).buffer);
function letters(words, size) {
  return words
    .map(
      ([t, x, y, c, a]) =>
        `<g transform="rotate(${a} ${x} ${y})">${s(font.getPath(t, x, y, size).toPathData(1), c, { gap: 4.6, fw: 3.4, w: 3.6, r: 0.55, boil: 1, ang: -45 })}</g>`,
    )
    .join('');
}
module.exports = { setSeed, fontFile, icons, cat, book, pencil, at, g, s, L, rr, el, star, letters, robotG: robot };
