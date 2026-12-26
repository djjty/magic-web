import { For, onCleanup, onMount } from 'solid-js';
import { prefersReducedMotion } from '../lib/scroll';

// Deterministic field: no random re-shuffle between renders or reloads.
const STARS = Array.from({ length: 86 }, (_, i) => {
  const x = ((i * 47.31 + 13.7) % 100).toFixed(2);
  const y = ((i * i * 7.13 + i * 19.7 + 5) % 100).toFixed(2);
  const size = i % 11 === 0 ? 2.6 : i % 5 === 0 ? 1.8 : 1.1 + ((i * 3) % 4) * 0.18;
  const duration = (4.4 + ((i * 13) % 38) / 10).toFixed(2);
  const delay = (((i * 17) % 44) / 10).toFixed(2);
  const opacity = (0.22 + ((i * 7) % 5) * 0.14).toFixed(2);
  return { x, y, size, duration, delay, opacity };
});

export default function Background() {
  onMount(() => {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover)').matches) return;

    let frame = 0;
    let x = window.innerWidth * 0.64;
    let y = window.innerHeight * 0.36;
    const root = document.documentElement;
    const paint = () => {
      frame = 0;
      root.style.setProperty('--pointer-x', `${x}px`);
      root.style.setProperty('--pointer-y', `${y}px`);
    };
    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    root.style.setProperty('--pointer-x', `${x}px`);
    root.style.setProperty('--pointer-y', `${y}px`);
    window.addEventListener('pointermove', onMove, { passive: true });
    onCleanup(() => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    });
  });

  return (
    <>
      <div class="site-bg" aria-hidden="true">
        <div class="aurora aurora-a" />
        <div class="aurora aurora-b" />
        <div class="aurora aurora-c" />
        <div class="bg-grid" />
        <div class="bg-stars">
          <For each={STARS}>
            {(star) => (
              <span
                class="bg-star"
                style={`left:${star.x}%;top:${star.y}%;width:${star.size}px;height:${star.size}px;--tw-duration:${star.duration}s;--tw-delay:${star.delay}s;--tw-opacity:${star.opacity}`}
              />
            )}
          </For>
        </div>
        <div class="bg-vignette" />
      </div>
      <div class="cursor-glow" aria-hidden="true" />
    </>
  );
}
