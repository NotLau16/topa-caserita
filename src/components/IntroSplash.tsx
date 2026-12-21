import React, { useEffect, useRef, useState } from 'react';
import { TopaCaseritaSeal } from './TopaCaseritaSeal';

type Phase = 'enter' | 'fly' | 'done';

type FlyDelta = {
  x: number;
  y: number;
  scale: number;
};

export const IntroSplash: React.FC = () => {
  const [phase, setPhase] = useState<Phase>('enter');
  const [flyDelta, setFlyDelta] = useState<FlyDelta>({ x: 0, y: 0, scale: 1 });
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const startFlight = () => {
      if (!reducedMotion && logoWrapRef.current) {
        const navLogo = document.querySelector<HTMLElement>('[data-topa-nav-logo="true"]');
        if (navLogo) {
          const from = logoWrapRef.current.getBoundingClientRect();
          const to = navLogo.getBoundingClientRect();
          if (from.width > 0 && to.width > 0) {
            const dx = to.left + to.width / 2 - (from.left + from.width / 2);
            const dy = to.top + to.height / 2 - (from.top + from.height / 2);
            const scale = to.width / from.width;
            setFlyDelta({ x: dx, y: dy, scale });
          }
        }
      }
      setPhase('fly');
    };

    const finish = () => {
      document.body.style.overflow = prevOverflow;
      setPhase('done');
    };

    const flyDelay = reducedMotion ? 550 : 2100;
    const endDelay = reducedMotion ? 900 : 2850;

    const t1 = window.setTimeout(startFlight, flyDelay);
    const t2 = window.setTimeout(finish, endDelay);
    timersRef.current = [t1, t2];

    const accelerate = () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      startFlight();
      const quickEnd = window.setTimeout(finish, 400);
      timersRef.current = [quickEnd];
    };

    window.addEventListener('pointerdown', accelerate, { once: true });
    window.addEventListener('keydown', accelerate, { once: true });

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('pointerdown', accelerate);
      window.removeEventListener('keydown', accelerate);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === 'done') return null;

  const isFlying = phase === 'fly';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center touch-none select-none"
    >
      {/* Fondo verde salvia profundo con calidez dorada */}
      <div
        className="absolute inset-0 bg-[#18231C] transition-opacity duration-500 ease-in-out"
        style={{
          opacity: isFlying ? 0 : 1,
          backgroundImage:
            'radial-gradient(circle at 50% 42%, rgba(229, 178, 48, 0.16) 0%, rgba(90, 110, 89, 0.14) 38%, rgba(24, 35, 28, 0) 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 pb-[6vh] text-center">
        {/* Logo circular que vuela hasta la barra superior */}
        <div
          ref={logoWrapRef}
          className="will-change-transform"
          style={{
            transform: isFlying
              ? `translate3d(${flyDelta.x}px, ${flyDelta.y}px, 0) scale(${flyDelta.scale})`
              : 'translate3d(0, 0, 0) scale(1)',
            transition: isFlying
              ? 'transform 0.72s cubic-bezier(0.65, 0, 0.35, 1)'
              : undefined,
          }}
        >
          <div className="topa-intro-logo rounded-full p-1.5 bg-[#121B15] shadow-2xl shadow-black/60 ring-4 ring-[#F4CA55]/30">
            <TopaCaseritaSeal size={112} className="w-24 h-24 sm:w-28 sm:h-28" />
          </div>
        </div>

        <div
          className="mt-6 flex flex-col items-center transition-all duration-300 ease-in"
          style={{
            opacity: isFlying ? 0 : 1,
            transform: isFlying ? 'translateY(8px)' : 'translateY(0)',
          }}
        >
          <p className="topa-intro-wipe font-serif-display italic text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Topa Caserita
          </p>
          <p className="topa-intro-text mt-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#F4CA55]">
            Pastas y Algo Más · Grand Bourg
          </p>
          <div className="mt-4 h-[3.5px] w-28 overflow-hidden rounded-full bg-white/15">
            <div className="topa-intro-bar h-full w-full rounded-full bg-gradient-to-r from-[#E5B230] via-[#F4CA55] to-[#C2492B]" />
          </div>
        </div>
      </div>
    </div>
  );
};
