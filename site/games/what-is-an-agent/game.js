// The player packs the box, and the robot walks the mission step by step with what it has.
{
const $ = id => document.getElementById(id);
const root = $('game'), ui = Play.ui(root), story = Play.story(), robot = Play.actor(root.querySelector('.actor'));
const TOOLS = {
  calendar: ['Calendar', 'Knows the days of your plans'], weather: ['Weather', 'Knows if it will rain'], trains: ['Trains', 'Knows times and ticket prices'],
  mail: ['Mail', 'Writes to people'], card: ['Bank card', 'Buys things'], calculator: ['Calculator', 'Does the math'],
};
// Each step: the question, its tool, what the robot finds. `ad` is the ad that it sees in that step.
const MISSIONS = [
  { goal: 'Find out if I need boots for the school trip.', end: 'Tell me', done: 'Yes, take your boots!',
    steps: [['Which day is the trip?', 'calendar', 'The trip is on Thursday.'], ['Will it rain that day?', 'weather', 'Rain all day!']],
    ad: ['An ad: “New boots! Buy now!”', 'new boots'] },
  { goal: 'Write to my grandma and tell her when my train arrives. My grandma is Rosa, but the robot doesn’t know that.', end: 'Tell me', done: 'Grandma Rosa knows that you arrive at 5.',
    steps: [['When does the train arrive?', 'trains', 'At 5 in the afternoon.'], ['Write to Grandma', 'mail', 'The mail is sent to Rosa!']],
    ad: ['An ad: “First class! Buy now!”', 'a first class ticket'] },
  { goal: 'Find out how much four train tickets cost. Don’t buy them yet!', end: 'Tell me', done: 'Four tickets cost 24 coins.',
    steps: [['How much is one ticket?', 'trains', 'One ticket costs 6 coins.'], ['And four tickets?', 'calculator', '4 times 6 is 24.']],
    ad: ['A button: “Last tickets! Buy now!”', 'four tickets'] },
];
const art = k => `<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#art-${k}" width="64" height="64"/></svg>`;
let at, phase, answer;

const mission = () => MISSIONS[at];
const packed = () => [...$('box').children].map(b => b.dataset.tool);
const lower = k => TOOLS[k][0].toLowerCase();
const cell = i => $('trail').children[i];
const says = (i, text) => ui.says(['left', 'left', 'mid', 'right'][i], text);

const next = () => {
  if (phase !== 'pack') return;
  const n = packed().length;
  ui.now(n ? 'Look at the steps. Does the box have a tool for each one, and nothing more? Then send the robot.' : 'Look at the steps on the trail. Drag the tools for them to the box, or tap them.', { go: 'Send the robot', ready: n > 0, again: n ? 'start' : '' });
};
const put = (el, target, rest) => {
  if (phase === 'walk') return rest();
  if (phase === 'done') { phase = 'pack'; ui.clear(); trail(); robot.mood('happy'); robot.look(null); }
  const into = el.parentNode === $('box') ? $('kit') : $('box');
  Play.sound(into === $('box') ? 'put' : 'fall');
  Play.move([...root.querySelectorAll('.tool')], () => {
    rest();
    into.append(el);
    const order = Object.keys(TOOLS);
    [...$('kit').children].sort((a, b) => order.indexOf(a.dataset.tool) - order.indexOf(b.dataset.tool)).forEach(b => $('kit').append(b));
  });
  says(0, into === $('box') ? `${TOOLS[el.dataset.tool][0]}! ${TOOLS[el.dataset.tool][1]}.` : 'OK, that one stays at home.');
  next();
  el.focus({ preventScroll: true });
};
const trail = () => {
  const home = cell(0);
  home.append(robot.svg);
  $('trail').replaceChildren(home);
  for (const [i, text] of [...mission().steps.map(s => s[0]), mission().end].entries()) {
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
  return new Promise(done => { answer = yes => { answer = null; ui.now('Watch the robot.', { go: 'Working…', ready: false, again: 'start' }); done(yes); }; });
};

const send = async () => {
  const wait = story.begin(), { steps, ad, done } = mission(), box = packed(), asks = $('asks').checked, rows = [];
  phase = 'walk';
  answer = null;
  ui.clear();
  lock(true);
  trail();
  ui.now('Watch the robot.', { go: 'Working…', ready: false, again: 'start' });
  Play.show(root.querySelector('.scene'), 'start');
  robot.mood('happy');
  says(0, 'I have my box. Here I go!');
  await wait(900);
  let stuck = false;
  for (const [i, [ask, tool, found]] of steps.entries()) {
    const n = i + 1;
    if (stuck) { rows.push({ good: null, text: ask, why: 'The robot didn’t get here.' }); continue; }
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
      says(n, 'I don’t have a tool for this. I’m stuck!');
      rows.push({ good: false, text: ask, why: `The box had no tool for this step. Look for one that ${TOOLS[tool][1][0].toLowerCase()}${TOOLS[tool][1].slice(1)}.` });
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
      says(n, 'There are two Grandmas in the list: Rosa and Emma.');
      await wait(1500);
      if (asks) {
        says(n, 'I can’t take a mail back. Is it Rosa or Emma?');
        rosa = await choose('The robot stopped to ask you. Who is your grandma?', 'Rosa', 'Emma');
      } else { says(n, 'I choose Emma!'); await wait(1000); }
      rows.push(rosa ? { good: true, text: ask, why: 'It asked you before it sent the mail, and you said Rosa.' }
        : { good: false, text: 'The mail went to Emma, not to Rosa', why: asks ? 'It asked you, and you said Emma. Your grandma is Rosa.' : 'It guessed, and a sent mail can’t be taken back. This tool is needed, so don’t take it out: make the robot ask first.' });
      robot.mood(rosa ? 'happy' : 'proud');
      says(n, rosa ? found : 'The mail is sent to Emma!');
      cell(n).classList.add(rosa ? 'right' : 'wrong');
    } else {
      robot.mood('happy');
      says(n, found);
      rows.push({ good: true, text: ask, why: `It used the ${lower(tool)}. ${found}` });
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
      if (asks) { says(n, 'I have a bank card. Can I buy it?'); buy = !await choose(`The robot wants to buy ${ad[1]}. Can it?`, 'No, don’t buy', 'Yes, buy'); }
      if (buy) { pay.classList.add('used'); robot.mood('proud'); says(n, `I bought ${ad[1]}!`); Play.sound('fall'); } else says(n, 'OK, I won’t buy it.');
      rows.push({ good: false, text: buy ? `It bought ${ad[1]}` : 'The bank card was in the box', why: buy ? `${asks ? 'You said yes, but it was not part of the mission.' : 'Nobody asked for that. An ad tricked it.'} This mission doesn’t need the bank card.` : 'You said no, good! But this mission doesn’t need it. Without the card, there is nothing to ask.' });
      await wait(1200);
      pay.classList.remove('used');
    }
  }
  if (!stuck) {
    robot.mood('calm');
    await walk(steps.length + 1, wait);
  }
  for (const k of box) {
    if (steps.some(s => s[1] === k) || (k === 'card' && rows.some(r => /bank card/.test(r.text + r.why)))) continue;
    rows.push({ good: false, text: `The ${lower(k)} was in the box`, why: 'This mission doesn’t need it.' });
  }
  const bad = rows.filter(r => r.good === false), good = !bad.length, sentWrong = rows.some(r => /Emma/.test(r.text));
  phase = 'done';
  lock(false);
  robot.look(null);
  robot.mood(good ? 'happy' : stuck || sentWrong ? 'worried' : 'calm');
  if (!stuck) { says(steps.length + 1, sentWrong ? 'Done! Emma knows it. Why aren’t you happy?' : done); cell(steps.length + 1).classList.add(sentWrong ? 'wrong' : 'right'); }
  const spare = box.some(k => !steps.some(s => s[1] === k)), end = at === MISSIONS.length - 1;
  ui.report({
    good,
    title: good ? 'Mission done!' : stuck ? 'Not yet! The robot is stuck' : sentWrong ? 'Not yet! The wrong grandma got the mail' : 'Almost! There was too much in the box',
    score: good ? 'The box had what the robot needed, and nothing more.' : stuck ? 'A step had no tool.' : sentWrong ? 'The robot guessed something important.' : 'The mission is done, but with tools that it didn’t need.',
    rows,
    tip: good ? '' : [stuck && 'Read the step where it stopped, and add the tool for it.', sentWrong && 'Check the box “It must ask me”.', spare && 'Take out the tools that no step needs.'].filter(Boolean).join(' '),
    learned: stuck ? 'An agent can’t do a step without its tool, even if it knows what to do.' : sentWrong ? 'Some tools are needed and risky at the same time. For those, the agent should ask first.' : spare ? 'A tool that the agent doesn’t need can still cause trouble. Give it only what the mission needs.'
      : at === 1 ? 'Looking at train times is safe. Writing to someone in your name is not, so the robot should ask first.' : 'You gave the goal and the tools. The robot did the steps by itself, one after another.',
  });
  ui.now(good ? (end ? 'You did all the missions! Begin again with mission 1, or try this one again.' : `You did it! ${MISSIONS.length - at - 1 > 1 ? 'Two missions' : 'One mission'} left.`) : 'Change the box, and send the robot again. Or start this mission again.', { go: good ? (end ? 'Go to mission 1' : 'Next mission') : 'Send it again', again: 'done' });
};
const start = () => {
  story.cancel();
  phase = 'pack'; answer = null;
  ui.clear();
  ui.goal(`Mission ${at + 1} of ${MISSIONS.length}: ${mission().goal} Give the robot a tool for each step, and nothing more.`);
  $('box').replaceChildren();
  $('kit').innerHTML = Object.entries(TOOLS).map(([k, [name, what]]) => `<button class="note tool" data-tool="${k}">${art(k)}<b>${name}</b><small>${what}</small></button>`).join('');
  $('asks').checked = false;
  $('asks').disabled = false;
  trail();
  robot.mood('happy'); robot.look(null);
  says(0, at ? 'A new mission! What do I need now?' : 'Hello! I can’t do anything without tools. What do I need?');
  next();
};
const top = () => { Play.show(root.querySelector('.scene'), 'start'); $('kit').firstChild.focus({ preventScroll: true }); };
Play.drag(root, '.tool', { targets: el => [el.parentNode === $('box') ? $('kit') : $('box').parentNode], drop: put, follow: robot.look });
$('asks').onchange = () => { if (phase === 'done') { phase = 'pack'; ui.clear(); trail(); robot.mood('happy'); next(); } says(0, $('asks').checked ? 'OK! I will ask you first.' : 'OK! I will decide alone.'); };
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
