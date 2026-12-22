// The real GPT-2 tokenizer. MERGES (in merges.js) lists which letters to glue, most useful first.
// The player breaks words, and finds out what decides the number of pieces.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
const COLORS = ['green', 'yellow', 'red', 'blue'];

// GPT-2 writes each byte as one visible character
const bytes = [];
for (const [a, b] of [[33, 126], [161, 172], [174, 255]]) for (let i = a; i <= b; i++) bytes.push([i, i]);
let extra = 256;
for (let i = 0; i < 256; i++) if (!bytes.some(([b]) => b === i)) bytes.push([i, extra++]);
const toChar = {}, toByte = {}, ids = new Map();
bytes.forEach(([b, code], i) => { const c = String.fromCodePoint(code); toChar[b] = c; toByte[c] = b; ids.set(c, i); });
const rank = new Map();
MERGES.split('\n').forEach((line, i) => { rank.set(line, i); ids.set(line.replace(' ', ''), 256 + i); });

const split = word => {
  let parts = [...new TextEncoder().encode(word)].map(b => toChar[b]);
  for (;;) {
    let best = Infinity, at = -1;
    for (let i = 0; i < parts.length - 1; i++) {
      const r = rank.get(parts[i] + ' ' + parts[i + 1]);
      if (r < best) { best = r; at = i; }
    }
    if (at < 0) return parts;
    const [a, b] = [parts[at], parts[at + 1]], out = [];
    for (let i = 0; i < parts.length; i++) {
      if (parts[i] === a && parts[i + 1] === b) { out.push(a + b); i++; } else out.push(parts[i]);
    }
    parts = out;
  }
};
const WORDS = /'s|'t|'re|'ve|'m|'ll|'d| ?\p{L}+| ?\p{N}+| ?[^\s\p{L}\p{N}]+|\s+(?!\S)|\s+/gu;
const tokens = text => (text.match(WORDS) || []).flatMap(split).map(p => ({ id: ids.get(p), text: new TextDecoder().decode(new Uint8Array([...p].map(c => toByte[c]))) }));

const pieces = n => `${n} ${n === 1 ? 'brick' : 'bricks'}`;
const IDEAS = [['butterfly', 'jellyfish', 'strawberry', 'caterpillar', 'chocolate', 'grasshopper'], ['elephant', 'rhinoceros', 'breakfast', 'abracadabra', 'helicopter', 'hopscotch']];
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
  { text: 'A word with 8 letters or more that is only 1 brick', done: found[0], test: (t, n) => oneWord(t) && [...t].length >= 8 && n === 1 },
  { text: 'A word that breaks into 4 bricks or more', done: found[1], test: (t, n) => oneWord(t) && n >= 4 },
  { text: `${found[0] ? `“${found[0].text}”` : 'Your first word'} again, with one small change, so that it breaks into more bricks`, done: found[2], test: (t, n, s) => !!found[0] && near(t, found[0].text) && (t !== found[0].text || s !== found[0].space) && n > found[0].n },
];
const read = () => ({ text: $('text').value.trim(), space: $('space').checked });

const next = () => {
  const list = missions(), at = list.findIndex(m => !m.done), { text } = read();
  ui.missions(list);
  const hint = ['Write a long word that people use a lot, or pick an idea.', 'Write a strange or rare word, or pick an idea.', `Change only one thing in “${found[0]?.text}”: take away the space before, use a capital letter, or make a typing mistake.`][at];
  ui.now(at < 0 ? 'You did it! Keep breaking: try your name. Or start again.' : `Mission ${at + 1}: ${hint}`, { go: busy ? 'Breaking…' : 'Break it', ready: !busy && !!text, again: at < 0 ? 'done' : tries ? 'start' : '' });
  const ideas = IDEAS[at] || [];
  $('ideas').hidden = !ideas.length;
  $('ideas').innerHTML = ideas.length ? `<span>Ideas:</span>${ideas.map(w => `<button data-idea="${w}">${w}</button>`).join('')}` : '';
};
const brick = (t, i) => {
  const box = document.createElement('span'), word = document.createElement('b'), n = document.createElement('small');
  box.className = 'brick'; box.style.setProperty('--c', `var(--${COLORS[i % 4]})`);
  word.textContent = t.text.replace(/ /g, '·'); n.textContent = t.id ?? '';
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
  ui.says('left', 'One, two…');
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
  const odd = list.some(t => t.text.includes('\uFFFD')) ? ' The sign \uFFFD is a part of a letter or a drawing.' : '';
  robot.mood(hit >= 0 ? 'happy' : 'proud');
  if (hit >= 0) {
    found[hit] = { text, space, n, list };
    Play.sound('good');
    ui.says('left', `${pieces(n)[0].toUpperCase() + pieces(n).slice(1)}! Mission ${hit + 1} is done.${odd}`);
  } else {
    const letters = [...text].length, first = list3.findIndex(m => !m.done);
    ui.says('left', (n === 1 ? 'It didn’t break! It is only 1 brick.' : `${pieces(n)}!`)
      + (first === 0 && n === 1 && letters < 8 ? ` But it has only ${letters} letters.` : first === 0 && n > 1 && oneWord(text) ? ' People write this word less, or write it in another way.' : first === 1 && n > 1 ? ' I need 4 or more.' : first === 2 && !near(text, found[0].text) ? ` Use “${found[0].text}”.` : '') + odd);
  }
  next();
  if (!done && found.every(Boolean)) finish();
};
const finish = () => {
  const [a, b, c] = found, show = f => `“${f.space ? '' : ''}${f.text}”`.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const cuts = f => f.list.map(t => t.text.replace(/ /g, '·')).join(' | ').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const change = c.text !== a.text ? (c.text.toLowerCase() === a.text.toLowerCase() ? 'You changed a capital letter' : 'You changed the letters') : c.space ? 'You put a space before it' : 'You took away the space before it';
  ui.report({
    good: true,
    title: 'Three missions done!',
    score: `You broke ${tries} words to do it.`,
    rows: [
      { good: true, text: `${show(a)}: 1 brick`, why: 'It is long, but it has its own brick, because it was common in the texts used to make the bricks.' },
      { good: true, text: `${show(b)}: ${pieces(b.n)}`, why: `${cuts(b)}. It has no brick of its own, so it is built from smaller ones.` },
      { good: true, text: `${show(c)}: ${pieces(c.n)}`, why: `${cuts(c)}. ${change}, and for GPT-2 that is another text.` },
    ],
    learned: 'The number of bricks doesn’t depend only on how long a word is. Common words have their own brick, and a space, a capital letter or a mistake can change everything.',
  });
};
const start = () => {
  story.cancel();
  found = [null, null, null]; tries = 0; busy = false;
  ui.clear();
  ui.goal('Do three missions, and find out why some words break more than others.');
  $('text').value = ''; $('space').checked = true;
  $('bricks').replaceChildren();
  robot.mood('happy'); robot.look(null);
  ui.says('left', 'Give me a word, and I will break it into bricks!');
  next();
};
$('text').oninput = $('space').onchange = () => { if (!busy) next(); };
$('text').onkeydown = e => { if (e.key === 'Enter') smash(); };
$('ideas').onclick = e => { const b = e.target.closest('button'); if (b && !busy) { $('text').value = b.dataset.idea; smash(); } };
ui.go.onclick = smash;
ui.again.onclick = () => { start(); Play.show(root.querySelector('.scene'), 'start'); $('text').focus({ preventScroll: true }); };
root.hidden = false;
start();
self.tokens = tokens;
}
