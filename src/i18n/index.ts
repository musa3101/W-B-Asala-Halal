import { useEffect, useState } from 'react';
import { es } from './es';
import { fr } from './fr';
import { ar } from './ar';
import { en } from './en';
import { LOCALES, type Locale, type LocaleMeta, type TranslationDictionary } from './types';

export { LOCALES, type Locale, type LocaleMeta, type TranslationDictionary };

export const STORAGE_KEY = 'asalam-lang';
export const LOCALE_EVENT = 'asalam:locale-change';

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  es,
  fr,
  ar,
  en,
};

export function isValidLocale(val: unknown): val is Locale {
  return val === 'es' || val === 'fr' || val === 'ar' || val === 'en';
}

export function getLocaleMeta(locale: Locale): LocaleMeta {
  return LOCALES.find((l) => l.code === locale) ?? LOCALES[0];
}

export function getStoredLocale(): Locale {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLocale(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  const htmlLang = document.documentElement.lang;
  if (isValidLocale(htmlLang)) return htmlLang;
  return 'es';
}

export function applyDocumentLocale(locale: Locale) {
  if (typeof document === 'undefined') return;
  const meta = getLocaleMeta(locale);
  document.documentElement.lang = locale;
  document.documentElement.dir = meta.dir;

  const dict = TRANSLATIONS[locale];
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const path = el.dataset.i18n;
    if (!path) return;
    const val = resolvePath(dict, path);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });
}

export function setLocale(locale: Locale) {
  if (!isValidLocale(locale) || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // ignore storage errors
  }
  applyDocumentLocale(locale);
  window.dispatchEvent(new CustomEvent<Locale>(LOCALE_EVENT, { detail: locale }));
}

function resolvePath(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

export function useI18n() {
  const [locale, setLocaleState] = useState<Locale>('es');

  useEffect(() => {
    const current = getStoredLocale();
    setLocaleState(current);
    applyDocumentLocale(current);

    const onChange = (e: Event) => {
      const next = (e as CustomEvent<Locale>).detail;
      if (isValidLocale(next)) {
        setLocaleState(next);
      }
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && isValidLocale(e.newValue)) {
        setLocaleState(e.newValue);
        applyDocumentLocale(e.newValue);
      }
    };

    window.addEventListener(LOCALE_EVENT, onChange);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(LOCALE_EVENT, onChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const meta = getLocaleMeta(locale);

  return {
    locale,
    meta,
    dir: meta.dir,
    t: TRANSLATIONS[locale],
    setLocale,
  };
}
