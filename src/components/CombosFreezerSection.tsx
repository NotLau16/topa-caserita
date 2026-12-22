import React from 'react';
import { Check, Plus, Sparkles } from 'lucide-react';
import { formatARS, PRODUCTS } from '../data/catalog';
import type { Product } from '../types';
import { Reveal } from './Reveal';

interface CombosFreezerSectionProps {
  onAddCombo: (product: Product) => void;
  addedIds: Record<string, boolean>;
}

export const CombosFreezerSection: React.FC<CombosFreezerSectionProps> = ({
  onAddCombo,
  addedIds,
}) => {
  const combos = PRODUCTS.filter((p) => p.category === 'combos');

  return (
    <section
      id="combos-freezer"
      className="py-14 sm:py-20 bg-[#18231C] text-white relative overflow-hidden"
    >
      {/* Subtle gliding artisanal golden wave divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-3 overflow-hidden opacity-45"
      >
        <div className="motion-wave-track h-full">
          {[0, 1].map((dup) => (
            <svg
              key={dup}
              viewBox="0 0 1200 16"
              preserveAspectRatio="none"
              className="w-1/2 h-full shrink-0"
              fill="none"
            >
              <path
                d="M0 8 Q 75 1, 150 8 T 300 8 T 450 8 T 600 8 T 750 8 T 900 8 T 1050 8 T 1200 8"
                stroke="#F4CA55"
                strokeWidth="1.6"
              />
            </svg>
          ))}
        </div>
      </div>

      {/* Subtle breathing warm radial glow */}
      <div
        className="motion-ambient-orb pointer-events-none absolute -top-32 right-0 w-[420px] h-[420px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, #F4CA55 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="up">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#F4CA55] font-bold">
              <Sparkles className="w-4 h-4" />
              Combos & Stock de Freezer
            </span>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Delicias que salvan tu semana,{' '}
              <span className="italic text-[#F4CA55]">frescas o al vacío</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#CCD4CA] leading-relaxed">
              Armamos combos pensados para el clásico domingo de pastas en familia o para dejar el
              freezer lleno con comida casera de verdad.
            </p>
          </div>
        </Reveal>

        {/* Featured Combos Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {combos.map((combo, idx) => {
            const isAdded = !!addedIds[combo.id];
            return (
              <Reveal key={combo.id} variant="up" delay={idx * 90} className="h-full">
                <article className="h-full flex flex-col rounded-2xl bg-[#202E25] border border-white/12 overflow-hidden shadow-xl">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={combo.image}
                      alt={combo.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#202E25] via-[#202E25]/35 to-transparent" />
                    {combo.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F4CA55] text-[#18231C] shadow-sm">
                        {combo.badge}
                      </span>
                    )}
                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-[#121A14]/90 border border-[#F4CA55]/35 font-mono text-sm font-bold text-[#F4CA55]">
                      {formatARS(combo.price)}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif-display text-xl font-bold text-white leading-snug">
                        {combo.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#F4CA55] font-medium">{combo.subtitle}</p>

                      {combo.packIncludes && (
                        <ul className="mt-4 space-y-1.5">
                          {combo.packIncludes.map((line) => (
                            <li
                              key={line}
                              className="text-xs sm:text-[13px] text-[#DCE2DA] flex items-start gap-2"
                            >
                              <Check className="w-3.5 h-3.5 text-[#F4CA55] shrink-0 mt-0.5" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddCombo(combo)}
                      className={`mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-500 text-white'
                          : 'bg-[#C2492B] hover:bg-[#D65434] text-white shadow-lg shadow-black/25'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>¡Combo sumado al pedido!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>Sumar combo · {formatARS(combo.price)}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
