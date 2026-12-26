import { For, Show, createEffect, createSignal, onCleanup, onMount } from 'solid-js';
import { Button } from '@suid/material';
import { useI18n } from '../i18n';
import { asset } from '../lib/assets';
import { prefersReducedMotion, scrollToId, setSmoothScrollLocked } from '../lib/scroll';
import { ArrowRightIcon, CloseIcon, GitHubIcon, MenuIcon, StarFour } from './icons';

const REPO = 'https://github.com/djjty/magic';

export default function Nav(props) {
  const { t } = useI18n();
  const [scrolled, setScrolled] = createSignal(false);
  const [menuOpen, setMenuOpen] = createSignal(false);

  onMount(() => {
    const onScroll = () => setScrolled(window.scrollY > 26);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    onCleanup(() => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      setSmoothScrollLocked(false);
    });
  });

  createEffect(() => setSmoothScrollLocked(menuOpen()));

  const go = (id) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  const openInstall = () => {
    setMenuOpen(false);
    props.onOpenInstall();
  };

  return (
    <>
      <header class="site-nav" classList={{ 'is-scrolled': scrolled(), 'is-open': menuOpen() }}>
        <div class="nav-inner">
          <button class="brand" type="button" onClick={() => go('home')} aria-label="Magic — back to the top">
            <img class="brand-mark" src={asset('brand/magic-logo-256.png')} alt="" width="36" height="36" />
            <span class="brand-word">Magic</span>
            <StarFour class="brand-spark" />
          </button>

          <nav class="nav-links" aria-label="Primary navigation">
            <For each={t('nav.links')}>
              {(link) => (
                <button
                  type="button"
                  classList={{ 'nav-link': true, 'is-active': props.active === link.id }}
                  aria-current={props.active === link.id ? 'location' : undefined}
                  onClick={() => go(link.id)}
                >
                  {link.label}
                </button>
              )}
            </For>
          </nav>

          <div class="nav-actions">
            <a
              class="nav-icon-link"
              href={REPO}
              target="_blank"
              rel="noreferrer"
              aria-label={t('nav.github')}
              title={t('nav.github')}
            >
              <GitHubIcon class="nav-icon" />
            </a>
            <Button class="btn btn-primary nav-cta" variant="contained" disableElevation onClick={openInstall}>
              {t('nav.get')}
              <ArrowRightIcon class="btn-icon" />
            </Button>
            <button
              class="nav-burger"
              type="button"
              aria-label={menuOpen() ? t('nav.closeMenu') : t('nav.menu')}
              aria-expanded={menuOpen()}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Show when={menuOpen()} fallback={<MenuIcon class="nav-burger-icon" />}>
                <CloseIcon class="nav-burger-icon" />
              </Show>
            </button>
          </div>
        </div>
      </header>

      <Show when={menuOpen()}>
        <div class="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div class="mobile-menu-glow" aria-hidden="true" />
          <nav class="mobile-links" aria-label="Mobile navigation links">
            <For each={t('nav.links')}>
              {(link, index) => (
                <button type="button" class="mobile-link" style={`--i:${index()}`} onClick={() => go(link.id)}>
                  <span class="mobile-link-index">0{index() + 1}</span>
                  {link.label}
                  <ArrowRightIcon class="mobile-link-arrow" />
                </button>
              )}
            </For>
            <button type="button" class="mobile-link" style="--i:4" onClick={() => go('install')}>
              <span class="mobile-link-index">05</span>
              {t('nav.install')}
              <ArrowRightIcon class="mobile-link-arrow" />
            </button>
          </nav>
          <div class="mobile-menu-foot">
            <Button class="btn btn-primary mobile-cta" variant="contained" disableElevation fullWidth onClick={openInstall}>
              {t('nav.get')}
              <ArrowRightIcon class="btn-icon" />
            </Button>
            <a class="mobile-github" href={REPO} target="_blank" rel="noreferrer">
              <GitHubIcon class="nav-icon" />
              {t('nav.github')}
            </a>
          </div>
        </div>
      </Show>
    </>
  );
}
