// Back, pause, next and speed for the animated drawing.
// Without this script the drawing still plays by itself.
{
  const t = {
    en: { of: (n, all) => `${n} of ${all}`, step: 'Step', pause: 'Pause', play: 'Play' },
    es: { of: (n, all) => `${n} de ${all}`, step: 'Paso', pause: 'Pausa', play: 'Seguir' },
  }[document.documentElement.lang];
  const $ = id => document.getElementById(id);
  const player = $('player');
  const frames = [...player.querySelectorAll('.f')];
  const total = parseFloat(getComputedStyle(frames[0]).animationDuration) * 1000;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stepTime = total > 0 && !calm ? total / frames.length : 3000;
  let step = 0, playing = !calm, speed = 1, timer;

  const show = aloud => {
    frames.forEach((f, i) => f.classList.toggle('on', i === step));
    $('count').textContent = t.of(step + 1, frames.length);
    if (aloud) $('say').textContent = `${t.step} ${t.of(step + 1, frames.length)}. ${frames[step].dataset.say || ''}`;
  };
  const run = () => {
    clearTimeout(timer);
    player.classList.toggle('paused', !playing);
    $('play').querySelector('span').textContent = playing ? t.pause : t.play;
    $('play').querySelector('path').setAttribute('d', playing ? 'M6 4H10V20H6ZM14 4H18V20H14Z' : 'M7 4L18 12L7 20Z');
    if (playing) timer = setTimeout(() => { go(1); run(); }, stepTime * speed);
  };
  const go = (by, aloud) => { step = (step + by + frames.length) % frames.length; show(aloud); };
  const move = by => { playing = false; go(by, true); run(); };
  const setSpeed = slow => {
    speed = slow ? 2 : 1;
    $('slow').setAttribute('aria-pressed', slow);
    $('normal').setAttribute('aria-pressed', !slow);
    run();
  };

  $('back').onclick = () => move(-1);
  $('next').onclick = () => move(1);
  $('play').onclick = () => { playing = !playing; run(); };
  $('slow').onclick = () => setSpeed(true);
  $('normal').onclick = () => setSpeed(false);
  addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    const box = player.getBoundingClientRect();
    if (by && box.bottom > 0 && box.top < innerHeight) { e.preventDefault(); move(by); }
  });

  player.classList.add('ready');
  player.querySelector('.controls').hidden = false;
  show();
  run();
}
