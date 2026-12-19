import type { MeatCategory } from '../data/catalog';

export type Locale = 'es' | 'fr' | 'ar' | 'en';

export interface LocaleMeta {
  code: Locale;
  short: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const LOCALES: LocaleMeta[] = [
  { code: 'es', short: 'ES', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', short: 'FR', nativeName: 'Français', dir: 'ltr' },
  { code: 'ar', short: 'AR', nativeName: 'العربية', dir: 'rtl' },
  { code: 'en', short: 'EN', nativeName: 'English', dir: 'ltr' },
];

export interface MeatTranslation {
  title: string;
  subtitle: string;
  categoryLabel: string;
  description: string;
}

export interface TranslationDictionary {
  meta: {
    homeTitle: string;
    homeDescription: string;
    catalogTitle: string;
    mayoristasTitle: string;
  };
  nav: {
    home: string;
    about: string;
    products: string;
    store: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    chooseLanguage: string;
    back: string;
    wholesaleQuestion: string;
    wholesaleCta: string;
  };
  hero: {
    title: string;
    subtitle: string;
  };
  ribbon: {
    ariaLabel: string;
    items: readonly string[];
  };
  about: {
    kicker: string;
    tagline: string;
    paragraphs: [string, string, string];
    sanitaryTitle: string;
    sanitaryDetail: string;
  };
  products: {
    kicker: string;
    titlePrefix: string;
    titleAccent: string;
    prevCut: string;
    nextCut: string;
    chooseCut: string;
    catalogKicker: string;
    catalogTitle: string;
    catalogFamilies: string;
    catalogCta: string;
  };
  hospitality: {
    teaserKicker: string;
    teaserTitle: string;
    teaserSubtitle: string;
    teaserCta: string;
    pageTitlePrefix: string;
    pageTitleAccent: string;
    pageSubtitle: string;
    pageHeroSubtitle: string;
    stepsTitle: string;
    steps: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
    formTitle: string;
    formSubtitle: string;
    guaranteeTitle: string;
    guaranteeSubtitle: string;
    guaranteeItems: [
      { label: string; detail: string },
      { label: string; detail: string },
      { label: string; detail: string },
    ];
    form: {
      name: string;
      namePlaceholder: string;
      nameError: string;
      email: string;
      emailPlaceholder: string;
      emailError: string;
      emailPrivacy: string;
      phone: string;
      phonePlaceholder: string;
      phoneError: string;
      zone: string;
      otherZone: string;
      restaurant: string;
      restaurantPlaceholder: string;
      restaurantError: string;
      address: string;
      addressPlaceholder: string;
      addressError: string;
      consentPrefix: string;
      consentLink: string;
      consentError: string;
      consentInfo: string;
      cooldownError: string;
      submit: string;
      sending: string;
      back: string;
      sentStatus: string;
      closeNotice: string;
      errorStatus: string;
      openGmailWeb: string;
      mailSubjectPrefix: string;
      mailIntro: string;
    };
  };
  reviews: {
    title: string;
    onGoogleMaps: string;
    googleReviewLabel: string;
    starsAria: string;
    readMore: string;
    leaveReview: string;
    prevAria: string;
    nextAria: string;
    recency: {
      Reciente: string;
      'Hace poco': string;
      'Cliente habitual': string;
      'Desde hace años': string;
    };
  };
  contact: {
    kicker: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    directAttention: string;
    phone: string;
    email: string;
    address: string;
  };
  location: {
    title: string;
    openMaps: string;
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    items: [
      { question: string; answer: string },
      { question: string; answer: string },
      { question: string; answer: string },
      { question: string; answer: string },
      { question: string; answer: string },
    ];
    sanitaryNote: string;
  };
  catalog: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    categoriesHeading: string;
    allShort: string;
    allLong: string;
    filterAria: string;
    closeDetail: string;
    consultWhatsapp: string;
    moreCuts: string;
    clearFilter: string;
    whatsappGreeting: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaWhatsapp: string;
    ctaEmail: string;
    ctaWhatsappMsg: string;
    ctaEmailSubject: string;
    categoryLabels: Record<MeatCategory, string>;
    items: Record<string, MeatTranslation>;
  };
  footer: {
    slogan: string;
    navHeading: string;
    legalHeading: string;
    navCatalog: string;
    navRestaurants: string;
    legalNotice: string;
    privacy: string;
    cookies: string;
    backToTop: string;
  };
}
