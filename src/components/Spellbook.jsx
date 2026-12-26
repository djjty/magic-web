import { For, Show, createEffect, createMemo, createSignal, on, onCleanup, onMount } from 'solid-js';
import { Button, LinearProgress, ToggleButton, ToggleButtonGroup } from '@suid/material';
import { useI18n } from '../i18n';
import { highlightMagic } from '../lib/highlight';
import { animate, createTimeline, stagger } from '../lib/motion';
import { prefersReducedMotion } from '../lib/scroll';
import SectionHeader from './SectionHeader';
import { PlayIcon, StarFour } from './icons';

export default function Spellbook() {
  const { t } = useI18n();
  const getTabs = () => t('spellbook.tabs');
  const [activeId, setActiveId] = createSignal('hello');
  const active = createMemo(() => getTabs().find((tab) => tab.id === activeId()) ?? getTabs()[0]);
  const [runState, setRunState] = createSignal('idle');
  const [outputLines, setOutputLines] = createSignal([]);
  const [returned, setReturned] = createSignal(null);

  let codeEl;
  let outputEl;
  let lineAnimations = [];
  let runTimeline;
  let runSequence = 0;

  const animateCode = () => {
    if (!codeEl || prefersReducedMotion()) return;
    lineAnimations.forEach((animation) => animation.revert?.());
    lineAnimations = [];
    requestAnimationFrame(() => {
      if (!codeEl) return;
      const lines = Array.from(codeEl.querySelectorAll('.code-line'));
      if (!lines.length) return;
      lineAnimations.push(
        animate(lines, {
          opacity: [0, 1],
          translateX: [-10, 0],
          duration: 520,
          delay: stagger(28),
          ease: 'outCubic',
        }),
      );
    });
  };

  createEffect(on(activeId, () => animateCode(), { defer: true }));
  onMount(() => animateCode());

  const selectTab = (id) => {
    if (!id || id === activeId()) return;
    runSequence += 1;
    runTimeline?.cancel?.();
    runTimeline = null;
    setActiveId(id);
    setRunState('idle');
    setOutputLines([]);
    setReturned(null);
  };

  const animateOutput = () => {
    if (!outputEl || prefersReducedMotion()) return;
    requestAnimationFrame(() => {
      const lines = Array.from(outputEl.querySelectorAll('.term-out'));
      if (lines.length) {
        animate(lines, {
          opacity: [0, 1],
          translateX: [-8, 0],
          duration: 420,
          delay: stagger(75),
          ease: 'outCubic',
        });
      }
    });
  };

  const runPreview = () => {
    if (runState() === 'running') return;
    const tab = active();
    runSequence += 1;
    const token = runSequence;
    runTimeline?.cancel?.();
    setOutputLines([]);
    setReturned(null);
    setRunState('running');

    if (prefersReducedMotion()) {
      setOutputLines(tab.output);
      setReturned(tab.returned);
      setRunState('done');
      return;
    }

    const timeline = createTimeline({ defaults: { ease: 'linear' } });
    runTimeline = timeline;
    timeline
      .call(() => {
        if (token !== runSequence || runState() !== 'running') return;
        setOutputLines(tab.output);
        animateOutput();
      }, 520)
      .call(() => {
        if (token !== runSequence || runState() !== 'running') return;
        setReturned(tab.returned);
        setRunState('done');
        requestAnimationFrame(() => {
          if (!outputEl || prefersReducedMotion()) return;
          const ret = outputEl.querySelector('.term-return');
          if (ret) animate(ret, { opacity: [0, 1], translateX: [-6, 0], duration: 380, ease: 'outCubic' });
        });
      }, 1060);
  };

  onCleanup(() => {
    runSequence += 1;
    runTimeline?.cancel?.();
    lineAnimations.forEach((animation) => animation.revert?.());
    lineAnimations = [];
  });

  const buttonLabel = () => {
    const state = runState();
    if (state === 'running') return t('spellbook.running');
    if (state === 'done') return t('spellbook.rerun');
    return t('spellbook.run');
  };

  return (
    <div class="container">
      <SectionHeader
        kicker={t('spellbook.kicker')}
        titleA={t('spellbook.titleA')}
        titleEm={t('spellbook.titleEm')}
        lead={t('spellbook.lead')}
      />

      <div class="lab-bar" data-reveal>
        <div class="lab-tabs" role="group" aria-label={t('spellbook.tabsLabel')}>
          <ToggleButtonGroup
            class="magic-tabs"
            value={activeId()}
            exclusive
            size="small"
            onChange={(_, value) => selectTab(value)}
          >
            <For each={getTabs()}>
              {(tab) => (
                <ToggleButton value={tab.id} class="magic-tab">
                  {tab.label}
                </ToggleButton>
              )}
            </For>
          </ToggleButtonGroup>
        </div>
        <div class="lab-run">
          <span class="lab-run-note">
            <span class="lab-run-dot" aria-hidden="true" />
            {t('spellbook.previewNote')}
          </span>
          <Button
            class="btn btn-primary run-btn"
            variant="contained"
            disableElevation
            disabled={runState() === 'running'}
            onClick={runPreview}
          >
            <Show when={runState() !== 'running'} fallback={<span class="run-spinner" aria-hidden="true" />}>
              <PlayIcon class="btn-icon run-icon" />
            </Show>
            {buttonLabel()}
          </Button>
        </div>
      </div>

      <div class="lab-grid" data-reveal-group>
        <div class="code-shell" data-reveal>
          <div class="code-top">
            <span class="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span class="code-file">{active().file}</span>
            <span class="code-lang">{t('spellbook.languageBadge')}</span>
          </div>
          <pre class="code-body" ref={codeEl} tabIndex="0" aria-label={`${active().file} source code`}>
            <code>
              <For each={active().code.split('\n')}>
                {(line, index) => (
                  <span class="code-line">
                    <span class="line-no" aria-hidden="true">
                      {String(index() + 1).padStart(2, '0')}
                    </span>
                    <span class="line-code" innerHTML={highlightMagic(line)} />
                  </span>
                )}
              </For>
            </code>
          </pre>
          <div class="code-note">
            <StarFour class="code-note-star" />
            <span>{active().note}</span>
          </div>
        </div>

        <div class="terminal-shell" data-reveal>
          <div class="terminal-top">
            <span class="terminal-title">
              <span class="terminal-prompt-mark" aria-hidden="true">
                &gt;_
              </span>
              {t('spellbook.outputTitle')}
            </span>
            <span class="terminal-state" classList={{ 'is-running': runState() === 'running', 'is-done': runState() === 'done' }}>
              {runState() === 'running'
                ? t('spellbook.states.running')
                : runState() === 'done'
                  ? t('spellbook.states.complete')
                  : t('spellbook.states.ready')}
            </span>
          </div>
          <Show when={runState() === 'running'}>
            <LinearProgress class="term-progress" />
          </Show>
          <div class="terminal-body" ref={outputEl} aria-live="polite">
            <div class="term-line term-cmd">
              <span class="term-prompt">$</span>
              <span>
                magic <span class="term-file">{active().file}</span>
              </span>
            </div>

            <Show when={runState() === 'idle'}>
              <div class="term-idle">
                <span class="term-prompt">›</span>
                <span>{t('spellbook.idleHint')}</span>
                <span class="term-cursor" aria-hidden="true" />
              </div>
            </Show>

            <For each={outputLines()}>
              {(line) => (
                <div class="term-line term-out">
                  <span class="term-prompt term-prompt-gold">›</span>
                  <span>{line}</span>
                </div>
              )}
            </For>

            <Show when={returned() !== null}>
              <div class="term-line term-return">
                <span class="term-prompt">↳</span>
                <span class="term-return-text">
                  {t('spellbook.exitWord')} <strong>{returned()}</strong>
                </span>
              </div>
            </Show>
          </div>
          <div class="terminal-foot">
            <span class="terminal-foot-dot" aria-hidden="true" />
            <span>{t('spellbook.previewNote')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
