import { createEffect, createSignal, onCleanup, onMount } from 'solid-js';
import { ThemeProvider, createTheme } from '@suid/material/styles';
import { I18nProvider, useI18n } from './i18n';
import { initScrollReveal, createTimeline } from './lib/motion';
import { initSmoothScroll, prefersReducedMotion, scrollToId } from './lib/scroll';
import Background from './components/Background';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Language from './components/Language';
import Spellbook from './components/Spellbook';
import Craft from './components/Craft';
import A4D from './components/A4D';
import Install from './components/Install';
import Footer from './components/Footer';
import InstallDialog from './components/InstallDialog';
import SceneRail from './components/SceneRail';
import { StarFour } from './components/icons';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#8b5cf6', light: '#c4b5fd', dark: '#6d28d9' },
    secondary: { main: '#67e8f9' },
    background: { default: '#050416', paper: '#0b0826' },
    text: { primary: '#f5f2ff', secondary: '#aaa5c9' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Manrope Variable", ui-sans-serif, sans-serif',
    button: { textTransform: 'none', fontWeight: 700 },
  },
});

function Site() {
  const { t } = useI18n();
  const [active, setActive] = createSignal('home');
  const [progress, setProgress] = createSignal(0);
  const [installOpen, setInstallOpen] = createSignal(false);
  const [veilTick, setVeilTick] = createSignal(0);
  const [veilDirection, setVeilDirection] = createSignal(1);
  const [veilLabel, setVeilLabel] = createSignal('The Language');
  let veilEl;
  let veilTimeline;
  let sections = [];

  onMount(() => {
    const cleanupSmooth = initSmoothScroll();
    const cleanupReveal = initScrollReveal();

    sections = Array.from(document.querySelectorAll('[data-scene]'));
    let current = sections[0]?.id ?? 'home';
    let ticking = false;

    const update = () => {
      ticking = false;
      const viewCenter = window.innerHeight * 0.5;
      let best = sections[0];
      let bestDistance = Number.POSITIVE_INFINITY;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        const distance = Math.abs((rect.top + rect.bottom) / 2 - viewCenter);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = section;
        }
      }
      if (best && best.id !== current) {
        const oldIndex = sections.findIndex((section) => section.id === current);
        const newIndex = sections.findIndex((section) => section.id === best.id);
        current = best.id;
        setActive(best.id);
        if (oldIndex >= 0 && newIndex >= 0 && !prefersReducedMotion()) {
          const chapter = t('chapters')[newIndex];
          setVeilLabel(chapter?.target ?? chapter?.label ?? '');
          setVeilDirection(newIndex > oldIndex ? 1 : -1);
          setVeilTick((tick) => tick + 1);
        }
      }
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    onCleanup(() => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      cleanupSmooth();
      cleanupReveal();
    });
  });

  createEffect(() => {
    const tick = veilTick();
    if (!tick || !veilEl || prefersReducedMotion()) return;
    const dir = veilDirection();
    const from = dir > 0 ? '101%' : '-101%';
    const to = dir > 0 ? '-101%' : '101%';
    veilTimeline?.cancel?.();
    veilTimeline = createTimeline({ defaults: { ease: 'outExpo' } });
    veilTimeline
      .add(veilEl, { translateY: [from, '0%'], duration: 400, ease: 'outExpo' })
      .add(veilEl, { translateY: ['0%', to], duration: 540, ease: 'inOutCubic' }, '+=40');
  });

  onCleanup(() => veilTimeline?.cancel?.());

  const chapters = () => t('chapters');
  const openInstall = () => setInstallOpen(true);

  return (
    <div class="site">
      <a class="skip-link" href="#language">
        {t('a11y.skip')}
      </a>
      <Background />
      <div class="scroll-progress" aria-hidden="true">
        <span style={`transform:scaleX(${progress()})`} />
      </div>

      <Nav active={active()} onOpenInstall={openInstall} />

      <main id="main">
        <section id="home" class="scene scene-hero" data-scene aria-label="Overture">
          <Hero onOpenInstall={openInstall} />
        </section>

        <Marquee />

        <section id="language" class="scene scene-language" data-scene aria-labelledby="language-title">
          <Language />
        </section>

        <section id="spellbook" class="scene scene-spellbook" data-scene aria-label="The spellbook">
          <Spellbook />
        </section>

        <section id="craft" class="scene scene-craft" data-scene aria-label="The craft">
          <Craft />
        </section>

        <section id="a4d" class="scene scene-a4d" data-scene aria-label="a4d case study">
          <A4D />
        </section>

        <section id="install" class="scene scene-install" data-scene aria-label="Install Magic">
          <Install />
        </section>
      </main>

      <Footer />

      <SceneRail active={active()} onNavigate={scrollToId} />

      <div class="scene-veil" ref={veilEl} aria-hidden="true">
        <div class="veil-stars" />
        <div class="veil-glow" />
        <div class="veil-content">
          <StarFour class="veil-star" />
          <span class="veil-eyebrow">MAGIC · 0.5.0</span>
          <span class="veil-label">{veilLabel()}</span>
          <span class="veil-rule" />
        </div>
      </div>

      <InstallDialog open={installOpen()} onClose={() => setInstallOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <ThemeProvider theme={theme}>
        <Site />
      </ThemeProvider>
    </I18nProvider>
  );
}
