import type { TranslationDictionary } from './types';

export const es: TranslationDictionary = {
  meta: {
    homeTitle: 'Carnicería Asalam Halal — Palma de Mallorca',
    homeDescription:
      'Carnicería halal en Palma de Mallorca desde 2018. Cortes seleccionados para particulares y servicio profesional para restaurantes y hostelería.',
    catalogTitle: 'Catálogo de productos — Carnicería Asalam Halal',
    mayoristasTitle: 'Servicio para restaurantes y mayoristas — Carnicería Asalam Halal',
  },
  nav: {
    home: 'Inicio',
    about: 'Sobre nosotros',
    products: 'Nuestro producto',
    store: 'Nuestra tienda',
    contact: 'Contacto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    languageLabel: 'Idioma',
    chooseLanguage: 'Elige tu idioma',
    back: 'Volver',
    wholesaleQuestion: '¿Tienes un restaurante o negocio?',
    wholesaleCta: 'Acceso mayoristas',
  },
  hero: {
    title: 'Carnicería Halal en Palma de Mallorca',
    subtitle: 'C/ Francesc Manuel de los Herreros, 15 · Palma',
  },
  ribbon: {
    ariaLabel: 'Información destacada de Carnicería Asalam Halal',
    items: [
      'A 2 minutos de Pere Garau',
      'Carne 100% Halal certificada',
      'Pedidos para particulares y restaurantes',
      'Abierto todos los días',
    ],
  },
  about: {
    kicker: '01 · Sobre nosotros',
    tagline: 'Desde 2018, cerca de nuestra gente.',
    paragraphs: [
      'Asalam Halal nació en Palma de Mallorca en 2018 con la ilusión de acercar carne halal de calidad a la comunidad musulmana de nuestra ciudad. Desde entonces, hemos trabajado para ofrecer productos de confianza y un trato cercano, con las puertas abiertas a todo el mundo.',
      'Hoy atendemos tanto a particulares como a restaurantes y profesionales de la hostelería, desde establecimientos locales mallorquines hasta restaurantes de cocina marroquí y otras especialidades que confían en nuestros productos.',
      'Seguimos creciendo sin perder de vista aquello que nos trajo hasta aquí: calidad, cercanía y confianza.',
    ],
    sanitaryTitle: 'Autocontrol sanitario APPCC auditado',
    sanitaryDetail: 'Reglamento (CE) 852/2004 · Control de alérgenos UE 1169/2011',
  },
  products: {
    kicker: '02 · Nuestros productos',
    titlePrefix: 'El arte del',
    titleAccent: 'corte halal.',
    prevCut: 'Corte anterior',
    nextCut: 'Siguiente corte',
    chooseCut: 'Elegir corte',
    catalogKicker: 'Catálogo · 19 cortes',
    catalogTitle: 'Toda nuestra carnicería, al detalle.',
    catalogFamilies: 'Ternera · Cordero · Pollo · Elaborados',
    catalogCta: 'Ver catálogo completo',
  },
  hospitality: {
    teaserKicker: '03 · Hostelería',
    teaserTitle: '¿Tienes un restaurante?',
    teaserSubtitle: 'Te preparamos la carne halal como la pide tu cocina.',
    teaserCta: 'Servicio para restaurantes',
    pageTitlePrefix: 'Carne halal para',
    pageTitleAccent: 'restaurantes y hostelería',
    pageSubtitle: 'Trato directo desde nuestra carnicería para restaurantes y negocios de Palma.',
    pageHeroSubtitle:
      'Un servicio pensado para restaurantes y profesionales de hostelería que buscan carne halal y un trato directo con su proveedor.',
    stepsTitle: 'Cómo trabajamos',
    steps: [
      {
        title: 'Solicita tu acceso',
        desc: 'Si tienes un restaurante o negocio de hostelería, rellena el formulario que encontrarás a continuación. Nos pondremos en contacto contigo para gestionar tu alta y facilitarte el acceso a nuestra plataforma privada de pedidos.',
      },
      {
        title: 'Realiza tus pedidos',
        desc: 'Una vez tengas tu cuenta, podrás acceder a nuestro catálogo, seleccionar los productos que necesitas y enviarnos tus pedidos directamente desde la plataforma. También podrás consultar tus pedidos anteriores y repetirlos cuando lo necesites.',
      },
      {
        title: 'Lo preparamos para ti',
        desc: 'Recibimos tu pedido directamente en nuestra carnicería y nos encargamos de prepararlo. Una vez esté listo, podrás pasar a recogerlo en nuestro establecimiento.',
      },
    ],
    formTitle: '¿Tienes un restaurante? Solicita tu acceso.',
    formSubtitle:
      'Déjanos tus datos y nos pondremos en contacto contigo para gestionar tu alta en nuestra plataforma privada de pedidos.',
    guaranteeTitle: 'Garantía sanitaria para tu cocina',
    guaranteeSubtitle:
      'Cumplimos con auditoría externa de higiene y seguridad alimentaria para que tu restaurante trabaje con total tranquilidad.',
    guaranteeItems: [
      {
        label: 'Sistema APPCC',
        detail: 'Autocontrol higiénico-sanitario y análisis periódicos (Reglamento CE 852/2004).',
      },
      {
        label: 'Control de alérgenos',
        detail: 'Información transparente en todos nuestros elaborados (Reglamento UE 1169/2011).',
      },
      {
        label: 'Trazabilidad 100% Halal',
        detail: 'Proveedores certificados y verificación diaria en mostrador y obrador.',
      },
    ],
    form: {
      name: 'Nombre',
      namePlaceholder: 'Carlos Martínez',
      nameError: 'Introduce un nombre real válido (mínimo 2 letras).',
      email: 'Email',
      emailPlaceholder: 'contacto@turestaurante.es',
      emailError: 'Introduce un correo electrónico válido.',
      emailPrivacy: 'Nunca compartiremos tu correo con nadie.',
      phone: 'Teléfono',
      phonePlaceholder: '+34 612 345 678',
      phoneError: 'Introduce un teléfono válido con prefijo (ej. +34 612 345 678) o 9 dígitos en España.',
      zone: 'Zona',
      otherZone: 'Otra zona de Mallorca',
      restaurant: 'Restaurante',
      restaurantPlaceholder: 'Ej. Restaurante Al-Andalus',
      restaurantError: 'Introduce el nombre real de tu restaurante.',
      address: 'Dirección',
      addressPlaceholder: 'Ej. Plaza Progreso, 12',
      addressError: 'Introduce una dirección válida (calle y número).',
      consentPrefix: 'He leído y acepto la',
      consentLink: 'Política de Privacidad',
      consentError: 'Debes aceptar la Política de Privacidad para enviar la solicitud.',
      consentInfo: 'Responsable: Carnicería Asalam Halal. Finalidad: gestionar tu solicitud de alta mayorista. Derechos en la Política de Privacidad.',
      cooldownError: 'Ya has enviado una solicitud hace unos segundos. Espera un momento antes de enviar otra.',
      submit: 'Enviar solicitud',
      sending: 'Enviando...',
      back: 'Volver atrás',
      sentStatus: 'Solicitud enviada correctamente. Nos pondremos en contacto contigo muy pronto.',
      closeNotice: 'Cerrar aviso',
      errorStatus: 'No se pudo enviar automáticamente. Puedes intentarlo de nuevo o enviarlo por Gmail.',
      openGmailWeb: 'Abrir en Gmail Web ↗',
      mailSubjectPrefix: 'Alta restaurante',
      mailIntro:
        'Hola Asalam Halal, solicito información para dar de alta mi restaurante en el servicio mayorista.',
    },
  },
  reviews: {
    title: 'Qué dicen nuestros clientes',
    onGoogleMaps: 'en Google Maps',
    googleReviewLabel: 'Reseña en Google',
    starsAria: '{rating} de 5 estrellas',
    readMore: 'Leer más reseñas',
    leaveReview: 'Ponnos una reseña',
    prevAria: 'Deslizar reseñas a la izquierda',
    nextAria: 'Deslizar reseñas a la derecha',
    recency: {
      Reciente: 'Reciente',
      'Hace poco': 'Hace poco',
      'Cliente habitual': 'Cliente habitual',
      'Desde hace años': 'Desde hace años',
    },
  },
  contact: {
    kicker: '05 · Contacto',
    titlePrefix: 'Habla con',
    titleAccent: 'nuestro local.',
    subtitle: 'Atención directa para pedidos, encargos y cualquier consulta en Palma.',
    directAttention: 'Atención directa',
    phone: 'Teléfono',
    email: 'Correo',
    address: 'Dirección',
  },
  location: {
    title: '¿Dónde estamos?',
    openMaps: 'Abrir en Google Maps',
  },
  faq: {
    kicker: 'Preguntas frecuentes',
    title: '¿Tienes alguna duda?',
    subtitle:
      'Resolvemos lo más habitual sobre nuestra carne halal, encargos en mostrador y servicio a restaurantes.',
    items: [
      {
        question: '¿Toda la carne es 100% halal certificada?',
        answer:
          'Sí. Trabajamos únicamente con proveedores certificados halal y trazabilidad completa en ternera, cordero, pollo y elaborados propios.',
      },
      {
        question: '¿Preparáis los cortes al momento o por encargo?',
        answer:
          'Cortamos cada pieza al grosor y estilo que necesites en el mostrador. También puedes reservar tu pedido con antelación por WhatsApp o teléfono para recogerlo listo.',
      },
      {
        question: '¿Suministráis a restaurantes y hostelería en Mallorca?',
        answer:
          'Sí, servimos a restaurantes, hoteles y cocinas profesionales en Palma y toda la isla con cortes a medida y suministro regular.',
      },
      {
        question: '¿Cómo puedo consultar disponibilidad o hacer un pedido?',
        answer:
          'Puedes llamarnos directamente, escribirnos por WhatsApp o enviarnos un correo. Te confirmamos disponibilidad al momento y te lo dejamos preparado.',
      },
      {
        question: '¿Contáis con control sanitario APPCC e información de alérgenos?',
        answer:
          'Sí. Disponemos de un sistema de autocontrol higiénico-sanitario APPCC auditado (Reglamento CE 852/2004) con análisis periódicos de instalaciones y superficies, además de control de alérgenos conforme al Reglamento (UE) 1169/2011 en todos nuestros elaborados.',
      },
    ],
    sanitaryNote: 'Higiene APPCC (CE 852/2004) · Control de alérgenos (UE 1169/2011)',
  },
  catalog: {
    titlePrefix: 'Nuestros cortes y',
    titleAccent: 'selección halal',
    subtitle: 'Cortes frescos preparados cada día en nuestro mostrador de Palma de Mallorca.',
    categoriesHeading: 'Categorías',
    allShort: 'Todas',
    allLong: 'Todas las categorías',
    filterAria: 'Filtrar por categoría',
    closeDetail: 'Cerrar detalle',
    consultWhatsapp: 'Consultar por WhatsApp',
    moreCuts: 'Más cortes de nuestro mostrador',
    clearFilter: 'Ver todas',
    whatsappGreeting: 'Hola Asalam Halal, quería consultar disponibilidad en mostrador de',
    ctaTitle: '¿Quieres hacer un pedido o tienes alguna duda?',
    ctaSubtitle: 'Escríbenos directamente por WhatsApp o mándanos un correo.',
    ctaWhatsapp: 'Hablar por WhatsApp',
    ctaEmail: 'Enviar un email',
    ctaWhatsappMsg:
      'Hola Asalam Halal, quería hacer un pedido o consultar una duda sobre el catálogo.',
    ctaEmailSubject: 'Consulta catálogo — Carnicería Asalam Halal',
    categoryLabels: {
      ternera: 'Cortes de Ternera',
      adobados: 'Adobados y Pinchos',
      elaborados: 'Elaborados y Picada',
      cordero: 'Cordero y Casquería',
    },
    items: {
      'ah17-chuleton': {
        title: 'Ternera Halal',
        subtitle: 'Chuletón',
        categoryLabel: 'Cortes de Ternera',
        description:
          'Chuletón y lomo alto de ternera halal con corte al grosor que pidas en el momento. Jugoso y perfecto para brasa o plancha fuerte.',
      },
      'ah18-cordero': {
        title: 'Cordero Fresco',
        subtitle: 'Paletilla y Pierna',
        categoryLabel: 'Cordero y Casquería',
        description:
          'Paletilla y pierna de cordero halal fresco, limpio y troceado a medida para asados al horno, tajine o celebraciones.',
      },
      'ah01-pinchos-rojos': {
        title: 'Adobados',
        subtitle: 'Pinchos Morunos',
        categoryLabel: 'Adobados y Pinchos',
        description:
          'Pinchos morunos de carne roja halal adobados cada mañana con nuestra mezcla tradicional de especias aromáticas.',
      },
      'ah04-pinchos-pollo': {
        title: 'Estilo Marroquí',
        subtitle: 'Pinchos de Pollo',
        categoryLabel: 'Adobados y Pinchos',
        description:
          'Pinchos de pollo halal macerados al estilo marroquí con especias suaves y hierbas frescas, listos para cocinar.',
      },
      'ah12-merguez': {
        title: 'Artesanales',
        subtitle: 'Salchichas Merguez',
        categoryLabel: 'Elaborados y Picada',
        description:
          'Salchichas frescas artesanales 100% halal con especiado equilibrado, jugosas a la plancha, en barbacoa o acompañando cuscús.',
      },
      'ah15-osobuco': {
        title: 'Ternera con Hueso',
        subtitle: 'Osobuco Jarrete',
        categoryLabel: 'Cortes de Ternera',
        description:
          'Osobuco y morcillo con hueso (jarrete) de ternera halal. Corte meloso lleno de sabor para guisos lentos y tajines.',
      },
      'ah02-hamburguesas-kefta': {
        title: 'Elaborados',
        subtitle: 'Hamburguesas Kefta',
        categoryLabel: 'Elaborados y Picada',
        description:
          'Hamburguesas caseras halal de carne picada fresca aliñada al estilo kefta con perejil y especias tradicionales.',
      },
      'ah03-costillar-falda': {
        title: 'Ternera con Hueso',
        subtitle: 'Costillar y Falda',
        categoryLabel: 'Cortes de Ternera',
        description:
          'Costillar y falda de ternera halal con hueso, ideal para asados jugosos al horno, parrilla lenta o guisos de cuchara.',
      },
      'ah05-cuartos-dorado': {
        title: 'Pollo Adobado',
        subtitle: 'Muslos Adobo Dorado',
        categoryLabel: 'Adobados y Pinchos',
        description:
          'Cuartos traseros y muslos de pollo halal marinados al adobo dorado con cúrcuma y especias suaves, listos para horno.',
      },
      'ah06-muslos-rojo': {
        title: 'Pollo Adobado',
        subtitle: 'Muslos Adobo Rojo',
        categoryLabel: 'Adobados y Pinchos',
        description:
          'Muslos y contramuslos de pollo halal al adobo rojo con pimentón y especias de la casa, tiernos y muy sabrosos.',
      },
      'ah07-contramuslos-hierbas': {
        title: 'Pollo Deshuesado',
        subtitle: 'Contramuslos a las Hierbas',
        categoryLabel: 'Adobados y Pinchos',
        description:
          'Contramuslos deshuesados de pollo halal aliñados con hierbas aromáticas, muy cómodos y jugosos para plancha rápida.',
      },
      'ah08-alitas-adobadas': {
        title: 'Pollo Adobado',
        subtitle: 'Alitas Adobadas',
        categoryLabel: 'Adobados y Pinchos',
        description:
          'Alitas de pollo halal adobadas cada día, crujientes por fuera y jugosas por dentro al horno, brasa o airfryer.',
      },
      'ah09-pechuga-empanada': {
        title: 'Elaborados',
        subtitle: 'Pechuga Empanada',
        categoryLabel: 'Elaborados y Picada',
        description:
          'Filetes finos de pechuga de pollo halal empanados artesanalmente en la carnicería, crujientes y tiernos.',
      },
      'ah10-salteado-pollo': {
        title: 'Elaborados',
        subtitle: 'Salteado con Pimientos',
        categoryLabel: 'Elaborados y Picada',
        description:
          'Tiras de pollo halal fresco preparadas con pimientos frescos y aliño suave, listas para saltear en minutos.',
      },
      'ah11-nuggets': {
        title: 'Elaborados',
        subtitle: 'Nuggets Crujientes',
        categoryLabel: 'Elaborados y Picada',
        description:
          'Bocaditos crujientes de pollo halal hechos con carne de verdad, ideales para freidora de aire u horno.',
      },
      'ah13-picada-ternera': {
        title: 'Ternera Halal',
        subtitle: 'Carne Picada Fresca',
        categoryLabel: 'Elaborados y Picada',
        description:
          'Carne picada fresca de ternera halal magra preparada al instante en mostrador para tus recetas caseras.',
      },
      'ah14-aguja-llana': {
        title: 'Ternera con Hueso',
        subtitle: 'Aguja y Llana',
        categoryLabel: 'Cortes de Ternera',
        description:
          'Aguja y llana de ternera halal con hueso, corte tierno y jugoso ideal para estofados, tajines y guisos tradicionales.',
      },
      'ah16-piezas-nobles': {
        title: 'Ternera Limpia',
        subtitle: 'Tapa y Babilla',
        categoryLabel: 'Cortes de Ternera',
        description:
          'Piezas nobles limpias de ternera halal (tapa y babilla), tiernas y sin desperdicio para filetes finos o asar.',
      },
      'ah19-casqueria': {
        title: 'Tradición',
        subtitle: 'Casquería Fresca',
        categoryLabel: 'Cordero y Casquería',
        description:
          'Casquería fresca halal seleccionada y limpia cada día: lengua, hígado y callos para recetas tradicionales.',
      },
    },
  },
  footer: {
    slogan: 'Desde 2018 acercando carne halal de confianza y trato cercano en Palma de Mallorca.',
    navHeading: 'Navegación',
    legalHeading: 'Avisos legales',
    navCatalog: 'Catálogo',
    navRestaurants: 'Restaurantes',
    legalNotice: 'Aviso legal',
    privacy: 'Política de privacidad',
    cookies: 'Política de cookies',
    backToTop: 'Volver arriba',
  },
};
