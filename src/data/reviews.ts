export interface ClientReview {
  id: string;
  /** 'card' = tarjeta limpia con avatar; 'quote' = cita editorial destacada con comillas grandes (21st.dev) */
  variant: 'card' | 'quote';
  author: string;
  initials: string;
  avatarTone: 'burgundy' | 'gold' | 'ink';
  rating: 1 | 2 | 3 | 4 | 5;
  /** Etiqueta literal de la captura de Google Maps */
  googleTimeLabel: string;
  /** Etiqueta atemporal para que no caduque en la web */
  recencyLabel: 'Reciente' | 'Hace poco' | 'Cliente habitual' | 'Desde hace años';
  /** Texto exacto extraído de la captura */
  text: string;
  source: 'Google';
  sourceFile: string;
}

export interface ReviewsSummary {
  averageRating: string;
  googleMapsReviewsUrl: string;
  googleMapsWriteReviewUrl: string;
}

const GOOGLE_MAPS_REVIEWS_URL =
  'https://www.google.com/maps/place/Carniceria+boicherie+halal+%D9%85%D8%AC%D8%B2%D8%B1%D8%A9+%D8%AD%D9%84%D8%A7%D9%84+Asalam%E2%80%AD/@39.5741513,2.6627134,21z/data=!4m8!3m7!1s0x129793ac13c7e9a5:0xa6ae9d6f0fb1f11d!8m2!3d39.5741043!4d2.6626021!9m1!1b1!16s%2Fg%2F11csq9r4yw?entry=ttu';

export const REVIEWS_SUMMARY: ReviewsSummary = {
  averageRating: '4,9',
  googleMapsReviewsUrl: GOOGLE_MAPS_REVIEWS_URL,
  googleMapsWriteReviewUrl: GOOGLE_MAPS_REVIEWS_URL,
};

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    variant: 'card',
    author: 'Constantino',
    initials: 'CO',
    avatarTone: 'burgundy',
    rating: 5,
    googleTimeLabel: 'Hace 2 semanas',
    recencyLabel: 'Reciente',
    text: 'Hay un encargado dueño fantástico. Qué te atenderá con muy buena educación. Los precios que tiene son inmejorables. Tiene carne de estofado con hueso a 8 € el kilo. Vale la pena ir.',
    source: 'Google',
    sourceFile: 'IMG_7304.PNG',
  },
  {
    id: 'rev-5',
    variant: 'quote',
    author: 'Samy Alou Issa',
    initials: 'SA',
    avatarTone: 'gold',
    rating: 5,
    googleTimeLabel: 'Hace un año',
    recencyLabel: 'Cliente habitual',
    text: '¡La mejor carnicería halal de la isla! ¡Carne deliciosa y de alta calidad! El personal es muy amable.',
    source: 'Google',
    sourceFile: 'IMG_7308.PNG',
  },
  {
    id: 'rev-2',
    variant: 'card',
    author: 'Lorena Bonita',
    initials: 'LB',
    avatarTone: 'ink',
    rating: 5,
    googleTimeLabel: 'Hace un mes',
    recencyLabel: 'Reciente',
    text: 'La mejor carnicería halal tiene una gran variedad de carne siempre fresca y a buen precio. Encuentras de todo aquí, el personal muy amable y siempre te atienden rápido.',
    source: 'Google',
    sourceFile: 'IMG_7305.PNG',
  },
  {
    id: 'rev-3',
    variant: 'card',
    author: 'Fredric Ekermark',
    initials: 'FE',
    avatarTone: 'gold',
    rating: 5,
    googleTimeLabel: 'Hace 11 meses',
    recencyLabel: 'Hace poco',
    text: 'Me gusta esta carnicería. Muy buen servicio y tiene buen carne y más cosas. Vale la pena ir aquí desde Can Pastilla por carne halal.',
    source: 'Google',
    sourceFile: 'IMG_7306.PNG',
  },
  {
    id: 'rev-6',
    variant: 'quote',
    author: 'Byblos Grand',
    initials: 'BG',
    avatarTone: 'burgundy',
    rating: 5,
    googleTimeLabel: 'Hace 2 años',
    recencyLabel: 'Desde hace años',
    text: 'Super clean and professional service I bought from there with close eyes. Thank you, Mohammed',
    source: 'Google',
    sourceFile: 'IMG_7309.PNG',
  },
  {
    id: 'rev-4',
    variant: 'card',
    author: 'Solo Yma',
    initials: 'SY',
    avatarTone: 'burgundy',
    rating: 5,
    googleTimeLabel: 'Hace un año',
    recencyLabel: 'Cliente habitual',
    text: 'Bueno y fresco carne y el mejor calidad .. tambien el chico es muy amable 😍😍',
    source: 'Google',
    sourceFile: 'IMG_7307.PNG',
  },
  {
    id: 'rev-7',
    variant: 'card',
    author: 'Julio Hernandez',
    initials: 'JH',
    avatarTone: 'ink',
    rating: 4,
    googleTimeLabel: 'Hace 4 años',
    recencyLabel: 'Desde hace años',
    text: 'Buena atención. También encontrarás muchos productos de diferentes partes del mundo',
    source: 'Google',
    sourceFile: 'IMG_7310.PNG',
  },
  {
    id: 'rev-8',
    variant: 'card',
    author: 'Kald Kalde',
    initials: 'KK',
    avatarTone: 'gold',
    rating: 5,
    googleTimeLabel: 'Hace 5 años',
    recencyLabel: 'Desde hace años',
    text: 'Buenos productos, local muy limpio, y el personal muy amable',
    source: 'Google',
    sourceFile: 'IMG_7311.PNG',
  },
];
