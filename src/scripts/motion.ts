// Motion runtime. Only runs when the user has not asked for reduced motion
// (the inline head script adds `.motion` to <html> in that case).
// Everything animates transform / opacity / clip-path only: no layout work,
// no scroll-jacking, native scrolling stays instant.

const root = document.documentElement;
const motion = root.classList.contains('motion');

/* ---------- Scroll reveals ---------- */
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
const onReveal = new Map<Element, () => void>();

if (!motion || !('IntersectionObserver' in window)) {
  revealables.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        onReveal.get(e.target)?.();
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  revealables.forEach((el) => io.observe(el));
}

/* ---------- Scramble text (eyebrow labels) ---------- */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_';

function scramble(el: HTMLElement) {
  const final = el.dataset.text ?? el.textContent ?? '';
  el.dataset.text = final;
  const duration = 700;
  const start = performance.now();
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    const settled = Math.floor(p * final.length);
    let out = final.slice(0, settled);
    for (let i = settled; i < final.length; i++) {
      out += final[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = final;
  };
  requestAnimationFrame(tick);
}

if (motion) {
  document.querySelectorAll<HTMLElement>('[data-scramble]').forEach((el) => {
    el.setAttribute('aria-label', el.textContent ?? '');
    const host = el.closest('[data-reveal]');
    if (host) onReveal.set(host, () => scramble(el));
    else scramble(el);
  });
}

/* ---------- Magnetic buttons ---------- */
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (motion && finePointer) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / r.width;
        const y = (e.clientY - (r.top + r.height / 2)) / r.height;
        el.style.transform = `translate3d(${x * 10}px, ${y * 8}px, 0)`;
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      el.style.transform = '';
    });
  });
}

