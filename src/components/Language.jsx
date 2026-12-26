import { For } from 'solid-js';
import { useI18n } from '../i18n';
import MagicCard from './MagicCard';
import SectionHeader from './SectionHeader';
import { StarFour } from './icons';

export default function Language() {
  const { t } = useI18n();
  const cards = t('language.cards');

  return (
    <div class="container">
      <SectionHeader
        id="language-title"
        kicker={t('language.kicker')}
        titleA={t('language.titleA')}
        titleEm={t('language.titleEm')}
        lead={t('language.lead')}
      />
      <div class="language-pullquote" data-reveal>
        <span class="pullquote-line" aria-hidden="true" />
        <span class="pullquote-text">{t('language.quote')}</span>
        <span class="pullquote-line" aria-hidden="true" />
      </div>

      <div class="bento-grid" data-reveal-group>
        <MagicCard class="bento-card card-ownership">
          <div class="card-top">
            <span class="card-kicker">{cards.ownership.kicker}</span>
            <StarFour class="card-sigil" />
          </div>
          <h3 class="card-title">{cards.ownership.title}</h3>
          <p class="card-copy">{cards.ownership.copy}</p>
          <div class="ownership-flow" aria-hidden="true">
            <For each={cards.ownership.flow}>
              {(node, index) => (
                <>
                  <span class="flow-node">
                    <span class="flow-tag">{node.tag}</span>
                    <span class="flow-value">{node.value}</span>
                  </span>
                  {index() < cards.ownership.flow.length - 1 && (
                    <span class="flow-arrow">
                      <span class="flow-arrow-line" />
                      <span class="flow-arrow-tip">›</span>
                    </span>
                  )}
                </>
              )}
            </For>
          </div>
          <div class="card-foot">
            <For each={cards.ownership.tags}>
              {(tag) => <span class="code-tag">{tag}</span>}
            </For>
            <span class="card-footnote">{cards.ownership.footnote}</span>
          </div>
        </MagicCard>

        <MagicCard class="bento-card card-native">
          <div class="card-top">
            <span class="card-kicker">{cards.native.kicker}</span>
            <span class="card-mode-pips" aria-hidden="true">
              <span />
              <span />
            </span>
          </div>
          <h3 class="card-title">{cards.native.title}</h3>
          <p class="card-copy">{cards.native.copy}</p>
          <div class="native-modes">
            <For each={cards.native.modes}>
              {(mode, index) => (
                <div class={`native-mode native-mode-${index()}`}>
                  <div class="native-mode-head">
                    <span class="native-mode-label">{mode.label}</span>
                    <span class="native-mode-note">{mode.note}</span>
                  </div>
                  <code class="native-mode-cmd">
                    <span class="cmd-prompt">$</span>
                    {mode.command}
                  </code>
                  <div class={`native-wave wave-${index()}`} aria-hidden="true">
                    <For each={[0, 1, 2, 3, 4, 5, 6, 7, 8]}>
                      {(bar) => <span style={`--bar:${bar}`} />}
                    </For>
                  </div>
                </div>
              )}
            </For>
          </div>
        </MagicCard>

        <MagicCard class="bento-card card-numbers">
          <div class="card-top">
            <span class="card-kicker">{cards.numbers.kicker}</span>
            <span class="card-bit-ruler" aria-hidden="true">0101</span>
          </div>
          <h3 class="card-title">{cards.numbers.title}</h3>
          <p class="card-copy">{cards.numbers.copy}</p>
          <div class="type-cloud" aria-hidden="true">
            <For each={cards.numbers.tags}>
              {(tag, index) => (
                <span class="type-chip" style={`--i:${index()}`}>
                  {tag}
                </span>
              )}
            </For>
          </div>
        </MagicCard>

        <MagicCard class="bento-card card-concurrency">
          <div class="card-top">
            <span class="card-kicker">{cards.concurrency.kicker}</span>
            <span class="fork-glyph" aria-hidden="true">
              <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <path d="M5 6v5a4 4 0 0 0 4 4h10a4 4 0 0 1 4 4v3M5 22v-5a4 4 0 0 1 4-4h10a4 4 0 0 0 4-4V6" />
                <circle cx="5" cy="5" r="2" fill="currentColor" stroke="none" />
                <circle cx="23" cy="23" r="2" fill="currentColor" stroke="none" />
              </svg>
            </span>
          </div>
          <h3 class="card-title">{cards.concurrency.title}</h3>
          <p class="card-copy">{cards.concurrency.copy}</p>
          <div class="thread-board" aria-hidden="true">
            <For each={cards.concurrency.lines}>
              {(line, index) => (
                <div class="thread-row" style={`--i:${index()}`}>
                  <span class="thread-dot" />
                  <code>{line}</code>
                  <span class="thread-meter">
                    <span />
                  </span>
                </div>
              )}
            </For>
          </div>
        </MagicCard>

        <MagicCard class="bento-card card-mago">
          <div class="card-top">
            <span class="card-kicker">{cards.mago.kicker}</span>
            <span class="mago-orbit" aria-hidden="true">
              <span />
              <span />
              <StarFour />
            </span>
          </div>
          <h3 class="card-title">{cards.mago.title}</h3>
          <p class="card-copy">{cards.mago.copy}</p>
          <div class="mago-terminal" aria-hidden="true">
            <For each={cards.mago.commands}>
              {(command, index) => (
                <div class="mago-line" style={`--i:${index()}`}>
                  <span class="cmd-prompt">$</span>
                  <code>{command}</code>
                </div>
              )}
            </For>
            <span class="mago-cursor" aria-hidden="true" />
          </div>
        </MagicCard>

        <MagicCard class="bento-card card-tooling">
          <div class="tooling-copy">
            <div class="card-top">
              <span class="card-kicker">{cards.tooling.kicker}</span>
              <span class="tooling-star" aria-hidden="true">
                <StarFour />
              </span>
            </div>
            <h3 class="card-title">{cards.tooling.title}</h3>
            <p class="card-copy">{cards.tooling.copy}</p>
          </div>
          <div class="tooling-rail">
            <For each={cards.tooling.items}>
              {(item, index) => (
                <span class="tool-pill" style={`--i:${index()}`}>
                  <span class="tool-pill-dot" aria-hidden="true" />
                  <code>{item}</code>
                </span>
              )}
            </For>
            <span class="tooling-orbit" aria-hidden="true" />
          </div>
        </MagicCard>
      </div>
    </div>
  );
}
