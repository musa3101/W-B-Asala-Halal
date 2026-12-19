import type { TranslationDictionary } from './types';

export const fr: TranslationDictionary = {
  meta: {
    homeTitle: 'Boucherie Asalam Halal — Palma de Majorque',
    homeDescription:
      'Boucherie halal à Palma de Majorque depuis 2018. Morceaux sélectionnés pour particuliers et service professionnel pour restaurants et hôtellerie.',
    catalogTitle: 'Catalogue produits — Boucherie Asalam Halal',
    mayoristasTitle: 'Service restaurants et professionnels — Boucherie Asalam Halal',
  },
  nav: {
    home: 'Accueil',
    about: 'À propos',
    products: 'Nos produits',
    store: 'Notre boutique',
    contact: 'Contact',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    languageLabel: 'Langue',
    chooseLanguage: 'Choisissez votre langue',
    back: 'Retour',
    wholesaleQuestion: 'Vous avez un restaurant ou un commerce ?',
    wholesaleCta: 'Espace pro',
  },
  hero: {
    title: 'Boucherie Halal à Palma de Majorque',
    subtitle: 'C/ Francesc Manuel de los Herreros, 15 · Palma',
  },
  ribbon: {
    ariaLabel: 'Informations clés de la Boucherie Asalam Halal',
    items: [
      'À 2 minutes de Pere Garau',
      'Viande 100% Halal certifiée',
      'Commandes particuliers et restaurants',
      'Ouvert tous les jours',
    ],
  },
  about: {
    kicker: '01 · À propos',
    tagline: 'Depuis 2018, proches de nos clients.',
    paragraphs: [
      'Asalam Halal est née à Palma de Majorque en 2018 avec l’envie d’offrir une viande halal de qualité à la communauté musulmane de notre ville. Depuis, nous sélectionnons des produits de confiance avec un accueil chaleureux, portes ouvertes à tous.',
      'Nous servons aujourd’hui aussi bien les particuliers que les restaurants et professionnels de la restauration — des tables locales majorquines aux restaurants marocains et autres cuisines qui nous font confiance.',
      'Nous continuons d’avancer fidèles à ce qui nous a guidés depuis le premier jour : qualité, proximité et confiance.',
    ],
    sanitaryTitle: 'Autocontrôle sanitaire APPCC (HACCP) audité',
    sanitaryDetail: 'Règlement (CE) 852/2004 · Contrôle des allergènes UE 1169/2011',
  },
  products: {
    kicker: '02 · Nos produits',
    titlePrefix: 'L’art de la',
    titleAccent: 'découpe halal.',
    prevCut: 'Coupe précédente',
    nextCut: 'Coupe suivante',
    chooseCut: 'Choisir une coupe',
    catalogKicker: 'Catalogue · 19 coupes',
    catalogTitle: 'Toute notre boucherie, en détail.',
    catalogFamilies: 'Bœuf · Agneau · Volaille · Préparations',
    catalogCta: 'Voir tout le catalogue',
  },
  hospitality: {
    teaserKicker: '03 · Restauration',
    teaserTitle: 'Vous avez un restaurant ?',
    teaserSubtitle: 'Nous préparons la viande halal selon les exigences de votre cuisine.',
    teaserCta: 'Service restaurants',
    pageTitlePrefix: 'Viande halal pour',
    pageTitleAccent: 'restaurants et hôtellerie',
    pageSubtitle: 'En direct de notre boucherie pour les restaurants et professionnels de Palma.',
    pageHeroSubtitle:
      'Un service pensé pour les restaurants et professionnels de la restauration qui recherchent de la viande halal et un contact direct avec leur fournisseur.',
    stepsTitle: 'Comment nous travaillons',
    steps: [
      {
        title: 'Demandez votre accès',
        desc: 'Si vous avez un restaurant ou un établissement de restauration, remplissez le formulaire ci-dessous. Nous vous contacterons pour gérer votre inscription et vous donner accès à notre plateforme privée de commandes.',
      },
      {
        title: 'Passez vos commandes',
        desc: 'Une fois votre compte activé, vous pourrez accéder à notre catalogue, sélectionner les produits dont vous avez besoin et nous envoyer vos commandes directement depuis la plateforme. Vous pourrez aussi consulter vos commandes précédentes et les renouveler à tout moment.',
      },
      {
        title: 'Nous le préparons pour vous',
        desc: 'Nous recevons votre commande directement dans notre boucherie et nous nous chargeons de la préparer. Une fois prête, vous pourrez passer la récupérer dans notre établissement.',
      },
    ],
    formTitle: 'Vous avez un restaurant ? Demandez votre accès.',
    formSubtitle:
      'Laissez-nous vos coordonnées et nous vous contacterons pour gérer votre inscription sur notre plateforme privée de commandes.',
    guaranteeTitle: 'Garantie sanitaire pour votre cuisine',
    guaranteeSubtitle:
      'Nous sommes soumis à un audit externe d’hygiène et de sécurité alimentaire pour que votre établissement travaille en toute sérénité.',
    guaranteeItems: [
      {
        label: 'Système APPCC / HACCP',
        detail: 'Autocontrôle sanitaire et analyses périodiques (Règlement CE 852/2004).',
      },
      {
        label: 'Contrôle des allergènes',
        detail: 'Information transparente sur toutes nos préparations (Règlement UE 1169/2011).',
      },
      {
        label: 'Traçabilité 100 % Halal',
        detail: 'Fournisseurs certifiés et vérification quotidienne au comptoir.',
      },
    ],
    form: {
      name: 'Nom',
      namePlaceholder: 'Marc Laurent',
      nameError: 'Veuillez indiquer un nom réel valide (au moins 2 lettres).',
      email: 'E-mail',
      emailPlaceholder: 'contact@votrerestaurant.fr',
      emailError: 'Veuillez saisir une adresse e-mail valide.',
      emailPrivacy: 'Nous ne partagerons jamais votre adresse e-mail.',
      phone: 'Téléphone',
      phonePlaceholder: '+34 612 345 678',
      phoneError: 'Indiquez un numéro valide avec indicatif (ex. +34 612 345 678) ou 9 chiffres en Espagne.',
      zone: 'Zone',
      otherZone: 'Autre zone de Majorque',
      restaurant: 'Restaurant',
      restaurantPlaceholder: 'Ex. Restaurant Al-Andalus',
      restaurantError: 'Indiquez le nom réel de votre établissement.',
      address: 'Adresse',
      addressPlaceholder: 'Ex. Plaza Progreso, 12',
      addressError: 'Indiquez une adresse valide (rue et numéro).',
      consentPrefix: 'J’ai lu et j’accepte la',
      consentLink: 'Politique de confidentialité',
      consentError: 'Vous devez accepter la Politique de confidentialité pour envoyer la demande.',
      consentInfo: 'Responsable : Carnicería Asalam Halal. Finalité : traiter votre demande professionnelle. Droits dans la Politique de confidentialité.',
      cooldownError: 'Une demande vient d’être envoyée. Patientez un instant avant de réessayer.',
      submit: 'Envoyer la demande',
      sending: 'Envoi en cours...',
      back: 'Retour',
      sentStatus: 'Demande envoyée avec succès. Nous vous contacterons très prochainement.',
      closeNotice: 'Fermer l’avis',
      errorStatus: 'Impossible d’envoyer automatiquement. Réessayez ou utilisez Gmail.',
      openGmailWeb: 'Ouvrir dans Gmail Web ↗',
      mailSubjectPrefix: 'Compte pro restaurant',
      mailIntro:
        'Bonjour Asalam Halal, je souhaite obtenir des informations pour inscrire mon restaurant au service professionnel.',
    },
  },
  reviews: {
    title: 'Ce que disent nos clients',
    onGoogleMaps: 'sur Google Maps',
    googleReviewLabel: 'Avis Google',
    starsAria: '{rating} sur 5 étoiles',
    readMore: 'Lire plus d’avis',
    leaveReview: 'Laissez-nous un avis',
    prevAria: 'Faire défiler les avis à gauche',
    nextAria: 'Faire défiler les avis à droite',
    recency: {
      Reciente: 'Récent',
      'Hace poco': 'Il y a peu',
      'Cliente habitual': 'Client fidèle',
      'Desde hace años': 'Client depuis des années',
    },
  },
  contact: {
    kicker: '05 · Contact',
    titlePrefix: 'Parlez avec',
    titleAccent: 'notre boucherie.',
    subtitle: 'Accueil direct pour vos commandes, réservations et demandes à Palma.',
    directAttention: 'Service direct',
    phone: 'Téléphone',
    email: 'E-mail',
    address: 'Adresse',
  },
  location: {
    title: 'Où nous trouver ?',
    openMaps: 'Ouvrir dans Google Maps',
  },
  faq: {
    kicker: 'Questions fréquentes',
    title: 'Une question ?',
    subtitle:
      'Nos réponses sur la viande halal, les commandes au comptoir et le service aux restaurants.',
    items: [
      {
        question: 'Toute la viande est-elle certifiée 100 % halal ?',
        answer:
          'Oui. Nous travaillons exclusivement avec des fournisseurs certifiés halal et une traçabilité complète sur le bœuf, l’agneau, la volaille et nos préparations maison.',
      },
      {
        question: 'Préparez-vous les coupes à la demande ou sur commande ?',
        answer:
          'Nous découpons chaque pièce à l’épaisseur et selon la préparation souhaitées au comptoir. Vous pouvez aussi réserver à l’avance par WhatsApp ou téléphone.',
      },
      {
        question: 'Fournissez-vous les restaurants et l’hôtellerie à Majorque ?',
        answer:
          'Oui, nous approvisionnons restaurants, hôtels et cuisines professionnelles à Palma et sur toute l’île avec des découpes sur mesure et un suivi régulier.',
      },
      {
        question: 'Comment vérifier la disponibilité ou passer commande ?',
        answer:
          'Appelez-nous directement, écrivez-nous sur WhatsApp ou envoyez un e-mail. Nous confirmons la disponibilité aussitôt et préparons votre commande.',
      },
      {
        question: 'Disposez-vous d’un contrôle sanitaire APPCC et d’informations sur les allergènes ?',
        answer:
          'Oui. Notre boucherie applique un système d’autocontrôle sanitaire APPCC (HACCP) audité selon le Règlement (CE) 852/2004 avec analyses périodiques des surfaces et produits, ainsi que la gestion des allergènes (Règlement UE 1169/2011).',
      },
    ],
    sanitaryNote: 'Hygiène APPCC (CE 852/2004) · Contrôle allergènes (UE 1169/2011)',
  },
  catalog: {
    titlePrefix: 'Nos coupes et',
    titleAccent: 'sélection halal',
    subtitle: 'Morceaux frais préparés chaque jour à notre comptoir de Palma de Majorque.',
    categoriesHeading: 'Catégories',
    allShort: 'Toutes',
    allLong: 'Toutes les catégories',
    filterAria: 'Filtrer par catégorie',
    closeDetail: 'Fermer',
    consultWhatsapp: 'Demander sur WhatsApp',
    moreCuts: 'Autres coupes de notre comptoir',
    clearFilter: 'Tout voir',
    whatsappGreeting: 'Bonjour Asalam Halal, je souhaite vérifier la disponibilité au comptoir de',
    ctaTitle: 'Envie de commander ou une question ?',
    ctaSubtitle: 'Écrivez-nous directement sur WhatsApp ou envoyez-nous un e-mail.',
    ctaWhatsapp: 'Écrire sur WhatsApp',
    ctaEmail: 'Envoyer un e-mail',
    ctaWhatsappMsg:
      'Bonjour Asalam Halal, je souhaite passer commande ou poser une question sur le catalogue.',
    ctaEmailSubject: 'Demande catalogue — Boucherie Asalam Halal',
    categoryLabels: {
      ternera: 'Coupes de Bœuf',
      adobados: 'Marinades & Brochettes',
      elaborados: 'Préparations & Hachée',
      cordero: 'Agneau & Abats',
    },
    items: {
      'ah17-chuleton': {
        title: 'Bœuf Halal',
        subtitle: 'Côte de bœuf',
        categoryLabel: 'Coupes de Bœuf',
        description:
          'Côte de bœuf et entrecôte halal tranchées à l’épaisseur de votre choix. Persillée et juteuse, idéale à la braise ou saisie à la plancha.',
      },
      'ah18-cordero': {
        title: 'Agneau Frais',
        subtitle: 'Épaule et Gigot',
        categoryLabel: 'Agneau & Abats',
        description:
          'Épaule et gigot d’agneau halal frais, parés et découpés sur mesure pour vos rôtis au four, tajines ou repas de fête.',
      },
      'ah01-pinchos-rojos': {
        title: 'Marinades',
        subtitle: 'Brochettes marinées',
        categoryLabel: 'Marinades & Brochettes',
        description:
          'Brochettes de viande rouge halal marinées chaque matin dans notre mélange traditionnel d’épices aromatiques.',
      },
      'ah04-pinchos-pollo': {
        title: 'Style Marocain',
        subtitle: 'Brochettes de Poulet',
        categoryLabel: 'Marinades & Brochettes',
        description:
          'Brochettes de poulet halal marinées à la marocaine avec épices douces et herbes fraîches, prêtes à griller.',
      },
      'ah12-merguez': {
        title: 'Artisanales',
        subtitle: 'Merguez artisanales',
        categoryLabel: 'Préparations & Hachée',
        description:
          'Merguez fraîches 100 % halal à l’assaisonnement équilibré, juteuses à la plancha, au barbecue ou avec un couscous.',
      },
      'ah15-osobuco': {
        title: 'Bœuf avec Os',
        subtitle: 'Jarret / Osso buco',
        categoryLabel: 'Coupes de Bœuf',
        description:
          'Jarret de bœuf halal avec os (osso buco). Une coupe fondante et savoureuse, parfaite pour les mijotés lents et les tajines.',
      },
      'ah02-hamburguesas-kefta': {
        title: 'Préparations',
        subtitle: 'Kefta maison',
        categoryLabel: 'Préparations & Hachée',
        description:
          'Steaks façon kefta halal préparés maison avec notre viande hachée fraîche, persil et épices traditionnelles.',
      },
      'ah03-costillar-falda': {
        title: 'Bœuf avec Os',
        subtitle: 'Plat de Côtes & Flanchet',
        categoryLabel: 'Coupes de Bœuf',
        description:
          'Plat de côtes et flanchet de bœuf halal avec os, idéal pour les cuissons lentes au four, au barbecue ou en ragoût.',
      },
      'ah05-cuartos-dorado': {
        title: 'Poulet Mariné',
        subtitle: 'Cuisses Marinade Dorée',
        categoryLabel: 'Marinades & Brochettes',
        description:
          'Cuisses de poulet halal marinées au curcuma et aux épices douces, prêtes à rôtir au four.',
      },
      'ah06-muslos-rojo': {
        title: 'Poulet Mariné',
        subtitle: 'Cuisses Marinade Rouge',
        categoryLabel: 'Marinades & Brochettes',
        description:
          'Cuisses et hauts de cuisse de poulet halal en marinade rouge au paprika et aux épices maison, tendres et parfumés.',
      },
      'ah07-contramuslos-hierbas': {
        title: 'Poulet Désossé',
        subtitle: 'Hauts de Cuisse aux Herbes',
        categoryLabel: 'Marinades & Brochettes',
        description:
          'Hauts de cuisse de poulet halal désossés et assaisonnés aux herbes aromatiques, pratiques et juteux à la poêle ou plancha.',
      },
      'ah08-alitas-adobadas': {
        title: 'Poulet Mariné',
        subtitle: 'Ailes Marinées',
        categoryLabel: 'Marinades & Brochettes',
        description:
          'Ailes de poulet halal marinées chaque jour, croustillantes dehors et moelleuses dedans au four, au grill ou à l’airfryer.',
      },
      'ah09-pechuga-empanada': {
        title: 'Préparations',
        subtitle: 'Escalope Panée',
        categoryLabel: 'Préparations & Hachée',
        description:
          'Fines escalopes de filet de poulet halal panées artisanalement en boucherie, dorées et fondantes.',
      },
      'ah10-salteado-pollo': {
        title: 'Préparations',
        subtitle: 'Émincé aux Poivrons',
        categoryLabel: 'Préparations & Hachée',
        description:
          'Émincé de poulet halal frais préparé avec poivrons frais et assaisonnement doux, prêt à sauter en quelques minutes.',
      },
      'ah11-nuggets': {
        title: 'Préparations',
        subtitle: 'Nuggets Croustillants',
        categoryLabel: 'Préparations & Hachée',
        description:
          'Bouchées croustillantes de vrai filet de poulet halal, idéales à la friteuse sans huile ou au four.',
      },
      'ah13-picada-ternera': {
        title: 'Bœuf Halal',
        subtitle: 'Viande Hachée Fraîche',
        categoryLabel: 'Préparations & Hachée',
        description:
          'Viande hachée fraîche de bœuf halal maigre préparée à la minute au comptoir pour toutes vos recettes maison.',
      },
      'ah14-aguja-llana': {
        title: 'Bœuf avec Os',
        subtitle: 'Basse-Côte et Macreuse',
        categoryLabel: 'Coupes de Bœuf',
        description:
          'Basse-côte et macreuse de bœuf halal avec os, morceaux tendres et juteux parfaits pour daubes, tajines et plats mijotés.',
      },
      'ah16-piezas-nobles': {
        title: 'Bœuf Paré',
        subtitle: 'Tende et Tranche',
        categoryLabel: 'Coupes de Bœuf',
        description:
          'Pièces nobles parées de bœuf halal (tende de tranche et tranche grasse), tendres et sans déchet pour escalopes fines ou rôtis.',
      },
      'ah19-casqueria': {
        title: 'Tradition',
        subtitle: 'Abats frais',
        categoryLabel: 'Agneau & Abats',
        description:
          'Abats frais halal sélectionnés et nettoyés chaque jour : langue, foie et tripes pour vos recettes traditionnelles.',
      },
    },
  },
  footer: {
    slogan: 'Depuis 2018, viande halal de confiance et accueil chaleureux à Palma de Majorque.',
    navHeading: 'Navigation',
    legalHeading: 'Mentions légales',
    navCatalog: 'Catalogue',
    navRestaurants: 'Restaurants',
    legalNotice: 'Mentions légales',
    privacy: 'Confidentialité',
    cookies: 'Cookies',
    backToTop: 'Haut de page',
  },
};
