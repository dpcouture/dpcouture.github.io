/*
  Dominic Couture – portfolio script

  1. Scroll progress: fills the side line, drifts the hero grid, and blends
     the page background from blue to teal to violet.
  2. Reveal: adds .in to every [data-reveal] element as it enters the viewport.
  3. Count-up: animates the numbers inside [data-reveal="results"].
*/
(() => {
  'use strict';

  const root = document.documentElement;
  const fill = document.querySelector('.track__fill');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v) => Math.min(1, Math.max(0, v));

  /* 1. Scroll progress ---------------------------------------------------- */
  let queued = false;

  function update() {
    const max = root.scrollHeight - innerHeight;
    const progress = max > 0 ? clamp(scrollY / max) : 0;

    // Two-stage blend: first half goes c1 -> c2, second half c2 -> c3.
    root.style.setProperty('--m1', (clamp(progress * 2) * 100).toFixed(1) + '%');
    root.style.setProperty('--m2', (clamp(progress * 2 - 1) * 100).toFixed(1) + '%');
    root.style.setProperty('--scroll-y', scrollY + 'px');
    if (fill) fill.style.transform = `scaleY(${progress.toFixed(4)})`;
    queued = false;
  }

  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  update();

  /* 3. Count-up ----------------------------------------------------------- */
  // Each number is written in the HTML with its final value, so the page
  // still reads correctly without JavaScript.
  function countUp(container) {
    container.querySelectorAll('[data-value]').forEach((el) => {
      const target = Number(el.dataset.value);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const decimals = (el.dataset.value.split('.')[1] || '').length;
      const format = (v) => prefix + v.toFixed(decimals) + suffix;

      if (reduceMotion) return;

      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / 1400);
        el.textContent = format(target * (1 - Math.pow(1 - t, 3))); // ease-out
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* 2. Reveal ------------------------------------------------------------- */
  const targets = document.querySelectorAll('[data-reveal]');

  function show(el) {
    el.classList.add('in');
    if (el.dataset.reveal === 'results') countUp(el);
  }

  if (!('IntersectionObserver' in window)) {
    targets.forEach(show);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      show(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });

  targets.forEach((el) => observer.observe(el));
})();
