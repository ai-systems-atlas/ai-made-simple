// The path of the home page: a finished lesson is in color, the others would be a pale outline.
const { ready } = require('../text/pages');
const { at, T, L, save, iconRaw, robotG, C } = require('./scene');
module.exports = () => {
  const pale = x =>
    x.replace(/var\(--(red|blue|yellow|green|hot)\)/g, 'var(--pale)').replace(/var\(--(ink|pupil)\)/g, 'var(--faint)');
  const pos = i => {
    const r = Math.floor(i / 4),
      q = i % 4;
    return [160 + (r % 2 ? 3 - q : q) * 292, 130 + r * 250];
  };
  let b = '',
    tr = '';
  for (let i = 0; i < 12; i++) {
    const [x, y] = pos(i),
      z = 1.42;
    let o = at(x - 70 * z, y - 57 * z, z, iconRaw[i]) + T(x - ((i % 4 == 0 && 0) || 0), y + 118, i + 1, 44, { f: C, a: 0.5 });
    b += ready(i) ? o : pale(o);
    const [u, v] = i < 11 ? pos(i + 1) : [0, 0];
    if (i < 11)
      tr +=
        v == y
          ? `M${x + Math.sign(u - x) * 108} ${y}L${u - Math.sign(u - x) * 108} ${v}`
          : x > 600
            ? `M${x + 100} ${y}C1200 ${y} 1200 ${v} ${u + 100} ${v}`
            : `M${x - 100} ${y}C0 ${y} 0 ${v} ${u - 100} ${v}`;
  }
  tr += `M${pos(11)[0]} ${pos(11)[1] + 130}C${pos(11)[0]} 850 900 870 780 870`;
  const rb = at(440, 740, 0.92, robotG({ pack: 1, book: 1, belt: 1, star: 1 }));
  b += ready(12) ? rb : pale(rb);
  save(
    'path',
    1200,
    1070,
    'A dotted path with twelve small drawings and a robot at the end.',
    'sky',
    `<path d="${tr}" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 15"/>` + b,
  );
};
