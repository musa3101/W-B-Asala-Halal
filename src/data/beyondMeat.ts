import type { Locale } from '../i18n/types';

export type BeyondMeatCategoryId =
  | 'panaderia'
  | 'dulces'
  | 'despensa'
  | 'menaje'
  | 'charcuteria';

export interface BeyondMeatCategoryMeta {
  id: BeyondMeatCategoryId;
  image: string;
  imageMobile: string;
}

export interface BeyondMeatCategoryCopy {
  title: string;
  shortNav: string;
  detail: string;
  description: string;
  imageAlt: string;
}

export interface BeyondMeatLocaleCopy {
  teaser: {
    title: string;
    lead: string;
    body: string;
    cta: string;
    mosaicAria: string;
  };
  page: {
    metaTitle: string;
    metaDescription: string;
    titlePrefix: string;
    titleAccent: string;
    intro: string;
    indexAria: string;
    visitTitle: string;
    visitBody: string;
    openMaps: string;
    back: string;
  };
  categories: Record<BeyondMeatCategoryId, BeyondMeatCategoryCopy>;
}

export const BEYOND_MEAT_CATEGORIES: readonly BeyondMeatCategoryMeta[] = [
  {
    id: 'panaderia',
    image: '/tienda/panaderia.webp',
    imageMobile: '/tienda/panaderia-640w.webp',
  },
  {
    id: 'dulces',
    image: '/tienda/dulces.webp',
    imageMobile: '/tienda/dulces-640w.webp',
  },
  {
    id: 'despensa',
    image: '/tienda/despensa.webp',
    imageMobile: '/tienda/despensa-640w.webp',
  },
  {
    id: 'menaje',
    image: '/tienda/menaje.webp',
    imageMobile: '/tienda/menaje-640w.webp',
  },
  {
    id: 'charcuteria',
    image: '/tienda/charcuteria.webp',
    imageMobile: '/tienda/charcuteria-640w.webp',
  },
] as const;

export const BEYOND_MEAT_COPY: Record<Locale, BeyondMeatLocaleCopy> = {
  es: {
    teaser: {
      title: 'Mucho más que carne',
      lead: 'Sabores, especialidades y despensa tradicional para tu día a día.',
      body: 'En Asalam Halal hay mucho más que carne. Descubre una selección de productos que forman parte de nuestra tienda, pensada para tu mesa y tus compras diarias en Palma. ¡Ven a descubrir todo lo que tenemos para ti!',
      cta: 'Descubre nuestros productos',
      mosaicAria: 'Explorar la sección Mucho más que carne',
    },
    page: {
      metaTitle: 'Mucho más que carne — Carnicería Asalam Halal',
      metaDescription:
        'Panadería marroquí, dulces tradicionales, alimentación y despensa, menaje tradicional y charcutería en Carnicería Asalam Halal, Palma de Mallorca.',
      titlePrefix: 'Mucho',
      titleAccent: 'más que carne',
      intro:
        'En la carnicería Asalam Halal encontrarás mucho más que carne. Hemos reunido una variedad de productos de alimentación, especialidades tradicionales y artículos que forman parte de nuestra tienda.',
      indexAria: 'Categorías de la tienda',
      visitTitle: 'Todo disponible en nuestra tienda de Palma',
      visitBody:
        'Pásate a vernos y descubre de cerca nuestra panadería, repostería, despensa, menaje y charcutería junto a nuestro mostrador habitual.',
      openMaps: 'Cómo llegar en Google Maps',
      back: 'Volver atrás',
    },
    categories: {
      panaderia: {
        title: 'Panadería',
        shortNav: 'Panadería',
        detail: 'Pan del día · Msemen tradicional',
        description:
          'Pan recién hecho y especialidades de panadería marroquí, como nuestro tradicional msemen hojaldrado, ideales para el desayuno o para acompañar cada comida.',
        imageAlt: 'Msemen marroquí recién hecho servido en bandeja tradicional',
      },
      dulces: {
        title: 'Dulces y repostería',
        shortNav: 'Repostería',
        detail: 'Baklava · Milhojas · Repostería tradicional',
        description:
          'Dulces tradicionales, crujientes piezas de baklava, milhojas y otras especialidades de repostería pensadas para compartir en familia o acompañar el té.',
        imageAlt: 'Surtido de dulces tradicionales, baklava y repostería marroquí',
      },
      despensa: {
        title: 'Alimentación y despensa',
        shortNav: 'Despensa',
        detail: 'Té · Dátiles · Aceitunas · Aceite de oliva',
        description:
          'Una selección esencial para tu despensa diaria: té aromático, dátiles seleccionados, variedad de aceitunas, aceite de oliva y otros productos de alimentación.',
        imageAlt: 'Dátiles, aceitunas aliñadas y productos de despensa tradicional',
      },
      menaje: {
        title: 'Menaje tradicional',
        shortNav: 'Menaje',
        detail: 'Tajines · Utensilios de cocina y servicio',
        description:
          'Tajines artesanales y utensilios tradicionales de cocina y servicio para preparar tus recetas a fuego lento y presentarlas en la mesa como merecen.',
        imageAlt: 'Tajines artesanales de barro y utensilios tradicionales de cocina y servicio',
      },
      charcuteria: {
        title: 'Charcutería',
        shortNav: 'Charcutería',
        detail: 'Mortadela · Selección de charcutería',
        description:
          'Mortadela y otros productos de charcutería disponibles en nuestra tienda, prácticos y sabrosos para bocadillos, desayunos y comidas del día a día.',
        imageAlt: 'Mortadela halal con aceitunas verdes recién cortada sobre tabla de madera',
      },
    },
  },
  fr: {
    teaser: {
      title: 'Bien plus que de la viande',
      lead: 'Saveurs, spécialités artisanales et épicerie pour votre quotidien.',
      body: 'Chez Asalam Halal, notre boutique va bien au-delà de la boucherie. Retrouvez chaque jour à Palma nos spécialités artisanales, notre épicerie fine et nos produits du quotidien, choisis avec soin pour votre table.',
      cta: 'Plus de produits',
      mosaicAria: 'Explorer la section Bien plus que de la viande',
    },
    page: {
      metaTitle: 'Bien plus que de la viande — Boucherie Asalam Halal',
      metaDescription:
        'Boulangerie marocaine et msemen feuilleté, pâtisseries orientales et baklava, épicerie, tajines en terre cuite et charcuterie halal à Palma de Majorque.',
      titlePrefix: 'Bien plus',
      titleAccent: 'que de la viande',
      intro:
        'À la boucherie Asalam Halal, nous avons réuni bien plus que nos coupes de viande : boulangerie marocaine, pâtisseries orientales, épicerie, tajines en terre cuite et charcuterie halal vous attendent à Palma.',
      indexAria: 'Rayons de la boutique',
      visitTitle: 'Tout est disponible en boutique à Palma',
      visitBody:
        'Passez nous voir pour découvrir notre boulangerie, nos pâtisseries orientales, notre épicerie, nos tajines et notre charcuterie halal aux côtés de notre étal.',
      openMaps: 'Ouvrir dans Google Maps',
      back: 'Retour',
    },
    categories: {
      panaderia: {
        title: 'Boulangerie',
        shortNav: 'Boulangerie',
        detail: 'Pain du jour · Msemen feuilleté',
        description:
          'Pain frais du jour et spécialités boulangères marocaines, dont notre msemen feuilleté doré à souhait, idéal au petit-déjeuner comme à table.',
        imageAlt: 'Msemen feuilleté marocain fraîchement préparé sur un plateau traditionnel',
      },
      dulces: {
        title: 'Pâtisseries orientales',
        shortNav: 'Pâtisseries',
        detail: 'Baklava · Mille-feuille · Douceurs',
        description:
          'Pâtisseries orientales, baklavas croustillants au miel, mille-feuilles et douceurs artisanales à partager en famille ou autour d’un thé à la menthe.',
        imageAlt: 'Assortiment de pâtisseries orientales, baklava au miel et douceurs marocaines',
      },
      despensa: {
        title: 'Épicerie & garde-manger',
        shortNav: 'Épicerie',
        detail: 'Thé · Dattes · Olives · Huile d’olive',
        description:
          'Les essentiels de votre garde-manger : thé parfumé, dattes sélectionnées, olives marinées, huile d’olive et produits d’épicerie pour cuisiner chaque jour.',
        imageAlt: 'Dattes sélectionnées, olives marinées et produits d’épicerie traditionnelle',
      },
      menaje: {
        title: 'Tajines & arts de table',
        shortNav: 'Tajines',
        detail: 'Tajines en terre cuite · Service',
        description:
          'Tajines en terre cuite façonnés artisanalement et pièces de service traditionnelles pour mijoter vos plats à feu doux et les présenter avec élégance.',
        imageAlt: 'Tajines artisanaux en terre cuite et ustensiles traditionnels de service',
      },
      charcuteria: {
        title: 'Charcuterie halal',
        shortNav: 'Charcuterie',
        detail: 'Mortadelle · Sélection charcutière',
        description:
          'Mortadelle aux olives et sélection de charcuterie halal disponibles en boutique, pratiques et savoureuses pour vos sandwichs, petits-déjeuners et repas.',
        imageAlt: 'Mortadelle halal aux olives vertes finement tranchée sur planche en bois',
      },
    },
  },
  en: {
    teaser: {
      title: 'Much more than meat',
      lead: 'Artisanal flavours, pantry staples and everyday house specialties.',
      body: 'At Asalam Halal, our shelves go far beyond the butcher’s counter. Discover flaky Moroccan msemen, honeyed pastries, pantry essentials and handcrafted clayware—all curated for your daily table in Palma.',
      cta: 'More products',
      mosaicAria: 'Explore the Much more than meat section',
    },
    page: {
      metaTitle: 'Much more than meat — Asalam Halal Butcher Shop',
      metaDescription:
        'Flaky Moroccan msemen, honeyed baklava, pantry staples, handcrafted clay tajines and halal deli at Asalam Halal in Palma de Mallorca.',
      titlePrefix: 'Much more',
      titleAccent: 'than meat',
      intro:
        'At Asalam Halal, our neighbourhood shop goes well beyond the meat counter. Step inside for fresh Moroccan bakes, honeyed pastries, pantry staples, clay cookware and halal deli.',
      indexAria: 'Shop categories',
      visitTitle: 'All waiting at our Palma shop',
      visitBody:
        'Stop by to browse our bakery, pastries, pantry shelves, clay cookware and halal deli right alongside our fresh meat counter.',
      openMaps: 'Open in Google Maps',
      back: 'Go back',
    },
    categories: {
      panaderia: {
        title: 'Bakery',
        shortNav: 'Bakery',
        detail: 'Daily bread · Flaky Moroccan msemen',
        description:
          'Freshly baked daily bread and Moroccan bakery classics, including warm, flaky msemen—made for slow breakfasts, mint tea or sharing at the table.',
        imageAlt: 'Freshly griddled flaky Moroccan msemen served on a traditional tray',
      },
      dulces: {
        title: 'Sweets & pastries',
        shortNav: 'Pastries',
        detail: 'Honeyed baklava · Mille-feuille · Sweets',
        description:
          'Crisp honeyed baklava, delicate mille-feuille and traditional Moroccan pastries crafted to share with family or savour alongside freshly brewed tea.',
        imageAlt: 'Assortment of traditional Moroccan pastries and crisp honeyed baklava',
      },
      despensa: {
        title: 'Pantry & grocery',
        shortNav: 'Pantry',
        detail: 'Tea · Selected dates · Olives · Olive oil',
        description:
          'Everyday staples curated for Mediterranean kitchens: fragrant green tea, plump dates, marinated olives, rich olive oil and essential pantry goods.',
        imageAlt: 'Selected dates, marinated olives and Mediterranean pantry staples',
      },
      menaje: {
        title: 'Traditional cookware',
        shortNav: 'Cookware',
        detail: 'Handcrafted clay tajines · Serving ware',
        description:
          'Handcrafted clay tajines and traditional cooking and serving pieces designed to simmer aromatic recipes slowly and bring authentic warmth to your table.',
        imageAlt: 'Handcrafted Moroccan clay tajines and traditional serving vessels',
      },
      charcuteria: {
        title: 'Halal deli',
        shortNav: 'Halal deli',
        detail: 'Olive mortadella · Halal deli cuts',
        description:
          'Halal mortadella and savoury deli cuts sliced fresh for your kitchen—flavourful, convenient choices for sandwiches, quick breakfasts and daily meals.',
        imageAlt: 'Sliced halal olive mortadella served on butcher paper and olive wood',
      },
    },
  },
  ar: {
    teaser: {
      title: 'أكثر بكثير من مجرد لحم',
      lead: 'نكهات مغربية أصيلة، مؤونة تقليدية وتخصصات يومية لمائدتك.',
      body: 'في جزارة السلام حلال نقدم لك أكثر بكثير من مجرد لحم. اكتشف تشكيلة مختارة من المخبوزات والحلويات والمؤونة والأواني التقليدية في بالما، لنكهة أصيلة في كل وجبة.',
      cta: 'المزيد من المنتجات',
      mosaicAria: 'استكشف قسم أكثر بكثير من مجرد لحم',
    },
    page: {
      metaTitle: 'أكثر بكثير من مجرد لحم — جزارة السلام حلال',
      metaDescription:
        'المخبز المغربي والمسمن المورّق، البقلاوة والحلويات التقليدية، الشاي والتمور والزيتون، الطاجين والأواني التقليدية، والمرتديلا الحلال في جزارة السلام حلال ببالما.',
      titlePrefix: 'أكثر بكثير',
      titleAccent: 'من مجرد لحم',
      intro:
        'في جزارة السلام حلال ستجد أكثر بكثير من مجرد لحم. جمعنا لك تشكيلة منتقاة من المخبوزات الطازجة والحلويات والمؤونة والأواني التقليدية التي تكمل مائدتك اليومية.',
      indexAria: 'أقسام المتجر',
      visitTitle: 'كل ذلك متوفر في متجرنا في بالما',
      visitBody:
        'تفضل بزيارتنا واكتشف عن قرب المخبز، الحلويات، المؤونة، الأواني التقليدية واللحوم الباردة إلى جانب قسم اللحوم الطازجة.',
      openMaps: 'افتح الموقع على خرائط غوغل',
      back: 'رجوع',
    },
    categories: {
      panaderia: {
        title: 'المخبز المغربي',
        shortNav: 'المخبز',
        detail: 'خبز طازج يومياً · المسمن المغربي المورّق',
        description:
          'خبز طازج يُخبز يومياً وتخصصات المخبز المغربي الأصيل، وعلى رأسها المسمن المغربي المورّق الذهبي، مثالي لفطور دافئ أو لمرافقة الشاي ووجباتك اليومية.',
        imageAlt: 'مسمن مغربي مورّق وطازج مقدم على صينية تقليدية',
      },
      dulces: {
        title: 'الحلويات والبقلاوة',
        shortNav: 'الحلويات',
        detail: 'البقلاوة والحلويات التقليدية · ميلفوي',
        description:
          'تشكيلة شهية من البقلاوة والحلويات التقليدية المقرمشة والميلفوي الفاخر، محضّرة بعناية لتضفي لمسة دافئة على جلسات الشاي ولمّات العائلة والمناسبات.',
        imageAlt: 'تشكيلة من البقلاوة والحلويات المغربية التقليدية',
      },
      despensa: {
        title: 'المؤونة والغذاء',
        shortNav: 'المؤونة',
        detail: 'الشاي والتمور والزيتون · زيت زيتون',
        description:
          'كل ما تحتاجه لمطبخك اليومي من أساسيات أصيلة: الشاي والتمور والزيتون المتبل، وزيت الزيتون الفاخر ومستلزمات المؤونة المختارة بعناية لمائدة غنية.',
        imageAlt: 'تمور مختارة وزيتون متبل ومنتجات مؤونة تقليدية',
      },
      menaje: {
        title: 'الأواني التقليدية',
        shortNav: 'الأواني',
        detail: 'الطاجين والأواني التقليدية · أدوات تقديم',
        description:
          'مجموعة مميزة من الطاجين والأواني التقليدية الفخارية وأدوات التقديم الأصيلة، لطبخ وصفاتك على نار هادئة وتقديمها على المائدة بأجمل حلة مغربية.',
        imageAlt: 'طاجين مغربي تقليدي من الفخار وأواني تقديم أصيلة',
      },
      charcuteria: {
        title: 'اللحوم الباردة',
        shortNav: 'اللحوم الباردة',
        detail: 'المرتديلا الحلال · تشكيلة لحوم باردة',
        description:
          'تشكيلة طازجة من المرتديلا الحلال واللحوم الباردة المختارة المتوفرة في متجرنا، خيار عملي وشهي لتحضير السندويشات السريعة ووجبات الفطور اليومية.',
        imageAlt: 'مرتديلا حلال بالزيتون الأخضر مقطعة على لوح خشبي',
      },
    },
  },
};
