import { BUSINESS_INFO } from '../data/business';
import { formatARS, formatQty } from '../data/catalog';
import type { CartItem, CheckoutForm } from '../types';

export const GRATED_CHEESE_PRICE = 2400;

export function buildWhatsAppOrderText(
  items: CartItem[],
  form: CheckoutForm,
  includeCheese = false
): string {
  const total =
    items.reduce((acc, item) => acc + item.product.price * item.quantity, 0) +
    (includeCheese ? GRATED_CHEESE_PRICE : 0);

  const lines: string[] = [];
  lines.push('🍝 *NUEVO PEDIDO — TOPA CASERITA (GRAND BOURG)*');
  lines.push('━━━━━━━━━━━━━━━━━━━━━━');

  if (form.customerName.trim()) {
    lines.push(`👤 *Cliente:* ${form.customerName.trim()}`);
  }

  if (form.mode === 'delivery') {
    lines.push('🛵 *Entrega:* Delivery a domicilio (Envío sin cargo en zona)');
    const dirParts = [form.address.trim(), form.neighborhood].filter(Boolean);
    if (dirParts.length > 0) {
      lines.push(`📍 *Dirección:* ${dirParts.join(' — ')}`);
    }
  } else {
    lines.push(`🏪 *Entrega:* Retiro en local (${BUSINESS_INFO.address})`);
  }

  lines.push(`🕒 *Turno / Horario:* ${form.timeSlot}`);
  lines.push(`💳 *Pago:* ${form.paymentMethod}`);
  lines.push('');
  lines.push('📋 *DETALLE DEL PEDIDO:*');

  items.forEach((item, index) => {
    const qtyText = formatQty(item.quantity, item.product.unitType, item.product.unitLabel);
    const subtotal = formatARS(item.product.price * item.quantity);
    lines.push(`${index + 1}. *${item.product.name}* — ${qtyText} (${subtotal})`);
    lines.push(`   ↳ Opción: _${item.prepOption}_`);
    if (item.note?.trim()) {
      lines.push(`   ↳ Nota: _${item.note.trim()}_`);
    }
  });

  if (includeCheese) {
    lines.push(
      `${items.length + 1}. *Queso Rallado Estacionado (100 g)* — 1 unidad (${formatARS(GRATED_CHEESE_PRICE)})`
    );
  }

  lines.push('');
  lines.push(`💰 *Total estimado:* ${formatARS(total)}`);
  lines.push('_(Sujeto a confirmación de stock y precios vigentes en el local)_');

  if (form.extraNotes.trim()) {
    lines.push('');
    lines.push(`📝 *Aclaraciones:* ${form.extraNotes.trim()}`);
  }

  lines.push('━━━━━━━━━━━━━━━━━━━━━━');
  lines.push('Enviado desde la web de *Topa Caserita — Lacroze 810, Grand Bourg*');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
