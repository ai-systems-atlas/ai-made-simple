// Two games with real GPT-2 answers: guess its favorite word (TREE), and turn the surprise dial (SURPRISE).
{
const $ = id => document.getElementById(id);
const percent = x => x > 0 && x < 1 ? '<1%' : Math.round(x) + '%';
const clean = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const bar = (label, p, width, color, note = '') => `<div class="bar"><span>${label}${note ? `<small>${note}</small>` : ''}</span><div>${p ? `<i style="width:${width}%;--c:var(--${color})"></i>` : ''}</div><span>${percent(p).replace('<', '&lt;')}</span></div>`;

// ---- Guess the favorite word
{
const root = $('guess'), ui = Play.ui(root), robot = Play.actor(root.querySelector('.actor'));
const START = 'The cat sat on the', NEED = 2;
const NAMES = { '.': '. (period)', ',': ', (comma)', '!': '! (wow)', '?': '? (question)', "'s": '’s' };
const name = w => NAMES[w.trim()] || w.trim();
let node, text, turns, ended;

const next = () => {
  const left = turns.length;
  if (ended) return;
  ui.now(left ? 'Which word does it like most now? Drag it to the empty place, or tap it.' : 'Which word does the robot like most? Drag it to the empty place, or tap it.', { again: left ? 'start' : '' });
};
const ask = () => {
  $('sentence').innerHTML = `${text} <i></i>`;
  $('words').innerHTML = node.o.map(([w]) => w).sort().map(w => `<button class="note" data-word="${w}"><span>${name(w)}</span></button>`).join('');
  $('chances1').innerHTML = '';
  robot.mood('happy'); robot.look($('sentence'));
  ui.says('left', turns.length ? 'I read everything again. What comes next?' : 'I have a favorite word for this place. Which one?');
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
  $('chances1').innerHTML = `<div class="bars">${options.map(([w, p], k) => bar(name(w), p, p / max * 100, w === word ? 'yellow' : 'red', w === word ? 'your pick' : k ? '' : 'its favorite')).join('')}${bar('all other words', others, others / max * 100, 'blue')}</div>`;
  robot.mood(i ? 'calm' : 'proud'); robot.look($('chances1'));
  Play.show(root.querySelector('.cast'));
  ui.says('left', i ? `My favorite was “${name(best)}”. But your word can come next too!` : `Yes! “${name(best)}” is my favorite.`);
  if (ended) return finish();
  ui.now(`You guessed ${turns.filter(t => t.hit).length} of ${turns.length}. Now it reads everything again, with your word.`, { go: 'Next word', call: true, again: 'start' });
  ui.go.focus({ preventScroll: true });
};
const finish = () => {
  const hits = turns.filter(t => t.hit).length, good = hits >= NEED;
  robot.mood(good ? 'happy' : 'calm');
  ui.report({
    good,
    title: good ? 'You think like the robot!' : `Not yet! You guessed ${hits} of ${turns.length}`,
    score: `You wrote together: “${text.replace(/<\/?b>/g, '')}”. ${good ? `You guessed ${hits} of ${turns.length} favorite words.` : `You needed ${NEED}.`}`,
    rows: turns.map((t, i) => ({ good: t.hit || null, text: `Word ${i + 1}: you picked “${t.word}”, ${percent(t.chance).replace('<', '&lt;')}`, why: t.hit ? 'It was its favorite!' : `A good word too, but its favorite was “${t.best}”, ${percent(t.most).replace('<', '&lt;')}.` })),
    tip: good ? '' : 'Look for the word that people write most often in that place. Small words and signs count too.',
    learned: 'The robot doesn’t have one right word. It gives a chance to many words, and even its favorite can have a small one. Then it adds one word, reads everything again, and guesses once more.',
  });
  ui.now(good ? 'You did it! Pick other words, and see how the sentence changes.' : 'Try again. You know some of its favorites now!', { again: 'done' });
};
const start = () => { node = TREE; text = START; turns = []; ended = false; ui.clear(); ui.goal(`Guess the robot’s favorite word at least ${NEED} times before the sentence ends. Hint: it likes what people write most often.`); ask(); };
Play.drag(root, '.note', { targets: () => [$('sentence')], drop: pick, follow: robot.look });
ui.go.onclick = () => { ask(); $('words').firstChild.focus({ preventScroll: true }); };
ui.again.onclick = () => { start(); Play.show(root.querySelector('.scene'), 'start'); $('words').firstChild.focus({ preventScroll: true }); };
start();
}

// ---- The surprise dial (temperature)
{
const root = $('dial'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
const LEVELS = ['none', 'a little', 'medium', 'a lot', 'wild'], MOODS = ['calm', 'happy', 'happy', 'dizzy', 'dizzy'];
const used = SURPRISE.dial.map(() => 0);
let level, written, found, busy;

const missions = () => [
  { text: 'The same ending two times', done: found.same },
  { text: 'Two different endings, with a little or medium surprise', done: found.different },
  { text: 'An ending that makes no sense', done: found.wild },
];
const show = () => {
  const { chance } = SURPRISE.dial[level], others = Math.max(0, 100 - chance.reduce((a, b) => a + b));
  $('level').textContent = LEVELS[level];
  $('heat').setAttribute('aria-valuetext', LEVELS[level]);
  root.querySelector('.knobs i').style.rotate = `${level * 60 - 120}deg`;
  $('chances').innerHTML = `<div class="bars">${SURPRISE.words.map((w, i) => bar(w.trim(), chance[i], chance[i], 'red')).join('')}${bar('any other word', others, others, 'blue')}</div>`;
};
const next = () => {
  const list = missions(), at = list.findIndex(m => !m.done), last = written.at(-1);
  ui.missions(list);
  const hint = ['Leave the dial on “none”. Finish the sentence, and do it again.', 'Turn the dial to “a little” or “medium”, and finish the sentence two times.', last?.level > 2 ? 'Does this ending make sense? If not, say so. Or write another one.' : 'Turn the dial up to “a lot” or “wild”, and read what it writes.'][at];
  ui.now(at < 0 ? 'You did it! Keep playing with the dial, or try again.' : `Mission ${at + 1}: ${hint}`, { go: busy ? 'Writing…' : 'Finish the sentence', ready: !busy, more: !busy && !found.wild && last?.level > 2 ? 'It makes no sense!' : '', again: at < 0 ? 'done' : written.length ? 'start' : '' });
};
const write = async () => {
  const wait = story.begin(), { endings } = SURPRISE.dial[level], ending = endings[used[level]++ % endings.length], now = level;
  const all = Object.values(found).every(Boolean);
  busy = true;
  ui.clear();
  next();
  robot.mood(MOODS[now]); robot.look($('ending'));
  ui.says('left', ['I always take my favorite word.', 'A little luck…', 'Some luck…', 'Whee! A lot of luck!', 'Wheeeee! Any word can win!'][now]);
  Play.show(root.querySelector('.cast'));
  $('ending').removeAttribute('aria-live');
  let line = SURPRISE.start;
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
  $('ending').innerHTML = `${SURPRISE.start}<b>${shown}</b>`;
  busy = false;
  const twin = written.find(w => w.ending === ending), other = now > 0 && now < 3 && written.find(w => w.level > 0 && w.level < 3 && w.ending !== ending);
  written.push({ level: now, ending, shown });
  let text = now > 2 ? 'Read it. Does it make sense?' : 'Done! Will I write the same next time?';
  if (twin && !found.same) { found.same = { shown, level: now }; text = 'The same words again! Without luck, I always write the same.'; Play.sound('good'); }
  else if (twin) text = 'I wrote this one before.';
  if (other && !found.different) { found.different = { a: other.shown, b: shown }; text = 'Another ending! A little luck, and I change my mind.'; Play.sound('good'); }
  ui.says('left', text);
  next();
  if (!all && Object.values(found).every(Boolean)) finish();
};
const nonsense = () => {
  const last = written.at(-1);
  found.wild = { shown: last.shown, level: last.level };
  Play.sound('good');
  ui.says('left', 'You are right. My dial was so high that rare words won.');
  next();
  if (Object.values(found).every(Boolean)) finish();
};
const finish = () => {
  const said = s => `“…${s}”`;
  ui.report({
    good: true,
    title: 'You control the surprise!',
    score: `The robot finished the same sentence ${written.length} times.`,
    rows: [
      { good: true, text: 'The same ending two times', why: `${said(found.same.shown)} Surprise: ${LEVELS[found.same.level]}. ${found.same.level ? 'The same words won again.' : 'It always takes its favorite word, so nothing changes.'}` },
      { good: true, text: 'Two different endings', why: `${said(found.different.a)} and ${said(found.different.b)} A little luck decides, but good words still win most of the time.` },
      { good: true, text: 'An ending that makes no sense', why: `${said(found.wild.shown)} Surprise: ${LEVELS[found.wild.level]}. All words get almost the same chance, so rare ones get in.` },
    ],
    learned: 'This dial is called temperature. Low gives the same words again and again, high gives surprises and nonsense. That luck is one reason why AI doesn’t always give you the same answer.',
  });
};
const start = () => {
  story.cancel();
  level = 0; written = []; found = { same: null, different: null, wild: null }; busy = false;
  $('heat').value = 0;
  ui.clear();
  ui.goal('Make the robot do these three things with the same sentence.');
  $('ending').textContent = `${SURPRISE.start} …`;
  robot.mood('happy'); robot.look(null);
  ui.says('left', 'I can finish this sentence alone. You turn the dial!');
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
