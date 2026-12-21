import React from 'react';
import {
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Store,
  Truck,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { Reveal } from './Reveal';

export const LocationSection: React.FC = () => {
  return (
    <section
      id="local"
      className="py-14 sm:py-20 bg-[#FAF5EB] border-t border-[#E6DDCB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="up">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#C2492B] font-bold">
              <MapPin className="w-4 h-4" />
              Nuestro Local en Grand Bourg
            </span>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#1A1F1B]">
              Vení a conocernos en Lacroze 810 o pedí sin cargo
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#565C55]">
              Después de <strong className="text-[#1A1F1B]">6 años amasando en Grand Bourg</strong>,
              abrimos las puertas de nuestro primer local a la calle para que retires tus pastas
              frescas, lasagnas y tartas — o te las llevamos a casa.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Left: Address, Phones & Real Schedule */}
          <Reveal variant="left" className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl bg-white border border-[#E4DAC8] p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#5A6E59]/12 text-[#3F533E] mb-2">
                    <Truck className="w-3.5 h-3.5" />
                    Envíos sin cargo en la zona
                  </span>
                  <h3 className="font-serif-display text-2xl font-bold text-[#1A1F1B]">
                    {BUSINESS_INFO.address}
                  </h3>
                  <p className="text-sm text-[#565C55] mt-1">
                    <strong className="text-[#1A1F1B]">{BUSINESS_INFO.addressLandmark}</strong> ·{' '}
                    {BUSINESS_INFO.city} ({BUSINESS_INFO.postalCode})
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-[#FAF5EB] border border-[#E5DCCB] text-[#5A6E59] shrink-0">
                  <Store className="w-6 h-6" />
                </div>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-[#FAF5EB] border border-[#EAE0CE] flex items-center gap-2.5 text-xs text-[#414942]">
                <CreditCard className="w-4 h-4 text-[#C2492B] shrink-0" />
                <span>
                  <strong className="text-[#1A1F1B]">Medios de pago:</strong>{' '}
                  {BUSINESS_INFO.paymentMethodsLabel}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent('Hola Topa Caserita! Quiero hacer una consulta sobre las pastas y comidas de hoy.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
                </a>
                <a
                  href={`tel:+${BUSINESS_INFO.secondaryWhatsapp}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FBEAC3] hover:bg-[#F5DEAA] text-[#18231C] text-sm font-bold border border-[#E5B230]/50 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C2492B]" />
                  <span>{BUSINESS_INFO.secondaryPhone}</span>
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#18231C] hover:bg-[#25362B] text-white text-sm font-semibold transition-colors"
                >
                  <svg
                    className="w-4 h-4"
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
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF5EB] hover:bg-[#EFE6D5] border border-[#DFD5C3] text-[#1A1F1B] text-sm font-semibold transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#C2492B]" />
                  <span>Cómo llegar</span>
                </a>
              </div>
            </div>

            {/* Real Weekly Schedule */}
            <div className="rounded-2xl bg-white border border-[#E4DAC8] p-6 shadow-sm">
              <h3 className="font-serif-display text-xl font-bold text-[#1A1F1B] flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-[#C2492B]" />
                Horarios de Atención y Envíos
              </h3>

              <div className="divide-y divide-[#F1E8D7]">
                {BUSINESS_INFO.weeklyHours.map((row) => (
                  <div
                    key={row.day}
                    className="py-2.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="font-semibold text-[#1A1F1B]">{row.day}</span>
                    <span
                      className={`font-mono text-xs sm:text-sm text-right ${
                        row.open ? 'text-[#2C332D]' : 'text-[#888C85]'
                      }`}
                    >
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3.5 rounded-xl bg-[#FAF5EB] text-[#4E554D] border border-[#E5DCCB]">
                <p className="text-xs leading-relaxed">
                  <strong className="text-[#1A1F1B]">Consultas y reservas:</strong>{' '}
                  {BUSINESS_INFO.scheduleNote}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Interactive Map + 3 Local Pillars */}
          <Reveal variant="right" delay={120} className="lg:col-span-6 flex flex-col gap-5">
            <div className="relative z-0 isolate rounded-2xl overflow-hidden border border-[#DFD5C3] shadow-md bg-[#EAE2D3] flex-1 min-h-[320px] flex flex-col">
              <iframe
                title="Mapa Topa Caserita — Lacroze 810, Grand Bourg, Salta"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full min-h-[320px] border-0 relative z-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-2xl bg-[#18231C] text-white p-6 border border-white/10">
              <p className="text-xs font-mono uppercase tracking-widest text-[#F4CA55] mb-3">
                Por qué nos eligen en Grand Bourg
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {BUSINESS_INFO.storeHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-xl bg-white/[0.05] border border-white/10"
                  >
                    <p className="text-xs font-bold text-[#F4CA55] leading-snug">{item.label}</p>
                    <p className="text-[11px] text-[#C6D1C4] mt-1 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
