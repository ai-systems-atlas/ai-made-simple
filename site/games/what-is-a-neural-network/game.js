// One neuron with three links. The player turns the links, and sees the points travel to the light.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
// All the words are in words.js.
const t = WORDS[document.documentElement.lang];
const CLUES = ['ears', 'whiskers', 'barks'];
const ANIMALS = { cat: [1, 1, 0], dog: [1, 1, 1], rabbit: [0, 1, 0], owl: [1, 0, 0] };
const LIMIT = 3, Y = [36, 118, 200];
const sign = n => n < 0 ? `−${-n}` : `+${n}`, plain = n => n < 0 ? `−${-n}` : `${n}`;
const art = name => `<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#art-${name}" width="64" height="64"/></svg>`;
let turn = 0, target, links, phase;

const total = name => ANIMALS[name].reduce((sum, has, i) => sum + has * links[i], 0);
// The clues of an animal, by number.
const cluesOf = name => [0, 1, 2].filter(i => ANIMALS[name][i]);
const lit = name => total(name) > LIMIT;
const sumText = name => {
  const parts = ANIMALS[name].flatMap((has, i) => has ? [links[i]] : []);
  return parts.map((n, i) => i ? ` ${n < 0 ? '−' : '+'} ${Math.abs(n)}` : plain(n)).join('') + (parts.length > 1 ? ` = ${plain(total(name))}` : '');
};
// The stronger the link, the thicker the wire. A broken line takes points away.
const wires = () => {
  $('wires').innerHTML = links.map((n, i) => `<path d="M46 ${Y[i]}L164 118" fill="none" stroke="var(--${n < 0 ? 'red' : n ? 'green' : 'ink'})" stroke-width="${n ? 3 + Math.abs(n) * 2.4 : 1.5}" ${n < 0 ? `stroke-dasharray="14 ${8 + Math.abs(n)}"` : ''} opacity="${n ? 1 : .5}"/>`).join('')
    + '<path d="M230 118H272" stroke="var(--ink)" stroke-width="4"/>';
};
const lamps = name => {
  $('lamps').innerHTML = CLUES.map((c, i) => `<circle cx="32" cy="${Y[i]}" r="29" fill="${name && ANIMALS[name][i] ? 'var(--yellow)' : 'var(--sheet)'}" stroke="var(--ink)" stroke-width="3.5"/><use href="#art-${c}" x="10" y="${Y[i] - 22}" width="44" height="44" opacity="${!name || ANIMALS[name][i] ? 1 : .25}"/>`).join('');
};
const reset = () => { lamps(); $('total').textContent = '0'; $('bulb').classList.remove('on'); $('dots').innerHTML = ''; };

// One animal goes through the helper.
const send = async (name, wait) => {
  reset();
  for (const b of $('animals').children) b.classList.toggle('current', b.dataset.animal === name);
  robot.mood('calm');
  robot.look($('net'));
  lamps(name);
  ui.says('left', t.has(name, cluesOf(name)));
  await wait(750);
  let sum = 0;
  $('dots').innerHTML = links.map((n, i) => ANIMALS[name][i] ? `<g><circle cx="46" cy="${Y[i]}" r="17" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2.5"/><text x="46" y="${Y[i] + 7}" text-anchor="middle" font-size="21" class="dark">${sign(n)}</text></g>` : '').join('');
  await Promise.all([...$('dots').children].map((g, k) => {
    const i = ANIMALS[name].flatMap((h, i) => h ? [i] : [])[k];
    return Play.slide(g, 150, 118 - Y[i], 800);
  }).concat(wait(800)));
  $('dots').innerHTML = '';
  sum = total(name);
  $('total').textContent = plain(sum);
  Play.pop($('total'));
  Play.sound('put');
  await wait(450);
  const on = sum > LIMIT;
  $('bulb').classList.toggle('on', on);
  Play.sound(on ? 'add' : 'fall');
  robot.mood(on ? 'proud' : 'calm');
  ui.says('left', t.sum(sumText(name), on));
  await wait(1150);
};

const locked = on => { for (const b of $('animals').children) b.disabled = on; root.querySelectorAll('input').forEach(x => { x.disabled = on; }); };
const ready = text => {
  phase = 'turn';
  locked(false);
  ui.now(text || t.turn, { go: t.test, ready: links.some(Boolean), call: Object.keys(ANIMALS).every(a => lit(a) === (a === target)), again: links.some(Boolean) ? 'start' : '' });
};
const tryOne = async name => {
  if (phase === 'test') return;
  const wait = story.begin();
  ui.clear();
  ready();
  await send(name, wait);
};
// What to turn next, from the first mistake.
const hint = () => {
  if (!lit(target)) return t.tip.off(target, cluesOf(target));
  const bad = Object.keys(ANIMALS).find(a => a !== target && lit(a)), extra = cluesOf(bad).filter(i => !ANIMALS[target][i]);
  return extra.length ? t.tip.extra(bad, target, extra[0]) : t.tip.same(bad);
};
const test = async () => {
  const wait = story.begin();
  phase = 'test';
  ui.clear();
  locked(true);
  ui.now(t.watch, { go: t.testing, ready: false, again: 'start' });
  const names = Object.keys(ANIMALS);
  for (const name of names) await send(name, wait);
  const rows = names.map(name => {
    const on = lit(name), good = on === (name === target);
    return { good, art: art(name), text: t.row(name, on, good), why: t.why(sumText(name), on) };
  });
  const right = rows.filter(r => r.good).length, good = right === 4;
  phase = 'done';
  locked(false);
  robot.mood(good ? 'happy' : 'worried');
  robot.look(null);
  ui.says('left', good ? t.won(target) : t.lost);
  ui.report({
    good, rows,
    title: good ? t.wonTitle(target) : t.lostTitle(right),
    tip: good ? '' : hint(),
    score: t.score(links.map(n => n ? sign(n) : '0')),
    learned: good ? t.learned.won : t.learned.lost,
  });
  ui.now(good ? t.afterWin : t.afterLoss, { go: good ? t.another : t.test, more: good ? '' : t.another, again: 'done' });
};

const showDial = i => {
  const box = $('dials').children[i];
  box.querySelector('i').style.rotate = `${links[i] * 26}deg`;
  box.querySelector('output').textContent = links[i] ? sign(links[i]) : '0';
};
const start = () => {
  story.cancel();
  target = Object.keys(ANIMALS)[[0, 2, 3, 1][turn % 4]];
  links = [0, 0, 0];
  ui.clear();
  ui.goal(t.goal(target));
  $('animals').innerHTML = Object.keys(ANIMALS).map(a => `<button class="thing named${a === target ? ' wanted' : ''}" data-animal="${a}">${art(a)}<span>${t.animals[a]}</span></button>`).join('');
  $('dials').innerHTML = t.clues.map((n, i) => `<label><i></i><span>${n}</span><output>0</output><input type="range" min="-5" max="5" value="0" aria-label="${t.points(i)}"></label>`).join('');
  links.forEach((_, i) => showDial(i));
  reset();
  wires();
  robot.mood('happy');
  robot.look(null);
  ui.says('left', t.hello);
  ready();
};
$('dials').oninput = e => {
  const i = [...$('dials').querySelectorAll('input')].indexOf(e.target);
  links[i] = +e.target.value;
  story.cancel();
  ui.clear();
  showDial(i);
  wires();
  reset();
  ready();
};
$('animals').onclick = e => { const b = e.target.closest('button'); if (b) tryOne(b.dataset.animal); };
const restart = () => { start(); Play.show(root.querySelector('.scene'), 'start'); $('dials').querySelector('input').focus({ preventScroll: true }); };
ui.again.onclick = restart;
ui.more.onclick = () => { turn++; restart(); };
ui.go.onclick = () => { if (ui.go.textContent === t.another) { turn++; restart(); } else { Play.show(root.querySelector('.scene')); test(); } };
root.hidden = false;
start();
}
