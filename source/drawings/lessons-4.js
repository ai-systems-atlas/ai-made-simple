// Drawings of lessons 10, 11, 12 and "Create your own agent". setSeed picks how the crayon lines shake: see generate.js.
const K = require('./scene');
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
} = K;
setSeed(277);
const wrench = at(
  268,
  112,
  1,
  `<g transform="rotate(20)">${s('M-7 -8V34Q0 42 7 34V-8Q20 -14 20 -30L10 -22H-10L-20 -30Q-20 -14 -7 -8Z', 'red', { gap: 3.4 })}</g>`,
);
const spoon = at(
  268,
  112,
  1,
  `<g transform="rotate(14)">${L('M0 -6V38', { w: 7 })}${s(el(0, -22, 13, 17), 'blue', { gap: 3.4 })}</g>`,
);
const starH = at(268, 112, 1, s(star(0, 0, 30), 'yellow', { gap: 3.4 }));
// tool drawings, 100 wide
const ic = {
  sun:
    s(el(0, 0, 20), 'yellow', { gap: 3.4 }) +
    L('M0 -32V-26M0 26V32M-32 0H-26M26 0H32M-22 -22L-18 -18M18 18L22 22M22 -22L18 -18M-18 18L-22 22', { w: 3.4 }),
  cal: s(rr(-28, -24, 56, 52, 5), '') + s('M-28 -24H28V-10H-28Z', 'red', { gap: 3 }) + L('M-14 2H-6M6 2H14M-14 16H-6', { w: 4 }),
  calc:
    s(rr(-22, -30, 44, 60, 5), 'blue', { gap: 4 }) +
    s(rr(-14, -23, 28, 14, 2), '') +
    L('M-12 2H-8M0 2H4M10 2H13M-12 16H-8M0 16H4M10 16H13', { w: 4.4 }),
  mail: s(rr(-32, -22, 64, 44, 4), '') + L('M-32 -20L0 6L32 -20', { w: 3 }),
  book: s(rr(-24, -28, 48, 56, 4), 'green', { gap: 4 }) + L('M-14 -28V28', { w: 3 }),
};
const tool = (x, y, k, t, c = 'sheet') =>
  box(x, y, 150, 170, c, 14) + at(x + 75, y + 66, 1.35, ic[k]) + T(x + 75, y + 150, t, 36 * Math.min(1, 140 / W(t, 36)), { a: 0.5 });
const umb = at(
  1010,
  215,
  1.9,
  L('M0 0V44Q0 56 12 54', { w: 5 }),
  s('M-50 2C-46 -52 46 -52 50 2Q38 -10 26 2Q13 -10 0 2Q-13 -10 -26 2Q-38 -10 -50 2Z', 'red', { gap: 4 }),
);
const chef = (x, y, z, c, b = 1) =>
  at(
    x,
    y,
    z,
    s('M-20 -26C-40 -30 -36 -58 -18 -54C-12 -70 12 -70 18 -54C36 -58 40 -30 20 -26V-14H-20Z', '', {}),
    s(rr(-26, -14, 52, 42, 14), c, { gap: 4 }),
    '<circle cx="-9" cy="4" r="4.4" fill="var(--ink)"/><circle cx="9" cy="4" r="4.4" fill="var(--ink)"/>',
    L('M-8 15Q0 21 8 15', { w: 2.6 }),
    b ? s(rr(-20, 28, 40, 34, 8), c, { gap: 4 }) : '',
  );
const bowl = (x, y, z, c) =>
  at(
    x,
    y,
    z,
    s('M-34 0H34C32 26 16 32 0 32C-16 32 -32 26 -34 0Z', c, { gap: 4 }),
    L('M-12 -10Q-18 -18 -12 -26M8 -10Q2 -18 8 -26', { w: 3 }),
  );
const cake = (x, y, z) =>
  at(
    x,
    y,
    z,
    s(rr(-34, 0, 68, 32, 4), 'red', { gap: 4 }),
    s(rr(-22, -20, 44, 20, 4), 'yellow', { gap: 4 }),
    L('M0 -20V-36', { w: 4 }),
    `<circle cx="0" cy="-41" r="4.5" fill="var(--hot)" stroke="var(--ink)" stroke-width="2"/>`,
  );
const salad = (x, y, z) =>
  at(
    x,
    y,
    z,
    s(el(-14, -4, 13), 'green', { gap: 3 }),
    s(el(8, -8, 14), 'green', { gap: 3 }),
    s(el(20, -2, 8), 'red', { gap: 3 }),
    s('M-34 0H34C32 26 16 32 0 32C-16 32 -32 26 -34 0Z', 'blue', { gap: 4 }),
  );
const invite = (d, c = 'sheet') =>
  box(430, 60, 330, 300, 'sheet', 10) +
  at(700, 106, 0.7, cake(0, 0, 1)) +
  T(456, 122, "Leo's party!", 44 * Math.min(1, 205 / W("Leo's party!", 44, C)), { f: C }) +
  (c == 'sheet' ? '' : `<rect x="446" y="158" width="200" height="56" rx="10" fill="var(--${c})"/>`) +
  T(456, 202, d, 44) +
  T(456, 262, '4 pm', 44) +
  T(456, 322, 'At the park', 44);
const lst = m =>
  box(800, 60, 350, 300, 'sheet', 10) +
  T(826, 122, 'My list', 44, { f: C }) +
  ['Right day?', 'Right time?', 'Right place?']
    .map((t, i) => T(826, 202 + i * 60, t, 42) + (m[i] === undefined ? '' : (m[i] ? yes : no)(1100, 186 + i * 60, 0.95)))
    .join('');
const tries = (y, bad, n) =>
  Array.from({ length: 10 }, (_, i) => (bad.includes(i) ? no : yes)(456 + i * 56, y, 0.85)).join('') +
  T(1024, y + 18, n, 48, { f: C });
const sheet = (n, x = 430) =>
  box(x, 36, 720, 380, 'sheet', 12) +
  ['1. The job', '2. What it must know', '3. Its tools', '4. When it must ask me', '5. How I check it']
    .map(
      (t, i) =>
        T(x + 30, 96 + i * 70, t, 46) + (i < n ? yes(x + 650, 82 + i * 70, 1) : box(x + 628, 60 + i * 70, 42, 42, 'sheet', 8)),
    )
    .join('');
module.exports = {
  'what-is-an-agent'() {
    const Q = say(470, 36, 'Do I need an umbrella tomorrow?', 'sheet', 42);
    const T3 = h =>
      tool(470, 170, 'sun', 'weather', h == 0 ? 'hot' : 'sheet') +
      tool(650, 170, 'cal', 'calendar', h == 1 ? 'hot' : 'sheet') +
      tool(830, 170, 'calc', 'calculator', h == 2 ? 'hot' : 'sheet');
    lesson(
      'what-is-an-agent',
      'The robot gets a goal: do I need an umbrella tomorrow? It thinks, picks the weather tool, looks at the result, and answers yes.',
      wrench,
      [
        ['You give it a goal.', Q],
        ['It thinks: what do I need?', Q + tag(470, 200, "I need tomorrow's weather", 'hot', 46)],
        ['It picks a tool.', Q + T3(0)],
        [
          'It looks at the result.',
          Q + tool(470, 170, 'sun', 'weather', 'hot') + arrow(640, 255, 710, 255) + tag(730, 222, 'Rain at 3 pm', 'sheet', 46),
        ],
        [
          'Not enough? It goes around again.',
          ['think', 'use a tool', 'look'].map((t, i) => tag([450, 700, 960][i], 180, t, 'sheet', 46)).join('') +
            arrow(588, 216, 690, 216) +
            arrow(908, 216, 952, 216) +
            `<path d="M1010 262C1000 390 540 390 510 268" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/>` +
            L('M494 292L510 266L530 290', { w: 6, ink: 'red' }),
        ],
        ['Goal reached!', say(470, 120, 'Yes, take it!', 'ok', 52) + umb],
      ],
      { key: 2 },
    );
    strip('what-is-an-agent', 'The robot gets a goal, picks the weather tool, looks at the result, and answers.', wrench, [
      ['You give it a goal.', says(80, 116, ['Do I need an', 'umbrella tomorrow?'], 'sheet', 50)],
      [
        'It picks a tool.',
        [
          ['sun', 'weather'],
          ['cal', 'calendar'],
          ['calc', 'calculator'],
        ]
          .map(([k, t], i) => tool(48 + i * 170, 118, k, t, i ? 'sheet' : 'hot'))
          .join(''),
      ],
      [
        'It looks at the result.',
        tool(48, 118, 'sun', 'weather', 'hot') + arrow(212, 203, 262, 203) + tag(276, 168, 'Rain at 3 pm', 'sheet', 46),
      ],
      [
        'Enough? Then it answers.',
        at(
          293,
          190,
          1.5,
          L('M0 0V44Q0 56 12 54', { w: 5 }),
          s('M-50 2C-46 -52 46 -52 50 2Q38 -10 26 2Q13 -10 0 2Q-13 -10 -26 2Q-38 -10 -50 2Z', 'red', { gap: 4 }),
        ) +
          say(275, 365, 'Take it!', 'ok', 50) +
          T(290, 515, 'If not, back to 2.', 42),
      ],
    ]);
    save(
      'lunch-with-ana',
      1200,
      440,
      'Goal: invite Ana to lunch on a day when I am free. Tools: mail, calendar, contacts, calculator.',
      'sun',
      T(60, 82, 'Goal: "Invite Ana to lunch on a day I\'m free"', 48, { f: C }) +
        tool(60, 130, 'mail', 'mail') +
        tool(250, 130, 'cal', 'calendar') +
        tool(440, 130, 'book', 'contacts') +
        tool(630, 130, 'calc', 'calculator') +
        T(60, 370, 'Which tool goes first? Which one is not needed?', 46) +
        T(60, 418, 'And when should it stop and ask you?', 46),
    );
  },
  'how-do-many-agents-work-together'() {
    const head = chef(530, 190, 1.7, 'yellow'),
      X = [770, 930, 1090],
      cs = ['red', 'green', 'blue'];
    const cooks = f => X.map((x, i) => chef(x, 150, 1.15, cs[i]) + (f ? f[i](x, 300) : '')).join('');
    const dishes = [(x, y) => bowl(x, y, 1.3, 'red'), (x, y) => salad(x, y, 1.3), (x, y) => cake(x, y, 1.3)];
    lesson(
      'how-do-many-agents-work-together',
      'A big dinner order arrives. A head chef splits it between three cooks, a taster checks every dish, and the chef puts it all together.',
      spoon,
      [
        ['A big order: dinner for twenty!', head + tag(720, 150, 'soup, salad and cake', 'hot', 46)],
        [
          'The head chef splits the work.',
          head +
            X.map(
              (x, i) =>
                arrow(630, 190, 704, [96, 204, 312][i]) +
                tag(x - 50 + [0, -160, -320][i], [60, 170, 280][i], ['soup', 'salad', 'cake'][i], 'hot', 44),
            ).join(''),
        ],
        [
          'Each cook gets one job.',
          head +
            cooks([
              (x, y) => T(x, y, 'soup', 40, { a: 0.5 }),
              (x, y) => T(x, y, 'salad', 40, { a: 0.5 }),
              (x, y) => T(x, y, 'cake', 40, { a: 0.5 }),
            ]),
        ],
        ['They all cook at the same time.', head + cooks(dishes)],
        [
          'A taster checks every dish.',
          chef(530, 190, 1.7, 'blue') +
            [0, 1, 2].map(i => dishes[i](X[i], 220) + (i == 1 ? no : yes)(X[i], 120, 1.2)).join('') +
            T(930, 350, 'More salt!', 44, { a: 0.5 }),
        ],
        [
          'The chef serves it all together.',
          head + box(690, 290, 470, 26, 'sheet', 13) + dishes[0](770, 244) + dishes[1](925, 244) + dishes[2](1080, 244),
        ],
      ],
      { key: 3 },
    );
    const X4 = [120, 293, 466];
    strip(
      'how-do-many-agents-work-together',
      'A big order is split between three cooks, a taster checks every dish, and everything is served together.',
      spoon,
      [
        [
          'A big order arrives.',
          tag(70, 140, 'soup, salad and cake', 'hot', 50) + T(290, 400, 'Dinner for', 48) + T(290, 456, 'twenty!', 48),
        ],
        [
          'Each cook gets one job.',
          X4.map((x, i) => chef(x, 178, 0.95, cs[i]) + T(x, 290, ['soup', 'salad', 'cake'][i], 42, { a: 0.5 })).join(''),
        ],
        [
          'A taster checks it all.',
          X4.map((x, i) => dishes[i](x, 240) + (i == 1 ? no : yes)(x, 140, 1.2)).join('') +
            say(275, 365, 'More salt!', 'sheet', 46),
        ],
        [
          'Everything goes together.',
          box(50, 276, 486, 24, 'sheet', 12) + X4.map((x, i) => dishes[i](x, 232)).join('') + T(290, 430, 'Dinner is ready!', 46),
        ],
      ],
    );
    const c = (y, n, t) => tag(60, y, n, 'hot', 46) + T(150, y + 50, t, 46);
    save(
      'one-or-many',
      1200,
      380,
      'A: Write a birthday card. B: Compare 30 hotels. C: Write a bedtime story.',
      'sun',
      T(60, 80, 'One cook or a team?', 50, { f: C }) +
        c(120, 'A', 'Write a birthday card.') +
        c(205, 'B', 'Compare 30 hotels, one page each.') +
        c(290, 'C', 'Write a short bedtime story.'),
    );
  },
  'how-do-we-know-it-did-well'() {
    lesson(
      'how-do-we-know-it-did-well',
      'A teacher checks a party invitation with a list. The day is wrong, so it gets fixed and tested again with ten examples.',
      starH,
      [
        [
          'The robot made an invitation.',
          invite('Sunday') +
            T(810, 150, 'You asked for:', 44, { f: C }) +
            T(810, 214, 'Saturday, 4 pm,', 44) +
            T(810, 270, 'at the park', 44),
        ],
        ['It looks nice. But is it right?', invite('Sunday') + T(930, 290, '?', 220, { f: C })],
        ['The teacher uses a list.', invite('Sunday') + lst([])],
        ['Wrong day! Now we can fix it.', invite('Sunday', 'bad') + lst([0, 1, 1])],
        ['One try can be luck. Try ten.', T(430, 110, 'Ten different invitations', 46) + tries(200, [1, 4, 6, 8], '6 of 10')],
        [
          'Change something. Test again.',
          T(430, 90, 'Before', 44) + tries(150, [1, 4, 6, 8], '6 of 10') + T(430, 270, 'After', 44) + tries(330, [6], '9 of 10'),
        ],
      ],
      { key: 3 },
    );
    const t5 = (y, bad) =>
      Array.from({ length: 10 }, (_, i) =>
        (bad.includes(i) ? no : yes)(84 + (i % 5) * 104, y + Math.floor(i / 5) * 84, 1.1),
      ).join('');
    strip(
      'how-do-we-know-it-did-well',
      'A teacher checks an invitation with a list, tries ten, changes something and tries again.',
      starH,
      [
        [
          'It made an invitation.',
          box(150, 100, 290, 208, 'sheet', 10) +
            ["Leo's party!", 'Sunday, 4 pm', 'At the park']
              .map((t, i) => T(174, 156 + i * 58, t, 44, i ? {} : { f: C }))
              .join('') +
            T(290, 400, 'You asked for', 44) +
            T(290, 454, 'Saturday.', 44),
        ],
        [
          'A list finds the mistake.',
          box(110, 100, 370, 208, 'sheet', 10) +
            ['Right day?', 'Right time?', 'Right place?']
              .map((t, i) => T(140, 156 + i * 60, t, 46) + (i ? yes : no)(430, 140 + i * 60, 1))
              .join(''),
        ],
        ['One can be luck. Try ten.', t5(160, [1, 4, 6, 8]) + T(300, 440, '6 of 10', 60, { f: C })],
        ['Change it. Test again.', t5(160, [6]) + T(300, 440, '9 of 10', 60, { f: C })],
      ],
    );
    save(
      'you-are-the-teacher',
      1200,
      500,
      'Task: explain rain to a six-year-old in two sentences or fewer, without hard words. Answer: Water goes up from the sea and makes clouds. When the clouds get heavy, water falls down. We call this precipitation. List: is it true, two sentences or fewer, no hard words.',
      'sun',
      T(60, 76, 'Task: explain rain to a six-year-old', 48, { f: C }) +
        box(60, 106, 1080, 200, 'sheet', 10) +
        [
          'Water goes up from the sea and makes clouds.',
          'When the clouds get heavy, water falls down.',
          'We call this precipitation.',
        ]
          .map((t, i) => T(90, 164 + i * 56, t, 44))
          .join('') +
        ['Is it true?', 'Two sentences or fewer?', 'No hard words?']
          .map((t, i) => box(60, 328 + i * 54, 38, 38, 'sheet', 7) + T(118, 362 + i * 54, t, 44))
          .join(''),
    );
  },
  'create-your-own-agent'() {
    const pencil = `<g transform="translate(268 66) rotate(188)">${K.pencil()}</g>`;
    const w = (x, y, t, c) => tag(x, y, t, c, 46);
    lesson(
      'create-your-own-agent',
      'You choose a small task, fill in a sheet with five questions, give it to Claude or Codex, and try the result with something small.',
      pencil,
      [
        [
          'Choose one small, boring task.',
          w(430, 100, 'plan world peace', 'bad') + no(860, 136, 1.3) + w(430, 230, 'tidy my notes', 'ok') + yes(860, 266, 1.3),
        ],
        ['Fill in the sheet.', sheet(5)],
        [
          'Give it to Claude or Codex.',
          at(430, 60, 0.5, `<g transform="translate(-430 -36)">${sheet(5)}</g>`) +
            arrow(810, 160, 880, 160) +
            w(900, 126, 'AI builds it', 'hot'),
        ],
        ['It asks. You decide.', say(470, 60, 'Can I move these 12 notes?', 'sheet', 44) + w(560, 230, 'Show me first', 'ok')],
        [
          'Try it with something small.',
          w(430, 130, '3 notes', 'hot') +
            arrow(590, 164, 660, 164) +
            w(680, 130, 'check', 'sheet') +
            arrow(825, 164, 890, 164) +
            yes(940, 164, 1.5),
        ],
        ['Fix the sheet and try again.', sheet(3)],
      ],
      { key: 1, kit: { pack: 1, book: 1, belt: 1, star: 1 } },
    );
    strip(
      'create-your-own-agent',
      'You choose a small task, fill in a sheet, give it to Claude or Codex, and try the result with a few notes.',
      pencil,
      [
        [
          'Choose one small task.',
          w(60, 112, 'plan world peace', 'bad') + no(490, 148, 1.2) + w(60, 216, 'tidy my notes', 'ok') + yes(490, 252, 1.2),
        ],
        [
          'Fill in the sheet.',
          box(130, 98, 330, 212, 'sheet', 10) +
            ['The job', 'What it knows', 'Its tools', 'When it asks', 'How I check']
              .map((t, i) => T(154, 136 + i * 39, t, 34) + yes(424, 126 + i * 39, 0.62))
              .join(''),
        ],
        [
          'Give it to the AI.',
          w(60, 140, 'Claude or Codex', 'hot') + says(292, 330, ['Can I move', 'these notes?'], 'sheet', 42),
        ],
        [
          'Try it. Fix the sheet.',
          w(48, 140, '3 notes', 'hot') +
            arrow(214, 175, 264, 175) +
            w(280, 140, 'check') +
            arrow(422, 175, 470, 175) +
            yes(512, 175, 1.3) +
            T(300, 410, 'Something wrong?', 40) +
            T(300, 460, 'Add a rule.', 40),
        ],
      ],
      { kit: { pack: 1, book: 1, belt: 1, star: 1 }, rx: 40 },
    );
    save(
      'agent-sheet',
      1200,
      760,
      'A filled sheet. 1 The job: put each note in the right folder. 2 What it must know: my folders are Home, School and Ideas. 3 Its tools: read, name and move notes, only in this folder. 4 When it must ask me: before moving anything; never delete. 5 How I check it: same number of notes as before.',
      'sun',
      [
        ['1. The job', 'Put each note in the right folder.'],
        ['2. What it must know', 'My folders are Home, School and Ideas.'],
        ['3. Its tools', 'Read, name and move notes. Only in this folder.'],
        ['4. When it must ask me', 'Before it moves anything. It never deletes.'],
        ['5. How I check it', 'Same number of notes as before. None is lost.'],
      ]
        .map(
          ([a, b], i) =>
            box(50, 34 + i * 140, 1100, 126, 'sheet', 12) + T(80, 86 + i * 140, a, 44, { f: C }) + T(80, 140 + i * 140, b, 44),
        )
        .join(''),
    );
  },
};
