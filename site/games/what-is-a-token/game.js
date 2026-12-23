// The player breaks words, and finds out what decides the number of pieces.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
const COLORS = ['green', 'yellow', 'red', 'blue'];

// All the words are in words.js. tokens() is in tokenizer.js.
const t = WORDS[document.documentElement.lang], pieces = t.pieces;
let found, tries, busy;

// The same word with one small change: a letter more, less or different. Capital letters and the space count too.
const near = (a, b) => {
  a = a.toLowerCase(); b = b.toLowerCase();
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0;
  while (i < a.length && a[i] === b[i]) i++;
  while (j < Math.min(a.length, b.length) - i && a.at(-1 - j) === b.at(-1 - j)) j++;
  return Math.max(a.length, b.length) - i - j <= 1;
};
const oneWord = t => /^\p{L}+$/u.test(t);
const missions = () => [
  { text: t.missions.long, done: found[0], test: (word, n) => oneWord(word) && [...word].length >= 8 && n === 1 },
  { text: t.missions.four, done: found[1], test: (word, n) => oneWord(word) && n >= 4 },
  { text: t.missions.change(found[0]?.text), done: found[2], test: (word, n, s) => !!found[0] && near(word, found[0].text) && (word !== found[0].text || s !== found[0].space) && n > found[0].n },
];
const read = () => ({ text: $('text').value.trim(), space: $('space').checked });

const next = () => {
  const list = missions(), at = list.findIndex(m => !m.done), { text } = read();
  ui.missions(list);
  const hint = at < 0 ? '' : [() => t.hints.long, () => t.hints.four, () => t.hints.change(found[0].text, waysToBreak(found[0].text, found[0].space)[0], found[0].space)][at]();
  ui.now(at < 0 ? t.won : t.mission(at + 1, hint), { go: busy ? t.breaking : t.go, ready: !busy && !!text, again: at < 0 ? 'done' : tries ? 'start' : '' });
  const ideas = t.ideas[at] || [];
  $('ideas').hidden = !ideas.length;
  $('ideas').innerHTML = ideas.length ? `<span>${t.ideasTitle}</span>${ideas.map(w => `<button data-idea="${w}">${w}</button>`).join('')}` : '';
};
const brick = (piece, i) => {
  const box = document.createElement('span'), word = document.createElement('b'), n = document.createElement('small');
  box.className = 'brick'; box.style.setProperty('--c', `var(--${COLORS[i % 4]})`);
  word.textContent = piece.text.replace(/ /g, '·'); n.textContent = piece.id ?? '';
  box.append(word, n);
  return box;
};
const smash = async () => {
  const { text, space } = read();
  if (!text || busy) return;
  const wait = story.begin(), list = tokens((space ? ' ' : '') + text), n = list.length, done = found.every(Boolean);
  busy = true; tries++;
  ui.clear();
  next();
  const whole = brick({ text: (space ? ' ' : '') + text }, 0);
  whole.classList.add('whole');
  $('bricks').replaceChildren(whole);
  robot.mood('calm'); robot.look(whole);
  ui.says('left', t.counting);
  Play.show(root.querySelector('.cast'));
  Play.shake(whole);
  await wait(420);
  Play.shake(whole);
  Play.sound('put');
  await wait(420);
  const bits = list.map(brick);
  const at = whole.getBoundingClientRect();
  $('bricks').replaceChildren(...bits);
  Play.burst(bits, { getBoundingClientRect: () => at });
  Play.sound(n > 1 ? 'fall' : 'add');
  robot.look(bits[0]);
  await wait(800);
  busy = false;
  const list3 = missions(), hit = list3.findIndex(m => !m.done && m.test(text, n, space));
  const odd = list.some(p => p.text.includes('\uFFFD')) ? ` ${t.odd}` : '';
  robot.mood(hit >= 0 ? 'happy' : 'proud');
  if (hit >= 0) {
    found[hit] = { text, space, n, list };
    Play.sound('good');
    ui.says('left', t.hit(n, hit + 1) + odd);
  } else {
    const letters = [...text].length, first = list3.findIndex(m => !m.done);
    ui.says('left', t.result(n)
      + (first === 0 && n === 1 && letters < 8 ? ` ${t.why.short(letters)}` : first === 0 && n > 1 && oneWord(text) ? ` ${t.why.rare}` : first === 1 && n > 1 ? ` ${t.why.four}` : first === 2 && !near(text, found[0].text) ? ` ${t.why.other(found[0].text)}` : '') + odd);
  }
  next();
  if (!done && found.every(Boolean)) finish();
};
const finish = () => {
  const [a, b, c] = found, show = f => `“${f.space ? '' : ''}${f.text}”`.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const cuts = f => f.list.map(p => p.text.replace(/ /g, '·')).join(' | ').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const change = c.text !== a.text ? (c.text.toLowerCase() === a.text.toLowerCase() ? t.changed.capital : t.changed.letters) : c.space ? t.changed.space : t.changed.noSpace;
  ui.report({
    good: true,
    title: t.title,
    score: t.score(tries),
    rows: [
      { good: true, text: `${show(a)}: ${pieces(1)}`, why: t.rows.long },
      { good: true, text: `${show(b)}: ${pieces(b.n)}`, why: `${cuts(b)}. ${t.rows.four}` },
      { good: true, text: `${show(c)}: ${pieces(c.n)}`, why: `${cuts(c)}. ${change}, ${t.rows.change}` },
    ],
    learned: t.learned,
  });
};
const start = () => {
  story.cancel();
  found = [null, null, null]; tries = 0; busy = false;
  ui.clear();
  ui.goal(t.goal);
  $('text').value = ''; $('space').checked = true;
  $('bricks').replaceChildren();
  robot.mood('happy'); robot.look(null);
  ui.says('left', t.hello);
  next();
};
$('text').oninput = $('space').onchange = () => { if (!busy) next(); };
$('text').onkeydown = e => { if (e.key === 'Enter') smash(); };
$('ideas').onclick = e => { const b = e.target.closest('button'); if (b && !busy) { $('text').value = b.dataset.idea; smash(); } };
ui.go.onclick = smash;
ui.again.onclick = () => { start(); Play.show(root.querySelector('.scene'), 'start'); $('text').focus({ preventScroll: true }); };
root.hidden = false;
start();
}
