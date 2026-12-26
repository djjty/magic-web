import { For } from 'solid-js';
import { useI18n } from '../i18n';

export default function SceneRail(props) {
  const { t } = useI18n();

  return (
    <nav class="scene-rail" aria-label="Chapter navigation">
      <span class="rail-track" aria-hidden="true" />
      <For each={t('chapters')}>
        {(chapter) => (
          <button
            type="button"
            class="rail-item"
            classList={{ 'is-active': props.active === chapter.id }}
            aria-label={`${chapter.index} · ${chapter.label}`}
            aria-current={props.active === chapter.id ? 'location' : undefined}
            onClick={() => props.onNavigate(chapter.id)}
          >
            <span class="rail-index">{chapter.index}</span>
            <span class="rail-dot" aria-hidden="true" />
            <span class="rail-label">{chapter.label}</span>
          </button>
        )}
      </For>
    </nav>
  );
}
