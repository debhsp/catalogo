/**
 * Modelos de datos del catálogo digital de Equipo Vida S.R.L. (Oruro, Bolivia).
 */

export type PriceMode = 'consumidor' | 'distribuidor';

export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  /** Precio oficial consumidor en Bs (null si debe consultarse con el asesor) */
  consumerPrice: number | null;
  /** Precio oficial distribuidor autorizado en Bs (null si debe consultarse con el asesor) */
  distributorPrice: number | null;
  /** Presentación indicada en el empaque/pieza oficial */
  presentation?: string;
  /** Ruta de la fotografía oficial dentro de /public */
  image: string;
  /** Ingredientes listados literalmente en la pieza gráfica oficial */
  ingredients: string[];
  /** Características listadas en la pieza oficial (sin promesas médicas no documentadas) */
  notes?: string;
}

export interface AdvisorContact {
  id: string;
  name: string;
  role: string;
  /** Número en formato internacional sin espacios ni signos (ej. 59165662732) */
  phone: string;
  /** Número formateado para lectura visual (ej. +591 65662732) */
  displayPhone: string;
  /** Iniciales cuando no se proporciona fotografía */
  initials: string;
  /** Ruta opcional de fotografía en /public/images/contacts/ */
  photo?: string;
}
