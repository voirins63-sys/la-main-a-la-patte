import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CraftSection } from './components/CraftSection';
import { EditorialMarquee } from './components/EditorialMarquee';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { ManifestoBand } from './components/ManifestoBand';
import { MenuSection } from './components/MenuSection';
import { PizzaModal } from './components/PizzaModal';
import { PizzaOfTheMonth } from './components/PizzaOfTheMonth';
import { CardTilt, flyToCart } from './components/Effets';
import { Embers, PizzaSpin } from './components/Spectacle';
import { ProvenanceSection } from './components/ProvenanceSection';
import { MENU_ITEMS } from './data/menu';
import type { CartItem, MenuItem, Supplement } from './types';

const STORAGE_KEY = 'lmap_royat_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [toastLabel, setToastLabel] = useState<string | null>(null);

  const feedbackTimer = useRef<number | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current);
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const triggerFeedback = useCallback((item: MenuItem) => {
    if (item.image) flyToCart(item.image);
    setRecentlyAddedId(item.id);
    setToastLabel(`Ajouté au panier : ${item.name}`);

    if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setRecentlyAddedId(null), 1100);

    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastLabel(null), 2600);
  }, []);

  const addToCart = useCallback(
    (item: MenuItem, supplements: Supplement[] = [], quantity = 1) => {
      const sortedSup = [...supplements].sort((a, b) => a.id.localeCompare(b.id));
      const key = `${item.id}::${sortedSup.map((s) => s.id).join(',')}`;

      setCart((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key ? { ...entry, quantity: entry.quantity + quantity } : entry
          );
        }
        return [...prev, { key, item, supplements: sortedSup, quantity }];
      });

      triggerFeedback(item);
    },
    [triggerFeedback]
  );

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      addToCart(item, [], 1);
    },
    [addToCart]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleRemove = useCallback((key: string) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const handleClear = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const monthlySpecial = useMemo(
    () => MENU_ITEMS.find((m) => m.isMonthlySpecial) ?? MENU_ITEMS[0],
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#120F0D] text-[#F2ECE2]">
        <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

        <main>
          <Hero />
          <ManifestoBand />
          <PizzaSpin onCustomize={setCustomizingItem} />
          <Embers />
          <CardTilt />
          <PizzaOfTheMonth
            item={monthlySpecial}
            onQuickAdd={handleQuickAdd}
            onCustomize={setCustomizingItem}
          />
          <MenuSection
            onQuickAdd={handleQuickAdd}
            onCustomize={setCustomizingItem}
            recentlyAddedId={recentlyAddedId}
          />
          <ProvenanceSection />
          <CraftSection />
          <EditorialMarquee />
          <LocationSection />
        </main>

        <Footer />

        <PizzaModal
          item={customizingItem}
          onClose={() => setCustomizingItem(null)}
          onAdd={addToCart}
        />

        <CartDrawer
          open={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
          onClear={handleClear}
        />

        {/* Subtle non-blocking toast in smoked espresso & brass */}
        <AnimatePresence>
          {toastLabel && !cartOpen && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-5 left-5 z-40 flex items-center gap-3 border border-[#B5915A]/45 bg-[#120F0D] px-4 py-3 text-sm text-[#F2ECE2] shadow-xl"
            >
              <Check className="h-4 w-4 shrink-0 text-[#D1B585]" aria-hidden="true" />
              <span>{toastLabel}</span>
              <button
                type="button"
                onClick={() => {
                  setToastLabel(null);
                  setCartOpen(true);
                }}
                className="ml-1 font-medium text-[#D1B585] underline underline-offset-4 hover:text-[#F2ECE2] transition-colors whitespace-nowrap cursor-pointer"
              >
                Voir
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
