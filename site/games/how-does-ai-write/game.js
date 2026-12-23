// Two games: guess the favorite word of the robot, and turn the surprise dial.
// In English the answers are the real ones of GPT-2. In Spanish they are invented (invented.js), and the page says so.
{
const t = WORDS[document.documentElement.lang];
const { tree, surprise } = INVENTED[document.documentElement.lang] ?? { tree: TREE, surprise: SURPRISE };
const $ = id => document.getElementById(id);
const percent = x => x > 0 && x < 1 ? '<1%' : Math.round(x) + '%';
const clean = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const bar = (label, p, width, color, note = '') => `<div class="bar"><span>${label}${note ? `<small>${note}</small>` : ''}</span><div>${p ? `<i style="width:${width}%;--c:var(--${color})"></i>` : ''}</div><span>${percent(p).replace('<', '&lt;')}</span></div>`;

// ---- Guess the favorite word
{
const root = $('guess'), ui = Play.ui(root), robot = Play.actor(root.querySelector('.actor'));
const START = t.start, NEED = 2;
const name = w => t.sign(w.trim()) || w.trim();
let node, text, turns, ended;

const next = () => {
  const left = turns.length;
  if (ended) return;
  ui.now(left ? t.now.more : t.now.first, { again: left ? 'start' : '' });
};
const ask = () => {
  $('sentence').innerHTML = `${text} <i></i>`;
  $('words').innerHTML = node.o.map(([w]) => w).sort().map(w => `<button class="note" data-word="${w}"><span>${name(w)}</span></button>`).join('');
  $('chances1').innerHTML = '';
  robot.mood('happy'); robot.look($('sentence'));
  ui.says('left', turns.length ? t.says.more : t.says.first);
  next();
};
const pick = (el, _, rest) => {
  const word = el.dataset.word, options = node.o, i = options.findIndex(([w]) => w === word), [best, most] = options[0];
  Play.move([el], () => { rest(); $('sentence').querySelector('i').replaceWith(el); el.classList.add('placed'); el.disabled = true; });
  Play.sound('put');
  text += (word.startsWith(' ') ? ' ' : '') + `<b>${word.trim()}</b>`;
  turns.push({ word: name(word), chance: options[i][1], best: name(best), most, hit: !i });
  node = node.c?.[i];
  ended = !node || word === '.';
  for (const b of $('words').children) b.disabled = true;
  const others = 100 - options.reduce((sum, [, p]) => sum + p, 0), max = Math.max(others, most);
  $('chances1').innerHTML = `<div class="bars">${options.map(([w, p], k) => bar(name(w), p, p / max * 100, w === word ? 'yellow' : 'red', w === word ? t.yourPick : k ? '' : t.itsFavorite)).join('')}${bar(t.others, others, others / max * 100, 'blue')}</div>`;
  robot.mood(i ? 'calm' : 'proud'); robot.look($('chances1'));
  Play.show(root.querySelector('.cast'));
  ui.says('left', i ? t.says.miss(name(best)) : t.says.hit(name(best)));
  if (ended) return finish();
  ui.now(t.now.again(turns.filter(x => x.hit).length, turns.length), { go: t.go.next, call: true, again: 'start' });
  ui.go.focus({ preventScroll: true });
};
const finish = () => {
  const hits = turns.filter(x => x.hit).length, good = hits >= NEED;
  robot.mood(good ? 'happy' : 'calm');
  ui.report({
    good,
    title: good ? t.report.won : t.report.lost(hits, turns.length),
    score: `${t.report.together(text.replace(/<\/?b>/g, ''))} ${good ? t.report.guessed(hits, turns.length) : t.report.needed(NEED)}`,
    rows: turns.map((x, i) => ({ good: x.hit || null, text: t.report.row(i + 1, x.word, percent(x.chance).replace('<', '&lt;')), why: x.hit ? t.report.hit : t.report.miss(x.best, percent(x.most).replace('<', '&lt;')) })),
    tip: good ? '' : t.report.tip,
    learned: t.report.learned,
  });
  ui.now(good ? t.now.won : t.now.lost, { again: 'done' });
};
const start = () => { node = tree; text = START; turns = []; ended = false; ui.clear(); ui.goal(t.goal(NEED)); ask(); };
Play.drag(root, '.note', { targets: () => [$('sentence')], drop: pick, follow: robot.look });
ui.go.onclick = () => { ask(); $('words').firstChild.focus({ preventScroll: true }); };
ui.again.onclick = () => { start(); Play.show(root.querySelector('.scene'), 'start'); $('words').firstChild.focus({ preventScroll: true }); };
start();
}

// ---- The surprise dial (temperature)
{
const root = $('dial'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
const LEVELS = t.dial.levels, MOODS = ['calm', 'happy', 'happy', 'dizzy', 'dizzy'];
const used = surprise.dial.map(() => 0);
let level, written, found, busy;

const missions = () => [
  { text: t.dial.missions.same, done: found.same },
  { text: t.dial.missions.different, done: found.different },
  { text: t.dial.missions.wild, done: found.wild },
];
const show = () => {
  const { chance } = surprise.dial[level], others = Math.max(0, 100 - chance.reduce((a, b) => a + b));
  $('level').textContent = LEVELS[level];
  $('heat').setAttribute('aria-valuetext', LEVELS[level]);
  root.querySelector('.knobs i').style.rotate = `${level * 60 - 120}deg`;
  $('chances').innerHTML = `<div class="bars">${surprise.words.map((w, i) => bar(w.trim(), chance[i], chance[i], 'red')).join('')}${bar(t.dial.others, others, others, 'blue')}</div>`;
};
const next = () => {
  const list = missions(), at = list.findIndex(m => !m.done), last = written.at(-1);
  ui.missions(list);
  const hint = [t.dial.hints.same, t.dial.hints.different, last?.level > 2 ? t.dial.hints.read : t.dial.hints.wild][at];
  ui.now(at < 0 ? t.dial.done : t.dial.mission(at + 1, hint), { go: busy ? t.dial.writing : t.dial.go, ready: !busy, more: !busy && !found.wild && last?.level > 2 ? t.dial.nonsense : '', again: at < 0 ? 'done' : written.length ? 'start' : '' });
};
const write = async () => {
  const wait = story.begin(), { endings } = surprise.dial[level], ending = endings[used[level]++ % endings.length], now = level;
  const all = Object.values(found).every(Boolean);
  busy = true;
  ui.clear();
  next();
  robot.mood(MOODS[now]); robot.look($('ending'));
  ui.says('left', t.dial.luck[now]);
  Play.show(root.querySelector('.cast'));
  $('ending').removeAttribute('aria-live');
  let line = surprise.start;
  $('ending').innerHTML = `${line}<i></i>`;
  await wait(500);
  for (const bit of ending.match(/\s*\S+/g)) {
    line += `<b>${clean(bit)}</b>`;
    $('ending').innerHTML = `${line}<i></i>`;
    Play.sound('add');
    await wait(now > 2 ? 150 : 210);
  }
  $('ending').setAttribute('aria-live', 'polite');
  const shown = clean(ending) + (/[.!?]"?$/.test(ending) ? '' : ' …');
  $('ending').innerHTML = `${surprise.start}<b>${shown}</b>`;
  busy = false;
  const twin = written.find(w => w.ending === ending), other = now > 0 && now < 3 && written.find(w => w.level > 0 && w.level < 3 && w.ending !== ending);
  written.push({ level: now, ending, shown });
  let text = now > 2 ? t.dial.says.sense : t.dial.says.written;
  if (twin && !found.same) { found.same = { shown, level: now }; text = t.dial.says.same; Play.sound('good'); }
  else if (twin) text = t.dial.says.before;
  if (other && !found.different) { found.different = { a: other.shown, b: shown }; text = t.dial.says.different; Play.sound('good'); }
  ui.says('left', text);
  next();
  if (!all && Object.values(found).every(Boolean)) finish();
};
const nonsense = () => {
  const last = written.at(-1);
  found.wild = { shown: last.shown, level: last.level };
  Play.sound('good');
  ui.says('left', t.dial.says.wild);
  next();
  if (Object.values(found).every(Boolean)) finish();
};
const finish = () => {
  const said = s => `“…${s}”`;
  ui.report({
    good: true,
    title: t.dial.report.title,
    score: t.dial.report.score(written.length),
    rows: [
      { good: true, text: t.dial.report.same, why: `${said(found.same.shown)} ${t.dial.report.level(LEVELS[found.same.level])} ${found.same.level ? t.dial.report.luckyTwin : t.dial.report.noLuck}` },
      { good: true, text: t.dial.report.different, why: t.dial.report.two(said(found.different.a), said(found.different.b)) },
      { good: true, text: t.dial.report.wild, why: `${said(found.wild.shown)} ${t.dial.report.level(LEVELS[found.wild.level])} ${t.dial.report.rare}` },
    ],
    learned: t.dial.report.learned,
  });
};
const start = () => {
  story.cancel();
  level = 0; written = []; found = { same: null, different: null, wild: null }; busy = false;
  $('heat').value = 0;
  ui.clear();
  ui.goal(t.dial.goal);
  $('ending').textContent = `${surprise.start} …`;
  robot.mood('happy'); robot.look(null);
  ui.says('left', t.dial.says.hello);
  show(); next();
};
$('heat').oninput = () => { level = +$('heat').value; show(); if (!busy) { robot.mood(MOODS[level]); } };
ui.go.onclick = write;
ui.more.onclick = nonsense;
ui.again.onclick = () => { start(); Play.show(root.querySelector('.scene'), 'start'); $('heat').focus({ preventScroll: true }); };
start();
}
$('game').hidden = false;
}
