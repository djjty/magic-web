import { createContext, createEffect, createMemo, createSignal, useContext } from 'solid-js';
import en from './en';

// Adding a locale: create the peer dictionary, register it here, and add its
// meta entry to LOCALES. Components never hard-code English copy.
const dictionaries = { en };
export const LOCALES = [en.meta];

const I18nContext = createContext();

function resolvePath(source, path) {
  return path.split('.').reduce((value, key) => (value == null ? undefined : value[key]), source);
}

export function I18nProvider(props) {
  const [locale, setLocale] = createSignal('en');
  const messages = createMemo(() => dictionaries[locale()] ?? dictionaries.en);

  createEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = messages().meta.locale;
      document.documentElement.dir = messages().meta.dir;
    }
  });

  const t = (path, vars) => {
    let value = resolvePath(messages(), path);
    if (value === undefined) {
      if (import.meta.env.DEV) console.warn(`[i18n] missing key: ${path}`);
      return path;
    }
    if (typeof value === 'string' && vars) {
      for (const [key, replacement] of Object.entries(vars)) {
        value = value.replaceAll(`{${key}}`, String(replacement));
      }
    }
    return value;
  };

  const store = {
    t,
    locale,
    setLocale,
    messages,
    locales: LOCALES,
    dir: () => messages().meta.dir,
  };

  return <I18nContext.Provider value={store}>{props.children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used inside <I18nProvider>.');
  }
  return context;
}
