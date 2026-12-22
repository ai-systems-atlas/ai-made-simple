// Crayon pieces for the web games: the robot actor (all games) and the art of the desk game.
const { s, L, rr, el, at, g, star, cat } = require('./crayon'),
  { dog } = require('./scene'),
  path = require('path'),
  { GAMES, write } = require('../files');
module.exports = () => {
  const clean = t =>
    t
      .replace(/var\(--eye\)/g, '#fff')
      .replace(/var\(--pupil\)/g, '#26262e')
      .replace(/var\(--shade\)/g, '#0002')
      .replace(
        /var\(--(skin\w|hair\w)\)/g,
        (_, k) =>
          ({ skina: '#eab588', skinb: '#a8683c', skinc: '#cf9463', haira: '#8a4f2a', hairb: '#3b2a2a', hairc: '#26262e' })[k],
      )
      .replace(/var\(--dark\)/g, '#26262e');
  const G = (c, ...a) => `<g class="${c}">${a.join('')}</g>`;
  const face = (c, ...a) => G('face ' + c, ...a);
  const e = { ink: 'dark' };
  // ---- robot. Moods: calm, happy, proud, worried. Classes only; style.css moves it.
  const robot = [
    `<ellipse cx="130" cy="312" rx="78" ry="8" fill="#0002"/>`,
    L('M108 262Q102 278 106 292', { w: 7 }),
    L('M152 262Q158 278 154 292', { w: 7 }),
    s('M82 308Q82 288 104 288Q118 288 118 308Z', 'red'),
    s('M142 308Q142 288 156 288Q178 288 178 308Z', 'red'),
    G(
      'body',
      G('arm left', L('M88 200Q58 206 52 230T36 250', { w: 7 }), s(el(34, 256, 13, 12), 'yellow')),
      s('M94 178H166Q176 178 178 190L184 250Q184 266 168 266H92Q76 266 76 250L82 190Q84 178 94 178Z', 'blue'),
      s(rr(104, 196, 52, 36, 9), ''),
      L('M112 215H120L126 204L134 226L140 215H149', { w: 2.6, ink: 'red' }),
      G('arm right', L('M172 202Q202 206 210 230T226 250', { w: 7 }), s(el(228, 256, 13, 12), 'yellow')),
      G(
        'head',
        G('antenna', L('M130 62Q118 50 132 42T130 22', { w: 3.4 }), s(el(130, 14, 11), 'red', { gap: 3 })),
        s(rr(28, 102, 20, 36, 8), 'blue', { gap: 3.4 }),
        s(rr(212, 102, 20, 36, 8), 'blue', { gap: 3.4 }),
        s('M42 126C34 74 70 60 130 60C190 60 226 74 218 126C216 164 192 176 130 176C68 176 44 164 42 126Z', 'yellow', { w: 3.2 }),
        s(el(78, 140, 13, 8), 'red', { line: 0, clear: 1, gap: 3 }),
        s(el(184, 140, 13, 8), 'red', { line: 0, clear: 1, gap: 3 }),
        G(
          'eyes',
          s(el(98, 112, 23), '', { under: 'eye', ...e }),
          s(el(160, 114, 18), '', { under: 'eye', ...e }),
          G(
            'pupils',
            `<circle cx="98" cy="112" r="10" fill="#26262e"/><circle cx="160" cy="114" r="8.5" fill="#26262e"/><circle cx="101" cy="108" r="3.2" fill="#fff"/><circle cx="163" cy="110" r="2.8" fill="#fff"/>`,
          ),
        ),
        face('calm', L('M108 148Q130 168 152 147', { w: 3.6, ...e })),
        face('happy proud', s('M104 144Q130 150 156 144Q152 170 130 170Q108 170 104 144Z', 'red', { w: 3.2, gap: 3, ...e })),
        face('proud', L('M80 80Q96 70 112 80M146 82Q160 73 174 83', { w: 3.6, ...e })),
        face('dizzy', L('M106 152Q114 142 122 152T138 152T154 152', { w: 3.6, ...e })),
        face('worried', s(el(130, 155, 9, 10), 'dark', { gap: 2, ...e }), L('M78 86L108 76M150 76L178 88', { w: 3.6, ...e })),
        G(
          'hat',
          s('M88 66C54 62 58 22 92 28C98 2 160 2 168 28C202 22 206 62 172 66L170 78H90Z', '', {
            w: 3.2,
            under: 'eye',
            ink: 'dark',
          }),
          L('M92 66H168M112 60V44M130 60V40M148 60V44', { w: 2.2, ...e }),
        ),
      ),
    ),
  ].join('');
  // ---- a child, 200 x 300, with a party hat
  const kid = (name, skin, hair, shirt, hairBack, hairFront, extra = '') =>
    `<g class="kid" data-kid="${name}">` +
    [
      `<ellipse cx="100" cy="292" rx="60" ry="7" fill="#0002"/>`,
      L('M84 236V278M116 236V278', { w: 7 }),
      s('M62 290Q62 276 80 276H90V290Z', 'red'),
      s('M138 290Q138 276 120 276H110V290Z', 'red'),
      G(
        'body',
        G('arm left', L('M72 180Q50 196 44 220', { w: 7 }), s(el(42, 226, 10), skin)),
        G('arm right', L('M128 180Q150 196 156 220', { w: 7 }), s(el(158, 226, 10), skin)),
        s('M76 162H124Q134 164 136 180L144 240H56L64 180Q66 164 76 162Z', shirt, { gap: 4.6 }),
        G(
          'head',
          hairBack ? s(hairBack, hair, { gap: 3 }) : '',
          s(el(48, 108, 9), skin),
          s(el(152, 108, 9), skin),
          s(el(100, 106, 52, 50), skin, { gap: 4, w: 3 }),
          s(hairFront, hair, { gap: 3 }),
          s('M74 58L104 4L128 58Q100 68 74 58Z', 'yellow', { gap: 4 }),
          s(el(104, 6, 8), 'red', { gap: 3 }),
          G('eyes', `<circle cx="82" cy="108" r="5.5" fill="#26262e"/><circle cx="118" cy="108" r="5.5" fill="#26262e"/>`),
          extra,
          face('calm', L('M86 128Q100 138 114 128', { w: 3.4, ...e })),
          face('happy', s('M80 124Q100 129 120 124Q117 145 100 145Q83 145 80 124Z', 'red', { gap: 3, w: 3, ...e })),
          face(
            'worried',
            L('M82 136Q91 126 100 134T118 132', { w: 3.4, ...e }),
            L('M72 96L88 88M112 88L128 96', { w: 3.2, ...e }),
          ),
        ),
      ),
    ].join('') +
    '</g>';
  const kids = [
    kid(
      'leo',
      'skina',
      'haira',
      'green',
      '',
      'M50 96C46 58 76 50 100 52C126 50 154 60 150 96C142 92 138 80 130 76C122 88 108 84 104 76C96 88 82 86 78 78C68 80 58 86 50 96Z',
    ),
    kid(
      'mia',
      'skinb',
      'hairb',
      'yellow',
      'M34 92C12 84 16 48 42 50C62 52 60 74 54 84ZM166 92C188 84 184 48 158 50C138 52 140 74 146 84Z',
      'M49 98C48 60 76 52 100 53C126 52 152 62 151 98C134 92 114 82 100 70C86 82 66 92 49 98Z',
    ),
    kid(
      'sam',
      'skinc',
      'hairc',
      'blue',
      '',
      'M46 98C34 84 44 68 56 70C56 54 76 50 84 56C92 48 112 48 118 56C130 48 146 58 146 70C160 70 164 86 154 98C146 98 144 86 136 82C124 90 114 80 100 84C86 80 76 90 64 82C56 86 54 98 46 98Z',
      L('M96 108H104', { w: 3, ...e }) +
        s(el(82, 108, 15), '', { clear: 1, w: 3, ...e }) +
        s(el(118, 108, 15), '', { clear: 1, w: 3, ...e }),
    ),
  ].join('');
  // ---- small pieces, 60 x 60 around 0,0
  const p = {
    face:
      s(el(0, 0, 24), 'yellow', { gap: 3.6 }) +
      `<circle cx="-8" cy="-4" r="3" fill="#26262e"/><circle cx="8" cy="-4" r="3" fill="#26262e"/>` +
      L('M-10 7Q0 16 10 7', { w: 2.6, ...e }),
    blob: s('M-22 4C-30 -12 -14 -26 0 -20C14 -30 30 -14 22 0C30 14 14 26 2 19C-10 28 -26 18 -22 4Z', 'c', { gap: 3 }),
    candle: s(rr(-6, -6, 12, 32, 3), 'sky', { gap: 3 }) + s('M0 -10Q-9 -18 0 -30Q9 -18 0 -10Z', 'yellow', { gap: 2.4, w: 2.2 }),
    robot:
      L('M0 -14V-24', { w: 3 }) +
      s(el(0, -26, 4), 'red', { gap: 2 }) +
      s(rr(-22, -14, 44, 34, 9), 'yellow', { gap: 3.4 }) +
      `<circle cx="-8" cy="1" r="4" fill="#26262e"/><circle cx="8" cy="1" r="4" fill="#26262e"/>` +
      L('M-8 11H8', { w: 2.6, ...e }),
    star: s(star(0, 0, 27), 'yellow', { gap: 3 }),
    rocket:
      s('M-9 12L-20 24L-8 22ZM9 12L20 24L8 22Z', 'red', { gap: 3 }) +
      s('M0 -28Q16 -10 10 20H-10Q-16 -10 0 -28Z', 'blue', { gap: 3 }) +
      s(el(0, -5, 5.5), '', { w: 2.2 }),
    flower:
      [0, 72, 144, 216, 288]
        .map(a => s(el(14 * Math.sin((a * Math.PI) / 180), -14 * Math.cos((a * Math.PI) / 180), 10), 'red', { gap: 3.4, w: 2 }))
        .join('') + s(el(0, 0, 8), 'yellow', { gap: 2.6, w: 2 }),
    nuts:
      s('M-16 -2Q-20 -16 -4 -18Q14 -18 14 -2Q10 18 -2 20Q-12 16 -16 -2Z', 'haira', { gap: 3 }) +
      L('M-18 -4Q-2 -12 16 -4', { w: 2.4 }),
    kiwi:
      s(el(0, 0, 20), 'green', { gap: 3 }) +
      s(el(0, 0, 6), '', { line: 0 }) +
      [0, 60, 120, 180, 240, 300]
        .map(
          a =>
            `<circle cx="${(11 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(11 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" r="1.8" fill="#26262e"/>`,
        )
        .join(''),
    cherries:
      L('M-9 4Q-4 -14 8 -22Q8 -8 10 6', { w: 2.6 }) +
      s(el(-10, 11, 10), 'red', { gap: 2.6 }) +
      s(el(11, 13, 10), 'red', { gap: 2.6 }),
    cat: cat(0, 4, 1),
    sun:
      [0, 45, 90, 135, 180, 225, 270, 315]
        .map(a =>
          L(
            `M${(20 * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(20 * Math.sin((a * Math.PI) / 180)).toFixed(1)}L${(29 * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(29 * Math.sin((a * Math.PI) / 180)).toFixed(1)}`,
            { w: 3 },
          ),
        )
        .join('') + s(el(0, 0, 14), 'yellow', { gap: 3 }),
    bike:
      s(el(-16, 11, 12), '', { w: 2.6 }) +
      s(el(16, 11, 12), '', { w: 2.6 }) +
      L('M-16 11L-6 -8H10L0 11H-16M10 -8L16 11M-6 -8L-9 -15M-14 -15H-4M10 -8L8 -17H16M0 11L-6 -8', { w: 3, ink: 'red' }),
    ball: s(el(0, 0, 24), 'red', { gap: 3.6 }) + L('M-24 0Q0 -12 24 0M0 -24Q12 0 0 24', { w: 2.4 }),
    no: L('M-26 -26L26 26', { w: 6, ink: 'red' }),
  };
  const symbols = `<svg width="0" height="0" class="sprite" aria-hidden="true">${Object.entries(p)
    .map(([k, v]) => `<symbol id="art-${k}" viewBox="-32 -32 64 64">${v}</symbol>`)
    .join('')}</svg>`;
  // ---- the cake, 280 x 300. Each piece appears when the robot adds it.
  const use = (x, y, z, c = '') => `<use class="${c}" x="${x - z / 2}" y="${y - z / 2}" width="${z}" height="${z}"/>`;
  const cake = [
    L('M20 232H260', { w: 9 }),
    L('M64 236V292M216 236V292', { w: 7 }),
    G('piece base', s('M34 142H246V228H34Z', '', { w: 3.2 })),
    G(
      'piece icing',
      s(
        'M34 130Q34 122 44 122H236Q246 122 246 130V156Q234 176 220 158Q206 180 192 158Q178 178 164 158Q150 180 136 158Q122 178 108 158Q94 180 80 158Q66 178 34 156Z',
        'icing',
        { gap: 4, w: 3.2 },
      ),
    ),
    G('piece name', `<text x="140" y="214" text-anchor="middle" font-size="38"></text>`),
    G('piece top', use(140, 92, 72)),
    G('piece candles', Array.from({ length: 8 }, () => `<use href="#art-candle" y="76" width="50" height="50"/>`).join('')),
    G(
      'piece food',
      [
        [52, 124],
        [108, 128],
        [178, 127],
        [230, 124],
        [60, 206],
        [222, 206],
      ]
        .map(([x, y]) => use(x, y, 40))
        .join(''),
    ),
  ].join('');

  const sprite = o =>
    `<svg width="0" height="0" class="sprite" aria-hidden="true">${Object.entries(o)
      .map(([k, [box, ...v]]) => `<symbol id="art-${k}" viewBox="${box}">${v.join('')}</symbol>`)
      .join('')}</svg>`;
  // ---- lesson 1: the parts of a creature, 100 x 110
  const B = '0 0 100 110';
  const creature = sprite({
    round: [B, s(el(50, 60, 33), 'c', { gap: 3.4, w: 3 })],
    square: [B, s(rr(18, 28, 64, 62, 9), 'c', { gap: 3.4, w: 3 })],
    antenna: [B, L('M50 32Q46 22 50 14', { w: 3.4 }), s(el(50, 9, 7), 'yellow', { gap: 2.4 })],
    legs: [B, L('M36 86V104H27M64 86V104H73', { w: 4.4 })],
    spots: [
      B,
      ...[
        [34, 79, 5],
        [50, 84, 5.5],
        [66, 78, 5],
        [27, 64, 4],
        [73, 62, 4],
      ].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--ink)"/>`),
    ],
    eyes: [
      B,
      s(el(41, 54, 8.5), '', { under: 'eye', w: 2.4, ...e }),
      s(el(60, 54, 8.5), '', { under: 'eye', w: 2.4, ...e }),
      `<circle cx="43" cy="55" r="3.6" fill="#26262e"/><circle cx="62" cy="55" r="3.6" fill="#26262e"/>`,
      L('M43 69Q51 75 59 69', { w: 2.6, ...e }),
    ],
  });
  const me = 'what-does-ai-remember/';
  const w = (f, t) => write(path.join(GAMES, f), clean(t) + '\n');
  w('robot-actor.svg', `<svg class="actor" data-mood="calm" viewBox="0 -4 264 326" aria-hidden="true">${robot}</svg>`);
  w('friends.svg', `<svg class="actor" data-mood="calm" viewBox="0 -4 200 306" aria-hidden="true">${kids}</svg>`);
  w(me + 'pieces.svg', symbols);
  w(me + 'cake.svg', `<svg viewBox="0 40 280 260" role="img" aria-label="An empty table">${cake}</svg>`);
  w('how-does-a-machine-learn/creatures.svg', creature);
  const Z = '-32 -32 64 64',
    dot = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#26262e"/>`;
  w(
    'what-is-a-neural-network/animals.svg',
    sprite({
      cat: [Z, cat(0, 4, 1, 'yellow')],
      dog: [Z, at(0, 4, 1.02, dog(0, 0, 1, 'yellow'))],
      rabbit: [
        Z,
        s('M-12 -6C-20 -34 -6 -36 -5 -10ZM12 -6C20 -34 6 -36 5 -10Z', 'sun', { gap: 3 }),
        s(el(0, 10, 19, 17), '', { gap: 3 }),
        dot(-7, 6),
        dot(7, 6),
        s(el(0, 13, 3, 2.4), 'red', { gap: 2, w: 1.8 }),
        L('M-5 13L-28 9M-5 16L-27 18M5 13L28 9M5 16L27 18M0 16V21', { w: 1.8 }),
      ],
      owl: [
        Z,
        s('M-22 -28L-10 -20H10L22 -28C26 -8 26 26 0 28C-26 26 -26 -8 -22 -28Z', 'haira', { gap: 3.4 }),
        s(el(-9, -6, 8.5), '', { under: 'eye', ...e, w: 2.2 }),
        s(el(9, -6, 8.5), '', { under: 'eye', ...e, w: 2.2 }),
        dot(-9, -6, 3.6),
        dot(9, -6, 3.6),
        s('M-4 2H4L0 10Z', 'yellow', { gap: 2, w: 1.8 }),
        L('M-8 17Q-4 21 0 17Q4 21 8 17', { w: 2 }),
      ],
      ears: [Z, s('M-28 22L-22 -24L-2 4ZM28 22L22 -24L2 4Z', 'yellow', { gap: 3 })],
      whiskers: [
        Z,
        s(el(0, 0, 7, 6), 'red', { gap: 2.4 }),
        L('M-10 -3L-29 -10M-10 1H-30M-10 5L-28 13M10 -3L29 -10M10 1H30M10 5L28 13', { w: 3 }),
      ],
      barks: [Z, s('M-28 -8H-14L4 -22V22L-14 8H-28Z', 'blue', { gap: 3 }), L('M12 -10Q18 0 12 10M20 -17Q30 0 20 17', { w: 3.4 })],
      bulb: [
        '-40 -52 80 104',
        s('M-14 22C-14 8 -30 2 -30 -18C-30 -38 -16 -48 0 -48C16 -48 30 -38 30 -18C30 2 14 8 14 22Z', 'bulb', { gap: 3.4, w: 3 }),
        s(rr(-12, 24, 24, 18, 4), 'blue', { gap: 3 }),
        L('M-8 18L-6 -8L0 2L6 -8L8 18', { w: 2.2 }),
      ],
    }),
  );
  const mail = [Z, s(rr(-27, -18, 54, 38, 4), '', { gap: 3, w: 3 }), L('M-26 -16L0 6L26 -16', { w: 2.8, ink: 'red' })];
  // ---- lesson 10: the tools, and the flag at the end
  w(
    'what-is-an-agent/tools.svg',
    sprite({
      calendar: [
        Z,
        s(rr(-24, -20, 48, 44, 5), '', { gap: 3, w: 3 }),
        s(rr(-24, -20, 48, 13, 4), 'red', { gap: 2.6 }),
        L('M-12 -27V-15M12 -27V-15', { w: 4 }),
        [
          [-13, 3],
          [0, 3],
          [13, 3],
          [-13, 14],
          [0, 14],
        ]
          .map(([x, y]) => dot(x, y, 2.6))
          .join('')
          .replace(/#26262e/g, 'var(--ink)'),
      ],
      weather: [
        Z,
        s(el(10, -12, 11), 'yellow', { gap: 3 }),
        s('M-20 10C-32 8 -28 -8 -16 -8C-12 -22 10 -20 12 -8C26 -8 26 10 14 10Z', 'sky', { gap: 3, w: 3 }),
        L('M-14 16L-18 26M-1 16L-5 26M12 16L8 26', { w: 3.4, ink: 'blue' }),
      ],
      trains: [
        Z,
        s('M-20 18V-14Q-20 -26 0 -26Q20 -26 20 -14V18Z', 'green', { gap: 3.2, w: 3 }),
        s(rr(-14, -17, 12, 13, 2), '', { under: 'eye', ...e, w: 2.2 }),
        s(rr(2, -17, 12, 13, 2), '', { under: 'eye', ...e, w: 2.2 }),
        s(el(-10, 8, 4), 'yellow', { gap: 2, w: 2 }),
        s(el(10, 8, 4), 'yellow', { gap: 2, w: 2 }),
        L('M-14 18L-22 29M14 18L22 29M-18 25H18', { w: 3 }),
      ],
      mail,
      card: [Z, s(rr(-27, -18, 54, 36, 5), 'blue', { gap: 3, w: 3 }), L('M-26 -7H26', { w: 7 }), L('M-19 9H-4', { w: 3 })],
      calculator: [
        Z,
        s(rr(-19, -27, 38, 54, 5), 'yellow', { gap: 3.4, w: 3 }),
        s(rr(-13, -21, 26, 11, 2), '', { under: 'eye', ...e, w: 2.2 }),
        [
          [-9, -2],
          [0, -2],
          [9, -2],
          [-9, 8],
          [0, 8],
          [9, 8],
          [-9, 18],
          [0, 18],
          [9, 18],
        ]
          .map(([x, y]) => dot(x, y, 2.8))
          .join(''),
      ],
      flag: [Z, L('M-14 28V-28', { w: 4 }), s('M-13 -27L22 -16L-13 -3Z', 'red', { gap: 3, w: 3 })],
    }),
  );
  w('how-do-we-know-it-did-well/mail.svg', sprite({ mail }));
};
