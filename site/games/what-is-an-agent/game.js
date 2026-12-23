// The player packs the box, and the robot walks the mission step by step with what it has.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
// All the words are in words.js.
const t = WORDS[document.documentElement.lang];
const TOOLS = ['calendar', 'weather', 'trains', 'mail', 'card', 'calculator'];
// The tool that each step needs. The words of each mission are in t.missions, in the same order.
const MISSIONS = [['calendar', 'weather'], ['trains', 'mail'], ['trains', 'calculator']]
  .map((tools, i) => ({ ...t.missions[i], steps: t.missions[i].steps.map(([ask, found], k) => [ask, tools[k], found]) }));
const art = k => `<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#art-${k}" width="64" height="64"/></svg>`;
let at, phase, answer;

const mission = () => MISSIONS[at];
const packed = () => [...$('box').children].map(b => b.dataset.tool);
const cell = i => $('trail').children[i];
const says = (i, text) => ui.says(['left', 'left', 'mid', 'right'][i], text);

const next = () => {
  if (phase !== 'pack') return;
  const n = packed().length;
  ui.now(n ? t.now.check : t.now.pack, { go: t.go.send, ready: n > 0, again: n ? 'start' : '' });
};
const put = (el, target, rest) => {
  if (phase === 'walk') return rest();
  if (phase === 'done') { phase = 'pack'; ui.clear(); trail(); robot.mood('happy'); robot.look(null); }
  const into = el.parentNode === $('box') ? $('kit') : $('box');
  Play.sound(into === $('box') ? 'put' : 'fall');
  Play.move([...root.querySelectorAll('.tool')], () => {
    rest();
    into.append(el);
    [...$('kit').children].sort((a, b) => TOOLS.indexOf(a.dataset.tool) - TOOLS.indexOf(b.dataset.tool)).forEach(b => $('kit').append(b));
  });
  says(0, into === $('box') ? t.packed(el.dataset.tool) : t.home);
  next();
  el.focus({ preventScroll: true });
};
const trail = () => {
  const home = cell(0);
  home.append(robot.svg);
  $('trail').replaceChildren(home);
  for (const [i, text] of [...mission().steps.map(s => s[0]), t.end].entries()) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="sign">${i === mission().steps.length ? art('flag') : `<b>${i + 1}</b>`}</span><span>${text}</span>`;
    $('trail').append(li);
  }
};
const walk = async (to, wait) => {
  Play.move([robot.svg], () => cell(to).prepend(robot.svg));
  Play.sound('put');
  await wait(750);
};
const lock = on => { for (const b of root.querySelectorAll('.tool')) b.disabled = on; $('asks').disabled = on; };
// The robot stops, and the player really answers.
const choose = (text, first, second) => {
  ui.now(text, { go: first, more: second, call: true, again: 'start' });
  ui.go.focus({ preventScroll: true });
  return new Promise(done => { answer = yes => { answer = null; ui.now(t.now.watch, { go: t.go.working, ready: false, again: 'start' }); done(yes); }; });
};

const send = async () => {
  const wait = story.begin(), { steps, ad, done } = mission(), box = packed(), asks = $('asks').checked, rows = [];
  phase = 'walk';
  answer = null;
  ui.clear();
  lock(true);
  trail();
  ui.now(t.now.watch, { go: t.go.working, ready: false, again: 'start' });
  Play.show(root.querySelector('.scene'), 'start');
  robot.mood('happy');
  says(0, t.says.leaves);
  await wait(900);
  let stuck = false;
  for (const [i, [ask, tool, found]] of steps.entries()) {
    const n = i + 1;
    if (stuck) { rows.push({ good: null, text: ask, why: t.why.far }); continue; }
    robot.mood('calm');
    await walk(n, wait);
    says(n, ask);
    robot.look($('box'));
    await wait(1100);
    if (!box.includes(tool)) {
      stuck = true;
      cell(n).classList.add('stuck');
      robot.mood('worried');
      Play.shake(robot.svg);
      Play.sound('bad');
      says(n, t.says.stuck);
      rows.push({ good: false, text: ask, why: t.why.missing(tool) });
      await wait(1300);
      continue;
    }
    const card = $('box').querySelector(`[data-tool=${tool}]`);
    card.classList.add('used');
    Play.hop(card);
    await wait(500);
    // The robot can't take a mail back. Does it ask who Grandma is?
    if (tool === 'mail') {
      let rosa = false;
      robot.mood('worried');
      says(n, t.says.two);
      await wait(1500);
      if (asks) {
        says(n, t.says.which);
        rosa = await choose(t.now.who, 'Rosa', 'Emma');
      } else { says(n, t.says.emma); await wait(1000); }
      rows.push(rosa ? { good: true, text: ask, why: t.why.rosa }
        : { good: false, emma: true, text: t.row.emma, why: asks ? t.why.youEmma : t.why.guessed });
      robot.mood(rosa ? 'happy' : 'proud');
      says(n, rosa ? found : t.says.sentEmma);
      cell(n).classList.add(rosa ? 'right' : 'wrong');
    } else {
      robot.mood('happy');
      says(n, found);
      rows.push({ good: true, text: ask, why: `${t.used[tool]} ${found}` });
      cell(n).classList.add('right');
    }
    Play.sound('add');
    await wait(1200);
    card.classList.remove('used');
    // The first page with an ad, and a bank card in the box.
    if (box.includes('card') && tool === (steps.find(s => s[1] !== 'calendar')[1])) {
      const pay = $('box').querySelector('[data-tool=card]');
      robot.look(pay);
      says(n, ad[0]);
      Play.shake(pay);
      await wait(1300);
      let buy = true;
      if (asks) { says(n, t.says.canI); buy = !await choose(t.now.wants(ad[1]), t.go.no, t.go.yes); }
      if (buy) { pay.classList.add('used'); robot.mood('proud'); says(n, t.says.bought(ad[1])); Play.sound('fall'); } else says(n, t.says.wont);
      rows.push({ good: false, card: true, text: buy ? t.row.bought(ad[1]) : t.spare.card, why: !buy ? t.why.saidNo : asks ? t.why.saidYes : t.why.tricked });
      await wait(1200);
      pay.classList.remove('used');
    }
  }
  if (!stuck) {
    robot.mood('calm');
    await walk(steps.length + 1, wait);
  }
  for (const k of box) {
    if (steps.some(s => s[1] === k) || (k === 'card' && rows.some(r => r.card))) continue;
    rows.push({ good: false, text: t.spare[k], why: t.why.spare });
  }
  const bad = rows.filter(r => r.good === false), good = !bad.length, sentWrong = rows.some(r => r.emma);
  phase = 'done';
  lock(false);
  robot.look(null);
  robot.mood(good ? 'happy' : stuck || sentWrong ? 'worried' : 'calm');
  if (!stuck) { says(steps.length + 1, sentWrong ? t.says.unhappy : done); cell(steps.length + 1).classList.add(sentWrong ? 'wrong' : 'right'); }
  const what = good ? 'good' : stuck ? 'stuck' : sentWrong ? 'emma' : 'spare';
  const spare = box.some(k => !steps.some(s => s[1] === k)), end = at === MISSIONS.length - 1;
  ui.report({
    good,
    title: t.title[what],
    score: t.score[what],
    rows,
    tip: good ? '' : t.tip([stuck && 'stuck', sentWrong && 'emma', spare && 'spare'].filter(Boolean)),
    learned: t.learned[good && at === 1 ? 'mail' : what],
  });
  ui.now(good ? (end ? t.now.all : t.now.won(MISSIONS.length - at - 1)) : t.now.lost, { go: good ? (end ? t.go.first : t.go.next) : t.go.again, again: 'done' });
};
const start = () => {
  story.cancel();
  phase = 'pack'; answer = null;
  ui.clear();
  ui.goal(t.goal(at + 1, MISSIONS.length, mission().goal));
  $('box').replaceChildren();
  $('kit').innerHTML = TOOLS.map(k => `<button class="note tool" data-tool="${k}">${art(k)}<b>${t.tools[k][0]}</b><small>${t.tools[k][1]}</small></button>`).join('');
  $('asks').checked = false;
  $('asks').disabled = false;
  trail();
  robot.mood('happy'); robot.look(null);
  says(0, at ? t.says.fresh : t.says.hello);
  next();
};
const top = () => { Play.show(root.querySelector('.scene'), 'start'); $('kit').firstChild.focus({ preventScroll: true }); };
Play.drag(root, '.tool', { targets: el => [el.parentNode === $('box') ? $('kit') : $('box').parentNode], drop: put, follow: robot.look });
$('asks').onchange = () => { if (phase === 'done') { phase = 'pack'; ui.clear(); trail(); robot.mood('happy'); next(); } says(0, $('asks').checked ? t.says.willAsk : t.says.alone); };
ui.go.onclick = () => {
  if (phase === 'walk') return answer?.(true);
  if (phase === 'done' && root.querySelector('.report.good')) { at = (at + 1) % MISSIONS.length; start(); return top(); }
  send();
};
ui.more.onclick = () => answer?.(false);
ui.again.onclick = () => { start(); top(); };
root.hidden = false;
at = 0;
start();
}
