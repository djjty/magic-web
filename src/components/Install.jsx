import { For, Show, createSignal, onCleanup } from 'solid-js';
import { IconButton } from '@suid/material';
import { useI18n } from '../i18n';
import MagicCard from './MagicCard';
import SectionHeader from './SectionHeader';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GitHubIcon,
  PlayIcon,
  StarFour,
} from './icons';

const LINKS = {
  installer: 'https://github.com/djjty/magic/releases/latest/download/Magic-0.5.0-windows-x64-setup.exe',
  marketplace: 'https://marketplace.visualstudio.com/items?itemName=magic-lang.magic-language',
  vsix: 'https://github.com/djjty/magic/releases/latest/download/magic-0.5.0.vsix',
  repo: 'https://github.com/djjty/magic',
  releases: 'https://github.com/djjty/magic/releases/latest',
};

function CopyButton(props) {
  const { t } = useI18n();
  const [copied, setCopied] = createSignal(false);
  let timer;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.text);
      setCopied(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  onCleanup(() => window.clearTimeout(timer));

  return (
    <IconButton
      class="copy-btn"
      size="small"
      aria-label={copied() ? t('install.copied') : t('install.copy')}
      title={copied() ? t('install.copied') : t('install.copy')}
      onClick={copy}
    >
      <Show when={copied()} fallback={<CopyIcon class="copy-icon" />}>
        <CheckIcon class="copy-icon copy-icon-done" />
      </Show>
    </IconButton>
  );
}

export default function Install(props) {
  const { t } = useI18n();
  const cards = t('install.cards');
  const vscodeCommandParts = cards.vscode.command.split(' ');
  const vscodeCommandId = vscodeCommandParts.pop();
  const vscodeCommandPrefix = `${vscodeCommandParts.join(' ')} `;

  return (
    <div class="container install-shell">
      <SectionHeader
        kicker={t('install.kicker')}
        titleA={t('install.titleA')}
        titleEm={t('install.titleEm')}
        lead={t('install.lead')}
      />

      <div class="install-cta" data-reveal>
        <div class="install-cta-row">
          <a class="btn btn-primary btn-hero" href={LINKS.installer} target="_blank" rel="noreferrer">
            <DownloadIcon class="btn-icon" />
            <span class="btn-stack">
              <strong>{t('install.primary')}</strong>
              <small>{t('install.primaryMeta')}</small>
            </span>
          </a>
          <a class="btn btn-outline btn-hero" href={LINKS.marketplace} target="_blank" rel="noreferrer">
            <span class="vscode-glyph" aria-hidden="true">
              <PlayIcon />
            </span>
            <span class="btn-stack">
              <strong>{t('install.secondary')}</strong>
              <small>{t('install.secondaryMeta')}</small>
            </span>
          </a>
          <a class="install-github" href={LINKS.repo} target="_blank" rel="noreferrer">
            <GitHubIcon class="install-github-icon" />
            <span>{t('install.github')}</span>
            <ArrowUpRightIcon class="install-github-arrow" />
          </a>
        </div>
        <p class="install-cta-note">
          <StarFour class="cta-star" />
          {t('install.ctaNote')}
        </p>
      </div>

      <div class="install-grid" data-reveal-group>
        <MagicCard class="install-card install-card-binary">
          <div class="card-top">
            <span class="card-kicker">{cards.binary.kicker}</span>
            <span class="install-card-ornament" aria-hidden="true">
              <span class="ornament-ring" />
              <StarFour />
            </span>
          </div>
          <h3 class="install-card-title">{cards.binary.title}</h3>
          <p class="install-card-copy">{cards.binary.copy}</p>
          <div class="install-card-foot">
            <span class="install-meta">{cards.binary.meta}</span>
            <a class="install-action" href={LINKS.installer} target="_blank" rel="noreferrer">
              <DownloadIcon class="btn-icon" />
              {cards.binary.action}
            </a>
          </div>
        </MagicCard>

        <MagicCard class="install-card install-card-source">
          <div class="card-top">
            <span class="card-kicker">{cards.source.kicker}</span>
            <span class="install-card-ornament ornament-code" aria-hidden="true">
              &gt;_
            </span>
          </div>
          <h3 class="install-card-title">{cards.source.title}</h3>
          <p class="install-card-copy">{cards.source.copy}</p>
          <div class="install-command">
            <div class="install-command-lines">
              <For each={cards.source.commands}>
                {(command) => (
                  <code>
                    <span class="cmd-prompt">$</span> {command}
                  </code>
                )}
              </For>
            </div>
            <CopyButton text={cards.source.commands.join('\n')} />
          </div>
          <div class="install-card-foot install-card-foot-end">
            <a class="install-action install-action-soft" href={LINKS.repo} target="_blank" rel="noreferrer">
              {cards.source.action}
              <ArrowUpRightIcon class="btn-icon" />
            </a>
          </div>
        </MagicCard>

        <MagicCard class="install-card install-card-vscode">
          <div class="card-top">
            <span class="card-kicker">{cards.vscode.kicker}</span>
            <span class="install-card-ornament ornament-vscode" aria-hidden="true">
              <PlayIcon />
            </span>
          </div>
          <h3 class="install-card-title">{cards.vscode.title}</h3>
          <p class="install-card-copy">{cards.vscode.copy}</p>
          <div class="install-command install-command-single">
            <code>
              <span class="cmd-prompt">$</span>{' '}
              <span class="cmd-prefix">{vscodeCommandPrefix}</span>
              <span class="cmd-token">{vscodeCommandId}</span>
            </code>
            <CopyButton text={cards.vscode.command} />
          </div>
          <div class="install-card-foot">
            <a class="install-action" href={LINKS.marketplace} target="_blank" rel="noreferrer">
              {cards.vscode.action}
              <ArrowUpRightIcon class="btn-icon" />
            </a>
            <a class="install-offline" href={LINKS.vsix} target="_blank" rel="noreferrer">
              {cards.vscode.offline}
            </a>
          </div>
        </MagicCard>
      </div>

      <div class="install-bottom" data-reveal>
        <div class="install-docs">
          <For each={t('install.docs')}>
            {(doc) => (
              <a class="install-doc-link" href={doc.href} target="_blank" rel="noreferrer">
                {doc.label}
                <ArrowUpRightIcon class="install-doc-icon" />
              </a>
            )}
          </For>
        </div>
        <div class="install-locale" title={t('install.languageNote')}>
          <span class="locale-globe" aria-hidden="true">
            ◎
          </span>
          <span class="locale-label">{t('install.languageTitle')}</span>
          <span class="locale-chip">{t('install.languageValue')}</span>
          <StarFour class="locale-star" />
        </div>
      </div>
    </div>
  );
}
