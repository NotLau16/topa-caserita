import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

const WARM_PARTICLES = [
  { left: '12%', bottom: '18%', dur: '11s', delay: '0s', size: 3 },
  { left: '28%', bottom: '12%', dur: '13s', delay: '2.2s', size: 2.5 },
  { left: '49%', bottom: '20%', dur: '10s', delay: '1.1s', size: 3 },
  { left: '68%', bottom: '14%', dur: '12s', delay: '3.1s', size: 2.5 },
  { left: '84%', bottom: '22%', dur: '9.5s', delay: '0.7s', size: 3 },
];

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#18231C] text-white overflow-hidden">
      {/* Background Editorial Pasta Photo */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-pastas.jpg"
          alt="Sorrentinos artesanales caseros de Topa Caserita sobre tabla de madera con salsa bolognesa y albahaca"
          className="hero-bg-motion w-full h-full object-cover object-center opacity-55 sm:opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121B15] via-[#121B15]/86 to-[#121B15]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121B15] via-transparent to-[#121B15]/35" />
      </div>

      {/* Subtle warm golden ambient flour/steam particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {WARM_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="warm-spark absolute rounded-full bg-[#F4CA55]"
            style={
              {
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--dur': p.dur,
                '--delay': p.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          {/* Headline */}
          <Reveal variant="up" delay={140}>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] tracking-tight text-white">
              Pastas caseras, lasagna y{' '}
              <span className="relative inline-block italic text-[#F4CA55]">
                delicias que salvan
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 16"
                  fill="none"
                  className="pointer-events-none absolute -bottom-2 left-0 w-full h-3 sm:h-3.5"
                  preserveAspectRatio="none"
                >
                  <path
                    className="motion-brush-path"
                    d="M3 10.5 C78 3.5, 205 2.5, 297 11"
                    stroke="#C2492B"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              tu mesa.
            </h1>
          </Reveal>

          <Reveal variant="up" delay={240}>
            <p className="mt-5 text-base sm:text-lg text-[#DCE2DA] leading-relaxed max-w-xl">
              <strong className="text-white">Hecho con amor para vos</strong> en nuestra cocina de{' '}
              <strong className="text-white">Lacroze 810, Grand Bourg</strong>. Elegí sorrentinos
              rellenos, lasagnas al vacío, tartas, pizzas, empanadas o humitas y mandá tu pedido
              listo por WhatsApp con{' '}
              <strong className="text-[#F4CA55]">envío sin cargo en la zona</strong>.
            </p>
          </Reveal>

          {/* Primary CTAs */}
          <Reveal variant="up" delay={340}>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="motion-cta-sheen inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#C2492B] hover:bg-[#D65434] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#C2492B]/30 transition-all hover:-translate-y-0.5"
              >
                <span>Armar mi pedido ahora</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#combos-freezer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/16 text-[#F5EFE4] font-semibold text-sm sm:text-base border border-white/20 transition-all hover:-translate-y-0.5"
              >
                <span>Combos y Freezer</span>
              </a>
              <a
                href="#que-comemos"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#243429]/90 hover:bg-[#2F4435] text-white font-semibold text-sm sm:text-base border border-[#F4CA55]/45 hover:border-[#F4CA55] shadow-md transition-all hover:-translate-y-0.5"
              >
                <span>¿Qué comemos hoy?</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Subtle animated scroll cue on desktop */}
      <a
        href="#menu"
        aria-label="Deslizar al menú"
        className="hidden lg:flex absolute bottom-6 right-8 flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#DCE2DA]/70 hover:text-[#F4CA55] transition-colors"
      >
        <span>Menú</span>
        <span className="w-[1.5px] h-9 bg-white/18 rounded-full overflow-hidden block relative">
          <span className="motion-scroll-line block w-full h-5 bg-[#F4CA55] rounded-full" />
        </span>
      </a>
    </section>
  );
};
