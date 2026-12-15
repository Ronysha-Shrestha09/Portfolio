import { useEffect } from 'react';

const REVEAL_SELECTORS = [
  '.section-head',
  '.fact',
  '.about-text p',
  '.tl-item',
  '.project',
  '.skill-group',
  '.edu',
  '.contact-card',
].join(',');

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Slides elements in as they scroll into view, siblings one after another. */
function setupReveal() {
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) return () => {};

  const els = [...document.querySelectorAll(REVEAL_SELECTORS)];
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  );

  els.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.matches(REVEAL_SELECTORS));
    el.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(el), 5) * 90}ms`);
    el.classList.add('reveal');
    observer.observe(el);
  });

  return () => {
    observer.disconnect();
    els.forEach((el) => el.classList.remove('reveal', 'is-visible'));
  };
}

/* Fills the experience timeline and lights up each dot as you scroll past it. */
function setupTimeline() {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return () => {};
  const items = [...timeline.querySelectorAll('.tl-item')];
  let frame = 0;

  const update = () => {
    const mark = window.innerHeight * 0.6;
    const r = timeline.getBoundingClientRect();
    const fill = Math.max(0, Math.min(1, (mark - r.top) / r.height));
    timeline.style.setProperty('--fill', fill.toFixed(4));
    items.forEach((item) => {
      const dot = item.querySelector('.tl-dot').getBoundingClientRect();
      item.classList.toggle('passed', dot.top + dot.height / 2 < mark);
    });
  };
  const onScroll = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}

export default function useScrollEffects() {
  useEffect(() => {
    const cleanups = [setupReveal(), setupTimeline()];
    return () => cleanups.forEach((fn) => fn());
  }, []);
}
