import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { CATEGORIES, formatARS, PRODUCTS } from '../data/catalog';
import type { CategoryId, Product } from '../types';
import { Reveal } from './Reveal';

interface CatalogSectionProps {
  activeCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  onAddProduct: (product: Product, qty: number, prepOption: string) => void;
  onOpenCustomize: (product: Product, initialQty?: number) => void;
  addedIds: Record<string, boolean>;
}

const SECTION_META: Record<
  Exclude<CategoryId, 'todos' | 'combos'>,
  { description: string; image: string; badge?: string }
> = {
  pastas: {
    description: 'Sorrentinos artesanales, tallarines al huevo y ñoquis de papa.',
    image: '/images/hero-pastas.jpg',
  },
  'lasagna-salsas': {
    description: 'Lasagna gratinada al vacío y salsas caseras en pote de 500 ml.',
    image: '/images/lasagna-casera.jpg',
  },
  tartas: {
    description: 'Versión fit y proteica, vegetariana y clásica de jamón y queso.',
    image: '/images/tartas-caseras.jpg',
  },
  freezer: {
    description: 'Pizzas pre-horneadas, empanadas y fatay sellados al vacío.',
    image: '/images/freezer-pizzas-empanadas.jpg',
  },
  humitas: {
    description: 'Receta tradicional salteña en chala · Dulces, saladas o mixtas.',
    image: '/images/humitas-chala.jpg',
    badge: 'Temporada',
  },
};

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  onAddProduct,
  onOpenCustomize,
  addedIds,
}) => {
  const [search, setSearch] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const realCategories = useMemo(
    () =>
      CATEGORIES.filter(
        (c): c is { id: Exclude<CategoryId, 'todos' | 'combos'>; label: string; shortLabel: string } =>
          c.id !== 'todos' && c.id !== 'combos'
      ),
    []
  );

  const normalizedQuery = search.trim().toLowerCase();

  const toggleSection = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const searchMatches = useMemo(() => {
    if (!normalizedQuery) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.subtitle.toLowerCase().includes(normalizedQuery) ||
        p.description.toLowerCase().includes(normalizedQuery) ||
        (p.packIncludes && p.packIncludes.some((item) => item.toLowerCase().includes(normalizedQuery)))
    );
  }, [normalizedQuery]);

  const renderProductCard = (product: Product) => {
    const qty = product.defaultQty;
    const lineTotal = product.price * qty;
    const isAdded = !!addedIds[product.id];

    return (
      <article
        key={product.id}
        className="group h-full flex flex-col rounded-2xl bg-white border border-[#E6DDCB] overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-[#18231C]/10"
      >
        {/* Image Header */}
        <div className="relative h-48 overflow-hidden bg-[#18231C]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121B15]/75 via-transparent to-transparent" />

          {/* Top badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.badge && (
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm border ${
                  product.isSeasonal
                    ? 'bg-[#F4CA55] text-[#18231C] border-[#E5B230]'
                    : 'bg-[#18231C]/90 text-white border-white/15'
                }`}
              >
                {product.badge}
              </span>
            )}
          </div>

          {/* Price Stamp */}
          <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-[#FAF5EB]/95 backdrop-blur-sm border border-[#E2D8C5] shadow-md">
            <span className="font-mono font-bold text-sm text-[#1A1F1B]">
              {formatARS(product.price)}
            </span>
            <span className="text-[11px] text-[#5F665E] ml-1">/ {product.unitLabel}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-serif-display text-xl font-bold text-[#1A1F1B] leading-snug">
              {product.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#5A6E59]">{product.subtitle}</p>
            <p className="mt-2.5 text-sm text-[#545B54] leading-relaxed">{product.description}</p>

            {product.packIncludes && (
              <ul className="mt-3 space-y-1 bg-[#FAF5EB] rounded-xl p-3 border border-[#EAE0CE]">
                {product.packIncludes.map((item) => (
                  <li key={item} className="text-xs text-[#343B35] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C2492B] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Controls */}
          <div className="mt-5 pt-4 border-t border-[#EFE7D8] space-y-3">
            <button
              type="button"
              onClick={() => onOpenCustomize(product, qty)}
              className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FAF5EB] hover:bg-[#F2E9D7] border border-[#E5DCCB] text-left transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#6E756D]">
                  Opción seleccionada
                </p>
                <p className="text-xs font-semibold text-[#1A1F1B] truncate">
                  {product.prepOptions[0]}
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold text-[#C2492B]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Elegir
              </span>
            </button>

            <button
              type="button"
              onClick={() => onAddProduct(product, qty, product.prepOptions[0])}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                isAdded
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-[#C2492B] hover:bg-[#A63A1F] text-white shadow-md shadow-[#C2492B]/20'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>¡Sumado al pedido!</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Agregar al pedido</span>
                  </>
                )}
              </span>
              <span className="font-mono text-sm">{formatARS(lineTotal)}</span>
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="menu" className="py-14 sm:py-20 bg-[#FAF5EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal variant="up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#5A6E59] font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#C2492B]" />
                Menú Casero
              </span>
              <h2 className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-bold text-[#1A1F1B]">
                Elegí tus pastas, salsas y delicias del día
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#565C55] max-w-2xl">
                Tocá cada sección para desplegar sus platos, elegir cantidad o presentación y
                enviar tu pedido por WhatsApp.
              </p>
            </div>

            {/* Search box */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#737A72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar sorrentinos, lasagna, tarta, humita..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-[#DFD5C3] text-sm text-[#1A1F1B] placeholder:text-[#888C85] focus:outline-none focus:ring-2 focus:ring-[#C2492B]/30 focus:border-[#C2492B]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737A72] hover:text-[#1A1F1B] cursor-pointer"
                  aria-label="Limpiar búsqueda"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* When searching, show matching dishes immediately */}
        {normalizedQuery ? (
          searchMatches.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E5DCCB] p-12 text-center">
              <p className="font-serif-display text-xl font-bold text-[#1A1F1B]">
                No encontramos platos con “{search}”
              </p>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#18231C] text-white text-sm font-semibold cursor-pointer"
              >
                Volver a las secciones
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#5A6E59] font-bold">
                {searchMatches.length}{' '}
                {searchMatches.length === 1 ? 'resultado' : 'resultados'} para “{search}”
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {searchMatches.map(renderProductCard)}
              </div>
            </div>
          )
        ) : (
          /* Large Collapsible Category Sections (collapsed by default) */
          <div className="space-y-4">
            {realCategories.map((cat) => {
              const items = PRODUCTS.filter((p) => p.category === cat.id);
              const meta = SECTION_META[cat.id];
              const isOpen = !!expandedIds[cat.id];

              return (
                <div
                  key={cat.id}
                  className={`rounded-3xl border transition-all overflow-hidden ${
                    isOpen
                      ? 'bg-[#F5EEE0]/75 border-[#18231C]/25 shadow-md'
                      : 'bg-white border-[#E4DAC8] hover:border-[#5A6E59]/70 hover:shadow-md'
                  }`}
                >
                  {/* Large Clickable Section Header */}
                  <button
                    type="button"
                    onClick={() => toggleSection(cat.id)}
                    aria-expanded={isOpen}
                    className="w-full p-4 sm:p-5 flex items-center gap-4 sm:gap-6 text-left cursor-pointer group"
                  >
                    {/* Preview Image */}
                    <div className="relative w-20 h-20 sm:w-28 sm:h-24 rounded-2xl overflow-hidden shrink-0 bg-[#18231C]">
                      <img
                        src={meta.image}
                        alt={cat.label}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Title & Description */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-semibold text-[#5A6E59]">
                          {items.length} {items.length === 1 ? 'opción' : 'opciones'}
                        </span>
                        {meta.badge && (
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              cat.id === 'humitas'
                                ? 'bg-[#F4CA55] text-[#18231C]'
                                : 'bg-[#18231C] text-[#F4CA55]'
                            }`}
                          >
                            {meta.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif-display text-xl sm:text-2xl lg:text-[26px] font-bold text-[#1A1F1B] leading-tight">
                        {cat.label}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#565C55] line-clamp-2">
                        {meta.description}
                      </p>
                    </div>

                    {/* Expand Pill */}
                    <div className="shrink-0 flex items-center gap-2">
                      <span
                        className={`hidden sm:inline-flex px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                          isOpen
                            ? 'bg-[#18231C] text-[#F4CA55]'
                            : 'bg-[#FAF5EB] text-[#18231C] border border-[#DFD5C3] group-hover:bg-[#18231C] group-hover:text-white group-hover:border-[#18231C]'
                        }`}
                      >
                        {isOpen ? 'Ocultar' : 'Ver menú'}
                      </span>
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          isOpen
                            ? 'bg-[#C2492B] text-white'
                            : 'bg-[#FAF5EB] text-[#18231C] border border-[#DFD5C3]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </div>
                  </button>

                  {/* Smooth Glide Accordion Panel */}
                  <div className="accordion-panel" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className="px-4 sm:px-6 pb-6 pt-2 border-t border-[#E4DAC8]">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 pt-4">
                          {items.map(renderProductCard)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Reference pricing note */}
        <p className="mt-8 text-center text-xs text-[#697068]">
          * Precios de referencia ilustrativos. Confirmamos disponibilidad del día (especialmente
          humitas por temporada) y valor vigente al instante por WhatsApp.
        </p>
      </div>
    </section>
  );
};
