import { createSignal, onCleanup, onMount } from 'solid-js';
import { animate } from 'animejs';
import { prefersReducedMotion } from '../lib/scroll';

/**
 * NumberTicker-style counter. The value counts up once, when the number
 * scrolls into view, using Anime.js to tween a plain state object.
 */
export default function Counter(props) {
  let el;
  const decimals = props.decimals ?? 0;
  const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const format = (value) => formatter.format(value);
  const [display, setDisplay] = createSignal(format(prefersReducedMotion() ? props.value : 0));

  onMount(() => {
    if (prefersReducedMotion()) {
      setDisplay(format(props.value));
      return;
    }

    let started = false;
    let animation;
    const state = { value: 0 };
    const start = () => {
      if (started) return;
      started = true;
      animation = animate(state, {
        value: props.value,
        duration: props.duration ?? 1500,
        ease: 'outExpo',
        onUpdate: () => setDisplay(format(state.value)),
        onComplete: () => setDisplay(format(props.value)),
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            start();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    onCleanup(() => {
      observer.disconnect();
      animation?.revert?.();
    });
  });

  return (
    <span ref={el} class={props.class} aria-label={format(props.value)}>
      {display()}
    </span>
  );
}
