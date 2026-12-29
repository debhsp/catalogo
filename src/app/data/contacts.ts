import {AdvisorContact} from '../models';

/**
 * CONTACTOS DE ASESORES COMERCIALES — EQUIPO VIDA S.R.L. (ORURO, BOLIVIA)
 *
 * Para actualizar nombres, teléfonos o fotografías opcionales (`public/images/contacts/`),
 * edita únicamente este archivo.
 * Formato de `phone`: código de país + número sin espacios ni signos (ej. 59165662732).
 */
export const ADVISOR_CONTACTS: AdvisorContact[] = [
  {
    id: 'diego-bautista',
    name: 'Diego Bautista',
    role: 'Asesor Comercial',
    phone: '59165662732',
    displayPhone: '+591 65662732',
    initials: 'DB',
  },
  {
    id: 'ronald-beltran',
    name: 'Ronald Beltrán',
    role: 'Asesor Comercial',
    phone: '59174035302',
    displayPhone: '+591 74035302',
    initials: 'RB',
  },
  {
    id: 'loida-apaza',
    name: 'Loida Apaza',
    role: 'Asesora Comercial',
    phone: '59167342809',
    displayPhone: '+591 67342809',
    initials: 'LA',
  },
];

export const COMPANY_INFO = {
  name: 'EQUIPO VIDA S.R.L.',
  displayName: 'Equipo Vida S.R.L.',
  city: 'Oruro, Bolivia',
  website: 'www.teamlifecompanysrl.com',
  distributorDisclaimer:
    'El precio distribuidor corresponde a distribuidores autorizados y está sujeto a las condiciones comerciales de la empresa.',
};
