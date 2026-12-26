import { For, createEffect, onCleanup } from 'solid-js';
import { Dialog, IconButton } from '@suid/material';
import { useI18n } from '../i18n';
import { setSmoothScrollLocked } from '../lib/scroll';
import { ArrowUpRightIcon, CloseIcon, StarFour } from './icons';

export default function InstallDialog(props) {
  const { t } = useI18n();

  createEffect(() => setSmoothScrollLocked(Boolean(props.open)));
  onCleanup(() => setSmoothScrollLocked(false));

  const close = () => props.onClose?.();

  return (
    <Dialog
      open={Boolean(props.open)}
      onClose={close}
      maxWidth="md"
      fullWidth
      class="magic-dialog"
      PaperProps={{
        sx: {
          background: 'linear-gradient(155deg, #15103d 0%, #0b0826 58%, #0a071f 100%)',
          border: '1px solid rgba(196, 181, 253, 0.22)',
          borderRadius: '30px',
          boxShadow: '0 36px 120px rgba(0, 0, 0, 0.6), 0 0 90px rgba(139, 92, 246, 0.16)',
          color: '#f5f2ff',
          backgroundImage:
            'radial-gradient(ellipse 70% 55% at 92% 0%, rgba(139,92,246,0.35), transparent 65%), radial-gradient(ellipse 55% 60% at 5% 100%, rgba(34,211,238,0.15), transparent 60%), linear-gradient(155deg, #15103d 0%, #0b0826 58%, #0a071f 100%)',
        },
      }}
    >
      <div class="dialog-inner">
        <div class="dialog-glow" aria-hidden="true" />
        <div class="dialog-head">
          <div>
            <div class="dialog-kicker">
              <StarFour class="scene-kicker-star" />
              <span>Magic 0.5.0</span>
            </div>
            <h2 class="dialog-title">{t('dialog.title')}</h2>
            <p class="dialog-lead">{t('dialog.lead')}</p>
          </div>
          <IconButton class="dialog-close" aria-label={t('dialog.close')} onClick={close}>
            <CloseIcon class="dialog-close-icon" />
          </IconButton>
        </div>

        <div class="dialog-options">
          <For each={t('dialog.options')}>
            {(option, index) => (
              <div class="dialog-option" style={`--i:${index()}`}>
                <span class="dialog-option-kicker">{option.kicker}</span>
                <h3 class="dialog-option-title">{option.title}</h3>
                <p class="dialog-option-copy">{option.copy}</p>
                <a class="dialog-option-link" href={option.href} target="_blank" rel="noreferrer">
                  {option.action}
                  <ArrowUpRightIcon class="btn-icon" />
                </a>
              </div>
            )}
          </For>
        </div>

        <div class="dialog-foot">
          <StarFour class="dialog-foot-star" />
          <span>{t('dialog.releaseNote')}</span>
        </div>
      </div>
    </Dialog>
  );
}
