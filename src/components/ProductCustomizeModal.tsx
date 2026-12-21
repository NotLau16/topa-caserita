import React, { useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { formatARS, formatQty } from '../data/catalog';
import type { Product } from '../types';

interface ProductCustomizeModalProps {
  product: Product | null;
  initialQty?: number;
  onClose: () => void;
  onConfirm: (product: Product, qty: number, prepOption: string, note: string) => void;
}

export const ProductCustomizeModal: React.FC<ProductCustomizeModalProps> = ({
  product,
  initialQty,
  onClose,
  onConfirm,
}) => {
  const [qty, setQty] = useState(() => initialQty ?? product?.defaultQty ?? 1);
  const [prepOption, setPrepOption] = useState(
    () => product?.prepOptions[0] || 'Opción clásica'
  );
  const [note, setNote] = useState('');

  if (!product) return null;

  const decrease = () => {
    setQty((prev) => Math.max(product.minQty, Number((prev - product.step).toFixed(2))));
  };

  const increase = () => {
    setQty((prev) => Number((prev + product.step).toFixed(2)));
  };

  const total = product.price * qty;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Personalizar ${product.name}`}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#FAF5EB] text-[#1A1F1B] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top photo header */}
        <div className="relative h-44 bg-[#18231C] shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#18231C] via-[#18231C]/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3.5 left-5 right-5 text-white">
            <h3 className="font-serif-display text-2xl font-bold leading-tight">{product.name}</h3>
            <p className="text-xs text-[#D5DCD4] mt-0.5">{product.subtitle}</p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Quantity */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-sm font-bold text-[#1A1F1B]">¿Cuántos querés llevar?</label>
              <span className="font-mono text-xs text-[#5E655E]">
                {formatARS(product.price)} / {product.unitLabel}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-[#E2D8C5]">
              <button
                type="button"
                onClick={decrease}
                className="w-10 h-10 rounded-xl bg-[#FAF5EB] hover:bg-[#EFE6D5] border border-[#DFD5C3] flex items-center justify-center text-[#1A1F1B] cursor-pointer"
                aria-label="Restar cantidad"
              >
                <Minus className="w-4 h-4" />
              </button>
              <div className="text-center">
                <p className="font-mono text-lg font-bold text-[#1A1F1B]">
                  {formatQty(qty, product.unitType, product.unitLabel)}
                </p>
                <p className="text-[11px] text-[#737A72]">Hecho con amor en Lacroze 810</p>
              </div>
              <button
                type="button"
                onClick={increase}
                className="w-10 h-10 rounded-xl bg-[#18231C] hover:bg-[#26362B] text-white flex items-center justify-center cursor-pointer"
                aria-label="Sumar cantidad"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {product.quickQuantities && (
              <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                {product.quickQuantities.map((qVal) => (
                  <button
                    key={qVal}
                    type="button"
                    onClick={() => setQty(qVal)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer border transition-colors ${
                      qty === qVal
                        ? 'bg-[#C2492B] text-white border-[#C2492B]'
                        : 'bg-white text-[#414942] border-[#DFD5C3] hover:border-[#18231C]'
                    }`}
                  >
                    {product.unitType === 'box' ? `${qVal * 12} un.` : `× ${qVal}`}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Kitchen Prep Options */}
          <div>
            <label className="block text-sm font-bold text-[#1A1F1B] mb-2.5">
              Elegí variedad o presentación
            </label>
            <div className="space-y-2">
              {product.prepOptions.map((opt) => {
                const selected = prepOption === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPrepOption(opt)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#18231C] text-white border-[#18231C]'
                        : 'bg-white text-[#343B35] border-[#E2D8C5] hover:border-[#5A6E59]'
                    }`}
                  >
                    <span>{opt}</span>
                    {selected && <Check className="w-4 h-4 text-[#F4CA55] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Note */}
          <div>
            <label htmlFor="dish-note" className="block text-sm font-bold text-[#1A1F1B] mb-1.5">
              Aclaración opcional para nuestra cocina
            </label>
            <input
              id="dish-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder='Ej: "Mitad dulce y mitad salada", "Sin aceitunas", "Para freezar"...'
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD5C3] text-sm text-[#1A1F1B] placeholder:text-[#888C85] focus:outline-none focus:ring-2 focus:ring-[#C2492B]/30 focus:border-[#C2492B]"
            />
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 sm:p-5 bg-white border-t border-[#E5DCCB] shrink-0">
          <button
            type="button"
            onClick={() => {
              onConfirm(product, qty, prepOption, note);
              onClose();
            }}
            className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#C2492B] hover:bg-[#A63A1F] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#C2492B]/25 transition-all cursor-pointer"
          >
            <span>Agregar a mi pedido</span>
            <span className="font-mono">{formatARS(total)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
