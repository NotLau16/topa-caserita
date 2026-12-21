import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CombosFreezerSection } from './components/CombosFreezerSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroSplash } from './components/IntroSplash';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { MealHelperSection } from './components/MealHelperSection';
import { ProductCustomizeModal } from './components/ProductCustomizeModal';
import { ReviewsSection } from './components/ReviewsSection';
import { formatARS } from './data/catalog';
import type { CartItem, CategoryId, Product } from './types';
import { GRATED_CHEESE_PRICE } from './utils/whatsapp';

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('todos');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [includeCheese, setIncludeCheese] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customizingState, setCustomizingState] = useState<{
    product: Product;
    initialQty?: number;
  } | null>(null);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [justAddedPulse, setJustAddedPulse] = useState(false);

  const triggerAddedFeedback = (productId: string) => {
    setAddedIds((prev) => ({ ...prev, [productId]: true }));
    setJustAddedPulse(true);
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [productId]: false }));
    }, 1500);
    setTimeout(() => {
      setJustAddedPulse(false);
    }, 550);
  };

  const addToCart = (product: Product, qty: number, prepOption: string, note = '') => {
    const cleanNote = note.trim();
    const key = `${product.id}::${prepOption}::${cleanNote}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Number((item.quantity + qty).toFixed(2)) }
            : item
        );
      }
      return [...prev, { key, product, quantity: qty, prepOption, note: cleanNote }];
    });

    triggerAddedFeedback(product.id);
  };

  const handleQuickAdd = (product: Product) => {
    addToCart(product, product.defaultQty, product.prepOptions[0] || 'Opción clásica');
  };

  const handleAddCalculatedMenu = (
    calculatedItems: { product: Product; qty: number; prep: string; note: string }[]
  ) => {
    calculatedItems.forEach(({ product, qty, prep, note }) => {
      addToCart(product, qty, prep, note);
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.key !== key) return item;
          const next = Number((item.quantity + delta).toFixed(2));
          if (next < item.product.minQty) return null;
          return { ...item, quantity: next };
        })
        .filter((x): x is CartItem => x !== null)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCart([]);
    setIncludeCheese(false);
  };

  const cartCount = cart.length + (cart.length > 0 && includeCheese ? 1 : 0);
  const cartTotal = useMemo(
    () =>
      cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0) +
      (cart.length > 0 && includeCheese ? GRATED_CHEESE_PRICE : 0),
    [cart, includeCheese]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5EB] text-[#1A1F1B]">
      <IntroSplash />
      <Navbar
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        justAdded={justAddedPulse}
      />

      <main className="flex-1">
        <Hero />
        <CatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddProduct={(product, qty, prep) => addToCart(product, qty, prep)}
          onOpenCustomize={(p, initialQty) => setCustomizingState({ product: p, initialQty })}
          addedIds={addedIds}
        />
        <CombosFreezerSection onAddCombo={handleQuickAdd} addedIds={addedIds} />
        <MealHelperSection onAddSuggestion={handleAddCalculatedMenu} />
        <ReviewsSection />
        <LocationSection />
        <FaqSection />
      </main>

      <div className={cartCount > 0 ? 'pb-20 sm:pb-16 bg-[#18231C]' : ''}>
        <Footer />
      </div>

      {/* Floating Cart Bar when items exist */}
      {cartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:w-auto z-30">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full sm:w-auto flex items-center justify-between gap-5 px-5 py-3.5 rounded-2xl bg-[#18231C] hover:bg-[#233328] text-white shadow-2xl border border-[#F4CA55]/35 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#C2492B] font-mono text-sm font-bold">
                {cartCount}
              </span>
              <div className="text-left leading-tight">
                <p className="text-xs text-[#C6D1C4]">Ver y enviar por WhatsApp</p>
                <p className="font-mono text-base font-bold text-[#F4CA55]">
                  {formatARS(cartTotal)}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#16A34A] text-white text-xs font-bold">
              Finalizar
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      )}

      {/* Modals & Drawers */}
      <ProductCustomizeModal
        key={customizingState ? `${customizingState.product.id}-${customizingState.initialQty ?? ''}` : 'closed'}
        product={customizingState?.product ?? null}
        initialQty={customizingState?.initialQty}
        onClose={() => setCustomizingState(null)}
        onConfirm={(product, qty, prep, note) => addToCart(product, qty, prep, note)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        includeCheese={includeCheese}
        onToggleCheese={() => setIncludeCheese((v) => !v)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default App;
