// What every drawing shares: colors, text, boxes, speech bubbles, the animated scene and the comic.
const path = require('path'),
  d = require('./crayon'),
  ot = require('opentype.js'),
  { ASSETS, write } = require('../files'),
  tall = require('./tall'),
  { tr, steps, folder } = require('../text/languages');
const { s, L, rr, el, at, g, star } = d;
const F = n => ot.parse(new Uint8Array(d.fontFile(n)).buffer);
const H = F('patrick-hand'),
  C = F('chewy');
// W and T translate: always give them the English words.
const W = (t, z = 46, f = H) => f.getAdvanceWidth(tr(t), z);
// text as outlines, a: 0 left, .5 middle, 1 right
const T = (x, y, t, z = 46, { f = H, c = 'ink', a = 0 } = {}) =>
  `<path d="${f.getPath(tr(t), x - W(t, z, f) * a, y, z).toPathData(1)}" fill="var(--${c})"/>`;
const pal = {
  light: {
    paper: '#ffffff',
    grid: '#dcebf7',
    sheet: '#ffffff',
    ink: '#26262e',
    red: '#ee5744',
    blue: '#3d9be0',
    yellow: '#ffc629',
    green: '#55b45a',
    sky: '#bfe3fb',
    sun: '#ffdf70',
    note: '#b52f1e',
    eye: '#ffffff',
    pupil: '#26262e',
    shade: '#00000014',
    hot: '#ffc629',
    ok: '#a9dfa9',
    bad: '#ffb5ab',
    faint: '#9aa7b2',
    pale: '#e8eef3',
    dim: '#59636e',
  },
  dark: {
    paper: '#1f322c',
    grid: '#2a4039',
    sheet: '#263d36',
    ink: '#f6f2e6',
    red: '#ff8a78',
    blue: '#7cc3f5',
    yellow: '#ffd95e',
    green: '#8bd68a',
    sky: '#2b5570',
    sun: '#6d3c34',
    note: '#ffa99b',
    eye: '#ffffff',
    pupil: '#26262e',
    shade: '#00000044',
    hot: '#8a6a10',
    ok: '#2f6b3f',
    bad: '#8a3529',
    faint: '#6d8a80',
    pale: '#2c453d',
    dim: '#c9cfc6',
  },
};
const css = `.b2{opacity:0}.b1{animation:b1 .7s steps(1) infinite}.b2{animation:b2 .7s steps(1) infinite}
@keyframes b1{50%{opacity:0}}@keyframes b2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes wave{to{transform:rotate(-7deg)}}@keyframes sway{to{transform:rotate(4deg)}}@keyframes blink{0%,94%,100%{transform:none}97%{transform:scaleY(.08)}}@keyframes look{0%,40%,100%{transform:none}50%,85%{transform:translate(-5px,3px)}}
g[class]{transform-box:fill-box}.armR{transform-origin:0 80%;animation:wave 1.1s ease-in-out infinite alternate}.ant{transform-origin:50% 100%;animation:sway .9s ease-in-out infinite alternate}.eyes{transform-origin:50% 50%;animation:blink 4.4s infinite}.look{animation:look 6s infinite}`;
const esc = t => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function save(file, w, h, label, bg, body, extra = '', after = '') {
  label = esc(tr(label));
  for (const m in pal) {
    const gr =
      bg == 'paper'
        ? `<path d="${Array.from({ length: Math.ceil(w / 40) }, (_, i) => `M${i * 40 + 20} 0V${h}`).join('')}${Array.from({ length: Math.ceil(h / 40) }, (_, i) => `M0 ${i * 40 + 20}H${w}`).join('')}" stroke="var(--grid)" stroke-width="1.5"/>`
        : '';
    const o = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><title>${label}</title><style>${css}${extra}@media(prefers-reduced-motion:reduce){*{animation:none!important}${after}}</style><clipPath id="c"><rect width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#c)">${bg ? `<rect width="${w}" height="${h}" fill="var(--${bg})"/>` : ''}${gr}${body}</g></svg>`;
    const svg = o.replace(/var\(--(\w+)\)/g, (_, k) => {
      if (!pal[m][k]) throw Error('colour ' + k);
      return pal[m][k];
    });
    write(path.join(ASSETS, folder(), `${file}-${m}.svg`), svg);
    if (file.endsWith('-steps')) write(path.join(ASSETS, folder(), `${file}-tall-${m}.svg`), tall(file, svg));
  }
}
const cap = (t, x = 430, max = 745) => {
  let z = 50;
  while (W(t, z, C) > max) z--;
  if (z < 42) throw Error('caption too long: ' + t);
  return T(x, 492, t, z, { f: C });
};
const box = (x, y, w, h, c = 'sheet', r = 12, dash) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${dash ? 'none' : `var(--${c})`}" stroke="var(--ink)" stroke-width="3.5"${dash ? ' stroke-dasharray="10 9"' : ''}/>`;
const tag = (x, y, t, c = 'sheet', z = 42) => {
  const w = W(t, z) + 34;
  return box(x, y, w, z * 1.5, c) + T(x + 17, y + z * 1.08, t, z);
};
const tagW = (t, z = 42) => W(t, z) + 34;
const say = (x, y, t, c = 'sheet', z = 46) => {
  const w = W(t, z) + 56,
    h = z * 1.75;
  return (
    `<path d="M${x + 22} ${y + h - 4}L${x - 16} ${y + h + 30}L${x + 62} ${y + h - 4}" fill="var(--${c})" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round"/>` +
    box(x, y, w, h, c, h / 2) +
    `<rect x="${x + 25}" y="${y + h - 7}" width="34" height="8" fill="var(--${c})"/>` +
    T(x + 28, y + h * 0.66, t, z)
  );
};
// speech bubble with several lines; the tail points down-left
const says = (x, y, ls, c = 'sheet', z = 46) => {
  const w = Math.max(...ls.map(t => W(t, z))) + 56,
    h = ls.length * z * 1.15 + 34;
  return (
    `<path d="M${x + 22} ${y + h - 4}L${x - 16} ${y + h + 30}L${x + 62} ${y + h - 4}" fill="var(--${c})" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round"/>` +
    box(x, y, w, h, c, 34) +
    `<rect x="${x + 25}" y="${y + h - 7}" width="34" height="8" fill="var(--${c})"/>` +
    ls.map((t, i) => T(x + 28, y + z + 8 + i * z * 1.15, t, z)).join('')
  );
};
const yes = (x, y, z = 1) => at(x, y, z, L('M-20 0L-6 16L24 -22', { w: 9, ink: 'green' }));
const no = (x, y, z = 1) => at(x, y, z, L('M-18 -18L18 18M18 -18L-18 18', { w: 9, ink: 'red' }));
const arrow = (x1, y1, x2, y2, c = 'ink', w = 4.5) => {
  const a = Math.atan2(y2 - y1, x2 - x1),
    p = (r, q) => `${(x2 - r * Math.cos(a + q)).toFixed(1)} ${(y2 - r * Math.sin(a + q)).toFixed(1)}`;
  return L(`M${x1} ${y1}L${x2} ${y2}M${p(20, 0.5)}L${x2} ${y2}L${p(20, -0.5)}`, { w, ink: c });
};
// what each step shows, in words, for the web page's screen reader text
const say_ = (file, i, c) => {
  const a = steps(file);
  return a && a[i] ? tr(c) + ' ' + a[i] : tr(c);
};
// comic: four numbered panels, each one [caption, background, drawing]
function strip(file, label, hold, P, { kit = {}, rx = 22 } = {}) {
  const fit = c => {
    let z = 43;
    while (W(c, z, C) > 468) z--;
    if (z < 38) throw Error('strip caption: ' + c);
    return z;
  };
  save(
    file + '-steps',
    1200,
    1176,
    label,
    '',
    `<defs><g id="r">${d.robotG({ hold, ...kit }, 0).replace(/ class="[^"]*"/g, '')}</g></defs>` +
      P.map(
        ([c, b], i) =>
          `<g transform="translate(${4 + (i % 2) * 606} ${4 + (i >> 1) * 594})">${box(0, 0, 586, 574, i % 3 ? 'sun' : 'sky', 24)}${s(el(54, 56, 31), '', { under: 'hot', w: 3.4 })}${T(54, 72, i + 1, 46, { f: C, a: 0.5 })}${T(98, 73, c, fit(c), { f: C })}${b}<use href="#r" transform="translate(${rx} 312) scale(.8)"/></g>`,
      ).join(''),
  );
}
// main drawing: robot on the left, one frame after another on the right
function lesson(file, label, hold, frames, { sec = 3.4, key = 1, fixed = '', kit = {} } = {}) {
  const n = frames.length,
    D = n * sec;
  save(
    file,
    1200,
    540,
    label,
    'sky',
    `<g transform="translate(36 66) scale(1.26)">${d.robotG({ hold, ...kit })}</g>` +
      fixed +
      frames.map(([c, b], i) => `<g class="f f${i}" data-say="${esc(say_(file, i, c))}">${b}${cap(c)}</g>`).join(''),
    `.f{opacity:0;animation:f ${D}s steps(1) infinite}@keyframes f{0%{opacity:1}${(100 / n).toFixed(3)}%,100%{opacity:0}}` +
      frames.map((_, i) => `.f${i}{animation-delay:${(i * sec - D).toFixed(2)}s}`).join(''),
    `.f${key}{opacity:1}`,
  );
}
const dog = (x, y, z, c = 'yellow') =>
  at(
    x,
    y,
    z,
    s('M-20 -20C-10 -30 10 -30 20 -20C28 0 18 24 0 24C-18 24 -28 0 -20 -20Z', c, { gap: 3.6 }),
    s('M-20 -22C-36 -22 -36 6 -28 10C-22 6 -20 -6 -16 -16Z', 'red', { gap: 3 }),
    s('M20 -22C36 -22 36 6 28 10C22 6 20 -6 16 -16Z', 'red', { gap: 3 }),
    `<circle cx="-8" cy="-5" r="3" fill="var(--ink)"/><circle cx="8" cy="-5" r="3" fill="var(--ink)"/><ellipse cx="0" cy="5" rx="5" ry="3.6" fill="var(--ink)"/>`,
    L('M0 8V13M-7 14Q0 19 7 14', { w: 1.8 }),
  );
const photo = (x, y, z, who, bg = 'blue', a = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${z})">${s(rr(-36, -42, 72, 86, 3), '')}${s(rr(-28, -34, 56, 56, 2), bg, { gap: 6, fw: 2 })}${at(0, -3, 0.76, who)}</g>`;
module.exports = { ...d, T, W, C, H, save, cap, box, tag, tagW, say, says, yes, no, arrow, lesson, strip, dog, photo, pal };
