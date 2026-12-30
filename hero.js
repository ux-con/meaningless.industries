// The hero's turns: all nine in a grid, then each app. It stops for a pointer or the keyboard, for Pause, when it's off
// screen, and never starts by itself with Reduce Motion on. Without this file the page shows the grid and its words.
(() => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const tiles = [...hero.querySelectorAll('.tiles img')], says = [...hero.querySelectorAll('.say')], bar = hero.querySelector('.steps');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const GRID = 6500, APP = 4000;
  let at = 0, timer = 0, paused = calm.matches, held = false, seen = true;

  const steps = says.map((s, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'step'; b.setAttribute('aria-label', s.dataset.name);
    b.addEventListener('click', () => { paused = true; show(i); label(); });
    return b;
  });
  const pause = document.createElement('button');
  pause.type = 'button'; pause.className = 'pause';
  pause.addEventListener('click', () => { paused = !paused; if (!paused) { held = false; show((at + 1) % says.length); } label(); plan(); });
  bar.append(...steps, pause); bar.hidden = false;

  function label() { pause.textContent = paused ? 'Play' : 'Pause'; }
  function show(i) {
    at = i;
    hero.dataset.show = says[i].dataset.app;
    tiles.forEach((t) => t.classList.toggle('on', t.dataset.app === says[i].dataset.app));
    says.forEach((s, n) => s.classList.toggle('on', n === i));
    steps.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    plan();
  }
  function plan() {
    clearTimeout(timer);
    if (paused || held || !seen || document.hidden) return;
    timer = setTimeout(() => show((at + 1) % says.length), at ? APP : GRID);
  }
  const words = hero.querySelector('.says'), glass = hero.querySelector('.window');
  for (const el of [words, glass]) {
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { held = true; plan(); } });
    el.addEventListener('pointerleave', () => { held = false; plan(); });
  }
  hero.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) { held = true; plan(); } });
  hero.addEventListener('focusout', () => { held = false; plan(); });
  document.addEventListener('visibilitychange', plan);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; plan(); }).observe(glass);
  calm.addEventListener('change', () => { paused = calm.matches; label(); plan(); });
  label(); show(0);
})();
