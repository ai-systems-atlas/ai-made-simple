// On a small screen, a button under each drawing opens it large. Two fingers or the + and − buttons change the size.
{
  const t = {
    en: { large: 'Large drawing', smaller: 'Smaller', larger: 'Larger', close: 'Close', see: 'See it larger' },
    es: { large: 'Dibujo grande', smaller: 'Más pequeño', larger: 'Más grande', close: 'Cerrar', see: 'Ver más grande' },
  }[document.documentElement.lang];
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const box = document.createElement('dialog');
  box.className = 'zoom';
  box.setAttribute('aria-label', t.large);
  box.innerHTML = `<div class="row"><button id="smaller" aria-label="${t.smaller}">−</button><button id="larger" aria-label="${t.larger}">+</button><button id="close">${t.close}</button></div><div class="stage" tabindex="0"></div>`;
  document.body.append(box);
  const [smaller, larger, close] = box.querySelectorAll('button'), stage = box.querySelector('.stage');
  const place = document.createComment(''), SIZES = [1, 1.5, 2.2, 3.2, 4.5];
  let drawing, opener, size;

  const resize = to => {
    // Keep the same point of the drawing in the middle.
    const x = (stage.scrollLeft + stage.clientWidth / 2) / stage.scrollWidth, y = (stage.scrollTop + stage.clientHeight / 2) / stage.scrollHeight;
    size = to;
    stage.style.setProperty('--size', SIZES[size]);
    smaller.disabled = !size; larger.disabled = size === SIZES.length - 1;
    stage.scrollTo(x * stage.scrollWidth - stage.clientWidth / 2, y * stage.scrollHeight - stage.clientHeight / 2);
  };
  const open = (what, button) => {
    drawing = what; opener = button;
    // The drawing itself moves to the large view, so its Back, Pause and Next buttons keep working.
    place.replaceWith('');
    const { height } = drawing.getBoundingClientRect();
    drawing.after(place);
    opener.style.marginTop = `${height}px`;
    stage.append(drawing);
    box.showModal();
    stage.scrollTo(0, 0);
    // Start as large as the screen allows in height, without cutting a tall one more than needed.
    const pic = drawing.querySelector('svg[role=img],img'), fits = stage.clientHeight / pic.getBoundingClientRect().height;
    resize(SIZES.findLastIndex(s => s <= Math.max(1, Math.min(2.2, fits))));
    // In the animated drawings the robot is on the left, and the story happens on its right.
    stage.scrollTo(drawing.matches('.player') ? stage.scrollWidth * .34 : 0, 0);
    stage.focus({ preventScroll: true });
  };
  box.addEventListener('close', () => {
    place.replaceWith(drawing);
    opener.style.marginTop = '';
    opener.focus({ preventScroll: true });
  });
  smaller.onclick = () => resize(size - 1);
  larger.onclick = () => resize(size + 1);
  close.onclick = () => box.close();

  for (const d of document.querySelectorAll('.player,.map,section picture')) {
    if (d.closest('h1') || (d.matches('picture') && d.closest('.map'))) continue;
    const button = document.createElement('button');
    button.className = 'enlarge';
    // On a phone, a comic is already in one column and easy to read.
    if (d.querySelector('source[srcset*="-tall-"]')) button.classList.add('comic');
    button.innerHTML = `${icon('M10 3A7 7 0 1 0 10 17A7 7 0 1 0 10 3M15.5 15.5L21 21M7 10H13M10 7V13')}${t.see}`;
    button.setAttribute('aria-label', `${t.see}: ${d.querySelector('svg[role=img]')?.getAttribute('aria-label') || d.querySelector('img').alt}`);
    button.onclick = () => open(d, button);
    d.after(button);
  }
}
