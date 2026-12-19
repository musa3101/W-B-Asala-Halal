export const SITE = {
  brandName: 'Asalam Halal',
  brandFullName: 'Carnicería Asalam Halal',
  foundedYear: 2018,
  city: 'Palma de Mallorca',
  tagline: 'Desde 2018, cerca de nuestra gente.',
  description:
    'Carnicería halal en Palma de Mallorca desde 2018. Cortes seleccionados para particulares y servicio profesional para restaurantes y hostelería.',

  // Datos públicos reales del cliente
  contact: {
    ownerName: 'Mohammed',
    phoneDisplay: '602 854 815',
    phoneHref: 'tel:+34602854815',
    // TODO PRE-ENTREGA: Sustituir por phoneDisplay/phoneHref del dueño antes de entrega final.
    provisionalPhoneDisplay: '673 109 486',
    provisionalPhoneHref: 'tel:+34673109486',
    email: 'carniceriasaalam@gmail.com',
    addressShort: 'C/ Francesc Manuel de los Herreros, 15 · Palma',
    mapsUrl: 'https://maps.app.goo.gl/awvGvWktGDkGMd5h9?g_st=ic',
    cityLabel: 'Palma de Mallorca, Illes Balears',
  },

  // TODO PRE-ENTREGA: Cambiar al WhatsApp real del cliente antes de publicar la versión final.
  testingWhatsApp: {
    numberIntl: '34673109486',
  },

  // TODO PRE-ENTREGA: Sustituir por los datos fiscales reales del cliente (autónomo).
  legalProvisional: {
    holderName: 'Musa Mohamed',
    legalForm: 'Autónomo',
    taxId: '55237888Y',
    address: 'C/ Francesc Manuel de los Herreros, 15, 07005 Palma de Mallorca, Illes Balears',
    city: 'Palma de Mallorca, Illes Balears',
    email: 'carniceriasaalam@gmail.com',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Historia', href: '/#nosotros' },
  { label: 'Productos', href: '/#productos' },
  { label: 'Restaurantes', href: '/mayoristas' },
  { label: 'Contacto', href: '/#contacto' },
] as const;

export interface ProductFamily {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  cuts: string[];
}

export const PRODUCT_FAMILIES: ProductFamily[] = [
  {
    id: 'ternera',
    index: '01',
    name: 'Ternera Halal',
    subtitle: 'Cortes frescos preparados al momento para parrilla y guiso.',
    cuts: ['Entrecot y chuletón', 'Carne picada al momento', 'Aguja, morcillo y falda'],
  },
  {
    id: 'cordero',
    index: '02',
    name: 'Cordero Halal',
    subtitle: 'Piezas seleccionadas con corte tradicional según receta.',
    cuts: ['Paletilla y pierna entera', 'Chuletas de palo', 'Cuello y costillar para tajine'],
  },
  {
    id: 'aves',
    index: '03',
    name: 'Pollo y Aves',
    subtitle: 'Producto fresco diario, limpio y troceado a medida.',
    cuts: ['Pechuga fileteada', 'Contramuslos y alitas', 'Pollo entero limpio'],
  },
  {
    id: 'elaborados',
    index: '04',
    name: 'Elaborados de la Casa',
    subtitle: 'Preparados diarios con especias tradicionales y carne 100% halal.',
    cuts: ['Pinchos morunos especiados', 'Kefta y carne aliñada', 'Salchichas merguez y burgers'],
  },
];
