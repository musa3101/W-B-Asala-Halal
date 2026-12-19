import type { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  meta: {
    homeTitle: 'Asalam Halal Butcher — Palma de Mallorca',
    homeDescription:
      'Artisan halal butcher shop in Palma de Mallorca since 2018. Hand-cut meats for home cooks and dedicated wholesale supply for restaurants and hospitality.',
    catalogTitle: 'Product Catalogue — Asalam Halal Butcher',
    mayoristasTitle: 'Restaurant & Wholesale Service — Asalam Halal Butcher',
  },
  nav: {
    home: 'Home',
    about: 'About us',
    products: 'Our cuts',
    store: 'Our shop',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Language',
    chooseLanguage: 'Choose your language',
    back: 'Back',
    wholesaleQuestion: 'Run a restaurant or food business?',
    wholesaleCta: 'Wholesale access',
  },
  hero: {
    title: 'Halal Butcher Shop in Palma de Mallorca',
    subtitle: 'C/ Francesc Manuel de los Herreros, 15 · Palma',
  },
  ribbon: {
    ariaLabel: 'Carnicería Asalam Halal highlights',
    items: [
      '2 minutes from Pere Garau',
      '100% Certified Halal Meat',
      'Orders for home and restaurants',
      'Open every day',
    ],
  },
  about: {
    kicker: '01 · About us',
    tagline: 'Serving our community since 2018.',
    paragraphs: [
      'Asalam Halal opened in Palma de Mallorca in 2018 with a clear purpose: bringing trusted, top-quality halal meat to our city’s Muslim community. Since day one, we have focused on honest produce and warm, personal service—with our doors open to everyone.',
      'Today we serve both everyday home cooks and hospitality professionals, from local Mallorcan kitchens to Moroccan and specialty restaurants that rely on our cuts every week.',
      'We keep growing without ever losing sight of what brought us here: quality, warmth, and trust.',
    ],
    sanitaryTitle: 'Audited APPCC / HACCP food safety control',
    sanitaryDetail: 'Regulation (EC) 852/2004 · EU 1169/2011 allergen compliance',
  },
  products: {
    kicker: '02 · Our products',
    titlePrefix: 'The art of the',
    titleAccent: 'halal cut.',
    prevCut: 'Previous cut',
    nextCut: 'Next cut',
    chooseCut: 'Select cut',
    catalogKicker: 'Catalogue · 19 cuts',
    catalogTitle: 'Our full butcher counter, in detail.',
    catalogFamilies: 'Beef · Lamb · Poultry · House-Made',
    catalogCta: 'View full catalogue',
  },
  hospitality: {
    teaserKicker: '03 · Hospitality',
    teaserTitle: 'Own a restaurant?',
    teaserSubtitle: 'We prepare halal meat tailored to your kitchen’s exact specs.',
    teaserCta: 'Restaurant service',
    pageTitlePrefix: 'Halal meat for',
    pageTitleAccent: 'restaurants and hospitality',
    pageSubtitle: 'Direct counter-to-kitchen service for restaurants and businesses across Palma.',
    pageHeroSubtitle:
      'A service designed for restaurants and hospitality professionals looking for halal meat and direct contact with their supplier.',
    stepsTitle: 'How we work',
    steps: [
      {
        title: 'Request your access',
        desc: 'If you run a restaurant or hospitality business, fill in the form below. We will contact you to set up your account and give you access to our private ordering platform.',
      },
      {
        title: 'Place your orders',
        desc: 'Once your account is active, you can browse our catalogue, select the products you need, and send us your orders directly from the platform. You can also view previous orders and repeat them whenever you need.',
      },
      {
        title: 'We prepare it for you',
        desc: 'We receive your order directly at our butcher shop and take care of preparing it. Once it is ready, you can stop by our shop to pick it up.',
      },
    ],
    formTitle: 'Own a restaurant? Request your access.',
    formSubtitle:
      'Leave us your details and we will contact you to set up your account on our private ordering platform.',
    guaranteeTitle: 'Food safety guarantee for your kitchen',
    guaranteeSubtitle:
      'We operate under an externally audited hygiene and food safety system so your restaurant can work with complete peace of mind.',
    guaranteeItems: [
      {
        label: 'APPCC / HACCP System',
        detail: 'Hygiene self-control and periodic lab checks (Regulation EC 852/2004).',
      },
      {
        label: 'Allergen control',
        detail: 'Clear allergen information across all house-made cuts (Regulation EU 1169/2011).',
      },
      {
        label: '100% Halal Traceability',
        detail: 'Certified suppliers and daily inspection at our counter and prep room.',
      },
    ],
    form: {
      name: 'Name',
      namePlaceholder: 'Alex Rivera',
      nameError: 'Please enter a valid real name (at least 2 letters).',
      email: 'Email',
      emailPlaceholder: 'contact@yourrestaurant.com',
      emailError: 'Please enter a valid email address.',
      emailPrivacy: 'We will never share your email with anyone.',
      phone: 'Phone',
      phonePlaceholder: '+34 612 345 678',
      phoneError: 'Enter a valid phone number with country code (e.g. +34 612 345 678) or 9 Spanish digits.',
      zone: 'Area',
      otherZone: 'Other area in Mallorca',
      restaurant: 'Restaurant',
      restaurantPlaceholder: 'e.g. Restaurant Al-Andalus',
      restaurantError: 'Please enter the real name of your restaurant.',
      address: 'Address',
      addressPlaceholder: 'e.g. Plaza Progreso, 12',
      addressError: 'Please enter a valid street address.',
      consentPrefix: 'I have read and accept the',
      consentLink: 'Privacy Policy',
      consentError: 'You must accept the Privacy Policy to submit your request.',
      consentInfo: 'Controller: Carnicería Asalam Halal. Purpose: manage your wholesale inquiry. Your rights are detailed in the Privacy Policy.',
      cooldownError: 'A request was just submitted. Please wait a moment before sending another.',
      submit: 'Send request',
      sending: 'Sending...',
      back: 'Go back',
      sentStatus: 'Request sent successfully. We will get back to you shortly.',
      closeNotice: 'Close notice',
      errorStatus: 'Could not send automatically. Please try again or use Gmail.',
      openGmailWeb: 'Open in Gmail Web ↗',
      mailSubjectPrefix: 'Restaurant account',
      mailIntro:
        'Hello Asalam Halal, I would like information to register my restaurant for your wholesale service.',
    },
  },
  reviews: {
    title: 'What our customers say',
    onGoogleMaps: 'on Google Maps',
    googleReviewLabel: 'Google review',
    starsAria: '{rating} out of 5 stars',
    readMore: 'Read more reviews',
    leaveReview: 'Leave us a review',
    prevAria: 'Scroll reviews left',
    nextAria: 'Scroll reviews right',
    recency: {
      Reciente: 'Recent',
      'Hace poco': 'A little while ago',
      'Cliente habitual': 'Regular customer',
      'Desde hace años': 'Customer for years',
    },
  },
  contact: {
    kicker: '05 · Contact',
    titlePrefix: 'Talk to',
    titleAccent: 'our shop.',
    subtitle: 'Direct assistance for counter orders, custom cuts, and inquiries in Palma.',
    directAttention: 'Direct service',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
  },
  location: {
    title: 'Where to find us',
    openMaps: 'Open in Google Maps',
  },
  faq: {
    kicker: 'FAQ',
    title: 'Have a question?',
    subtitle:
      'Quick answers about our halal certification, counter orders, and restaurant supply.',
    items: [
      {
        question: 'Is all your meat 100% certified halal?',
        answer:
          'Yes. We work exclusively with certified halal suppliers with full traceability across our beef, lamb, poultry, and house-made specialties.',
      },
      {
        question: 'Do you cut to order or take advance reservations?',
        answer:
          'We cut every piece to the exact thickness and style you want at the counter. You can also reserve your order ahead via WhatsApp or phone for quick pickup.',
      },
      {
        question: 'Do you supply restaurants and hospitality in Mallorca?',
        answer:
          'Yes—we supply restaurants, hotels, and professional kitchens in Palma and across the island with tailored cuts and reliable regular delivery.',
      },
      {
        question: 'How can I check availability or place an order?',
        answer:
          'Call us directly, message us on WhatsApp, or send an email. We confirm counter availability right away and have your order ready for you.',
      },
      {
        question: 'Do you have APPCC / HACCP food safety and allergen controls?',
        answer:
          'Yes. We operate an externally audited APPCC (HACCP) food hygiene system under Regulation (EC) 852/2004 with periodic surface and product testing, alongside EU 1169/2011 allergen control on all house-made items.',
      },
    ],
    sanitaryNote: 'APPCC Hygiene (EC 852/2004) · Allergen Control (EU 1169/2011)',
  },
  catalog: {
    titlePrefix: 'Our cuts &',
    titleAccent: 'halal selection',
    subtitle: 'Fresh cuts prepared daily at our counter in Palma de Mallorca.',
    categoriesHeading: 'Categories',
    allShort: 'All',
    allLong: 'All categories',
    filterAria: 'Filter by category',
    closeDetail: 'Close details',
    consultWhatsapp: 'Ask on WhatsApp',
    moreCuts: 'More cuts from our counter',
    clearFilter: 'View all',
    whatsappGreeting: 'Hello Asalam Halal, I would like to check counter availability for',
    ctaTitle: 'Want to place an order or have a question?',
    ctaSubtitle: 'Message us directly on WhatsApp or send us an email.',
    ctaWhatsapp: 'Chat on WhatsApp',
    ctaEmail: 'Send an email',
    ctaWhatsappMsg:
      'Hello Asalam Halal, I would like to place an order or ask about your catalogue.',
    ctaEmailSubject: 'Catalogue inquiry — Asalam Halal Butcher',
    categoryLabels: {
      ternera: 'Beef Cuts',
      adobados: 'Marinades & Skewers',
      elaborados: 'House-Made & Mince',
      cordero: 'Lamb & Offal',
    },
    items: {
      'ah17-chuleton': {
        title: 'Halal Beef',
        subtitle: 'Prime Ribeye',
        categoryLabel: 'Beef Cuts',
        description:
          'Halal ribeye and bone-in côte de boeuf, hand-cut to your preferred thickness at the counter. Juicy and rich—ideal for the grill or hot sear.',
      },
      'ah18-cordero': {
        title: 'Fresh Lamb',
        subtitle: 'Shoulder & Leg',
        categoryLabel: 'Lamb & Offal',
        description:
          'Fresh halal lamb shoulder and leg, trimmed and portioned to order for slow oven roasts, tagines, and celebrations.',
      },
      'ah01-pinchos-rojos': {
        title: 'Marinated',
        subtitle: 'Spiced Beef Skewers',
        categoryLabel: 'Marinades & Skewers',
        description:
          'Halal beef skewers marinated fresh every morning in our traditional blend of aromatic spices.',
      },
      'ah04-pinchos-pollo': {
        title: 'Moroccan-Style',
        subtitle: 'Chicken Skewers',
        categoryLabel: 'Marinades & Skewers',
        description:
          'Halal chicken skewers marinated Moroccan-style with gentle spices and fresh herbs, ready to grill or pan-sear.',
      },
      'ah12-merguez': {
        title: 'Artisan',
        subtitle: 'Merguez Sausages',
        categoryLabel: 'House-Made & Mince',
        description:
          'Fresh, house-made 100% halal merguez sausages with balanced seasoning—juicy on the griddle, barbecue, or served over couscous.',
      },
      'ah15-osobuco': {
        title: 'Bone-In Beef',
        subtitle: 'Beef Shin / Osso Buco',
        categoryLabel: 'Beef Cuts',
        description:
          'Bone-in halal beef shin (osso buco). A deeply flavourful, melt-in-the-mouth cut for slow braises and traditional tagines.',
      },
      'ah02-hamburguesas-kefta': {
        title: 'House-Made',
        subtitle: 'Kefta Burgers',
        categoryLabel: 'House-Made & Mince',
        description:
          'Homemade halal burgers crafted from freshly minced beef seasoned kefta-style with parsley and traditional spices.',
      },
      'ah03-costillar-falda': {
        title: 'Bone-In Beef',
        subtitle: 'Short Ribs & Flank',
        categoryLabel: 'Beef Cuts',
        description:
          'Bone-in halal beef short ribs and flank, ideal for succulent oven roasts, low-and-slow grilling, or hearty stews.',
      },
      'ah05-cuartos-dorado': {
        title: 'Marinated Poultry',
        subtitle: 'Golden Turmeric Thighs',
        categoryLabel: 'Marinades & Skewers',
        description:
          'Halal chicken leg quarters and thighs in a golden turmeric and mild spice marinade, oven-ready.',
      },
      'ah06-muslos-rojo': {
        title: 'Marinated Poultry',
        subtitle: 'Red Paprika Chicken',
        categoryLabel: 'Marinades & Skewers',
        description:
          'Halal chicken drumsticks and thighs in our signature red paprika marinade—tender, aromatic, and full of flavour.',
      },
      'ah07-contramuslos-hierbas': {
        title: 'Boneless Poultry',
        subtitle: 'Herb Chicken Thighs',
        categoryLabel: 'Marinades & Skewers',
        description:
          'Boneless halal chicken thighs seasoned with aromatic herbs—convenient and juicy for quick pan-searing.',
      },
      'ah08-alitas-adobadas': {
        title: 'Marinated Poultry',
        subtitle: 'Marinated Chicken Wings',
        categoryLabel: 'Marinades & Skewers',
        description:
          'Halal chicken wings marinated daily—crispy outside and juicy inside in the oven, on the grill, or in an air fryer.',
      },
      'ah09-pechuga-empanada': {
        title: 'House-Made',
        subtitle: 'Breaded Chicken Escalopes',
        categoryLabel: 'House-Made & Mince',
        description:
          'Thin halal chicken breast escalopes hand-breaded at our counter—golden, crisp, and tender.',
      },
      'ah10-salteado-pollo': {
        title: 'House-Made',
        subtitle: 'Pepper Chicken Stir-Fry',
        categoryLabel: 'House-Made & Mince',
        description:
          'Fresh halal chicken strips tossed with crisp bell peppers and a gentle seasoning, ready to stir-fry in minutes.',
      },
      'ah11-nuggets': {
        title: 'House-Made',
        subtitle: 'Crispy Chicken Nuggets',
        categoryLabel: 'House-Made & Mince',
        description:
          'Crispy halal chicken bites made with real whole meat—ideal for the air fryer or oven.',
      },
      'ah13-picada-ternera': {
        title: 'Halal Beef',
        subtitle: 'Fresh Minced Beef',
        categoryLabel: 'House-Made & Mince',
        description:
          'Lean halal beef freshly minced to order at the counter for your everyday home recipes.',
      },
      'ah14-aguja-llana': {
        title: 'Bone-In Beef',
        subtitle: 'Chuck & Shoulder Cuts',
        categoryLabel: 'Beef Cuts',
        description:
          'Bone-in halal beef chuck and shoulder—tender, well-marbled cuts built for stews, tagines, and slow-cooked classics.',
      },
      'ah16-piezas-nobles': {
        title: 'Trimmed Beef',
        subtitle: 'Topside & Thick Flank',
        categoryLabel: 'Beef Cuts',
        description:
          'Cleanly trimmed halal prime cuts (topside and thick flank) with zero waste—ideal for thin steaks or roasting.',
      },
      'ah19-casqueria': {
        title: 'Tradition',
        subtitle: 'Fresh Offal',
        categoryLabel: 'Lamb & Offal',
        description:
          'Fresh halal offal selected and cleaned daily—beef tongue, liver, and tripe for traditional recipes.',
      },
    },
  },
  footer: {
    slogan: 'Bringing trusted halal meat and warm, personal service to Palma de Mallorca since 2018.',
    navHeading: 'Navigation',
    legalHeading: 'Legal',
    navCatalog: 'Catalogue',
    navRestaurants: 'Restaurants',
    legalNotice: 'Legal notice',
    privacy: 'Privacy policy',
    cookies: 'Cookie policy',
    backToTop: 'Back to top',
  },
};
