/**
 * Traducciones adaptativas del loading DotCount (ES / EN / FR / AR).
 * Compatible directamente con `STORAGE_KEY = 'asalam-lang'` del sistema i18n principal.
 * - Solo se traduce la palabra «Carnicería» (manteniendo «Asalam» y la firma «By Musa»).
 * - En árabe usa «مجزرة السلام» y «حلال» con dirección RTL y sin cursiva latina.
 */

export type LoadingLocale = 'es' | 'en' | 'fr' | 'ar';

export interface LoadingCopy {
  title: string;
  mark: string;
  credit: string;
  ariaLabel: string;
  dir: 'ltr' | 'rtl';
  isArabic: boolean;
}

export const LOADING_STORAGE_KEY = 'asalam-lang';

export const LOADING_TRANSLATIONS: Record<LoadingLocale, LoadingCopy> = {
  es: {
    title: 'Carnicería Asalam',
    mark: 'Halal',
    credit: 'By Musa',
    ariaLabel: 'Cargando',
    dir: 'ltr',
    isArabic: false,
  },
  en: {
    title: 'Asalam Butcher',
    mark: 'Halal',
    credit: 'By Musa',
    ariaLabel: 'Loading',
    dir: 'ltr',
    isArabic: false,
  },
  fr: {
    title: 'Boucherie Asalam',
    mark: 'Halal',
    credit: 'By Musa',
    ariaLabel: 'Chargement',
    dir: 'ltr',
    isArabic: false,
  },
  ar: {
    title: 'مجزرة السلام',
    mark: 'حلال',
    credit: 'By Musa',
    ariaLabel: 'جارٍ التحميل',
    dir: 'rtl',
    isArabic: true,
  },
};

export function isLoadingLocale(val: unknown): val is LoadingLocale {
  return val === 'es' || val === 'en' || val === 'fr' || val === 'ar';
}

export function detectLoadingLocale(): LoadingLocale {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(LOADING_STORAGE_KEY);
    if (isLoadingLocale(saved)) return saved;
  } catch {
    // Ignorar errores de almacenamiento en modo privado estricto
  }
  const htmlLang = document.documentElement.lang?.slice(0, 2).toLowerCase();
  if (isLoadingLocale(htmlLang)) return htmlLang;
  return 'es';
}

export function getLoadingCopy(locale?: LoadingLocale): LoadingCopy {
  const active = locale && isLoadingLocale(locale) ? locale : detectLoadingLocale();
  return LOADING_TRANSLATIONS[active];
}
