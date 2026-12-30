import { Plus } from 'lucide-react';
import { CAFE_IMAGES } from '../data/cafeData';
import type { MenuItem } from '../types/cafe';
import { KolamCorner, KolamDivider, VegIndicator } from './KolamMotifs';
import { SafeImage } from './SafeImage';

interface FilterCoffeeSectionProps {
  coffeeItems: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
}

export function FilterCoffeeSection({
  coffeeItems,
  onAddToCart,
}: FilterCoffeeSectionProps) {
  return (
    <section
      id="filter-coffee"
      className="relative overflow-hidden bg-[#061F12] py-20 text-white pattern-banana-dark sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top split showcase */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Double-framed signature photography of steel davara and tumbler */}
          <div className="relative lg:col-span-6">
            <div className="relative h-full rounded-[22px] border border-white/15 p-2.5 sm:p-3">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-[14px] bg-[#0E3823] sm:min-h-[440px]">
                <SafeImage
                  src={CAFE_IMAGES.filterKaapi}
                  alt="Freshly brewed South Indian Degree Filter Coffee with velvety foam served in a traditional stainless-steel davara and tumbler set"
                  className="h-full w-full object-cover"
                  fallbackTitle="Traditional Degree Filter Coffee"
                />
                <KolamCorner position="tl" tone="light" />
                <KolamCorner position="tr" tone="light" />
                <KolamCorner position="bl" tone="light" />
                <KolamCorner position="br" tone="light" />
              </div>
            </div>
          </div>

          {/* Right brewing editorial copy & refined menu ledger */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-medium text-white/75">
                <span>Signature Attraction</span>
                <span aria-hidden="true">·</span>
                <span>Brass Filter Brewed</span>
                <span aria-hidden="true">·</span>
                <VegIndicator tone="light" />
              </div>

              <h2 className="font-display text-3xl font-normal leading-[1.1] tracking-[-0.015em] text-white sm:text-4xl lg:text-[2.8rem]">
                THE ORIGINAL SOUTH INDIAN KAAPI
              </h2>

              <p className="font-display text-base italic text-[#DCE7E0] sm:text-lg">
                Freshly Brewed. Traditionally Served. Unforgettable Taste.
              </p>

              <p className="max-w-xl text-sm leading-[1.7] text-white/75 sm:text-base">
                Every cup begins with small-batch Chikmagalur Arabica and
                peaberry beans, slow-dripped through a traditional filter. We
                fold rich first-press decoction into boiling degree milk and pull
                it yard-high into a gleaming steel davara and tumbler set.
              </p>
            </div>

            {/* Clean Hairline Feature Card for Our Single Signature Filter Coffee */}
            <div className="border-t border-white/20">
              {coffeeItems.map((coffee) => (
                <div
                  key={coffee.id}
                  className="flex items-center justify-between gap-4 border-b border-white/12 py-4 transition-colors hover:bg-white/[0.03]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-normal text-white sm:text-lg">
                        {coffee.name}
                      </h3>
                      {coffee.isBestSeller && (
                        <span className="hidden text-xs italic text-white/60 sm:inline">
                          · Favourite
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-white/65 line-clamp-1">
                      {coffee.servingNote} · {coffee.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-display text-lg font-normal tabular-nums text-white sm:text-xl">
                      ₹{coffee.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(coffee)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#061F12] transition-colors hover:bg-[#EBF2ED] whitespace-nowrap shrink-0 cursor-pointer"
                      aria-label={`Add ${coffee.name} to order`}
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <KolamDivider className="mt-16" tone="light" />

        {/* Brewing Ritual 3-Step Strip */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-sm italic tabular-nums text-white/60">
              01 · Slow Drip
            </p>
            <h3 className="mt-2 font-display text-xl font-normal text-white">
              First-Press Decoction
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Medium-dark estate roast gently steeped in perforated brass
              filters to capture full body and aromatic clarity.
            </p>
          </div>
          <div>
            <p className="font-display text-sm italic tabular-nums text-white/60">
              02 · Yard Pour
            </p>
            <h3 className="mt-2 font-display text-xl font-normal text-white">
              Signature Micro-Foam
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Blended with simmering farm-fresh milk and hand-pulled back and
              forth until crowned with airy natural froth.
            </p>
          </div>
          <div>
            <p className="font-display text-sm italic tabular-nums text-white/60">
              03 · Steel Davara
            </p>
            <h3 className="mt-2 font-display text-xl font-normal text-white">
              Traditional Presentation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Served piping hot in mirror-polished stainless-steel davara and
              tumbler sets — authentic South Indian hospitality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
