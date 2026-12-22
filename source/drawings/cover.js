// The cover, the drawing of lesson 4 and the bars of lesson 7.
const path = require('path');
const d = require('./crayon');
const { T, W, C, pal } = require('./scene');
const { ASSETS, write } = require('../files');
const { s, L, rr } = d;
const css = `.b2{opacity:0}.b1{animation:b1 .7s steps(1) infinite}.b2{animation:b2 .7s steps(1) infinite}
@keyframes b1{50%{opacity:0}}@keyframes b2{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes wave{to{transform:rotate(-9deg)}}@keyframes sway{to{transform:rotate(4deg)}}@keyframes blink{0%,94%,100%{transform:none}97%{transform:scaleY(.08)}}@keyframes look{0%,40%,100%{transform:none}50%,85%{transform:translate(-5px,3px)}}
g[class]{transform-box:fill-box}.armR{transform-origin:0 80%;animation:wave 1.1s ease-in-out infinite alternate}.ant{transform-origin:50% 100%;animation:sway .9s ease-in-out infinite alternate}.eyes{transform-origin:50% 50%;animation:blink 4.4s infinite}.look{animation:look 6s infinite}`;
const calm = '@media(prefers-reduced-motion:reduce){*{animation:none!important}}';
function save(name, w, h, label, bg, body, extra = '', after = '') {
  for (const m in pal) {
    const g =
      bg == 'paper'
        ? `<path d="${Array.from({ length: Math.ceil(w / 40) }, (_, i) => `M${i * 40 + 20} 0V${h}`).join('')}${Array.from({ length: Math.ceil(h / 40) }, (_, i) => `M0 ${i * 40 + 20}H${w}`).join('')}" stroke="var(--grid)" stroke-width="1.5"/>`
        : '';
    const o = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><title>${label}</title><style>${css}${extra}${calm}${after}</style><clipPath id="c"><rect width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#c)"><rect width="${w}" height="${h}" fill="var(--${bg})"/>${g}${body}</g></svg>`;
    write(
      path.join(ASSETS, `${name}-${m}.svg`),
      o.replace(/var\(--(\w+)\)/g, (_, k) => {
        if (!pal[m][k]) throw k;
        return pal[m][k];
      }),
    );
  }
}
module.exports = () => {
  // cover
  save(
    'cover',
    1200,
    560,
    'AI Made Simple. Complex concepts. Simple explanations.',
    'paper',
    `<g transform="translate(50 20) scale(1.22)">${d.letters(
      [
        ['AI', 18, 138, 'red', -4],
        ['Made', 190, 130, 'blue', 2],
        ['Simple', 30, 300, 'yellow', -2],
      ],
      168,
    )}</g>` +
      T(74, 514, 'Complex concepts. Simple explanations.', 46) +
      `<g transform="translate(792 46) scale(1.42)">${d.robotG({})}</g>`,
  );
  // lesson loop, nine frames
  const base = ['I', 'like', 'peanut', 'butter', 'and'],
    turns = [
      [
        ['jelly', 52],
        ['chocolate', 3],
        ['cream', 3],
      ],
      [
        ['sandwiches', 14],
        ['comma', 14],
        ['period', 13],
      ],
      [
        ['period', 24],
        ['comma', 21],
        ['and', 6],
      ],
    ],
    add = ['jelly', 'sandwiches', '.'];
  const caps = [
    ['It reads the sentence.', 'It guesses what fits next.', 'It adds one word. Only one!'],
    ['It reads everything again.', 'It guesses. Almost a tie!', 'A little chance decides.'],
    ['It reads everything once more.', 'What fits now?', 'A period. The sentence is done!'],
  ];
  // what each step shows, for the web page's screen reader text
  const says = [
    'It reads the sentence: I like peanut butter and.',
    'It guesses what fits next: jelly 52%, chocolate 3%, cream 3%.',
    'It adds one word: jelly. Only one!',
    'It reads everything again: I like peanut butter and jelly.',
    'It guesses. Almost a tie: sandwiches 14%, comma 14%, period 13%.',
    'A little chance decides: sandwiches.',
    'It reads everything once more: I like peanut butter and jelly sandwiches.',
    'What fits now? Period 24%, comma 21%, and 6%.',
    'A period. The sentence is done!',
  ];
  let fr = '';
  for (let n = 0; n < 9; n++) {
    const t = Math.floor(n / 3),
      k = n % 3,
      ws = [...base, ...add.slice(0, t + (k == 2))].map((w, i, a) => [w, k == 2 && i == a.length - 1]);
    if (k < 2) ws.push(['?', 0, 1]);
    let x = 430,
      y = 50,
      o = '';
    for (const [w, hot, gap] of ws) {
      const wd = Math.max(56, W(w, 46) + 36);
      if (x + wd > 1160) {
        x = 430;
        y += 86;
      }
      o += gap
        ? `<rect x="${x}" y="${y}" width="${wd + 20}" height="68" rx="12" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-dasharray="10 9"/>` +
          T(x + wd / 2 + 10, y + 49, '?', 46, { a: 0.5 })
        : `<rect x="${x}" y="${y}" width="${wd}" height="68" rx="12" fill="var(--${hot ? 'hot' : 'sheet'})" stroke="var(--ink)" stroke-width="3.5"/>` +
          T(x + wd / 2, y + 49, w, 46, { a: 0.5 });
      x += wd + 12;
    }
    if (k) {
      let bx = 430;
      turns[t].forEach(([w, p], i) => {
        const z = 36 + Math.min(1, p / 40) * 20,
          rx = W(w, z) / 2 + 34,
          ry = z * 0.6 + 34;
        o +=
          `<ellipse cx="${bx + rx}" cy="330" rx="${rx}" ry="${ry}" fill="var(--${k == 2 && !i ? 'hot' : 'sheet'})" stroke="var(--ink)" stroke-width="3.5"/>` +
          T(bx + rx, 332, w, z, { a: 0.5 }) +
          T(bx + rx, 369, p + '%', 38, { a: 0.5 });
        bx += rx * 2 + 16;
      });
    }
    o += T(430, 486, caps[t][k], 50, { f: C });
    fr += `<g class="f f${n}" data-say="${says[n]}">${o}</g>`;
  }
  save(
    'how-ai-writes',
    1200,
    540,
    'A robot finishes the sentence I like peanut butter and, one word at a time: it reads, guesses, adds one word, and reads everything again.',
    'sky',
    `<g transform="translate(36 60) scale(1.28)">${d.robotG({ pencil: 0 })}</g>` + fr,
    `.f{opacity:0;animation:f 27s steps(1) infinite}@keyframes f{0%{opacity:1}11.11%,100%{opacity:0}}` +
      Array.from({ length: 9 }, (_, i) => `.f${i}{animation-delay:${i * 3 - 27}s}`).join(''),
    '@media(prefers-reduced-motion:reduce){.f1{opacity:1}}',
  );
  // Australia bars
  const A = [
    ['Sydney', 21.6],
    ['Melbourne', 8.21],
    ['Brisbane', 5.67],
    ['Perth', 4.57],
    ['Canberra', 4.36],
  ];
  save(
    'capital-of-australia',
    1200,
    480,
    'What GPT-2 answered: Sydney 22%, Melbourne 8%, Brisbane 6%, Perth 5%, Canberra 4%. Canberra is the right answer.',
    'sun',
    A.map(([c, p], i) => {
      const y = 44 + i * 82,
        w = p * 30,
        ok = c == 'Canberra';
      return (
        T(60, y + 45, c, 48) +
        s(rr(320, y, w, 58, 8), ok ? 'green' : 'red', { gap: 7, fw: 4.4, w: 3.6 }) +
        T(320 + w + 20, y + 45, Math.round(p) + '%', 48) +
        (ok
          ? T(570, y + 45, 'the right answer!', 48, { c: 'ink' }) +
            L(`M555 ${y + 32}Q535 ${y + 22} 546 ${y + 32}`, { w: 0.1, ink: 'sun' })
          : '')
      );
    }).join(''),
  );
};
