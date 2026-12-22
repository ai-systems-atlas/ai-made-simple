// The same four letters, graded by feeling first and with a list after.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story();
const [robot, sam] = [...root.querySelectorAll('.actor')].map(Play.actor);
const CHECKS = ['Is it on Saturday?', 'Is it at 10?', 'Does it ask for water?'];
// `has` answers the three checks. miss: what is wrong. sam: what happens to Sam.
const LETTERS = {
  nice: [
    { text: 'Hi Sam! The sun is calling us! Come and play in the park this Sunday at 10. It will be the best day ever! Bring water!', has: [0, 1, 1], miss: 'It says Sunday.', sam: 'I went on Sunday, and nobody was there!' },
    { text: 'Dear Sam, let’s run, laugh and climb the big tree together! We meet in the park on Saturday at 10. I can’t wait to see you!', has: [1, 1, 0], miss: 'It forgets the water.', sam: 'I had no water, and I was so thirsty!' },
    { text: 'Hello, my dear friend Sam! A wonderful Saturday in the park is waiting for you at 2! Bring water, and your biggest smile!', has: [1, 0, 1], miss: 'It says 2, not 10.', sam: 'I came at 2, and you were all gone!' },
  ],
  plain: [
    { text: 'Sam. Park. Saturday, 10. Bring water.', has: [1, 1, 1] },
    { text: 'Hello Sam. We go to the park on Saturday at 10. Please bring some water.', has: [1, 1, 1] },
  ],
  other: [
    { text: 'Sam: park, Saturday at 10. Bring a ball.', has: [1, 1, 0], miss: 'It asks for a ball, not for water.', sam: 'I had a ball, but no water!' },
    { text: 'Hooray, Sam! On Saturday at 10 we meet in the park for a day full of games. Don’t forget your water!', has: [1, 1, 1] },
  ],
};
let letters, at, phase, stamps;

const ok = l => l.has.every(Boolean);
const number = l => letters.indexOf(l) + 1;
const cards = () => [...root.querySelectorAll('.letter')];
const make = l => {
  const b = document.createElement('button');
  b.className = 'note letter';
  b.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#art-mail" width="64" height="64"/></svg><i>${number(l)}</i><span>${l.text}</span>`;
  b.letter = l;
  return b;
};
const who = name => { robot.svg.hidden = name !== 'robot'; sam.svg.hidden = name !== 'sam'; robot.svg.style.display = name === 'robot' ? '' : 'none'; sam.svg.style.display = name === 'sam' ? '' : 'none'; };
const tray = l => $(l ? 'send' : 'fix').querySelector('.inside');

const feel = () => {
  const l = letters[at];
  $('desk').innerHTML = `<p class="count">Letter ${at + 1} of ${letters.length}, by feeling</p><div class="holder"></div>`;
  $('desk').lastChild.append(make(l));
  ui.now('Read it once, quickly. Drag it to a tray, or tap it and then the tray.', { again: at ? 'start' : '' });
};
const sort = (el, target, rest) => {
  if (phase !== 'feel') return rest();
  const sent = target === $('send');
  el.letter.felt = sent;
  Play.sound('put');
  Play.move(cards(), () => { rest(); target.querySelector('.inside').append(el); el.disabled = true; });
  robot.mood(sent ? 'happy' : 'calm'); robot.look(target);
  ui.says('mid', sent ? 'You like it! Off it goes.' : 'Oh. What is wrong with it?');
  if (++at < letters.length) { feel(); return $('desk').querySelector('.letter').focus({ preventScroll: true }); }
  phase = 'sent';
  $('desk').innerHTML = '<p class="count">All four letters are in the trays.</p>';
  ui.now('Now Sam reads the letters that you sent.', { go: 'Give them to Sam', call: true, again: 'start' });
  ui.go.focus({ preventScroll: true });
};
// What happens with the letters that were sent by feeling.
const deliver = async () => {
  const wait = story.begin(), sent = letters.filter(l => l.felt), bad = sent.filter(l => !ok(l));
  phase = 'busy';
  ui.now('Sam is reading.', { go: 'Reading…', ready: false, again: 'start' });
  who('sam');
  sam.svg.dataset.friend = 'sam';
  sam.mood('calm');
  ui.says('mid', sent.length ? 'A letter for me!' : 'No letters for me?');
  await wait(1200);
  for (const l of sent) {
    const card = cards().find(c => c.letter === l);
    Play.hop(card);
    sam.mood(ok(l) ? 'happy' : 'worried');
    ui.says('mid', `Letter ${number(l)}: ${ok(l) ? 'I have everything I need!' : l.sam}`);
    Play.sound(ok(l) ? 'add' : 'fall');
    if (!ok(l)) Play.shake(sam.svg);
    await wait(2100);
  }
  phase = 'ready';
  if (!sent.length) sam.mood('worried');
  $('desk').innerHTML = '<p class="count">Now the same letters again, with a list of three questions.</p>';
  ui.now(bad.length ? `${bad.length > 1 ? `${bad.length} letters` : 'One letter'} caused trouble for Sam. Can a list help?` : 'No trouble for Sam! Will the list say the same?', { go: 'Check with a list', call: true, again: 'start' });
  ui.go.focus({ preventScroll: true });
};
const check = () => {
  const l = letters[at];
  stamps = [];
  $('desk').innerHTML = `<p class="count">Letter ${at + 1} of ${letters.length}, with the list</p><div class="exam"><div class="holder"></div><div class="list">${CHECKS.map((c, i) => `<div role="group" aria-label="${c}"><span>${c}</span><button data-check="${i}" data-is="1">Yes</button><button data-check="${i}" data-is="0">No</button></div>`).join('')}</div></div>`;
  const card = make(l);
  card.disabled = true;
  $('desk').querySelector('.holder').append(card);
  robot.mood('happy'); robot.look(card);
  ui.now('Answer the three questions: tap Yes or No.', { again: 'start' });
};
const stamp = async b => {
  if (phase !== 'list') return;
  const l = letters[at], i = +b.dataset.check, yes = b.dataset.is === '1';
  if (stamps[i]) return;
  if (yes !== !!l.has[i]) {
    Play.shake(b);
    Play.sound('fall');
    robot.mood('worried');
    return ui.says('mid', `Look again at the letter: ${CHECKS[i].toLowerCase()}`);
  }
  stamps[i] = true;
  b.classList.add('stamped');
  for (const x of b.parentNode.querySelectorAll('button')) { x.disabled = true; x.setAttribute('aria-pressed', x === b); }
  Play.pop(b);
  Play.sound('add');
  robot.mood(yes ? 'happy' : 'worried');
  ui.says('mid', yes ? 'Yes! That is right.' : l.miss);
  if (stamps.filter(Boolean).length < CHECKS.length) return $('desk').querySelector('.list button:enabled').focus({ preventScroll: true });
  const wait = story.begin(), card = $('desk').querySelector('.letter');
  phase = 'moving';
  ui.now('The list decides.', { again: 'start' });
  await wait(1100);
  Play.move([card], () => tray(ok(l)).append(card));
  robot.mood(ok(l) ? 'happy' : 'calm'); robot.look(card);
  ui.says('mid', ok(l) ? '3 of 3: send it!' : `${l.has.filter(Boolean).length} of 3: fix it first.`);
  Play.sound('put');
  await wait(1100);
  if (++at < letters.length) { phase = 'list'; check(); return $('desk').querySelector('.list button').focus({ preventScroll: true }); }
  finish();
};
const finish = () => {
  const changed = letters.filter(l => l.felt !== ok(l)), hidden = changed.filter(l => l.felt).length, all = !changed.length;
  phase = 'done';
  $('desk').innerHTML = '<p class="count">Now every letter is in the right tray.</p>';
  who('sam');
  sam.mood('happy');
  ui.says('mid', 'Saturday, at 10, with water. I’ll be there!');
  ui.report({
    good: true,
    title: all ? 'Perfect! You caught everything the first time' : `The list helped! It changed ${changed.length} of ${letters.length}`,
    score: all ? 'Maybe you already had a list in your head.' : hidden ? `By feeling, you sent ${hidden} ${hidden > 1 ? 'letters' : 'letter'} with a mistake. The list found ${hidden > 1 ? 'them' : 'it'}.` : 'By feeling, you stopped a letter that had everything Sam needs.',
    rows: letters.map(l => ({
      good: l.felt === ok(l) || null, text: `Letter ${number(l)}: ${ok(l) ? 'send it' : `fix it first. ${l.miss}`}`,
      why: l.felt === ok(l) ? 'Your feeling and the list agree.' : ok(l) ? 'By feeling, you wanted to fix it. It is plain, but nothing is missing.' : 'By feeling, you sent it. A mistake is easy to miss when you only read quickly.',
    })),
    learned: 'A feeling says how much you like a letter. A list says what is wrong, so you know what to fix. And with a list, everyone gives the same grade.',
  });
  ui.now(all ? 'You did it! Try again with other letters.' : 'You did it! Try again with other letters: can you catch everything the first time?', { again: 'done' });
};
const start = () => {
  story.cancel();
  const pick = list => Play.shuffle([...list]);
  letters = Play.shuffle([...pick(LETTERS.nice).slice(0, 2), pick(LETTERS.plain)[0], pick(LETTERS.other)[0]]).map(l => ({ ...l }));
  at = 0; phase = 'feel';
  ui.clear();
  root.querySelectorAll('.inside').forEach(b => b.replaceChildren());
  ui.goal('Sam must know three things: come to the park on Saturday, at 10, and bring water. Send only the letters that say all three.');
  who('robot');
  robot.mood('proud'); robot.look(null);
  ui.says('mid', 'I wrote four letters for Sam. They are all wonderful!');
  feel();
};
Play.drag(root, '.letter', { targets: [$('send'), $('fix')], drop: sort, follow: robot.look });
$('desk').addEventListener('click', e => { const b = e.target.closest('[data-check]'); if (b && !b.disabled) stamp(b); });
ui.go.onclick = () => {
  if (phase === 'sent') return deliver();
  if (phase !== 'ready') return;
  root.querySelectorAll('.inside').forEach(b => b.replaceChildren());
  who('robot');
  phase = 'list'; at = 0;
  ui.says('mid', 'The same letters. Ask me one thing at a time.');
  check();
  $('desk').querySelector('.list button').focus({ preventScroll: true });
};
ui.again.onclick = () => { start(); Play.show(root.querySelector('.scene'), 'start'); $('desk').querySelector('.letter').focus({ preventScroll: true }); };
root.hidden = false;
start();
}
