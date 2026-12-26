import { For } from 'solid-js';
import { useI18n } from '../i18n';
import { highlightMagic } from '../lib/highlight';
import MagicCard from './MagicCard';
import SectionHeader from './SectionHeader';
import { ArrowUpRightIcon, StarFour } from './icons';

export default function Craft() {
  const { t } = useI18n();
  const source = t('craft.source');
  const build = t('craft.build');
  const artifact = t('craft.artifact');

  return (
    <div class="container">
      <SectionHeader
        kicker={t('craft.kicker')}
        titleA={t('craft.titleA')}
        titleEm={t('craft.titleEm')}
        lead={t('craft.lead')}
      />

      <div class="craft-flow" data-reveal-group>
        <MagicCard class="craft-step craft-source">
          <div class="step-head">
            <span class="step-label">{source.label}</span>
            <span class="step-mark" aria-hidden="true">
              <StarFour />
            </span>
          </div>
          <h3 class="step-title">{source.title}</h3>
          <pre class="step-code" tabIndex="0" aria-label={`${source.title} source`}>
            <code innerHTML={highlightMagic(source.code)} />
          </pre>
          <p class="step-note">{source.note}</p>
        </MagicCard>

        <div class="craft-beam" aria-hidden="true">
          <span class="craft-beam-glow" />
          <span class="craft-beam-dot" />
        </div>

        <MagicCard class="craft-step craft-build">
          <div class="step-head">
            <span class="step-label">{build.label}</span>
            <span class="step-mark step-mark-cmd" aria-hidden="true">
              &gt;_
            </span>
          </div>
          <h3 class="step-title">{build.title}</h3>
          <div class="command-box">
            <span class="cmd-prompt">$</span>
            <code>{build.command}</code>
          </div>
          <p class="step-note">{build.note}</p>
          <div class="build-constellation" aria-hidden="true">
            <span class="build-orbit build-orbit-a" />
            <span class="build-orbit build-orbit-b" />
            <StarFour class="build-star build-star-a" />
            <StarFour class="build-star build-star-b" />
            <span class="build-dot build-dot-a" />
          </div>
        </MagicCard>

        <div class="craft-beam" aria-hidden="true">
          <span class="craft-beam-glow" />
          <span class="craft-beam-dot" />
        </div>

        <MagicCard class="craft-step craft-artifact">
          <div class="step-head">
            <span class="step-label">{artifact.label}</span>
            <span class="step-mark step-mark-win" aria-hidden="true">
              <span class="artifact-window-bar" />
            </span>
          </div>
          <div class="artifact-badge" aria-hidden="true">
            <span class="artifact-ring" />
            <StarFour class="artifact-star" />
            <span class="artifact-ext">exe</span>
          </div>
          <h3 class="step-title artifact-title">{artifact.title}</h3>
          <p class="artifact-meta">{artifact.meta}</p>
          <p class="step-note">{artifact.note}</p>
        </MagicCard>
      </div>

      <div class="craft-stats" data-reveal-group>
        <For each={t('craft.stats')}>
          {(stat) => (
            <div class="craft-stat" data-reveal>
              <span class="craft-stat-value">{stat.value}</span>
              <span class="craft-stat-label">{stat.label}</span>
            </div>
          )}
        </For>
      </div>

      <div class="craft-foot" data-reveal>
        <p class="craft-footnote">
          <StarFour class="footnote-star" />
          {t('craft.footnote')}
        </p>
        <a class="link-arrow" href="https://github.com/djjty/magic/blob/master/docs/build.md" target="_blank" rel="noreferrer">
          {t('craft.docsCta')}
          <ArrowUpRightIcon class="link-arrow-icon" />
        </a>
      </div>
    </div>
  );
}
