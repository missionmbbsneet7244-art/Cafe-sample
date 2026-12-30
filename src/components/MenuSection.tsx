import { useMemo, useState } from 'react';
import {
  Check,
  Minus,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { MENU_CATEGORIES } from '../data/cafeData';
import type { MenuCategory, MenuItem } from '../types/cafe';
import { KolamDivider, VegIndicator } from './KolamMotifs';
import { SafeImage } from './SafeImage';

export type PriceRangeFilter = 'all' | 'under-60' | '60-100' | 'above-100';
export type SortOption = 'default' | 'price-asc' | 'price-desc';

interface MenuSectionProps {
  items: MenuItem[];
  selectedCategory: 'All' | MenuCategory;
  onSelectCategory: (cat: 'All' | MenuCategory) => void;
  bestSellersOnly: boolean;
  onToggleBestSellers: (val: boolean) => void;
  cartQuantities: Record<string, number>;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onUpdatePrice: (itemId: string, newPrice: number) => void;
  onResetPrices: () => void;
  hasCustomPrices: boolean;
}

export function MenuSection({
  items,
  selectedCategory,
  onSelectCategory,
  bestSellersOnly,
  onToggleBestSellers,
  cartQuantities,
  onAddToCart,
  onUpdateQuantity,
  onUpdatePrice,
  onResetPrices,
  hasCustomPrices,
}: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [vegOnly, setVegOnly] = useState(false);
  const [isEditingPrices, setIsEditingPrices] = useState(false);
  const [draftPrices, setDraftPrices] = useState<Record<string, string>>({});
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = items.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (bestSellersOnly && !item.isBestSeller) {
        return false;
      }
      if (vegOnly && !item.isVeg) {
        return false;
      }
      if (priceRange === 'under-60' && item.price >= 60) {
        return false;
      }
      if (priceRange === '60-100' && (item.price < 60 || item.price > 100)) {
        return false;
      }
      if (priceRange === 'above-100' && item.price <= 100) {
        return false;
      }
      if (
        query &&
        !item.name.toLowerCase().includes(query) &&
        !item.description.toLowerCase().includes(query) &&
        !item.category.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...matches].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...matches].sort((a, b) => b.price - a.price);
    }
    return matches;
  }, [items, selectedCategory, bestSellersOnly, vegOnly, priceRange, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    bestSellersOnly ||
    vegOnly ||
    priceRange !== 'all' ||
    searchQuery.trim() !== '' ||
    sortBy !== 'default';

  const resetFilters = () => {
    onSelectCategory('All');
    onToggleBestSellers(false);
    setVegOnly(false);
    setPriceRange('all');
    setSearchQuery('');
    setSortBy('default');
  };

  const commitPriceEdit = (item: MenuItem) => {
    const raw = draftPrices[item.id];
    if (raw === undefined) return;
    const parsed = Math.round(Number(raw));
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 10000) {
      onUpdatePrice(item.id, parsed);
      setSavedNoticeId(item.id);
      window.setTimeout(() => {
        setSavedNoticeId((curr) => (curr === item.id ? null : curr));
      }, 1200);
    }
    setDraftPrices((prev) => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
  };

  return (
    <section
      id="menu"
      className="bg-white py-20 pattern-banana-light sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#164D31]">
              Complete Café Menu · 100% Vegetarian
            </p>
            <h2 className="font-display text-3xl font-normal tracking-[-0.015em] text-[#0E3823] sm:text-4xl">
              Freshly Griddled, Steamed &amp;{' '}
              <span className="italic">Brewed Daily</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#2A4938] sm:text-base">
              Browse every single item — Plain Dosa, idli, vada, uttapam, rice
              meals, and degree filter coffee. Prices are listed in Indian
              Rupees (₹) and can be edited inline anytime.
            </p>
          </div>

          {/* Inline Price Editor Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsEditingPrices((prev) => !prev);
                setDraftPrices({});
              }}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isEditingPrices
                  ? 'border-[#0E3823] bg-[#0E3823] text-white'
                  : 'border-[#C8DCD0] bg-white text-[#0E3823] hover:bg-[#F6FAF7]'
              }`}
            >
              {isEditingPrices ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Done Editing Prices</span>
                </>
              ) : (
                <>
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Prices</span>
                </>
              )}
            </button>

            {hasCustomPrices && (
              <button
                type="button"
                onClick={onResetPrices}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#C8DCD0] bg-white px-4 py-2 text-xs font-medium text-[#164D31] transition-colors hover:bg-[#F6FAF7] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Prices</span>
              </button>
            )}
          </div>
        </div>

        <KolamDivider className="my-10" tone="dark" />

        {/* Editing prices helper note */}
        {isEditingPrices && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0E3823]/20 bg-[#F6FAF7] px-5 py-3.5 text-xs text-[#0E3823]">
            <span className="font-medium">
              Price edit mode active: adjust any dish price below (₹) and press
              Enter or click Save. Changes stay saved in this browser.
            </span>
            <button
              type="button"
              onClick={() => setIsEditingPrices(false)}
              className="font-semibold underline underline-offset-2 cursor-pointer"
            >
              Close
            </button>
          </div>
        )}

        {/* Calm Interactive Filter Toolbar */}
        <div className="space-y-4 rounded-2xl border border-[#DCE7E0] bg-[#F6FAF7] p-5 sm:p-6">
          {/* Category Segmented Tabs */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter menu by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => onSelectCategory('All')}
              className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#0E3823] text-white'
                  : 'bg-white text-[#164D31] border border-[#DCE7E0] hover:border-[#90B5A0]'
              }`}
            >
              All Dishes ({items.length})
            </button>

            {MENU_CATEGORIES.map((category) => {
              const count = items.filter((i) => i.category === category).length;
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0E3823] text-white'
                      : 'bg-white text-[#164D31] border border-[#DCE7E0] hover:border-[#90B5A0]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          {/* Search, Price Range, Sort & Toggles */}
          <div className="grid grid-cols-1 gap-3 border-t border-[#DCE7E0] pt-4 md:grid-cols-12 md:items-center">
            {/* Search input */}
            <div className="relative md:col-span-4">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#164D31]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Plain Dosa, idli, kaapi..."
                aria-label="Search menu dishes"
                className="min-h-[42px] w-full rounded-lg border border-[#C8DCD0] bg-white pl-10 pr-8 text-sm text-[#0E3823] placeholder:text-[#4F6D5C] focus:border-[#0E3823] focus:outline-none focus:ring-1 focus:ring-[#0E3823]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#164D31] hover:text-[#061F12] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Price Range Select */}
            <div className="md:col-span-3">
              <label htmlFor="price-range" className="sr-only">
                Filter by price range
              </label>
              <select
                id="price-range"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRangeFilter)}
                className="min-h-[42px] w-full rounded-lg border border-[#C8DCD0] bg-white px-3.5 text-sm text-[#0E3823] focus:border-[#0E3823] focus:outline-none focus:ring-1 focus:ring-[#0E3823] cursor-pointer"
              >
                <option value="all">All Prices</option>
                <option value="under-60">Under ₹60</option>
                <option value="60-100">₹60 – ₹100</option>
                <option value="above-100">Above ₹100</option>
              </select>
            </div>

            {/* Sort Select */}
            <div className="md:col-span-3">
              <label htmlFor="sort-order" className="sr-only">
                Sort dishes
              </label>
              <select
                id="sort-order"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[42px] w-full rounded-lg border border-[#C8DCD0] bg-white px-3.5 text-sm text-[#0E3823] focus:border-[#0E3823] focus:outline-none focus:ring-1 focus:ring-[#0E3823] cursor-pointer"
              >
                <option value="default">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Quick toggle buttons */}
            <div className="flex items-center gap-2 md:col-span-2 md:justify-end">
              <button
                type="button"
                aria-pressed={bestSellersOnly}
                onClick={() => onToggleBestSellers(!bestSellersOnly)}
                className={`min-h-[42px] flex-1 md:flex-initial rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  bestSellersOnly
                    ? 'border-[#0E3823] bg-[#0E3823] text-white'
                    : 'border-[#C8DCD0] bg-white text-[#164D31] hover:bg-[#EBF2ED]'
                }`}
              >
                Best Sellers
              </button>
              <button
                type="button"
                aria-pressed={vegOnly}
                onClick={() => setVegOnly((prev) => !prev)}
                className={`min-h-[42px] flex-1 md:flex-initial rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  vegOnly
                    ? 'border-[#0E3823] bg-[#0E3823] text-white'
                    : 'border-[#C8DCD0] bg-white text-[#164D31] hover:bg-[#EBF2ED]'
                }`}
              >
                Veg Only
              </button>
            </div>
          </div>

          {/* Results summary row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#2A4938]">
            <div className="flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#164D31]" aria-hidden="true" />
              <span className="tabular-nums font-medium">
                Showing {filteredItems.length} of {items.length} dishes
              </span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[#0E3823] underline underline-offset-2 hover:text-[#216B45] cursor-pointer"
              >
                Reset all filters
              </button>
            )}
          </div>
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#DCE7E0] bg-[#F6FAF7] px-6 py-16 text-center">
            <h3 className="font-display text-2xl font-normal text-[#0E3823]">
              No matching dishes found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#2A4938]">
              Try adjusting your search term, category, or price range to view
              more South Indian favourites.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-[42px] items-center rounded-full bg-[#0E3823] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#164D31] cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const qty = cartQuantities[item.id] ?? 0;
              const isDrafting = draftPrices[item.id] !== undefined;
              const draftVal = draftPrices[item.id] ?? String(item.price);

              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#DCE7E0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#90B5A0] card-elevated"
                >
                  {/* Uniform 4:3 Dish Photography */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBF2ED]">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      objectPosition={item.imagePosition}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      fallbackTitle={item.name}
                    />
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#164D31]">
                        <span className="font-medium truncate">
                          {item.category}
                          {item.isBestSeller ? ' · Best Seller' : ''}
                        </span>
                        <VegIndicator tone="dark" />
                      </div>

                      <h3 className="mt-2 font-display text-xl font-medium leading-snug text-[#0E3823]">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#2A4938] line-clamp-2">
                        {item.description}
                      </p>

                      <p className="mt-2.5 text-xs italic text-[#3F5F4D]">
                        {item.servingNote}
                      </p>
                    </div>

                    {/* Price & Action row */}
                    <div className="flex items-center justify-between gap-3 border-t border-[#EBF2ED] pt-4">
                      {isEditingPrices ? (
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-[#0E3823]">
                            ₹
                          </span>
                          <input
                            type="number"
                            min={1}
                            max={10000}
                            aria-label={`Edit price for ${item.name}`}
                            value={draftVal}
                            onChange={(e) =>
                              setDraftPrices((prev) => ({
                                ...prev,
                                [item.id]: e.target.value,
                              }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                commitPriceEdit(item);
                              }
                            }}
                            className="w-20 rounded-lg border border-[#90B5A0] bg-[#F6FAF7] px-2.5 py-1.5 text-sm font-semibold tabular-nums text-[#0E3823] focus:border-[#0E3823] focus:outline-none"
                          />
                          {isDrafting && (
                            <button
                              type="button"
                              onClick={() => commitPriceEdit(item)}
                              aria-label={`Save price for ${item.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0E3823] text-white hover:bg-[#164D31] cursor-pointer"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                          )}
                          {savedNoticeId === item.id && !isDrafting && (
                            <span className="text-xs font-medium text-[#164D31]">
                              Saved
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="font-display text-xl font-medium tabular-nums text-[#0E3823]">
                          ₹{item.price}
                        </span>
                      )}

                      {qty > 0 ? (
                        <div className="inline-flex items-center overflow-hidden rounded-full border border-[#0E3823] bg-[#0E3823] text-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-[#164D31] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[26px] text-center text-xs font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-[#164D31] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0E3823] bg-white px-4 py-1.5 text-xs font-semibold text-[#0E3823] transition-colors hover:bg-[#0E3823] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
