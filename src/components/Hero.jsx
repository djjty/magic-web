import { For, onCleanup, onMount } from 'solid-js';
import { Button } from '@suid/material';
import { useI18n } from '../i18n';
import { asset } from '../lib/assets';
import { prefersReducedMotion, scrollToId } from '../lib/scroll';
import { animate, createTimeline, stagger } from '../lib/motion';
import { ArrowDownIcon, ArrowRightIcon, StarFour } from './icons';

export default function Hero(props) {
  const { t } = useI18n();
  let root;

  onMount(() => {
    if (prefersReducedMotion() || !root) return;
    const pick = (name) => Array.from(root.querySelectorAll(`[data-hero="${name}"]`));

    const intro = createTimeline({ defaults: { ease: 'outExpo' } });
    intro
      .add(pick('badge'), { opacity: [0, 1], translateY: [18, 0], duration: 650 }, 80)
      .add(pick('line'), {
        opacity: [0, 1],
        translateY: [70, 0],
        duration: 1050,
        delay: stagger(135),
      }, 140)
      .add(pick('lead'), {
        opacity: [0, 1],
        translateY: [26, 0],
        filter: ['blur(9px)', 'blur(0px)'],
        duration: 850,
      }, 450)
      .add(pick('actions'), { opacity: [0, 1], translateY: [20, 0], duration: 800 }, 570)
      .add(pick('stats'), { opacity: [0, 1], translateY: [20, 0], duration: 800 }, 680)
      .add(pick('visual'), { opacity: [0, 1], scale: [0.84, 1], duration: 1400 }, 150);

    const float = animate(pick('orb'), {
      translateY: [0, -15],
      duration: 4600,
      loop: true,
      alternate: true,
      ease: 'inOutSine',
    });

    onCleanup(() => {
      intro.revert();
      float.revert();
    });
  });

  return (
    <div class="hero" ref={root}>
      <div class="hero-copy">
        <div class="hero-badge" data-hero="badge">
          <span class="hero-status-dot" aria-hidden="true" />
          <span>{t('hero.badge')}</span>
          <StarFour class="hero-badge-star" />
        </div>

        <h1 class="hero-title">
          <For each={t('hero.titleLines')}>
            {(line) => (
              <span class="hero-line" data-hero="line">
                <span class="hero-line-inner">{line}</span>
              </span>
            )}
          </For>
          <span class="hero-line hero-line-em" data-hero="line">
            <span class="hero-line-inner serif-gradient">{t('hero.titleBottom')}</span>
          </span>
        </h1>

        <p class="hero-lead" data-hero="lead">
          {t('hero.lead')}
        </p>

        <div class="hero-actions" data-hero="actions">
          <Button
            class="btn btn-primary hero-btn"
            variant="contained"
            disableElevation
            onClick={() => scrollToId('language')}
          >
            {t('hero.primary')}
            <ArrowRightIcon class="btn-icon" />
          </Button>
          <Button
            class="btn btn-outline hero-btn"
            variant="outlined"
            disableElevation
            onClick={props.onOpenInstall}
          >
            {t('hero.secondary')}
          </Button>
        </div>

        <div class="hero-stats" data-hero="stats">
          <For each={t('hero.stats')}>
            {(stat) => (
              <div class="hero-stat">
                <span class="hero-stat-value">{stat.value}</span>
                <span class="hero-stat-label">{stat.label}</span>
              </div>
            )}
          </For>
        </div>
      </div>

      <div class="hero-visual" data-hero="visual" role="img" aria-label={t('hero.visualAria')}>
        <div class="hero-aura" aria-hidden="true" />
        <div class="hero-meteor meteor-a" aria-hidden="true" />
        <div class="hero-meteor meteor-b" aria-hidden="true" />
        <div class="hero-meteor meteor-c" aria-hidden="true" />

        <svg class="hero-rings" viewBox="0 0 640 640" aria-hidden="true">
          <defs>
            <linearGradient id="ringGradA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#c4b5fd" stop-opacity="0.08" />
              <stop offset="0.5" stop-color="#a5f3fc" stop-opacity="0.62" />
              <stop offset="1" stop-color="#fde68a" stop-opacity="0.18" />
            </linearGradient>
            <linearGradient id="ringGradB" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#fde68a" stop-opacity="0.5" />
              <stop offset="0.5" stop-color="#c4b5fd" stop-opacity="0.25" />
              <stop offset="1" stop-color="#67e8f9" stop-opacity="0.05" />
            </linearGradient>
          </defs>
          <g class="rings-spin-slow">
            <circle cx="320" cy="320" r="298" class="ring ring-dotted" />
            <circle cx="320" cy="320" r="250" class="ring ring-arc" stroke="url(#ringGradA)" />
            <circle cx="320" cy="30" r="5" class="ring-node ring-node-gold" />
            <circle cx="530" cy="148" r="3.4" class="ring-node ring-node-cyan" />
          </g>
          <g class="rings-spin-reverse">
            <circle cx="320" cy="320" r="212" class="ring ring-thin" />
            <ellipse cx="320" cy="320" rx="308" ry="172" class="ring ring-orbit" stroke="url(#ringGradB)" transform="rotate(-28 320 320)" />
            <circle cx="72" cy="428" r="4" class="ring-node ring-node-violet" />
            <circle cx="568" cy="478" r="3" class="ring-node ring-node-gold" />
          </g>
        </svg>

        <div class="hero-orb-wrap">
          <div class="hero-orb" data-hero="orb">
            <span class="hero-orb-halo" aria-hidden="true" />
            <img
              class="hero-logo"
              src={asset('brand/magic-logo.png')}
              alt=""
              width="1024"
              height="1024"
              decoding="async"
            />
          </div>
        </div>

        <div class="orbit-chips">
          <For each={t('hero.orbit')}>
            {(label, index) => (
              <span class={`orbit-chip orbit-${index()}`}>
                <span class="orbit-dot" aria-hidden="true" />
                <span>{label}</span>
              </span>
            )}
          </For>
        </div>

        <StarFour class="hero-glint glint-a" />
        <StarFour class="hero-glint glint-b" />
        <StarFour class="hero-glint glint-c" />
        <span class="hero-speck speck-a" aria-hidden="true" />
        <span class="hero-speck speck-b" aria-hidden="true" />
      </div>

      <button class="scroll-cue" type="button" onClick={() => scrollToId('language')} aria-label={t('hero.scroll')}>
        <span class="scroll-mouse" aria-hidden="true">
          <span class="scroll-wheel" />
        </span>
        <span class="scroll-cue-text">{t('hero.scroll')}</span>
        <ArrowDownIcon class="scroll-cue-arrow" />
      </button>
    </div>
  );
}
