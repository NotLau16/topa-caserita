import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Reveal } from './Reveal';

const FAQ_ITEMS = [
  {
    q: '¿El envío en Grand Bourg tiene costo?',
    a: 'No, el envío es sin cargo en Grand Bourg y alrededores durante ambos turnos (10–14 hs y 18–22 hs). Si estás en otro barrio, consultanos por WhatsApp.',
  },
  {
    q: '¿Cómo se cocinan las pastas congeladas?',
    a: 'Van directo del freezer al agua hirviendo con sal, sin descongelar. En unos 6 a 8 minutos suben a la superficie listas para servir.',
  },
  {
    q: '¿Cuánto duran las comidas envasadas al vacío?',
    a: 'Las lasagnas, empanadas y fatay sellados al vacío conservan toda la frescura y el sabor en el freezer; solo los llevás al horno de 10 a 20 minutos.',
  },
  {
    q: '¿Cuándo hay humitas en chala?',
    a: 'Las preparamos por temporada con choclo fresco. Podés elegirlas dulces, saladas o mixtas — escribinos por WhatsApp para confirmar disponibilidad del día.',
  },
  {
    q: '¿Qué medios de pago aceptan y cómo reservo?',
    a: 'Aceptamos efectivo, transferencia / Mercado Pago, débito y pagos NFC. Podés encargar o reservar tu domingo de pastas (10–14 hs) directo por WhatsApp.',
  },
];

export const FaqSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section
      id="preguntas"
      className="py-12 sm:py-16 bg-[#F3ECDD] border-t border-[#E4D9C5]"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="up">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#5A6E59] font-bold">
              <HelpCircle className="w-3.5 h-3.5 text-[#C2492B]" />
              Dudas rápidas
            </span>
            <h2 className="mt-1.5 font-serif-display text-2xl sm:text-3xl font-bold text-[#1A1F1B]">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="rounded-2xl bg-[#FAF5EB] border border-[#E4DAC8] divide-y divide-[#E6DDCB] overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/60 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-semibold text-[#1A1F1B]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5A6E59] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C2492B]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="animate-soft-fade px-5 pb-4 text-xs sm:text-sm text-[#545B54] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
