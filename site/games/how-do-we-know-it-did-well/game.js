// The same four letters, graded by feeling first and with a list after.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story();
const [robot, sam] = [...root.querySelectorAll('.actor')].map(Play.actor);
// All the words are in words.js, also the letters.
const t = WORDS[document.documentElement.lang], CHECKS = t.checks, LETTERS = t.letters;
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
  $('desk').innerHTML = `<p class="count">${t.count.feeling(at + 1, letters.length)}</p><div class="holder"></div>`;
  $('desk').lastChild.append(make(l));
  ui.now(t.now.read, { again: at ? 'start' : '' });
};
const sort = (el, target, rest) => {
  if (phase !== 'feel') return rest();
  const sent = target === $('send');
  el.letter.felt = sent;
  Play.sound('put');
  Play.move(cards(), () => { rest(); target.querySelector('.inside').append(el); el.disabled = true; });
  robot.mood(sent ? 'happy' : 'calm'); robot.look(target);
  ui.says('mid', sent ? t.says.liked : t.says.wrong);
  if (++at < letters.length) { feel(); return $('desk').querySelector('.letter').focus({ preventScroll: true }); }
  phase = 'sent';
  $('desk').innerHTML = `<p class="count">${t.count.sorted}</p>`;
  ui.now(t.now.sent, { go: t.go.give, call: true, again: 'start' });
  ui.go.focus({ preventScroll: true });
};
// What happens with the letters that were sent by feeling.
const deliver = async () => {
  const wait = story.begin(), sent = letters.filter(l => l.felt), bad = sent.filter(l => !ok(l));
  phase = 'busy';
  ui.now(t.now.reading, { go: t.go.reading, ready: false, again: 'start' });
  who('sam');
  sam.svg.dataset.friend = 'sam';
  sam.mood('calm');
  ui.says('mid', sent.length ? t.says.forMe : t.says.none);
  await wait(1200);
  for (const l of sent) {
    const card = cards().find(c => c.letter === l);
    Play.hop(card);
    sam.mood(ok(l) ? 'happy' : 'worried');
    ui.says('mid', t.letter(number(l), ok(l) ? t.says.all : l.sam));
    Play.sound(ok(l) ? 'add' : 'fall');
    if (!ok(l)) Play.shake(sam.svg);
    await wait(2100);
  }
  phase = 'ready';
  if (!sent.length) sam.mood('worried');
  $('desk').innerHTML = `<p class="count">${t.count.again}</p>`;
  ui.now(bad.length ? t.now.trouble(bad.length) : t.now.calm, { go: t.go.list, call: true, again: 'start' });
  ui.go.focus({ preventScroll: true });
};
const check = () => {
  const l = letters[at];
  stamps = [];
  $('desk').innerHTML = `<p class="count">${t.count.list(at + 1, letters.length)}</p><div class="exam"><div class="holder"></div><div class="list">${CHECKS.map((c, i) => `<div role="group" aria-label="${c}"><span>${c}</span><button data-check="${i}" data-is="1">${t.yes}</button><button data-check="${i}" data-is="0">${t.no}</button></div>`).join('')}</div></div>`;
  const card = make(l);
  card.disabled = true;
  $('desk').querySelector('.holder').append(card);
  robot.mood('happy'); robot.look(card);
  ui.now(t.now.answer, { again: 'start' });
};
const stamp = async b => {
  if (phase !== 'list') return;
  const l = letters[at], i = +b.dataset.check, yes = b.dataset.is === '1';
  if (stamps[i]) return;
  if (yes !== !!l.has[i]) {
    Play.shake(b);
    Play.sound('fall');
    robot.mood('worried');
    return ui.says('mid', t.says.look(CHECKS[i]));
  }
  stamps[i] = true;
  b.classList.add('stamped');
  for (const x of b.parentNode.querySelectorAll('button')) { x.disabled = true; x.setAttribute('aria-pressed', x === b); }
  Play.pop(b);
  Play.sound('add');
  robot.mood(yes ? 'happy' : 'worried');
  ui.says('mid', yes ? t.says.right : l.miss);
  if (stamps.filter(Boolean).length < CHECKS.length) return $('desk').querySelector('.list button:enabled').focus({ preventScroll: true });
  const wait = story.begin(), card = $('desk').querySelector('.letter');
  phase = 'moving';
  ui.now(t.now.decides, { again: 'start' });
  await wait(1100);
  Play.move([card], () => tray(ok(l)).append(card));
  robot.mood(ok(l) ? 'happy' : 'calm'); robot.look(card);
  ui.says('mid', t.says.grade(l.has.filter(Boolean).length));
  Play.sound('put');
  await wait(1100);
  if (++at < letters.length) { phase = 'list'; check(); return $('desk').querySelector('.list button').focus({ preventScroll: true }); }
  finish();
};
const finish = () => {
  const changed = letters.filter(l => l.felt !== ok(l)), hidden = changed.filter(l => l.felt).length, all = !changed.length;
  phase = 'done';
  $('desk').innerHTML = `<p class="count">${t.count.done}</p>`;
  who('sam');
  sam.mood('happy');
  ui.says('mid', t.says.end);
  ui.report({
    good: true,
    title: all ? t.title.all : t.title.helped(changed.length, letters.length),
    score: all ? t.score.all : hidden ? t.score.hidden(hidden) : t.score.stopped,
    rows: letters.map(l => ({
      good: l.felt === ok(l) || null, text: t.letter(number(l), ok(l) ? t.row.send : `${t.row.fix} ${l.miss}`),
      why: l.felt === ok(l) ? t.why.agree : ok(l) ? t.why.plain : t.why.missed,
    })),
    learned: t.learned,
  });
  ui.now(all ? t.now.perfect : t.now.won, { again: 'done' });
};
const start = () => {
  story.cancel();
  const pick = list => Play.shuffle([...list]);
  letters = Play.shuffle([...pick(LETTERS.nice).slice(0, 2), pick(LETTERS.plain)[0], pick(LETTERS.other)[0]]).map(l => ({ ...l }));
  at = 0; phase = 'feel';
  ui.clear();
  root.querySelectorAll('.inside').forEach(b => b.replaceChildren());
  ui.goal(t.goal);
  who('robot');
  robot.mood('proud'); robot.look(null);
  ui.says('mid', t.says.hello);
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
  ui.says('mid', t.says.same);
  check();
  $('desk').querySelector('.list button').focus({ preventScroll: true });
};
ui.again.onclick = () => { start(); Play.show(root.querySelector('.scene'), 'start'); $('desk').querySelector('.letter').focus({ preventScroll: true }); };
root.hidden = false;
start();
}
