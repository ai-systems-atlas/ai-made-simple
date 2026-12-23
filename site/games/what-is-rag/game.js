// The player is the search. The robot answers from any page it gets, always with the same confidence.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
// All the words are in words.js, also the questions and their pages.
const t = WORDS[document.documentElement.lang], POOL = t.pool;
const SIZE = 3;
let deck = [], exam, given, todo, at, busy, graded;

const same = () => exam[todo[at]];
const pageOf = (q, i) => q.order[i];
const sheet = () => {
  $('exam').innerHTML = exam.map((q, i) => {
    const answer = given[i], mark = graded && answer !== undefined ? isRight(i) : null;
    return `<li class="${!graded && i === todo[at] ? 'current' : ''}"${mark === null ? '' : ` data-good="${mark}"`}><span>${q.ask}</span><b>${answer === undefined ? '…' : said(i)}</b>${mark === null ? '' : `<i aria-hidden="true">${mark ? '✓' : '✗'}</i><span class="sr">${mark ? t.right : t.wrong}</span>`}</li>`;
  }).join('');
};
const said = i => given[i] === 'none' ? exam[i].memory : pageOf(exam[i], given[i])[2];
const isRight = i => given[i] !== 'none' && !pageOf(exam[i], given[i])[3];
const last = () => at === todo.length - 1;

const ask = () => {
  const q = same();
  graded = false;
  $('question').innerHTML = `<small>${t.question(todo[at] + 1, exam.length)}</small> ${q.ask}`;
  $('open').replaceChildren();
  $('pages').innerHTML = q.order.map(([title, text], i) => `<button class="note page" data-page="${i}"><b>${title}</b><span>${text}</span></button>`).join('')
    + '<button class="note page none" data-page="none"><b>' + t.none[0] + '</b><span>' + t.none[1] + '</span></button>';
  // The page that didn't work the last time.
  const before = given[todo[at]];
  delete given[todo[at]];
  if (before !== undefined) { const b = $('pages').querySelector(`[data-page="${before}"]`); b.classList.add('tried'); b.insertAdjacentHTML('beforeend', `<small>${t.tried}</small>`); }
  robot.mood('happy'); robot.look($('question'));
  ui.says('left', before !== undefined ? t.asks.better : at ? t.asks.next : t.asks.first);
  sheet();
  ui.now(t.now.read, { again: at || Object.keys(given).length ? 'start' : '' });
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
  ui.says('left', which === 'none' ? t.thinks : t.reads);
  ui.now(t.now.watch, { again: 'start' });
  sheet();
  await wait(1300);
  given[i] = which === 'none' ? 'none' : +which;
  Play.hop(el);
  robot.mood('proud'); robot.look($('exam'));
  ui.says('left', `${said(i)} ${t.sure}`);
  sheet();
  Play.pop($('exam').children[i].querySelector('b'));
  Play.sound('add');
  await wait(500);
  busy = false;
  for (const b of all) b.disabled = b === el;
  ui.now(t.now.keep, { go: last() ? t.go.hand : t.go.next, call: true, again: 'start' });
  ui.go.focus({ preventScroll: true });
};
const grade = async () => {
  const wait = story.begin(), n = exam.length;
  busy = graded = true;
  for (const b of root.querySelectorAll('.page')) b.disabled = true;
  ui.now(t.now.grading, { go: t.go.checking, ready: false, again: 'start' });
  robot.mood('proud');
  ui.says('left', t.sureAll);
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
  ui.says('left', good ? t.won : t.lost);
  ui.report({
    good,
    title: good ? t.wonTitle : t.lostTitle(right, n),
    score: good ? t.wonScore : t.lostScore,
    rows: exam.map((q, i) => {
      const ok = isRight(i), page = given[i] === 'none' ? null : pageOf(q, given[i]);
      return { good: ok, text: `${q.ask} “${said(i)}”`, why: !page ? t.why.none : ok ? t.why.page(page[0]) : `${t.why.page(page[0])} ${page[3]}` };
    }),
    tip: good ? '' : t.tip,
    learned: t.learned,
  });
  ui.now(good ? t.now.won : t.now.lost, { go: good ? t.go.fresh : t.go.fix, again: 'done' });
};
const start = (fresh = true) => {
  story.cancel();
  if (fresh) {
    if (deck.length < SIZE) deck = Play.shuffle(POOL.map((_, i) => i));
    exam = deck.splice(0, SIZE).map(i => ({ ...POOL[i], order: Play.shuffle([...POOL[i].pages]) }));
  }
  given = {}; todo = exam.map((_, i) => i); at = 0; busy = false;
  ui.clear();
  ui.goal(t.goal(SIZE));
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
