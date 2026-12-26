import { For, Show, createEffect, createSignal, onCleanup, onMount } from 'solid-js';
import { Switch } from '@suid/material';
import { useI18n } from '../i18n';
import { asset } from '../lib/assets';
import { highlightRecipe } from '../lib/highlight';
import Counter from './Counter';
import MagicCard from './MagicCard';
import SectionHeader from './SectionHeader';
import { ArrowUpRightIcon, StarFour } from './icons';

export default function A4D() {
  const { t } = useI18n();
  const [status, setStatus] = createSignal('loading');
  const [autoRotate, setAutoRotate] = createSignal(true);
  let viewerEl;

  createEffect(() => {
    if (!viewerEl) return;
    if (autoRotate()) viewerEl.setAttribute('auto-rotate', '');
    else viewerEl.removeAttribute('auto-rotate');
  });

  onMount(() => {
    const viewer = viewerEl;
    if (!viewer) return;

    // Make sure WebGL is actually available before asking model-viewer to spin up.
    let gl = null;
    try {
      const canvas = document.createElement('canvas');
      gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    } catch {
      gl = null;
    }
    if (!gl) {
      setStatus('error');
      return;
    }

    let cancelled = false;
    const attrs = {
      src: asset('a4d/elephant.glb'),
      alt: t('a4d.viewer.alt'),
      'camera-controls': '',
      'camera-orbit': '24deg 76deg 6.6m',
      'min-camera-orbit': 'auto 36deg 3.1m',
      'max-camera-orbit': 'auto 108deg 10m',
      'field-of-view': '32deg',
      'environment-image': 'neutral',
      exposure: '1.12',
      'shadow-intensity': '0.9',
      'shadow-softness': '0.86',
      'interaction-prompt': 'none',
      'disable-pan': '',
      'touch-action': 'pan-y',
      'auto-rotate-delay': '0',
      'rotation-per-second': '18deg',
      'interaction-prompt-threshold': '600',
      'loading': 'eager',
    };
    for (const [key, value] of Object.entries(attrs)) viewer.setAttribute(key, value);

    const onLoad = () => {
      if (!cancelled) setStatus('ready');
    };
    const onError = () => {
      if (!cancelled) setStatus('error');
    };
    viewer.addEventListener('load', onLoad);
    viewer.addEventListener('error', onError);

    import('@google/model-viewer')
      .then(() => {
        // If the element was already upgraded and the model is cached, the load
        // event may have fired before this continuation; a short presence check
        // keeps the loading veil from sticking around.
        if (!cancelled) {
          const loaded = Boolean(viewer.loaded);
          if (loaded) setStatus('ready');
          else if (viewer.modelIsVisible === false && viewer.loaded === true) setStatus('error');
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    // Safety net: never trap the case study behind a permanent spinner.
    const timeout = window.setTimeout(() => {
      if (!cancelled && status() === 'loading') setStatus('error');
    }, 15000);

    onCleanup(() => {
      cancelled = true;
      window.clearTimeout(timeout);
      viewer.removeEventListener('load', onLoad);
      viewer.removeEventListener('error', onError);
    });
  });

  return (
    <div class="container">
      <SectionHeader
        kicker={t('a4d.kicker')}
        titleA={t('a4d.titleA')}
        titleEm={t('a4d.titleEm')}
        lead={t('a4d.lead')}
      />

      <div class="a4d-grid">
        <MagicCard class="a4d-viewer-card">
          <div class="a4d-stage">
            <div class="a4d-stage-aura" aria-hidden="true" />
            <model-viewer ref={viewerEl} class="a4d-model" aria-label={t('a4d.viewer.aria')} />
            <div class="viewer-top">
              <span class="viewer-file">
                <span class="viewer-file-dot" aria-hidden="true" />
                elephant.glb
              </span>
              <span class="viewer-hint">{t('a4d.viewer.hint')}</span>
            </div>
            <div class="viewer-bottom">
              <label class="rotate-toggle">
                <span class="rotate-label">
                  <StarFour class="rotate-star" />
                  {t('a4d.viewer.autoRotate')}
                </span>
                <Switch
                  class="magic-switch"
                  size="small"
                  checked={autoRotate()}
                  onChange={(_, checked) => setAutoRotate(Boolean(checked))}
                />
              </label>
            </div>

            <Show when={status() !== 'ready'}>
              <div class="viewer-overlay" classList={{ 'is-error': status() === 'error' }}>
                <Show
                  when={status() === 'loading'}
                  fallback={
                    <div class="viewer-fallback">
                      <img src={asset('a4d/elephant.preview.png')} alt={t('a4d.viewer.alt')} width="900" height="900" />
                      <div class="viewer-fallback-copy">
                        <strong>{t('a4d.viewer.errorTitle')}</strong>
                        <span>{t('a4d.viewer.errorNote')}</span>
                      </div>
                    </div>
                  }
                >
                  <div class="viewer-loader">
                    <span class="viewer-loader-ring" aria-hidden="true" />
                    <span>{t('a4d.viewer.loading')}</span>
                  </div>
                </Show>
              </div>
            </Show>

            <div class="viewer-corner viewer-corner-tl" aria-hidden="true" />
            <div class="viewer-corner viewer-corner-br" aria-hidden="true" />
          </div>
        </MagicCard>

        <div class="a4d-panel" data-reveal>
          <div class="a4d-tags">
            <For each={t('a4d.tags')}>
              {(tag) => (
                <span class="tag-pill">
                  <StarFour class="tag-star" />
                  {tag}
                </span>
              )}
            </For>
          </div>

          <blockquote class="a4d-quote">“{t('a4d.quote')}”</blockquote>

          <div class="a4d-facts">
            <For each={t('a4d.facts')}>
              {(fact) => (
                <div class="a4d-fact">
                  <div class="a4d-fact-value">
                    <Counter value={fact.value} decimals={fact.decimals} />
                    <span class="a4d-fact-label">{fact.label}</span>
                  </div>
                </div>
              )}
            </For>
          </div>

          <div class="size-compare">
            <div class="size-row">
              <span class="size-name">{t('a4d.sizeLabel')}</span>
              <span class="size-track">
                <span class="size-bar size-bar-old" />
              </span>
              <span class="size-value">{t('a4d.sizeValue')}</span>
            </div>
            <div class="size-row">
              <span class="size-name size-name-now">a4d</span>
              <span class="size-track">
                <span class="size-bar size-bar-new" />
              </span>
              <span class="size-value size-value-now">{t('a4d.sizeNow')}</span>
            </div>
            <div class="size-caption">
              <strong>{t('a4d.sizeResult')}</strong>
              <span>{t('a4d.sizeCaption')}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="a4d-bottom" data-reveal-group>
        <MagicCard class="a4d-recipe-card">
          <div class="recipe-head">
            <div class="recipe-top">
              <span class="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span class="recipe-file">{t('a4d.recipeTitle')}</span>
              <span class="recipe-lang">RECIPE</span>
            </div>
            <p class="recipe-note">{t('a4d.recipeNote')}</p>
          </div>
          <pre class="recipe-code" tabIndex="0" aria-label="elephant.a4d recipe excerpt">
            <code innerHTML={highlightRecipe(t('a4d.recipe'))} />
          </pre>
        </MagicCard>

        <MagicCard class="a4d-build-card">
          <div class="card-top">
            <span class="card-kicker">{t('a4d.commandLabel')}</span>
            <StarFour class="card-sigil" />
          </div>
          <div class="build-time">
            <span class="build-time-value">{t('a4d.buildTime')}</span>
            <span class="build-time-label">{t('a4d.buildTimeLabel')}</span>
          </div>
          <div class="command-box a4d-command">
            <span class="cmd-prompt">$</span>
            <code>{t('a4d.command')}</code>
          </div>
          <div class="a4d-links">
            <a class="link-arrow" href="https://github.com/djjty/magic" target="_blank" rel="noreferrer">
              {t('a4d.sourceCta')}
              <ArrowUpRightIcon class="link-arrow-icon" />
            </a>
            <a class="link-arrow link-arrow-soft" href="https://github.com/djjty/magic/tree/master/examples/a4d" target="_blank" rel="noreferrer">
              {t('a4d.guideCta')}
              <ArrowUpRightIcon class="link-arrow-icon" />
            </a>
          </div>
        </MagicCard>
      </div>
    </div>
  );
}
