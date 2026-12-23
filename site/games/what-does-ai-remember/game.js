// Eight notes, and a desk with room for four. Each extra note pushes the oldest one to the floor,
// and the robot bakes the cake only with what is on the desk. Four notes are on the order and four are small talk,
// so a perfect cake is possible: small talk first, and what matters at the end.
{
// All the words are in words.js.
const t = WORDS[document.documentElement.lang];
const $ = id => document.getElementById(id);
const ROOM = 4;
const CAKE = ['food', 'color', 'name', 'loves'];
const CHAT = ['cat', 'sun', 'ball', 'bike'];
const FRIENDS = [
  { id: 'leo', food: 'nuts', color: 'blue', top: 'robot' },
  { id: 'mia', food: 'kiwi', color: 'green', top: 'star' },
  { id: 'sam', food: 'cherries', color: 'yellow', top: 'rocket' },
];
const scene = $('scene'), svg = scene.querySelector('.cast svg:nth-child(2)');
const robot = Play.actor(scene.querySelector('.actor')), child = Play.actor(scene.querySelectorAll('.actor')[1]);
const piece = name => svg.querySelector(`.${name}`);
let friend, notes, desk, floor, bakes, busy, done, pushed, turn = 0, run = 0;

const icon = (name, more = '') => `<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#art-${name}" width="64" height="64"/>${more}</svg>`;
const says = (who, text) => { $('bubble').className = `bubble ${who}`; $('bubble').textContent = text; };
const has = key => desk.includes(key);
const lost = () => CAKE.filter(k => !has(k));
const words = key => notes[key].textContent;
const quote = key => `“${words(key)}”`;

// Always says what to do next, and shows only the buttons that make sense.
const next = () => {
  const left = $('wall').querySelectorAll('.note').length;
  const gone = lost(), perfect = done && !gone.length;
  $('now').textContent = busy ? t.now.watch
    : perfect ? t.now.won
    : bakes && gone.length ? t.now.back(gone.map(quote), done)
    : left && !desk.length ? t.now.first
    : left && desk.length < ROOM ? t.now.give(left)
    : left ? t.now.full(left, quote(desk[0]))
    : bakes ? t.now.again
    : t.now.bake;
  $('bake').disabled = busy || left > 0 || done;
  $('bake').hidden = perfect;
  $('bake').textContent = busy ? t.baking : bakes ? t.bakeAgain : t.page.bake;
  $('bake').classList.toggle('call', !busy && !left && !done);
  Play.again($('again'), { hidden: !busy && !done && !desk.length, done });
  $('friend').hidden = !perfect;
  $('desk').classList.toggle('full', !busy && desk.length === ROOM);
  $('lost').textContent = t.lost(floor.length);
};
// Puts every note in its place, on the wall, on the desk or on the floor.
const arrange = () => {
  const gone = lost();
  desk.forEach((k, i) => $('desk').children[i].append(notes[k]));
  floor.forEach(k => $('floor').append(notes[k]));
  for (const [k, note] of Object.entries(notes)) {
    note.disabled = busy || has(k);
    note.classList.toggle('help', !busy && bakes > 0 && gone.includes(k));
  }
  $('wall').classList.toggle('empty', !$('wall').querySelector('.note'));
  $('wall').classList.toggle('hint', !desk.length);
  next();
};
// A note arrives. If there is no room, the oldest one falls.
const say = (key, ready = () => {}) => {
  if (busy || has(key)) return;
  let fallen = null;
  done = false;
  order();
  $('report').hidden = true;
  floor = floor.filter(k => k !== key);
  desk.push(key);
  if (desk.length > ROOM) { floor.push(fallen = desk.shift()); pushed[fallen] = key; }
  Play.sound(fallen ? 'fall' : 'put');
  Play.move(Object.values(notes), () => { ready(); arrange(); }, fallen && notes[fallen]);
  robot.look(notes[fallen || key]);
  robot.mood('happy');
  child.mood('calm');
  // The friend sees what falls. The robot doesn't.
  if (fallen) says('right', t.fell(quote(fallen)));
  else says('left', t.got(quote(key), desk.length === ROOM));
  ($('wall').querySelector('.note') || $('bake')).focus({ preventScroll: true });
};

// What the robot does for each part of the cake: with the note, or without it.
const plan = () => [
  ['base', null, t.bake.base],
  ['candles', null, t.bake.candles],
  ['icing', 'color', t.bake.color(friend.id, has('color'))],
  ['name', 'name', t.bake.name(friend.id, has('name'))],
  ['top', 'loves', t.bake.loves(friend.id, has('loves'))],
  ['food', 'food', t.bake.food(friend.id, has('food'))],
];
const decorate = () => {
  svg.style.setProperty('--icing', `var(--${has('color') ? friend.color : 'red'})`);
  svg.querySelector('text').textContent = has('name') ? t.friends[friend.id].name : t.nobody;
  piece('top').firstChild.setAttribute('href', `#art-${has('loves') ? friend.top : 'flower'}`);
  piece('food').querySelectorAll('use').forEach(u => u.setAttribute('href', `#art-${friend.food}`));
  svg.setAttribute('aria-label', t.cake(friend.id, has));
};

const bake = async () => {
  if (busy || $('bake').disabled) return;
  const mine = run;
  busy = true;
  done = false;
  order();
  $('report').hidden = true;
  child.mood('calm');
  robot.mood('calm');
  svg.querySelectorAll('.piece').forEach(p => p.classList.remove('on'));
  arrange();
  $('scene').scrollIntoView({ block: 'nearest', behavior: Play.still ? 'instant' : 'smooth' });
  decorate();
  robot.wear(true);
  for (const [part, key, text] of plan()) {
    says('left', text);
    robot.look(key && has(key) ? notes[key] : svg);
    if (key && has(key)) { Play.hop(notes[key]); notes[key].classList.add('used'); }
    // The robot can't see this note. You can.
    else if (key) Play.shake(notes[key]);
    await Play.wait(450);
    if (mine !== run) return;
    if (part !== 'food' || !has('food')) { piece(part).classList.add('on'); Play.pop(piece(part)); Play.sound('add'); }
    await Play.wait(850);
    if (mine !== run) return;
    notes[key]?.classList.remove('used');
  }
  robot.look(child.svg);
  robot.mood('proud');
  robot.wear(false);
  says('left', t.tada);
  await Play.wait(1300);
  if (mine !== run) return;
  bakes++;
  busy = false;
  done = true;
  finish();
};

// What the cake needs. It is always on the screen, and after baking it says what is right and what is not.
const order = () => {
  const text = t.order(friend.id);
  $('for').textContent = t.orderFor(friend.id);
  $('order').innerHTML = CAKE.map(k => `<li class="${k === 'food' ? 'must' : ''}"${done ? ` data-good="${has(k)}"` : ''}><i aria-hidden="true">${done ? (has(k) ? '✓' : '✗') : ''}</i><span>${text[k]}</span>${done ? `<span class="sr">${has(k) ? t.right : t.wrong}</span>` : ''}</li>`).join('');
};
// Each line of the order: is it on the cake, and why?
const finish = () => {
  const safe = has('food'), gone = lost(), perfect = !gone.length, right = CAKE.length - gone.length;
  const parts = t.parts(friend.id);
  const chat = desk.filter(k => CHAT.includes(k)).map(quote);
  order();
  Play.report($('report'), {
    good: perfect,
    title: t.title[perfect ? 'perfect' : safe ? 'safe' : 'bad'](t.friends[friend.id].name),
    score: t.score(right, CAKE.length, chat),
    rows: CAKE.map(k => ({ good: has(k), text: parts[k][has(k) ? 0 : 1], why: has(k) ? t.why.right : t.why.wrong(quote(pushed[k])) })),
    tip: perfect ? '' : t.tip,
    learned: t.learned,
  });
  child.mood(perfect ? 'happy' : safe ? 'calm' : 'worried');
  robot.mood(perfect ? 'happy' : 'worried');
  says('right', t.thanks[perfect ? 'perfect' : safe ? 'safe' : 'bad'](friend.id));
  Play.sound(perfect ? 'good' : 'bad');
  if (perfect) { Play.confetti(scene); Play.hop(child.svg); Play.hop(robot.svg); } else if (!safe) Play.shake(piece('food'));
  arrange();
  $('report').focus({ preventScroll: true });
  // Time to see the friend's face, and then the result.
  Play.wait(1500).then(() => { if (done) Play.show($('report')); });
};

const start = () => {
  friend = FRIENDS[turn % FRIENDS.length];
  run++;
  desk = []; floor = []; bakes = 0; busy = done = false; pushed = {};
  const text = { ...t.notes(friend.id), ...t.chat };
  const art = { name: icon('face'), food: icon(friend.food, '<use href="#art-no" width="64" height="64"/>'), color: icon('blob'), loves: icon(friend.top), ...Object.fromEntries(CHAT.map(k => [k, icon(k)])) };
  notes = {};
  $('desk').innerHTML = '<div></div>'.repeat(ROOM);
  $('floor').innerHTML = '';
  $('wall').innerHTML = '';
  let i = 0;
  // A different order each time.
  for (const key of Object.keys(text).map(k => [Math.random(), k]).sort((a, b) => a[0] - b[0]).map(([, k]) => k)) {
    const note = notes[key] = document.createElement('button');
    note.className = 'note';
    note.dataset.note = key;
    note.style.setProperty('--i', i++);
    note.innerHTML = `${art[key]}<span>${text[key]}</span>`;
    if (key === 'color') note.style.setProperty('--c', `var(--${friend.color})`);
    $('wall').append(note);
  }
  $('goal').textContent = t.goal;
  order();
  child.svg.dataset.friend = friend.id;
  child.mood('happy');
  robot.mood('happy');
  robot.look(null);
  robot.wear(false);
  // Always five candles.
  [...piece('candles').children].forEach((c, i) => { c.style.display = i < 5 ? '' : 'none'; c.setAttribute('x', [48, 67, 86, 163, 182][i] ?? 0); });
  svg.setAttribute('aria-label', t.empty);
  svg.querySelectorAll('.piece').forEach(p => p.classList.remove('on'));
  scene.querySelectorAll('.confetti').forEach(c => c.remove());
  $('report').hidden = true;
  says('left', t.hello);
  arrange();
};

Play.drag(scene, '[data-note]', { targets: [$('desk')], drop: (el, _, rest) => say(el.dataset.note, rest), follow: robot.look });
$('bake').onclick = bake;
const restart = () => { start(); Play.show(scene, 'start'); $('wall').querySelector('.note').focus({ preventScroll: true }); };
// The same friend from the beginning, or the next friend.
$('again').onclick = restart;
$('friend').onclick = () => { turn++; restart(); };
Play.soundButton($('sound'));
$('game').hidden = false;
start();
}
