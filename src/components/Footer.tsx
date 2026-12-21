import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { TopaCaseritaSeal } from './TopaCaseritaSeal';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#18231C] text-[#D8DFD7] border-t border-white/10">
      <div className="h-[3px] w-full awning-stripe opacity-85" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand & Address */}
          <div className="flex items-center gap-3">
            <TopaCaseritaSeal size={36} />
            <div className="leading-tight">
              <p className="font-serif-display italic text-base font-bold text-white">
                Topa Caserita
              </p>
              <p className="text-[11px] text-[#95A394]">
                {BUSINESS_INFO.addressShort} · {BUSINESS_INFO.city}
              </p>
            </div>
          </div>

          {/* Contact Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#22C55E]" />
              <span className="font-mono">{BUSINESS_INFO.whatsappDisplay}</span>
            </a>
            <a
              href={`tel:+${BUSINESS_INFO.secondaryWhatsapp}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F4CA55]" />
              <span className="font-mono">{BUSINESS_INFO.secondaryPhone}</span>
            </a>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <svg
                className="w-3.5 h-3.5 text-[#F4CA55]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>{BUSINESS_INFO.instagramHandle}</span>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-[11px] text-[#95A394] text-center md:text-right">
            © {CURRENT_YEAR} Topa Caserita · Precios ilustrativos
          </p>
        </div>
      </div>
    </footer>
  );
};
