// The player is the search. The robot answers from any page it gets, always with the same confidence.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
// Each page: title, text, what the robot answers with it, and why that is wrong (no reason: it is the right page).
const POOL = [
  { ask: 'When does the pool close on Sunday?', memory: 'At 8!', pages: [
    ['Pool hours, this year', 'Monday to Friday: 9 to 8. Sunday: 10 to 2.', 'At 2!'],
    ['Pool hours, five years ago', 'Sunday: 10 to 6.', 'At 6!', 'The page was about the pool, but it was old.'],
    ['Library hours', 'Sunday: 10 to 4.', 'At 4!', 'That is when the library closes, not the pool.'],
  ] },
  { ask: 'Can I eat my lunch in the library?', memory: 'Yes, of course!', pages: [
    ['Library rules', 'Please don’t bring food. Water is fine.', 'No, only water!'],
    ['Café next to the library', 'Lunch: soup and bread, from 12 to 2.', 'Yes, soup and bread!', 'The page says “lunch” and “library”, but it is about the café.'],
    ['School rules', 'You can eat your lunch in the yard.', 'Yes, in the yard!', 'That is a rule of the school, not of the library.'],
  ] },
  { ask: 'How many days can I keep a library book?', memory: '30 days!', pages: [
    ['Your library card', 'Three books at a time. Bring them back after 21 days.', '21 days!'],
    ['Take care of a book', 'Keep it dry, and it can last 100 years.', '100 years!', 'That is how long a book can last, not how long you can keep it.'],
    ['Toy library', 'You can keep a toy for 7 days.', '7 days!', 'That is for toys, not for books.'],
  ] },
  { ask: 'Which bus goes to the beach?', memory: 'Bus 1!', pages: [
    ['Buses, this year', 'Bus 7: beach. Bus 3: hospital.', 'Bus 7!'],
    ['Buses, before the new road', 'Bus 3: beach.', 'Bus 3!', 'The page was about buses, but it was old. Now bus 3 goes to the hospital.'],
    ['Beach Hotel', 'Bus 5 stops at our door, in the center of town.', 'Bus 5!', 'The page says “beach” and “bus”, but that is only the name of a hotel.'],
  ] },
  { ask: 'When does the market open on Saturday?', memory: 'At 7!', pages: [
    ['The market', 'Fruit and flowers, every Saturday from 8 to 1.', 'At 8!'],
    ['Supermarket', 'Open every day from 9 to 9.', 'At 9!', 'That is the supermarket, not the market.'],
    ['Music next to the market', 'Every Saturday at 11.', 'At 11!', 'That is when the music starts.'],
  ] },
  { ask: 'What do I need to ride a horse at the farm?', memory: 'A big hat!', pages: [
    ['Horses at the farm', 'Come with long pants. We give you a helmet.', 'Long pants!'],
    ['Bikes at the farm', 'Bring your own helmet to ride.', 'My own helmet!', 'That is for the bikes. For the horses, they give you a helmet.'],
    ['What does a horse need?', 'Water, grass and a place to run.', 'Water and grass!', 'That is what the horse needs, not what you need.'],
  ] },
];
const SIZE = 3;
let deck = [], exam, given, todo, at, busy, graded;

const same = () => exam[todo[at]];
const pageOf = (q, i) => q.order[i];
const sheet = () => {
  $('exam').innerHTML = exam.map((q, i) => {
    const answer = given[i], mark = graded && answer !== undefined ? isRight(i) : null;
    return `<li class="${!graded && i === todo[at] ? 'current' : ''}"${mark === null ? '' : ` data-good="${mark}"`}><span>${q.ask}</span><b>${answer === undefined ? '…' : said(i)}</b>${mark === null ? '' : `<i aria-hidden="true">${mark ? '✓' : '✗'}</i><span class="sr">${mark ? '(right)' : '(wrong)'}</span>`}</li>`;
  }).join('');
};
const said = i => given[i] === 'none' ? exam[i].memory : pageOf(exam[i], given[i])[2];
const isRight = i => given[i] !== 'none' && !pageOf(exam[i], given[i])[3];
const last = () => at === todo.length - 1;

const ask = () => {
  const q = same();
  graded = false;
  $('question').innerHTML = `<small>Question ${todo[at] + 1} of ${exam.length}</small> ${q.ask}`;
  $('open').replaceChildren();
  $('pages').innerHTML = q.order.map(([title, text], i) => `<button class="note page" data-page="${i}"><b>${title}</b><span>${text}</span></button>`).join('')
    + '<button class="note page none" data-page="none"><b>No page</b><span>Let it answer from memory.</span></button>';
  // The page that didn't work the last time.
  const before = given[todo[at]];
  delete given[todo[at]];
  if (before !== undefined) { const b = $('pages').querySelector(`[data-page="${before}"]`); b.classList.add('tried'); b.insertAdjacentHTML('beforeend', '<small>This one was wrong</small>'); }
  robot.mood('happy'); robot.look($('question'));
  ui.says('left', before !== undefined ? 'This one was wrong. Is there a better page?' : at ? 'Next! I don’t know this one. Is there a page?' : 'I have never been to this town. Can you give me a page?');
  sheet();
  ui.now('Read the pages. Drag the one that answers the question to the robot’s desk, or tap it.', { again: at || Object.keys(given).length ? 'start' : '' });
};
const give = async (el, _, rest) => {
  if (busy || graded || el.parentNode === $('open')) return rest();
  const wait = story.begin(), i = todo[at], which = el.dataset.page, all = [...root.querySelectorAll('.page')];
  busy = true;
  delete given[i];
  Play.sound('put');
  Play.move(all, () => {
    rest();
    const old = $('open').firstChild;
    if (old) { $('pages').append(old); [...$('pages').children].sort((a, b) => a.dataset.page < b.dataset.page ? -1 : 1).forEach(b => $('pages').append(b)); }
    $('open').append(el);
    for (const b of all) b.disabled = true;
  });
  Play.show(root.querySelector('.cast'));
  robot.mood('calm'); robot.look(el);
  ui.says('left', which === 'none' ? 'No page? Hmm, let me think…' : 'Let me read this…');
  ui.now('Watch the robot.', { again: 'start' });
  sheet();
  await wait(1300);
  given[i] = which === 'none' ? 'none' : +which;
  Play.hop(el);
  robot.mood('proud'); robot.look($('exam'));
  ui.says('left', `${said(i)} I’m sure!`);
  sheet();
  Play.pop($('exam').children[i].querySelector('b'));
  Play.sound('add');
  await wait(500);
  busy = false;
  for (const b of all) b.disabled = b === el;
  ui.now('It sounds sure. But is that the right page? Keep the answer, or give it another page.', { go: last() ? 'Hand in the exam' : 'Next question', call: true, again: 'start' });
  ui.go.focus({ preventScroll: true });
};
const grade = async () => {
  const wait = story.begin(), n = exam.length;
  busy = graded = true;
  for (const b of root.querySelectorAll('.page')) b.disabled = true;
  ui.now('The teacher is looking at the exam.', { go: 'Checking…', ready: false, again: 'start' });
  robot.mood('proud');
  ui.says('left', 'I’m sure about all my answers!');
  Play.show($('exam'));
  sheet();
  const marks = [...$('exam').querySelectorAll('i')];
  marks.forEach(m => { m.style.visibility = 'hidden'; });
  for (const [i, m] of marks.entries()) {
    await wait(650);
    m.style.visibility = '';
    Play.pop(m);
    Play.sound(isRight(i) ? 'add' : 'fall');
  }
  await wait(700);
  busy = false;
  const right = exam.filter((_, i) => isRight(i)).length, good = right === n;
  robot.mood(good ? 'happy' : 'worried'); robot.look(null);
  ui.says('left', good ? 'All right! Thank you for the pages!' : 'Wrong? But I was so sure!');
  ui.report({
    good,
    title: good ? 'A perfect exam!' : `Not yet! ${right} of ${n} are right`,
    score: good ? 'You found the right page for every question.' : 'The robot sounded sure every time, also when it was wrong.',
    rows: exam.map((q, i) => {
      const ok = isRight(i), page = given[i] === 'none' ? null : pageOf(q, given[i]);
      return { good: ok, text: `${q.ask} “${said(i)}”`, why: !page ? 'It had no page. It never learned about this town, so it guessed.' : ok ? `It read it in “${page[0]}”.` : `It read it in “${page[0]}”. ${page[3]}` };
    }),
    tip: good ? '' : 'Before you give a page, look at three things. Is it about the same place? Does it answer the question? Is it new?',
    learned: 'The robot doesn’t check if the page is the right one. It sounds just as sure with a good page, a bad page or no page at all. Its answer is only as good as the page it gets.',
  });
  ui.now(good ? 'You did it! Take a new exam, or try this one again.' : 'Fix only the wrong answers, or try again from the start.', { go: good ? 'New exam' : 'Fix the wrong answers', again: 'done' });
};
const start = (fresh = true) => {
  story.cancel();
  if (fresh) {
    if (deck.length < SIZE) deck = Play.shuffle(POOL.map((_, i) => i));
    exam = deck.splice(0, SIZE).map(i => ({ ...POOL[i], order: Play.shuffle([...POOL[i].pages]) }));
  }
  given = {}; todo = exam.map((_, i) => i); at = 0; busy = false;
  ui.clear();
  ui.goal(`Help the robot get ${SIZE} right answers of ${SIZE}. For each question, only one page has the right answer.`);
  ask();
};
const top = () => { Play.show(root.querySelector('.scene'), 'start'); $('pages').querySelector('.page:not(.tried)').focus({ preventScroll: true }); };
Play.drag(root, '.page', { targets: [$('open').parentNode], drop: give, follow: robot.look });
ui.go.onclick = () => {
  if (busy) return;
  if (graded) {
    const wrong = exam.map((_, i) => i).filter(i => !isRight(i));
    if (!wrong.length) start(); else { ui.clear(); todo = wrong; at = 0; ask(); }
    return top();
  }
  if (last()) return grade();
  at++;
  ask();
  top();
};
ui.again.onclick = () => { start(false); top(); };
root.hidden = false;
start();
}
