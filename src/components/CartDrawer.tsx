import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { formatARS, formatQty } from '../data/catalog';
import type { CartItem, CheckoutForm, PaymentMethod } from '../types';
import {
  buildWhatsAppOrderText,
  buildWhatsAppUrl,
  GRATED_CHEESE_PRICE,
  parseCashAmount,
} from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  includeCheese: boolean;
  onToggleCheese: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const PAYMENT_OPTIONS: PaymentMethod[] = [
  'Efectivo',
  'Transferencia / Mercado Pago',
  'Tarjeta de Débito / NFC',
];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  includeCheese,
  onToggleCheese,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [form, setForm] = useState<CheckoutForm>({
    customerName: '',
    customerPhone: '',
    mode: 'delivery',
    neighborhood: BUSINESS_INFO.deliveryZones[0],
    address: '',
    timeSlot: BUSINESS_INFO.timeSlots[0],
    paymentMethod: 'Transferencia / Mercado Pago',
    cashAmount: '',
    extraNotes: '',
  });
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const total = useMemo(
    () =>
      items.reduce((sum, item) => sum + item.product.price * item.quantity, 0) +
      (includeCheese ? GRATED_CHEESE_PRICE : 0),
    [items, includeCheese]
  );

  const whatsappText = useMemo(
    () => buildWhatsAppOrderText(items, form, includeCheese),
    [items, form, includeCheese]
  );
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(whatsappText), [whatsappText]);

  const parsedCash = useMemo(() => parseCashAmount(form.cashAmount), [form.cashAmount]);
  const cashChange = parsedCash !== null ? parsedCash - total : null;

  if (!isOpen) return null;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!form.customerName.trim()) {
      setErrorMsg('Ingresá tu nombre para agendar tu pedido.');
      return;
    }
    const phoneDigits = form.customerPhone.replace(/\D/g, '');
    if (!form.customerPhone.trim() || phoneDigits.length < 6) {
      setErrorMsg('Ingresá un número de teléfono válido para poder contactarte.');
      return;
    }
    if (form.mode === 'delivery' && !form.address.trim()) {
      setErrorMsg('Ingresá la dirección o manzana/casa para el envío.');
      return;
    }
    if (form.paymentMethod === 'Efectivo') {
      if (parsedCash === null) {
        setErrorMsg('Indicá con cuánto vas a pagar en efectivo así preparamos el vuelto.');
        return;
      }
      if (parsedCash < total) {
        setErrorMsg(
          `El monto ingresado es menor al total (${formatARS(total)}). Revisá con cuánto abonás.`
        );
        return;
      }
    }
    setErrorMsg('');
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido para WhatsApp"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FAF5EB] text-[#1A1F1B] h-full shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#18231C] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#C2492B] text-white">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-display text-lg font-bold leading-tight">
                Tu Pedido · Topa Caserita
              </h2>
              <p className="text-xs text-[#C0CBBF]">
                Listo para enviar por WhatsApp al {BUSINESS_INFO.whatsappDisplay}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#D2DCD1] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            aria-label="Cerrar carrito"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#EFE6D5] text-[#5A6E59] flex items-center justify-center mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="font-serif-display text-2xl font-bold text-[#1A1F1B]">
              Tu pedido está vacío
            </h3>
            <p className="mt-2 text-sm text-[#565C55] max-w-xs">
              Sumá sorrentinos, lasagna al vacío, tartas, humitas o armá tu domingo con el
              calculador de pastas.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-5 py-3 rounded-xl bg-[#C2492B] hover:bg-[#A63A1F] text-white text-sm font-bold cursor-pointer"
            >
              Explorar el menú casero
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendWhatsApp} noValidate className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Items List */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#5E655E] font-bold">
                    Platos seleccionados ({items.length})
                  </h3>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-semibold text-[#C2492B] hover:underline cursor-pointer"
                  >
                    Vaciar pedido
                  </button>
                </div>

                <div className="space-y-2.5">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="p-3.5 rounded-2xl bg-white border border-[#E5DCCB] shadow-2xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-[#1A1F1B] truncate">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-[#5A6E59] font-medium mt-0.5">
                            {item.prepOption}
                          </p>
                          {item.note && (
                            <p className="text-[11px] italic text-[#767D75] mt-0.5">
                              “{item.note}”
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="p-1.5 rounded-lg text-[#8B918A] hover:text-[#C2492B] hover:bg-[#C2492B]/10 cursor-pointer"
                          aria-label={`Quitar ${item.product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-[#F2EAE0] flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 bg-[#FAF5EB] rounded-xl p-1 border border-[#E4D8C4]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -item.product.step)}
                            className="w-7 h-7 rounded-lg bg-white hover:bg-[#EFE6D5] flex items-center justify-center text-[#1A1F1B] cursor-pointer"
                            aria-label="Restar"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono text-xs font-bold px-1.5 min-w-[60px] text-center">
                            {formatQty(item.quantity, item.product.unitType, item.product.unitLabel)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, item.product.step)}
                            className="w-7 h-7 rounded-lg bg-[#18231C] text-white flex items-center justify-center cursor-pointer"
                            aria-label="Sumar"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-bold text-[#1A1F1B]">
                          {formatARS(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fulfillment & Customer Form */}
              <div className="space-y-4 pt-2 border-t border-[#E5DCCB]">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#5E655E] font-bold">
                  Datos de entrega y horario
                </h3>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, mode: 'delivery' }))}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                      form.mode === 'delivery'
                        ? 'bg-[#18231C] text-white border-[#18231C]'
                        : 'bg-white text-[#414942] border-[#DFD5C3]'
                    }`}
                  >
                    <Truck className="w-4 h-4 shrink-0 text-[#F4CA55]" />
                    <div className="leading-tight">
                      <p className="text-xs font-bold">Delivery</p>
                      <p className="text-[10px] opacity-80">Sin cargo en zona</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, mode: 'retiro' }))}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                      form.mode === 'retiro'
                        ? 'bg-[#18231C] text-white border-[#18231C]'
                        : 'bg-white text-[#414942] border-[#DFD5C3]'
                    }`}
                  >
                    <Store className="w-4 h-4 shrink-0 text-[#F4CA55]" />
                    <div className="leading-tight">
                      <p className="text-xs font-bold">Retiro en local</p>
                      <p className="text-[10px] opacity-80">Lacroze 810, GB</p>
                    </div>
                  </button>
                </div>

                {/* Customer Name & Phone (both required) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#343B35] mb-1">
                      Tu nombre <span className="text-[#C2492B]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={form.customerName}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, customerName: e.target.value }));
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="Ej: Sofía Escalante"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C3] text-sm focus:outline-none focus:ring-2 focus:ring-[#C2492B]/30 focus:border-[#C2492B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#343B35] mb-1">
                      Tu teléfono / WhatsApp <span className="text-[#C2492B]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      autoComplete="tel"
                      value={form.customerPhone}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, customerPhone: e.target.value }));
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="Ej: 387 512-3456"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C3] text-sm focus:outline-none focus:ring-2 focus:ring-[#C2492B]/30 focus:border-[#C2492B]"
                    />
                  </div>
                </div>

                {/* Address if Delivery */}
                {form.mode === 'delivery' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-[#343B35] mb-1.5">
                        Barrio / Zona
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {BUSINESS_INFO.deliveryZones.map((zone) => (
                          <button
                            key={zone}
                            type="button"
                            onClick={() => setForm((f) => ({ ...f, neighborhood: zone }))}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                              form.neighborhood === zone
                                ? 'bg-[#C2492B] text-white border-[#C2492B]'
                                : 'bg-white text-[#414942] border-[#DFD5C3] hover:border-[#18231C]'
                            }`}
                          >
                            {zone}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#343B35] mb-1">
                        Calle, altura / manzana y casa *
                      </label>
                      <input
                        type="text"
                        value={form.address}
                        onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                        placeholder="Ej: Av. Lacroze 950 / Mz 42 Casa 8"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C3] text-sm focus:outline-none focus:ring-2 focus:ring-[#C2492B]/30 focus:border-[#C2492B]"
                      />
                    </div>
                  </div>
                )}

                {/* Time slot */}
                <div>
                  <label className="block text-xs font-bold text-[#343B35] mb-1">
                    Turno / Horario preferido
                  </label>
                  <select
                    value={form.timeSlot}
                    onChange={(e) => setForm((f) => ({ ...f, timeSlot: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C3] text-sm focus:outline-none focus:ring-2 focus:ring-[#C2492B]/30 focus:border-[#C2492B]"
                  >
                    {BUSINESS_INFO.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Payment */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-[#343B35] mb-1.5">
                      Medio de pago preferido
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {PAYMENT_OPTIONS.map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => {
                            setForm((f) => ({
                              ...f,
                              paymentMethod: method,
                              cashAmount: method === 'Efectivo' ? f.cashAmount : '',
                            }));
                            if (errorMsg) setErrorMsg('');
                          }}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-all text-center ${
                            form.paymentMethod === method
                              ? 'bg-[#18231C] text-white border-[#18231C]'
                              : 'bg-white text-[#414942] border-[#DFD5C3]'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cash amount & automatic change calculator */}
                  {form.paymentMethod === 'Efectivo' && (
                    <div className="p-3.5 rounded-xl bg-[#FBEAC3]/45 border border-[#E5B230]/55 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="cash-amount-input"
                          className="text-xs font-bold text-[#18231C]"
                        >
                          ¿Con cuánto vas a pagar? <span className="text-[#C2492B]">*</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setForm((f) => ({ ...f, cashAmount: String(Math.round(total)) }));
                            if (errorMsg) setErrorMsg('');
                          }}
                          className="text-[11px] font-bold text-[#C2492B] hover:underline cursor-pointer"
                        >
                          Pago justo ({formatARS(total)})
                        </button>
                      </div>

                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-mono font-bold text-[#5E655E]">
                          $
                        </span>
                        <input
                          id="cash-amount-input"
                          type="text"
                          inputMode="numeric"
                          required
                          value={form.cashAmount}
                          onChange={(e) => {
                            setForm((f) => ({ ...f, cashAmount: e.target.value }));
                            if (errorMsg) setErrorMsg('');
                          }}
                          placeholder={`Ej: ${Math.ceil(total / 10000) * 10000}`}
                          className="w-full pl-8 pr-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C3] text-sm font-mono font-semibold text-[#1A1F1B] focus:outline-none focus:ring-2 focus:ring-[#C2492B]/30 focus:border-[#C2492B]"
                        />
                      </div>

                      {cashChange !== null && (
                        <p
                          className={`text-xs font-semibold ${
                            cashChange >= 0 ? 'text-emerald-700' : 'text-[#C2492B]'
                          }`}
                        >
                          {cashChange > 0
                            ? `Vuelto a preparar: ${formatARS(cashChange)}`
                            : cashChange === 0
                              ? 'Pago justo — no necesitás vuelto.'
                              : `Faltan ${formatARS(Math.abs(cashChange))} para cubrir el total.`}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* 1-click Grated Cheese Upsell */}
                <button
                  type="button"
                  onClick={onToggleCheese}
                  className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    includeCheese
                      ? 'bg-[#18231C] text-white border-[#E5B230]'
                      : 'bg-white text-[#1A1F1B] border-[#DFD5C3] hover:border-[#18231C]'
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold">
                      🧀 ¿Sumamos 100 g de Queso Rallado Estacionado?
                    </p>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        includeCheese ? 'text-[#C6D1C4]' : 'text-[#5E655E]'
                      }`}
                    >
                      El toque final infaltable para tus pastas caseras
                    </p>
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-1 rounded-lg font-mono text-xs font-bold ${
                      includeCheese
                        ? 'bg-[#F4CA55] text-[#18231C]'
                        : 'bg-[#FAF5EB] text-[#C2492B] border border-[#E5DCCB]'
                    }`}
                  >
                    {includeCheese ? '✓ Sumado' : `+ ${formatARS(GRATED_CHEESE_PRICE)}`}
                  </span>
                </button>

                {/* Extra Notes */}
                <div>
                  <label className="block text-xs font-bold text-[#343B35] mb-1">
                    Aclaración general (opcional)
                  </label>
                  <input
                    type="text"
                    value={form.extraNotes}
                    onChange={(e) => setForm((f) => ({ ...f, extraNotes: e.target.value }))}
                    placeholder="Ej: Tocar timbre de arriba / reservar para las 13 hs"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C3] text-sm focus:outline-none focus:ring-2 focus:ring-[#C2492B]/30 focus:border-[#C2492B]"
                  />
                </div>

                {/* Collapsible WhatsApp Ticket Preview */}
                <div className="rounded-2xl border border-[#DFD5C3] bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setShowPreview((v) => !v)}
                    className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-[#18231C] hover:bg-[#FAF5EB] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-[#16A34A]" />
                      Ver vista previa del mensaje que recibe Topa Caserita
                    </span>
                    {showPreview ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                  {showPreview && (
                    <div className="px-4 pb-4 pt-1 border-t border-[#F0E8DA]">
                      <pre className="whitespace-pre-wrap font-sans text-xs text-[#2B322C] bg-[#E7F8EC] border border-[#BEE8CA] rounded-xl p-3.5 leading-relaxed max-h-56 overflow-y-auto">
                        {whatsappText}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sticky Checkout Footer */}
            <div className="p-4 sm:p-5 bg-white border-t border-[#E5DCCB] shrink-0 space-y-3">
              {errorMsg && (
                <p className="text-xs font-semibold text-[#C2492B] bg-[#C2492B]/10 px-3 py-2 rounded-lg">
                  {errorMsg}
                </p>
              )}

              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#5E655E]">Total estimado</p>
                  <p className="text-[11px] text-[#7D847C]">
                    Confirmamos stock y total por WhatsApp
                  </p>
                </div>
                <p className="font-mono text-2xl font-bold text-[#1A1F1B]">{formatARS(total)}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#16A34A]/25 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Enviar pedido por WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-3.5 rounded-xl bg-[#FAF5EB] hover:bg-[#EFE6D5] border border-[#DFD5C3] text-[#1A1F1B] transition-colors cursor-pointer"
                  title="Copiar texto del pedido"
                  aria-label="Copiar texto del pedido"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
