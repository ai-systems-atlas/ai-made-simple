// Eight notes, and a desk with room for four. Each extra note pushes the oldest one to the floor,
// and the robot bakes the cake only with what is on the desk. Four notes are on the order and four are small talk,
// so a perfect cake is possible: small talk first, and what matters at the end.
{
const $ = id => document.getElementById(id);
const ROOM = 4;
const CAKE = ['food', 'color', 'name', 'loves'];
const CHAT = { cat: 'I have a cat', sun: 'It is sunny', ball: 'I play ball', bike: 'I have a bike' };
const FRIENDS = [
  { id: 'leo', name: 'Leo', food: 'nuts', color: 'blue', top: 'robot', loves: 'robots' },
  { id: 'mia', name: 'Mia', food: 'kiwi', color: 'green', top: 'star', loves: 'stars' },
  { id: 'sam', name: 'Sam', food: 'cherries', color: 'yellow', top: 'rocket', loves: 'rockets' },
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
  const left = $('wall').querySelectorAll('.note').length, more = left === 1 ? '1 note' : `${left} notes`;
  const gone = lost(), perfect = done && !gone.length;
  $('now').textContent = busy ? 'Watch the robot. Does it remember the whole order?'
    : perfect ? 'You did it! Invite another friend, or try again.'
    : bakes && gone.length ? `Put ${gone.length > 1 ? `these ${gone.length} notes` : 'this note'} back on the desk: ${gone.map(quote).join(', ')}.${done ? ' Or try again from the start.' : ''}`
    : left && !desk.length ? 'Which note goes first? Drag it to the desk, or tap it.'
    : left && desk.length < ROOM ? `Drag a note to the desk, or tap it. ${more} left, and then we bake.`
    : left ? `${more} left. The next one will push ${quote(desk[0])} to the floor.`
    : bakes ? 'The whole order is on the desk. Bake again!'
    : 'Bake the cake, and see if the robot remembers the order.';
  $('bake').disabled = busy || left > 0 || done;
  $('bake').hidden = perfect;
  $('bake').textContent = busy ? 'Baking…' : bakes ? 'Bake again' : 'Bake the cake';
  $('bake').classList.toggle('call', !busy && !left && !done);
  Play.again($('again'), { hidden: !busy && !done && !desk.length, done });
  $('friend').hidden = !perfect;
  $('desk').classList.toggle('full', !busy && desk.length === ROOM);
  $('lost').textContent = floor.length ? `Forgotten: ${floor.length}. The robot can’t see the floor.` : 'The floor. The robot can’t see here.';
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
  if (fallen) says('right', `Oh! ${quote(fallen)} fell. The robot didn’t notice.`);
  else says('left', desk.length === ROOM ? `${quote(key)}. Got it! Now my desk is full.` : `${quote(key)}. Got it!`);
  ($('wall').querySelector('.note') || $('bake')).focus({ preventScroll: true });
};

// What the robot does for each part of the cake: with the note, or without it.
const plan = () => [
  ['base', null, 'I look at my desk, and I start to bake!'],
  ['candles', null, 'Every birthday cake has candles!'],
  ['icing', 'color', has('color') ? `Icing: ${friend.color}!` : 'Icing: red! Red is nice.'],
  ['name', 'name', has('name') ? `The name: ${friend.name}!` : 'The name: Friend!'],
  ['top', 'loves', has('loves') ? `On top: a ${friend.top}!` : 'On top: a flower!'],
  ['food', 'food', has('food') ? `And no ${friend.food}!` : `And a lot of ${friend.food}. Yummy!`],
];
const decorate = () => {
  svg.style.setProperty('--icing', `var(--${has('color') ? friend.color : 'red'})`);
  svg.querySelector('text').textContent = has('name') ? friend.name : 'Friend';
  piece('top').firstChild.setAttribute('href', `#art-${has('loves') ? friend.top : 'flower'}`);
  piece('food').querySelectorAll('use').forEach(u => u.setAttribute('href', `#art-${friend.food}`));
  svg.setAttribute('aria-label', `A ${has('color') ? friend.color : 'red'} cake with candles, the name ${has('name') ? friend.name : 'Friend'}, a ${has('loves') ? friend.top : 'flower'} on top and ${has('food') ? 'no' : 'a lot of'} ${friend.food}.`);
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
  says('left', 'Ta-da! The perfect cake!');
  await Play.wait(1300);
  if (mine !== run) return;
  bakes++;
  busy = false;
  done = true;
  finish();
};

// What the cake needs. It is always on the screen, and after baking it says what is right and what is not.
const order = () => {
  const { food, color, name, top } = friend;
  const text = { food: `No ${food}! <small>${name} can’t eat them</small>`, color: `${color[0].toUpperCase() + color.slice(1)} icing`, name: `The name ${name}`, loves: `A ${top} on top` };
  $('for').textContent = `Cake order for ${name}`;
  $('order').innerHTML = CAKE.map(k => `<li class="${k === 'food' ? 'must' : ''}"${done ? ` data-good="${has(k)}"` : ''}><i aria-hidden="true">${done ? (has(k) ? '✓' : '✗') : ''}</i><span>${text[k]}</span>${done ? `<span class="sr">${has(k) ? '(right)' : '(wrong)'}</span>` : ''}</li>`).join('');
};
// Each line of the order: is it on the cake, and why?
const finish = () => {
  const { food, color, name, top } = friend, safe = has('food'), gone = lost(), perfect = !gone.length, right = CAKE.length - gone.length;
  const parts = [
    ['food', `No ${food}`, `It has ${food}!`],
    ['color', `${color[0].toUpperCase() + color.slice(1)} icing`, `Red icing, not ${color}`],
    ['name', `It says ${name}`, `It says Friend, not ${name}`],
    ['loves', `A ${top} on top`, `A flower on top, not a ${top}`],
  ];
  const why = key => has(key) ? 'The note was on the desk, so the robot knew.' : `The note fell when ${quote(pushed[key])} arrived, so the robot guessed.`;
  const chat = desk.filter(k => CHAT[k]).map(quote);
  order();
  Play.report($('report'), {
    good: perfect,
    title: perfect ? `Perfect cake! ${name} loves it` : safe ? `Almost! ${name} can eat it, but it isn’t the cake on the order` : `Not yet! ${name} can’t eat this cake`,
    score: `${right} of ${CAKE.length} things on the order are right.${chat.length ? ` ${chat.join(', ')} took ${chat.length > 1 ? `${chat.length} places` : 'a place'} on the desk, and the cake doesn’t need ${chat.length > 1 ? 'them' : 'it'}.` : ''}`,
    rows: parts.map(([k, yes, no]) => ({ good: has(k), text: has(k) ? yes : no, why: why(k) })),
    tip: perfect ? '' : 'Start with the notes that are not on the order. They will fall, and that is fine. Give the four notes of the order at the end.',
    learned: 'The robot only knows what is on its desk. New things push out old ones, even important ones, and it doesn’t tell you. So say what matters close to the end, or say it again.',
  });
  child.mood(perfect ? 'happy' : safe ? 'calm' : 'worried');
  robot.mood(perfect ? 'happy' : 'worried');
  says('right', perfect ? 'It’s perfect! It has everything I wanted!' : safe ? 'Thank you! But it isn’t what I ordered.' : `Oh no! ${food[0].toUpperCase() + food.slice(1)}! I can’t eat this cake.`);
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
  const text = { name: `My name is ${friend.name}`, food: `I can’t eat ${friend.food}`, color: `I like ${friend.color}`, loves: `I love ${friend.loves}`, ...CHAT };
  const art = { name: icon('face'), food: icon(friend.food, '<use href="#art-no" width="64" height="64"/>'), color: icon('blob'), loves: icon(friend.top), ...Object.fromEntries(Object.keys(CHAT).map(k => [k, icon(k)])) };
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
  $('goal').textContent = `Bake the cake on the order, with no mistakes. Give all eight notes, but only four fit on the desk: each new one pushes out the oldest.`;
  order();
  child.svg.dataset.friend = friend.id;
  child.mood('happy');
  robot.mood('happy');
  robot.look(null);
  robot.wear(false);
  // Always five candles.
  [...piece('candles').children].forEach((c, i) => { c.style.display = i < 5 ? '' : 'none'; c.setAttribute('x', [48, 67, 86, 163, 182][i] ?? 0); });
  svg.setAttribute('aria-label', 'An empty table');
  svg.querySelectorAll('.piece').forEach(p => p.classList.remove('on'));
  scene.querySelectorAll('.confetti').forEach(c => c.remove());
  $('report').hidden = true;
  says('left', `Hello! I will bake the cake. I can’t see the order, so tell me!`);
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
