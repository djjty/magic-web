import { For } from 'solid-js';
import { useI18n } from '../i18n';
import { StarFour } from './icons';

export default function Marquee() {
  const { t } = useI18n();
  const items = t('marquee.items');
  const rowA = [...items, ...items];
  const rowB = [...[...items].reverse(), ...[...items].reverse()];

  return (
    <div class="marquee-band" role="region" aria-label={t('marquee.aria')}>
      <div class="marquee-edge marquee-edge-left" aria-hidden="true" />
      <div class="marquee-row marquee-row-a">
        <For each={rowA}>
          {(item, index) => (
            <span class="marquee-item" aria-hidden={index() >= items.length ? 'true' : undefined}>
              <StarFour class="marquee-star" />
              {item}
            </span>
          )}
        </For>
      </div>
      <div class="marquee-row marquee-row-b" aria-hidden="true">
        <For each={rowB}>
          {(item) => (
            <span class="marquee-item marquee-item-soft">
              <span class="marquee-diamond">◆</span>
              {item}
            </span>
          )}
        </For>
      </div>
      <div class="marquee-edge marquee-edge-right" aria-hidden="true" />
    </div>
  );
}
