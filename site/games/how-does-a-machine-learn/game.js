// The player decides what a zorp is, and a tiny machine learns it only from the examples.
// Its method is real and has a name, "weighted majority": every idea starts strong ("zorps are blue"),
// and each example that doesn't fit an idea makes it five times weaker.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
// All the words are in words.js.
const t = WORDS[document.documentElement.lang];
// The clues. In a creature, a clue is 1 (red, round, with an antenna...) or -1 (blue, square, without it...).
// Color is the easiest thing to see, so the robot trusts it a little more at the beginning.
const START = { red: 1.15, round: 1.1, antenna: 1.05, spots: 1.03, legs: 1 };
const KEYS = Object.keys(START), WEAKER = .2;
const RULES = [['red', -1], ['red', 1], ['round', 1], ['antenna', 1], ['spots', 1], ['legs', 1]];
const ALL = Array.from({ length: 32 }, (_, n) => Object.fromEntries(KEYS.map((k, i) => [k, n >> i & 1 ? 1 : -1])));
let rule, side, examples, ideas, phase;

const words = c => KEYS.map(k => t.clue(k, c[k])).join(', ');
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
  $('knobs').innerHTML ||= KEYS.map(k => `<div><i></i><span>${t.dials[k]}</span><small></small></div>`).join('');
  KEYS.forEach((k, n) => {
    const box = $('knobs').children[n], idea = live.find(i => i.k === k);
    box.firstChild.style.rotate = `${dial(k) / START[k] * 88}deg`;
    box.classList.toggle('on', !!idea);
    box.lastChild.textContent = !examples.length ? '?' : idea ? t.strong(k, idea.v) : t.off;
  });
};
const belief = () => {
  const live = alive();
  if (live.length === 1) return t.sure(live[0].k, live[0].v);
  return t.maybe(live[0], live[1]);
};
// Your rule can be its strongest idea, and still not the only one.
const also = () => alive()[0]?.k === rule;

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
  ui.now(!n ? t.first : ready() ? t.ready : t.missing(also(), wrongIdea()),
    { go: t.test, ready: n > 1, call: ready(), again: n ? 'start' : '' });
};
const put = (el, basket, rest) => {
  if (phase !== 'teach') return rest();
  const c = el.creature, zorp = basket === $('yes');
  if (zorp !== isZorp(c)) {
    Play.move([el], rest);
    Play.shake(basket);
    Play.sound('fall');
    robot.look(el);
    return ui.says('mid', t.otherBasket(rule, side, c[rule]));
  }
  const before = examples.length ? guess(c) : null;
  examples.push({ c, zorp });
  ui.clear();
  Play.sound('put');
  Play.move([...root.querySelectorAll('.thing')], () => { rest(); basket.querySelector('.inside').append(el); el.disabled = true; learn(); fill(); });
  showDials();
  robot.look(basket);
  robot.mood(ready() ? 'proud' : before === zorp ? 'happy' : 'calm');
  ui.says('mid', `${t.surprise[before === null ? 'first' : before === zorp ? 'right' : 'wrong']} ${belief()}`);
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
  ui.now(t.watch, { go: t.sorting, ready: false, again: 'start' });
  ui.says('mid', t.looking);
  Play.show(root.querySelector('.scene'), 'start');
  robot.mood('calm');
  await wait(1100);
  for (const el of [...$('shelf').children]) {
    const c = el.creature, said = guess(c), right = said === isZorp(c), k = reason(c);
    robot.look(el);
    Play.hop(el);
    await wait(650);
    ui.says('mid', t.decides(k, c[k], said));
    robot.mood('proud');
    const basket = $(said ? 'yes' : 'no');
    robot.look(basket);
    Play.move([...root.querySelectorAll('.thing')], () => { basket.querySelector('.inside').append(el); });
    Play.sound('add');
    await wait(1000);
    el.classList.add(right ? 'right' : 'wrong');
    rows.push({ good: right, art: draw(c), text: t.said(said), why: !right ? t.why.wrong(k, c[k], rule, c[rule], isZorp(c)) : k === rule ? t.why.right(k, c[k]) : t.why.luck(k, c[k]) });
    await wait(350);
  }
  const right = rows.filter(r => r.good).length, good = right === rows.length, w = wrongIdea(), n = examples.length;
  phase = 'done';
  robot.mood(good ? 'happy' : 'worried');
  robot.look(null);
  ui.says('mid', good ? t.won : t.lost);
  ui.report({
    good, rows,
    title: good ? t.wonTitle(rule, side) : t.lostTitle,
    score: good ? t.wonScore(right, rows.length, n) : t.lostScore(rule, side, also(), w),
    tip: good ? '' : t.tip(w),
    learned: t.learned,
  });
  ui.now(good ? t.afterWin : t.afterLoss, { go: good ? t.another : t.more, more: good ? '' : t.another, again: 'done' });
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
  ui.goal(t.goalChoose);
  $('rules').innerHTML = RULES.map(([k, v], i) => `<button class="note rule" data-rule="${i}">${draw({ red: -1, round: -1, antenna: -1, spots: -1, legs: -1, ...(k === 'round' ? { red: 1 } : {}), [k]: v })}<span>${t.ruleButton(k, v)}</span></button>`).join('');
  ui.says('mid', t.askRule);
  ui.now(t.choose);
};
const start = () => {
  scene(false);
  phase = 'teach';
  const plain = { red: 1, round: 1, antenna: -1, spots: -1, legs: -1 };
  $('rule').innerHTML = `<b>${t.yourRule(rule, side)}</b><span class="pair">${draw({ ...plain, [rule]: side })}<span>${t.what(true)}</span></span><span class="pair">${draw({ ...plain, [rule]: -side })}<span>${t.what(false)}</span></span><small>${t.ruleNote}</small>`;
  ui.goal(t.goalTeach);
  fill();
  ui.says('mid', t.hello);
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
