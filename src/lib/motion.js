import { animate, createTimeline, stagger } from 'animejs';
import { prefersReducedMotion } from './scroll';

export { animate, createTimeline, stagger };

/**
 * Scroll-reveal choreography powered by Anime.js.
 * Elements marked `data-reveal` start softly hidden and are animated in when
 * their `data-reveal-group` (or themselves) crosses the viewport.
 */
export function initScrollReveal() {
  const elements = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!elements.length) return () => {};

  if (prefersReducedMotion()) {
    for (const el of elements) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.filter = 'none';
    }
    return () => {};
  }

  const groups = new Set();
  const standalone = [];
  for (const el of elements) {
    const group = el.closest('[data-reveal-group]');
    if (group) groups.add(group);
    else standalone.push(el);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const root = entry.target;
        const isGroup = root.hasAttribute('data-reveal-group');
        const targets = isGroup ? Array.from(root.querySelectorAll('[data-reveal]')) : [root];
        if (!targets.length) continue;
        animate(targets, {
          opacity: [0, 1],
          translateY: [34, 0],
          filter: ['blur(9px)', 'blur(0px)'],
          duration: 940,
          delay: isGroup ? stagger(82) : 0,
          ease: 'outExpo',
        });
        observer.unobserve(root);
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
  );

  groups.forEach((group) => observer.observe(group));
  standalone.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}
