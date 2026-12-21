import React, { useEffect, useState } from 'react';
import { MapPin, Menu, ShoppingBag, Truck, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { formatARS } from '../data/catalog';
import { getStoreStatus } from '../utils/storeHours';
import { TopaCaseritaSeal } from './TopaCaseritaSeal';

interface NavbarProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  justAdded: boolean;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menú Casero' },
  { href: '#combos-freezer', label: 'Combos y Freezer' },
  { href: '#que-comemos', label: '¿Qué comemos?' },
  { href: '#local', label: 'Local y Horarios' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
  justAdded,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState(() => getStoreStatus());
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setStatus(getStoreStatus()), 60_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Top live status & free delivery strip */}
      <div className="bg-[#121A14] text-[#F5EFE4] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-3 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                status.isOpen
                  ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] animate-pulse'
                  : 'bg-[#E5B230] shadow-[0_0_6px_rgba(229,178,48,0.65)]'
              }`}
              aria-hidden="true"
            />
            <p className="truncate font-medium tracking-wide text-[#E4DFD4]">
              <span
                className={
                  status.isOpen ? 'text-emerald-300 font-semibold' : 'text-[#F4CA55] font-semibold'
                }
              >
                {status.label}
              </span>
              <span className="mx-1.5 text-white/35">·</span>
              <span>{status.detail}</span>
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[#F4CA55] font-semibold">
              <Truck className="w-3.5 h-3.5" />
              <span>Envíos sin cargo en Grand Bourg</span>
            </span>
            <a
              href="#local"
              className="hidden md:inline-flex items-center gap-1.5 text-[#D8D3C8] hover:text-white transition-colors font-medium"
            >
              <MapPin className="w-3.5 h-3.5 text-[#F4CA55]" />
              <span>Av. Federico Lacroze 810 · Salta</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle signature yellow-and-cream awning accent strip (from the real Lacroze 810 storefront) */}
      <div className="h-[3px] w-full awning-stripe opacity-90" aria-hidden="true" />

      {/* Main Navigation Bar */}
      <div className="relative bg-[#18231C]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div data-topa-nav-logo="true" className="shrink-0">
              <TopaCaseritaSeal
                size={46}
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="leading-tight">
              <span className="font-serif-display italic text-white font-bold text-lg sm:text-xl tracking-tight block">
                Topa Caserita
              </span>
              <p className="text-[11px] text-[#C6D1C4] tracking-wide">
                Pastas y Algo Más · Grand Bourg
              </p>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap text-[#DCE2DA] hover:text-white hover:bg-white/8 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className={`relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl font-semibold text-sm whitespace-nowrap transition-all cursor-pointer ${
                cartCount > 0
                  ? 'bg-[#C2492B] hover:bg-[#D65434] text-white shadow-lg shadow-[#C2492B]/25'
                  : 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
              } ${justAdded ? 'scale-105 ring-2 ring-[#F4CA55]' : ''}`}
              aria-label="Abrir mi pedido"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">
                {cartCount > 0 ? formatARS(cartTotal) : 'Mi Pedido'}
              </span>
              <span
                className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-xs font-mono font-bold ${
                  cartCount > 0 ? 'bg-white text-[#C2492B]' : 'bg-white/15 text-white'
                }`}
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2.5 rounded-xl text-[#E5E9E3] hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Abrir menú"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#1B2820] px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#E5E9E3] hover:bg-white/5"
              >
                <span>{link.label}</span>
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10 text-xs text-[#B5C1B3] flex items-center justify-between gap-2 px-2">
              <span>{BUSINESS_INFO.addressShort}</span>
              <span className="font-mono text-[#F4CA55]">{BUSINESS_INFO.whatsappDisplay}</span>
            </div>
          </div>
        )}

        {/* Scroll progress bar */}
        <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#E5B230] via-[#F4CA55] to-[#C2492B] transition-[width] duration-75 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>
    </header>
  );
};
