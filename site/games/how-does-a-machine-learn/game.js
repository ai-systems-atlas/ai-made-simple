// The player decides what a zorp is, and a tiny machine learns it only from the examples.
// Its method is real and has a name, "weighted majority": every idea starts strong ("zorps are blue"),
// and each example that doesn't fit an idea makes it five times weaker.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
// For each clue: the two words. In a creature, a clue is 1 (the first word) or -1 (the second one).
const CLUES = { red: ['red', 'blue'], round: ['round', 'square'], antenna: ['an antenna', 'no antenna'], spots: ['spots', 'no spots'], legs: ['legs', 'no legs'] };
const NAMES = { red: 'color', round: 'shape', antenna: 'antenna', spots: 'spots', legs: 'legs' };
// Color is the easiest thing to see, so the robot trusts it a little more at the beginning.
const START = { red: 1.15, round: 1.1, antenna: 1.05, spots: 1.03, legs: 1 };
const KEYS = Object.keys(CLUES), WEAKER = .2;
const RULES = [['red', -1], ['red', 1], ['round', 1], ['antenna', 1], ['spots', 1], ['legs', 1]];
const ALL = Array.from({ length: 32 }, (_, n) => Object.fromEntries(KEYS.map((k, i) => [k, n >> i & 1 ? 1 : -1])));
let rule, side, examples, ideas, phase;

const word = (k, v) => CLUES[k][v > 0 ? 0 : 1];
const zorps = (k, v) => `zorps ${k === 'red' || k === 'round' ? 'are' : 'have'} ${word(k, v)}`;
const one = (k, v) => k === 'red' || k === 'round' ? `a ${word(k, v)} one` : `one with ${word(k, v)}`;
const words = c => KEYS.map(k => word(k, c[k])).join(', ');
const draw = c => `<svg viewBox="0 0 100 110" aria-hidden="true" style="--c:var(--${c.red > 0 ? 'red' : 'blue'})">${['legs', 'antenna'].filter(k => c[k] > 0).concat(c.round > 0 ? 'round' : 'square', c.spots > 0 ? 'spots' : [], 'eyes').map(k => `<use href="#art-${k}"/>`).join('')}</svg>`;
const isZorp = c => c[rule] === side;

// Go over the examples. An idea that fails gets weaker.
const learn = () => {
  ideas = KEYS.flatMap(k => [1, -1].map(v => ({ k, v, weight: START[k] * (examples.length ? 1 : 0), failed: 0 })));
  for (const { c, zorp } of examples) for (const i of ideas) if ((c[i.k] === i.v) !== zorp) { i.weight *= WEAKER; i.failed++; }
};
const dial = k => { const [a, b] = ideas.filter(i => i.k === k); return a.weight - b.weight; };
const score = c => KEYS.reduce((sum, k) => sum + dial(k) * c[k], 0);
const guess = c => score(c) > 0;
// The ideas that fit every example so far, the strongest first. Your rule is always one of them.
const alive = () => examples.length ? ideas.filter(i => !i.failed).sort((a, b) => b.weight - a.weight) : [];
const wrongIdea = () => alive().find(i => i.k !== rule);
const ready = () => examples.length > 0 && !wrongIdea();
// The clue that decided the most.
const reason = c => { const s = guess(c) ? 1 : -1; return KEYS.reduce((a, b) => dial(b) * c[b] * s > dial(a) * c[a] * s ? b : a); };

const showDials = () => {
  const live = alive();
  $('knobs').innerHTML ||= KEYS.map(k => `<div><i></i><span>${NAMES[k]}</span><small></small></div>`).join('');
  KEYS.forEach((k, n) => {
    const box = $('knobs').children[n], idea = live.find(i => i.k === k);
    box.firstChild.style.rotate = `${dial(k) / START[k] * 88}deg`;
    box.classList.toggle('on', !!idea);
    box.lastChild.textContent = !examples.length ? '?' : idea ? `${word(k, idea.v)}!` : 'off';
  });
};
const belief = () => {
  const live = alive();
  if (live.length === 1) return `Now I’m sure: ${zorps(live[0].k, live[0].v)}!`;
  return `I think ${zorps(live[0].k, live[0].v)}. Or maybe they ${zorps(live[1].k, live[1].v).slice(6)}?`;
};
// Your rule can be its strongest idea, and still not the only one.
const also = () => alive()[0]?.k === rule ? 'also ' : '';
// Which example breaks the wrong idea.
const advice = () => { const w = wrongIdea(); return `${one(w.k, w.v)} that is not a zorp, or a zorp ${w.k === 'red' || w.k === 'round' ? `that is ${word(w.k, -w.v)}` : `with ${word(w.k, -w.v)}`}`; };

const card = c => {
  const b = document.createElement('button');
  b.className = 'thing';
  b.innerHTML = draw(c);
  b.setAttribute('aria-label', words(c));
  b.creature = c;
  return b;
};
const onShelf = () => [...$('shelf').children].map(b => b.creature);
const unseen = () => Play.shuffle(ALL.filter(c => !examples.some(e => e.c === c)));
const breaks = c => { const w = wrongIdea(); return !!w && (c[w.k] === w.v) !== isZorp(c); };
// Six to choose from: some of each kind, and always two that break the wrong idea.
const fill = () => {
  const has = onShelf(), rest = unseen().filter(c => !has.includes(c)), add = [];
  while (has.length + add.length < 6 && rest.length > add.length) {
    const now = [...has, ...add], free = rest.filter(c => !add.includes(c)), z = now.filter(isZorp).length;
    add.push(now.filter(breaks).length < 2 && free.find(breaks) || free.find(c => isZorp(c) === z < 3) || free[0]);
  }
  $('shelf').append(...add.map(card));
  // If nothing on the shelf helps, change one.
  if (wrongIdea() && !onShelf().some(breaks)) { const c = unseen().find(x => breaks(x) && !onShelf().includes(x)); if (c) $('shelf').firstChild.replaceWith(card(c)); }
};

const next = () => {
  if (phase !== 'teach') return;
  const n = examples.length;
  ui.now(!n ? 'Pick any creature, and put it in the right basket for your rule. Drag it, or tap it and then the basket.'
    : ready() ? 'The robot has your rule, and no other idea! Test it.'
    : `It ${also()}believes “${zorps(wrongIdea().k, wrongIdea().v)}”. Show it ${advice()}.`,
  { go: 'Test the robot', ready: n > 1, call: ready(), again: n ? 'start' : '' });
};
const put = (el, basket, rest) => {
  if (phase !== 'teach') return rest();
  const c = el.creature, zorp = basket === $('yes');
  if (zorp !== isZorp(c)) {
    Play.move([el], rest);
    Play.shake(basket);
    Play.sound('fall');
    robot.look(el);
    return ui.says('mid', `Look at your rule: ${zorps(rule, side)}. This one ${rule === 'red' || rule === 'round' ? 'is' : 'has'} ${word(rule, c[rule])}, so it goes in the other basket.`);
  }
  const before = examples.length ? guess(c) : null;
  examples.push({ c, zorp });
  ui.clear();
  Play.sound('put');
  Play.move([...root.querySelectorAll('.thing')], () => { rest(); basket.querySelector('.inside').append(el); el.disabled = true; learn(); fill(); });
  showDials();
  robot.look(basket);
  robot.mood(ready() ? 'proud' : before === zorp ? 'happy' : 'calm');
  ui.says('mid', `${before === null ? 'Aha!' : before === zorp ? 'I knew it!' : 'Oh! I was wrong.'} ${belief()}`);
  next();
  (ready() ? ui.go : $('shelf').querySelector('.thing')).focus({ preventScroll: true });
};

const test = async () => {
  const wait = story.begin(), rows = [], free = unseen(), miss = free.filter(c => guess(c) !== isZorp(c)), hit = free.filter(c => !miss.includes(c));
  // Five new ones. If the robot has a wrong idea, some of them show it.
  const exam = Play.shuffle([...miss.slice(0, 2), ...hit.filter(isZorp).slice(0, 2), ...hit.filter(c => !isZorp(c))].slice(0, 5));
  phase = 'test';
  ui.clear();
  root.querySelectorAll('.inside').forEach(b => b.replaceChildren());
  $('shelf').replaceChildren(...exam.map(card));
  [...$('shelf').children].forEach(b => { b.disabled = true; });
  ui.now('Watch the robot. These creatures are new for it.', { go: 'Sorting…', ready: false, again: 'start' });
  ui.says('mid', 'New ones! Let me look…');
  Play.show(root.querySelector('.scene'), 'start');
  robot.mood('calm');
  await wait(1100);
  for (const el of [...$('shelf').children]) {
    const c = el.creature, said = guess(c), right = said === isZorp(c), k = reason(c), saw = word(k, c[k]);
    robot.look(el);
    Play.hop(el);
    await wait(650);
    ui.says('mid', `It ${k === 'red' || k === 'round' ? 'is' : 'has'} ${saw}. ${said ? 'A zorp' : 'Not a zorp'}, I’m sure!`);
    robot.mood('proud');
    const basket = $(said ? 'yes' : 'no');
    robot.look(basket);
    Play.move([...root.querySelectorAll('.thing')], () => { basket.querySelector('.inside').append(el); });
    Play.sound('add');
    await wait(1000);
    el.classList.add(right ? 'right' : 'wrong');
    const mine = word(rule, c[rule]);
    rows.push({ good: right, art: draw(c), text: `The robot said: ${said ? 'a zorp' : 'not a zorp'}`, why: right ? (k === rule ? `It looked at your clue: ${mine}.` : `Right, but by luck. It looked at “${saw}”.`) : `It looked at “${saw}”. Your clue is another one: this one ${rule === 'red' || rule === 'round' ? 'is' : 'has'} ${mine}, so it is ${isZorp(c) ? 'a zorp' : 'not a zorp'}.` });
    await wait(350);
  }
  const right = rows.filter(r => r.good).length, good = right === rows.length, w = wrongIdea(), n = examples.length;
  phase = 'done';
  robot.mood(good ? 'happy' : 'worried');
  robot.look(null);
  ui.says('mid', good ? 'I did it! And nobody told me the rule.' : 'Wrong? But it fits all your examples!');
  ui.report({
    good, rows,
    title: good ? `The robot learned it: ${zorps(rule, side)}!` : 'Not yet! The robot learned something else',
    score: good ? `It sorted ${right} of ${rows.length} new creatures well, after ${n} examples.` : `You wanted: ${zorps(rule, side)}. The robot ${also()}believes: ${zorps(w.k, w.v)}. That fits all your examples too, so it couldn’t know.`,
    tip: good ? '' : `Show it ${advice()}. Then that idea doesn’t fit any more.`,
    learned: 'The robot learns from your examples, not from what you wanted to say. If two ideas fit all the examples, it can choose the wrong one. Different examples make the difference.',
  });
  ui.now(good ? 'You did it! Choose another rule, or try again with this one.' : 'It remembers your examples. Show it the ones that are missing, and test it again.', { go: good ? 'Another rule' : 'Show more examples', more: good ? '' : 'Another rule', again: 'done' });
};
const more = () => {
  phase = 'teach';
  ui.clear();
  root.querySelectorAll('.inside').forEach(b => b.replaceChildren());
  $('shelf').replaceChildren();
  fill();
  robot.mood('happy');
  ui.says('mid', belief());
  next();
};
const top = () => Play.show(root.querySelector('.scene'), 'start');
const scene = choosing => {
  story.cancel();
  examples = [];
  ui.clear();
  learn();
  showDials();
  $('rules').hidden = !choosing;
  $('rule').hidden = $('shelf').hidden = choosing;
  $('yes').hidden = $('no').hidden = root.querySelector('.ground').hidden = choosing;
  root.querySelectorAll('.inside').forEach(b => b.replaceChildren());
  $('shelf').replaceChildren();
  robot.mood('happy');
  robot.look(null);
};
// First, the player decides.
const choose = () => {
  scene(true);
  phase = 'choose';
  ui.goal('Decide what a zorp is, and teach it to the robot with examples, until it sorts five new creatures without a mistake.');
  $('rules').innerHTML = RULES.map(([k, v], i) => `<button class="note rule" data-rule="${i}">${draw({ red: -1, round: -1, antenna: -1, spots: -1, legs: -1, ...(k === 'round' ? { red: 1 } : {}), [k]: v })}<span>${zorps(k, v).replace('zorps', 'Zorps')}</span></button>`).join('');
  ui.says('mid', 'What is a zorp? You decide!');
  ui.now('Choose your rule. Only you will know it.');
};
const start = () => {
  scene(false);
  phase = 'teach';
  const plain = { red: 1, round: 1, antenna: -1, spots: -1, legs: -1 };
  $('rule').innerHTML = `<b>Your rule: ${zorps(rule, side)}</b><span class="pair">${draw({ ...plain, [rule]: side })}<span>a zorp</span></span><span class="pair">${draw({ ...plain, [rule]: -side })}<span>not a zorp</span></span><small>Other clues don’t matter. The robot can’t see this.</small>`;
  ui.goal('Teach the robot your rule with examples, until it sorts five new creatures without a mistake.');
  fill();
  ui.says('mid', 'Hello! What is a zorp? Show me!');
  next();
};
const focus = () => (phase === 'choose' ? $('rules') : $('shelf')).querySelector('button').focus({ preventScroll: true });

Play.drag(root, '.thing', { targets: [$('yes'), $('no')], drop: put, follow: robot.look });
$('rules').onclick = e => { const b = e.target.closest('button'); if (b) { [rule, side] = RULES[b.dataset.rule]; start(); top(); focus(); } };
ui.again.onclick = () => { start(); top(); focus(); };
ui.more.onclick = () => { choose(); top(); focus(); };
ui.go.onclick = () => {
  if (phase === 'teach') return test();
  if (phase !== 'done') return;
  if (root.querySelector('.report.good')) choose(); else more();
  top(); focus();
};
root.hidden = false;
choose();
}
