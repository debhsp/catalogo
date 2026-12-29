import {Product} from '../models';

/**
 * LOGOTIPO OFICIAL ORIGINAL — EQUIPO VIDA / TEAM LIFE COMPANY
 * No modificar ni redibujar.
 */
export const BRAND_LOGO_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-12-28_at_23.31.50_4cbac032.jpeg';

/**
 * CATÁLOGO OFICIAL DE PRODUCTOS — EQUIPO VIDA S.R.L. (ORURO, BOLIVIA)
 *
 * Precios oficiales configurados según lista comercial vigente.
 * Para sustituir imágenes o actualizar precios, edita únicamente este archivo.
 * Las imágenes definitivas también pueden ubicarse en `public/images/products/`.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'colageno',
    name: 'Colágeno',
    shortDescription: 'Colágeno marino hidrolizado · Piel, cabello y articulaciones.',
    consumerPrice: 350,
    distributorPrice: 205,
    presentation: 'Caja con 20 sobres de 10 g',
    image: '/assets/aistudio/image_5042b24a.png',
    ingredients: [
      'Colágeno marino hidrolizado',
      'Coenzima Q10',
      'Ácido hialurónico',
      'Vitaminas y minerales',
      'Pulpa de asaí liofilizado',
    ],
    notes: 'Suplemento alimenticio en polvo. Información tomada de la pieza oficial proporcionada.',
  },
  {
    id: 'inmune-plus',
    name: 'Inmune Plus',
    shortDescription: 'Frutas deshidratadas en polvo · Fórmula reforzada.',
    consumerPrice: 410,
    distributorPrice: 245,
    presentation: 'Sobre individual (7 g) y caja',
    image: '/assets/aistudio/image_bf82ed65.png',
    ingredients: [
      'Cúrcuma',
      'Guanábana',
      'Camu camu',
      'Flor de jamaica',
      'Noni',
      'Jengibre',
      'Vitamina C',
    ],
    notes: 'Suplemento alimenticio en polvo. Información tomada de la pieza oficial proporcionada.',
  },
  {
    id: 'fibernat',
    name: 'Fibernat',
    shortDescription: 'Fibra soluble con extractos naturales y prebióticos.',
    consumerPrice: 160,
    distributorPrice: 95,
    presentation: 'Caja contenido neto 500 g',
    image: '/assets/aistudio/image_6c49ea6d.png',
    ingredients: [
      'Psyllium',
      'Moringa',
      'Té verde',
      'Regaliz',
      'Manzana verde',
      'Citrato de magnesio',
      'Pitahaya',
    ],
    notes: 'Suplemento alimenticio en polvo. Información tomada de la pieza oficial proporcionada.',
  },
  {
    id: 'coffee-life',
    name: 'Coffee Life',
    shortDescription: 'Café orgánico premium con extractos y colágeno marino.',
    consumerPrice: 360,
    distributorPrice: 215,
    presentation: 'Caja con sobres individuales',
    image: '/assets/aistudio/image_a06f4853.png',
    ingredients: [
      'Café orgánico',
      'Ganoderma lucidum',
      'Cordyceps sinensis',
      'Colágeno marino hidrolizado',
    ],
    notes: 'Bebida en polvo. Información tomada de la pieza oficial proporcionada.',
  },
  {
    id: 'chocokids-nutrition',
    name: 'ChocoKids + Nutrition',
    shortDescription: 'Mezcla nutricional con cacao alcalino, sin azúcar añadida.',
    consumerPrice: null,
    distributorPrice: null,
    presentation: 'Peso neto 240 g · 30 sachets de 8 g',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_23.26.50_7bd587cc.jpeg',
    ingredients: [
      'Proteína aislada de soja',
      'Avena en polvo',
      'Cacao alcalino',
      'Mix de vitaminas y minerales (calcio, hierro, zinc)',
      'Omega 3',
      'L-arginina',
      'Psyllium',
      'Yogurt en polvo',
      'Miel en polvo',
      'Harina de linaza',
    ],
    notes:
      'Producto sin azúcar añadida. Precio disponible bajo consulta directa con nuestros asesores en Oruro.',
  },
];
