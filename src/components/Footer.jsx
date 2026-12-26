import { For } from 'solid-js';
import { useI18n } from '../i18n';
import { asset } from '../lib/assets';
import { scrollToTop } from '../lib/scroll';
import { ArrowDownIcon, ArrowUpRightIcon, StarFour } from './icons';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer class="site-footer">
      <div class="footer-horizon" aria-hidden="true" />
      <div class="container footer-container">
        <div class="footer-main">
          <div class="footer-brand-col">
            <div class="footer-brand">
              <img class="footer-logo" src={asset('brand/magic-logo-256.png')} alt="" width="46" height="46" />
              <span class="footer-word">Magic</span>
              <StarFour class="footer-brand-star" />
            </div>
            <p class="footer-tagline">{t('footer.tagline')}</p>
            <p class="footer-blurb">{t('footer.blurb')}</p>
          </div>

          <div class="footer-nav">
            <span class="footer-nav-title">{t('footer.navTitle')}</span>
            <For each={t('footer.links')}>
              {(link) => (
                <a class="footer-link" href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                  <ArrowUpRightIcon class="footer-link-icon" />
                </a>
              )}
            </For>
          </div>
        </div>

        <div class="footer-bottom">
          <span>{t('footer.copyright')}</span>
          <span class="footer-made">{t('footer.madeWith')}</span>
          <button class="footer-back" type="button" onClick={scrollToTop}>
            {t('footer.backTop')}
            <ArrowDownIcon class="footer-back-icon" />
          </button>
        </div>
      </div>
      <div class="footer-giant" aria-hidden="true">
        Magic
      </div>
    </footer>
  );
}
