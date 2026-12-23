// Shared pieces for the games: drag things, move them, make the characters react, and play small sounds.
// The build adds this file to every lesson whose game.html has data-play. No libraries.
const Play = (() => {
  const t = {
    en: { right: 'Right:', wrong: 'Wrong:', next: 'Next time:', learned: 'You found out:', again: 'Try again', over: 'Start over', done: '(done)', sound: on => `Sound: ${on ? 'on' : 'off'}` },
    es: { right: 'Bien:', wrong: 'Mal:', next: 'La próxima vez:', learned: 'Descubriste:', again: 'Intentar otra vez', over: 'Empezar de nuevo', done: '(listo)', sound: on => `Sonido: ${on ? 'sí' : 'no'}` },
  }[document.documentElement.lang];
  // People who ask their device for less movement get the same game, without the movement.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const animate = (el, frames, options) => still || !el.animate ? Promise.resolve() : el.animate(frames, options).finished.catch(() => {});

  // Changes the page, and then every element travels from its old place to the new one.
  // `falls` is an element that tumbles down instead of sliding.
  function move(els, change, falls) {
    const place = el => { const { left, top, width } = el.getBoundingClientRect(); return { left, top, width }; };
    const before = new Map(els.filter(el => el.isConnected).map(el => [el, place(el)]));
    els.forEach(el => el.getAnimations?.().forEach(a => a.cancel()));
    change();
    return Promise.all([...before].map(([el, from]) => {
      if (!el.isConnected) return;
      const to = place(el), x = from.left + from.width / 2 - to.left - to.width / 2, y = from.top - to.top;
      if (Math.abs(x) + Math.abs(y) < 1) return;
      if (el !== falls) return animate(el, { translate: [`${x}px ${y}px`, '0 0'] }, { duration: 420, easing: 'cubic-bezier(.3,1.4,.5,1)' });
      return animate(el, [
        { translate: `${x}px ${y}px`, rotate: '0deg', easing: 'ease-out' },
        { translate: `${x - 26}px ${y - 18}px`, rotate: '-24deg', offset: .25, easing: 'ease-in' },
        { translate: '0 0', rotate: '-186deg', offset: .72, easing: 'ease-out' },
        { translate: '0 -16px', rotate: '-184deg', offset: .85, easing: 'ease-in' },
        { translate: '0 0', rotate: '-180deg' },
      ].map(f => ({ ...f, rotate: `${parseFloat(f.rotate) * 2}deg` })), { duration: 900 });
    }));
  }
  const slide = (el, x, y, duration) => animate(el, { translate: ['0 0', `${x}px ${y}px`] }, { duration, easing: 'ease-in-out', fill: 'forwards' });
  // Pieces that fly out of one thing.
  const burst = (els, from) => {
    const a = from.getBoundingClientRect();
    return Promise.all([...els].map((el, i) => {
      const b = el.getBoundingClientRect(), x = a.left + a.width / 2 - b.left - b.width / 2, y = a.top + a.height / 2 - b.top - b.height / 2;
      return animate(el, [{ translate: `${x}px ${y}px`, rotate: '0deg', scale: '.6', easing: 'ease-out' }, { translate: `${x / 3}px ${y / 3 - 46}px`, rotate: `${i % 2 ? 160 : -160}deg`, scale: '1', offset: .5, easing: 'ease-in' }, { translate: '0 0', rotate: `${i % 2 ? 360 : -360}deg`, offset: .85 }, { translate: '0 -8px', rotate: `${i % 2 ? 360 : -360}deg`, offset: .93 }, { translate: '0 0', rotate: `${i % 2 ? 360 : -360}deg` }], { duration: 750 });
    }));
  };
  const pop = el => animate(el, { scale: ['0', '1.25', '1'] }, { duration: 420, easing: 'ease-out' });
  const hop = el => animate(el, { translate: ['0 0', '0 -18px', '0 0', '0 -7px', '0 0'] }, { duration: 620, easing: 'ease-in-out' });
  const shake = el => animate(el, { rotate: ['0deg', '-5deg', '5deg', '-3deg', '0deg'] }, { duration: 420 });

  // Drag with a mouse, a finger or a pen. `targets` are the places where things can be dropped,
  // or a function that gives them for each thing.
  // Without dragging: with one target, a tap, a click or the Enter key sends the thing there.
  // With several, it picks the thing up, and the next tap on a target (they are buttons) puts it down.
  function drag(root, selector, { targets, drop, follow = () => {} }) {
    let held = null, picked = null, lit = [];
    const places = typeof targets === 'function' ? targets : () => targets;
    const over = () => {
      const a = held.el.getBoundingClientRect(), x = a.left + a.width / 2, y = a.top + a.height / 2;
      return places(held.el).find(t => { const b = t.getBoundingClientRect(); return !t.hidden && x > b.left - 30 && x < b.right + 30 && y > b.top - 40 && y < b.bottom + 30; });
    };
    const mark = (el, on) => {
      lit.forEach(t => t.classList.remove('ready', 'over'));
      lit = el ? places(el) : [];
      lit.forEach(t => { t.classList.add('ready'); t.classList.toggle('over', t === on); });
    };
    const place = () => {
      held.el.style.translate = `${held.x - held.x0 + scrollX - held.sx}px ${held.y - held.y0 + scrollY - held.sy}px`;
      mark(held.el, over());
      follow(held.el);
    };
    // Close to the edge of the screen, the page moves too.
    const edge = () => {
      if (!held?.moving) return;
      const by = held.y < Math.min(60, held.y0) ? -9 : held.y > Math.max(innerHeight - 60, held.y0) ? 9 : 0;
      if (by) { scrollBy({ top: by, behavior: 'instant' }); place(); }
      requestAnimationFrame(edge);
    };
    const pick = el => {
      picked?.setAttribute('aria-pressed', false);
      picked = el === picked ? null : el;
      picked?.setAttribute('aria-pressed', true);
      mark(picked);
      follow(picked);
    };
    const stop = dropped => {
      if (!held) return;
      const { el, moving } = held, target = moving && dropped && over();
      held = null;
      mark(null);
      if (!moving) return;
      // The browser sends a click after a drag: that one is not a tap.
      const eat = e => { e.stopPropagation(); e.preventDefault(); };
      addEventListener('click', eat, { capture: true, once: true });
      setTimeout(() => removeEventListener('click', eat, { capture: true }), 60);
      const rest = () => { el.classList.remove('held'); el.style.translate = ''; };
      if (target) drop(el, target, rest); else { move([el], rest); follow(null); }
    };
    root.addEventListener('pointerdown', e => {
      const el = e.target.closest(selector);
      if (!el || el.disabled || held || e.button) return;
      held = { el, id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, sx: scrollX, sy: scrollY };
    });
    root.addEventListener('click', e => {
      const el = e.target.closest(selector);
      if (el && !el.disabled) {
        const to = places(el);
        if (to.length > 1) pick(el); else drop(el, to[0], () => {});
        return;
      }
      // If there is only one thing to move, the target is enough.
      const free = [...root.querySelectorAll(selector)].filter(x => !x.disabled), it = picked || (free.length === 1 && free[0]);
      const target = it && places(it).find(t => t.contains(e.target));
      if (!target) return;
      if (picked) pick(picked);
      drop(it, target, () => {});
    });
    addEventListener('pointermove', e => {
      if (!held || e.pointerId !== held.id) return;
      held.x = e.clientX; held.y = e.clientY;
      if (!held.moving) {
        if (Math.hypot(held.x - held.x0, held.y - held.y0) < 7) return;
        held.moving = true;
        if (picked) pick(picked);
        held.el.setPointerCapture(held.id);
        held.el.classList.add('held');
        requestAnimationFrame(edge);
      }
      place();
    });
    addEventListener('pointerup', e => { if (e.pointerId === held?.id) stop(true); });
    addEventListener('pointercancel', e => { if (e.pointerId === held?.id) stop(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') stop(false); });
    root.addEventListener('dragstart', e => e.preventDefault());
  }

  // A character: an <svg class="actor"> with faces, eyes and arms. style.css moves them.
  function actor(svg) {
    const pupils = svg.querySelector('.pupils');
    return {
      svg,
      mood(name) { svg.dataset.mood = name; },
      wear(on) { svg.classList.toggle('cook', on); },
      look(el) {
        if (!pupils) return;
        if (!el) { pupils.style.translate = ''; return; }
        const a = svg.querySelector('.eyes').getBoundingClientRect(), b = el.getBoundingClientRect();
        const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2, far = Math.hypot(x, y) || 1;
        pupils.style.translate = `${8 * x / far}px ${8 * y / far}px`;
      },
    };
  }

  // Moves the page only if the element is not fully on the screen.
  const show = (el, block = 'nearest') => el.scrollIntoView({ block, behavior: still ? 'instant' : 'smooth' });

  // Every game ends like this: did it work, what was right, what was not, and why.
  // Words and signs say it too, not only the colors.
  // A row with good: null is neither right nor wrong. `tip` says what to do differently next time.
  function report(box, { good, title, score, rows, tip, learned }) {
    const mark = ok => ok === null ? '<span class="mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12H18"/></svg></span>' : `<span class="mark ${ok ? 'yes' : 'no'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ok ? 'M4 13L10 19L20 5' : 'M5 5L19 19M19 5L5 19'}"/></svg><span class="sr">${ok ? t.right : t.wrong}</span></span>`;
    box.innerHTML = `<h3>${mark(good)}${title}</h3><p>${score}</p>${tip ? `<p class="tip"><b>${t.next}</b> ${tip}</p>` : ''}<ul>${rows.map(r => `<li>${mark(r.good)}${r.art ? `<span class="art">${r.art}</span>` : ''}<div><b>${r.text}</b><small>${r.why}</small></div></li>`).join('')}</ul><p><b>${t.learned}</b> ${learned}</p>`;
    box.classList.toggle('good', good);
    box.hidden = false;
  }

  // The button to begin again. Every game has it, in the middle of the game and at the end.
  function again(button, { hidden = false, done = false }) {
    const text = done ? t.again : t.over;
    if (button.dataset.text !== text) button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5V11H11M5.6 10.5A8 8 0 1 1 5 15"/></svg><span>${text}</span>`;
    button.dataset.text = text;
    button.classList.toggle('small', !done);
    button.hidden = hidden;
  }

  // The parts that every game has: the goal, the talk bubble, the line that says what to do now, and the result.
  // Their HTML is in now.html.
  function ui(root) {
    const q = s => root.querySelector(s), go = q('.now .go'), more = q('.now .more');
    soundButton(q('.sound'));
    return {
      go, more, again: q('.now .again'),
      goal(text) { q('.goal span').textContent = text; },
      says(who, text) { q('.bubble').className = `bubble ${who}`; q('.bubble').textContent = text; },
      // go and more: the words on the buttons, or nothing to hide them. again: 'start', 'done' or nothing.
      now(text, { go: label = '', ready = true, call = false, more: other = '', again: retry = '' } = {}) {
        q('.now span').textContent = text;
        go.hidden = !label;
        go.textContent = label;
        go.disabled = !ready;
        go.classList.toggle('call', call && ready);
        more.hidden = !other;
        more.textContent = other;
        again(q('.now .again'), { hidden: !retry, done: retry === 'done' });
      },
      // Small goals, with a sign on the ones that are done.
      missions(list) {
        const at = list.findIndex(m => !m.done);
        q('.missions').innerHTML = list.map(({ text, done }, i) => `<li class="${done ? 'done' : i === at ? 'current' : ''}"><i aria-hidden="true">${done ? '✓' : i + 1}</i><span>${text}</span>${done ? `<span class="sr">${t.done}</span>` : ''}</li>`).join('');
      },
      report(result) {
        const box = q('.report');
        report(box, result);
        sound(result.good ? 'good' : 'bad');
        if (result.good) confetti(q('.scene'));
        box.focus({ preventScroll: true });
        // Time to see the scene, and then the result.
        wait(1500).then(() => { if (!box.hidden) show(box); });
      },
      clear() { q('.report').hidden = true; root.querySelectorAll('.confetti').forEach(c => c.remove()); },
    };
  }
  // A story in steps that can be stopped: a new one, or cancel(), leaves the old one waiting for ever.
  function story() {
    let id = 0;
    return { begin() { const mine = ++id; return ms => new Promise(done => setTimeout(() => { if (mine === id) done(); }, ms)); }, cancel() { id++; } };
  }
  const shuffle = list => list.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

  function confetti(box) {
    if (still) return;
    for (let i = 0; i < 36; i++) {
      const bit = document.createElement('i');
      bit.className = 'confetti';
      bit.style.background = `var(--${['red', 'blue', 'yellow', 'green'][i % 4]})`;
      bit.style.left = `${Math.random() * 96}%`;
      box.append(bit);
      animate(bit, [{ translate: '0 -20px', rotate: '0deg' }, { translate: `${Math.random() * 60 - 30}px ${box.clientHeight - 20}px`, rotate: `${Math.random() * 900}deg` }],
        { duration: 1400 + Math.random() * 1400, delay: Math.random() * 400, easing: 'ease-in', fill: 'backwards' }).then(() => bit.remove());
    }
  }

  // Sounds are off until someone presses the button.
  let audio = null;
  const TUNES = { put: [[330, 0], [440, .06]], fall: [[420, 0], [320, .1], [210, .2]], add: [[520, 0]], bad: [[220, 0], [165, .18]], good: [[523, 0], [659, .12], [784, .24], [1047, .36]] };
  function sound(name) {
    if (!audio) return;
    for (const [tone, at] of TUNES[name]) {
      const from = audio.currentTime + at, wave = audio.createOscillator(), level = audio.createGain();
      wave.type = 'triangle';
      wave.frequency.value = tone;
      level.gain.setValueAtTime(.12, from);
      level.gain.exponentialRampToValueAtTime(.001, from + .2);
      wave.connect(level).connect(audio.destination);
      wave.start(from);
      wave.stop(from + .21);
    }
  }
  function soundButton(button) {
    button.onclick = () => {
      if (audio) { audio.close(); audio = null; } else audio = new AudioContext();
      button.setAttribute('aria-pressed', !!audio);
      button.textContent = t.sound(!!audio);
      sound('put');
    };
  }

  return { still, wait, move, slide, burst, pop, hop, shake, drag, actor, show, report, again, confetti, sound, soundButton, ui, story, shuffle };
})();
