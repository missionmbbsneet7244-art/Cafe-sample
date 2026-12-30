/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { FilterCoffeeSection } from './components/FilterCoffeeSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { KolamBand } from './components/KolamMotifs';
import { MenuSection } from './components/MenuSection';
import { OffersSection } from './components/OffersSection';
import { OrderDrawer } from './components/OrderDrawer';
import { ReviewsSection } from './components/ReviewsSection';
import { INITIAL_MENU_ITEMS, INITIAL_REVIEWS } from './data/cafeData';
import type {
  CartItem,
  GuestReview,
  MenuCategory,
  MenuItem,
  PromotionalOffer,
} from './types/cafe';

const PRICES_STORAGE_KEY = 'sample_cafe_custom_prices_v3';
const CART_STORAGE_KEY = 'sample_cafe_cart_v3';
const REVIEWS_STORAGE_KEY = 'sample_cafe_reviews_v3';

const VALID_ITEM_IDS = new Set(INITIAL_MENU_ITEMS.map((i) => i.id));

function loadStoredPrices(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(PRICES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as Record<string, number>;
  } catch {
    return {};
  }
}

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        entry &&
        typeof entry.itemId === 'string' &&
        VALID_ITEM_IDS.has(entry.itemId) &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0,
    );
  } catch {
    return [];
  }
}

function loadStoredReviews(): GuestReview[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return INITIAL_REVIEWS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_REVIEWS;
    return parsed as GuestReview[];
  } catch {
    return INITIAL_REVIEWS;
  }
}

export default function App() {
  const [customPrices, setCustomPrices] = useState<Record<string, number>>(() =>
    loadStoredPrices(),
  );
  const [cart, setCart] = useState<CartItem[]>(() => loadStoredCart());
  const [reviews, setReviews] = useState<GuestReview[]>(() => loadStoredReviews());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [bestSellersOnly, setBestSellersOnly] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist editable prices
  useEffect(() => {
    try {
      window.localStorage.setItem(PRICES_STORAGE_KEY, JSON.stringify(customPrices));
    } catch {
      // Ignore storage quota errors
    }
  }, [customPrices]);

  // Persist order bag
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Persist guest reviews
  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  // Merge edited prices into menu list
  const menuItems: MenuItem[] = useMemo(
    () =>
      INITIAL_MENU_ITEMS.map((item) => ({
        ...item,
        price: customPrices[item.id] ?? item.price,
      })),
    [customPrices],
  );

  const itemsById = useMemo(() => {
    const map: Record<string, MenuItem> = {};
    for (const item of menuItems) {
      map[item.id] = item;
    }
    return map;
  }, [menuItems]);

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const entry of cart) {
      map[entry.itemId] = entry.quantity;
    }
    return map;
  }, [cart]);

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart],
  );

  const featuredDosa = itemsById['plain-dosa'] ?? menuItems[0];
  const featuredCoffee =
    itemsById['traditional-degree-filter-coffee'] ?? menuItems[0];
  const filterCoffeeItems = useMemo(
    () => menuItems.filter((item) => item.category === 'Filter Coffee'),
    [menuItems],
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.itemId === item.id);
      if (existing) {
        return prev.map((e) =>
          e.itemId === item.id ? { ...e, quantity: e.quantity + 1 } : e,
        );
      }
      return [...prev, { itemId: item.id, quantity: 1 }];
    });
    showToast(`Added ${item.name} to Order Bag`);
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) =>
          e.itemId === itemId ? { ...e, quantity: e.quantity + delta } : e,
        )
        .filter((e) => e.quantity > 0),
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((e) => e.itemId !== itemId));
  };

  const handleClearCart = () => setCart([]);

  const handleUpdatePrice = (itemId: string, newPrice: number) => {
    setCustomPrices((prev) => ({ ...prev, [itemId]: newPrice }));
  };

  const handleResetPrices = () => {
    setCustomPrices({});
    showToast('Menu prices reset to sample ₹ values');
  };

  const handleAddReview = (newReview: Omit<GuestReview, 'id' | 'date'>) => {
    const entry: GuestReview = {
      ...newReview,
      id: `rev-${Date.now()}`,
      date: 'Just now',
    };
    setReviews((prev) => [entry, ...prev]);
    showToast('Thank you for sharing your review');
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOfferAction = (offer: PromotionalOffer) => {
    if (offer.ctaTarget === 'item' && offer.targetItemId) {
      const item = itemsById[offer.targetItemId];
      if (item) {
        handleAddToCart(item);
        setIsCartOpen(true);
        return;
      }
    }
    if (offer.ctaTarget === 'kaapi') {
      scrollToId('filter-coffee');
      return;
    }
    if (offer.ctaTarget === 'bestsellers') {
      setSelectedCategory('All');
      setBestSellersOnly(true);
      scrollToId('menu');
      return;
    }
    scrollToId('menu');
  };

  return (
    <div className="min-h-screen bg-white text-[#0E3B25]">
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <ReviewsSection
          reviews={reviews}
          menuItems={menuItems}
          onAddReview={handleAddReview}
        />

        <HeroSection
          featuredDosa={featuredDosa}
          featuredCoffee={featuredCoffee}
          onAddToCart={handleAddToCart}
        />

        <KolamBand tone="light" />

        <OffersSection onOfferAction={handleOfferAction} />

        <KolamBand tone="dark" />

        <FilterCoffeeSection
          coffeeItems={filterCoffeeItems}
          onAddToCart={handleAddToCart}
        />

        <KolamBand tone="light" />

        <MenuSection
          items={menuItems}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          bestSellersOnly={bestSellersOnly}
          onToggleBestSellers={setBestSellersOnly}
          cartQuantities={cartQuantities}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          onUpdatePrice={handleUpdatePrice}
          onResetPrices={handleResetPrices}
          hasCustomPrices={Object.keys(customPrices).length > 0}
        />

        <HighlightsSection />
      </main>

      <Footer />

      <OrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        itemsById={itemsById}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Quiet bottom confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 inline-flex items-center gap-2 rounded-md border border-white/20 bg-[#082718] px-4 py-2.5 text-xs font-semibold text-white shadow-lg"
        >
          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
