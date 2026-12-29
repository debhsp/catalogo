import {AdvisorContact, PriceMode, Product} from '../models';

/**
 * Formatea un precio en bolivianos (Bs) o devuelve "Consultar precio" si es nulo.
 */
export function formatBolivianos(amount: number | null): string {
  if (amount === null) {
    return 'Consultar precio';
  }
  const formatted = Number.isInteger(amount)
    ? amount.toLocaleString('es-BO')
    : amount.toLocaleString('es-BO', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
  return `Bs ${formatted}`;
}

/**
 * Construye un enlace directo wa.me con mensaje codificado.
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const sanitized = phone.replace(/\D/g, '');
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}

/**
 * Mensaje predeterminado general solicitado para los botones de contacto en Oruro.
 */
export function buildDefaultContactUrl(advisor: AdvisorContact): string {
  const message =
    'Hola, vi el catálogo digital de Equipo Vida y quisiera obtener más información sobre sus productos';
  return buildWhatsAppUrl(advisor.phone, message);
}

/**
 * Consulta específica sobre un producto y la modalidad seleccionada.
 */
export function buildProductInquiryUrl(
  advisor: AdvisorContact,
  product: Product,
  mode: PriceMode,
): string {
  const modeLabel = mode === 'distribuidor' ? 'Distribuidor' : 'Consumidor';
  const selectedPrice =
    mode === 'distribuidor' ? product.distributorPrice : product.consumerPrice;
  const priceLine =
    selectedPrice !== null
      ? `Modalidad consultada: ${modeLabel} (${formatBolivianos(selectedPrice)})`
      : `Modalidad consultada: ${modeLabel} (solicito confirmación de precio)`;

  const message = [
    `Hola ${advisor.name}, vi el catálogo digital de Equipo Vida y quisiera consultar sobre el producto:`,
    '',
    `• Producto: ${product.name}`,
    `• ${priceLine}`,
    '',
    '¿Podría brindarme más información y disponibilidad en Oruro?',
  ].join('\n');

  return buildWhatsAppUrl(advisor.phone, message);
}

/**
 * Consulta para la sección "¿Te gustaría convertirte en distribuidor?".
 */
export function buildDistributorInquiryUrl(advisor: AdvisorContact): string {
  const message = `Hola ${advisor.name}, vi el catálogo digital de Equipo Vida y me gustaría recibir más información sobre las oportunidades para convertirme en distribuidor autorizado.`;
  return buildWhatsAppUrl(advisor.phone, message);
}
