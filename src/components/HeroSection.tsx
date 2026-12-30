import { ArrowDownRight, Plus } from 'lucide-react';
import { CAFE_IMAGES } from '../data/cafeData';
import type { MenuItem } from '../types/cafe';
import { KolamCorner, VegIndicator } from './KolamMotifs';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  featuredDosa: MenuItem;
  featuredCoffee: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export function HeroSection({
  featuredDosa,
  featuredCoffee,
  onAddToCart,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#061F12] text-white pattern-banana-dark"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial headline & CTAs */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5 animate-soft-reveal">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium tracking-[0.02em] text-white/75">
                <span>Sample</span>
                <span aria-hidden="true">·</span>
                <span>South Indian Café</span>
                <span aria-hidden="true">·</span>
                <VegIndicator tone="light" showLabel />
              </div>

              <h1 className="font-display text-[clamp(2.4rem,4.3vw,3.9rem)] font-normal leading-[1.06] tracking-[-0.02em] text-white">
                Authentic South Indian Flavours,{' '}
                <span className="italic text-[#DCE7E0]">Served Fresh.</span>
              </h1>

              <p className="max-w-md text-base leading-[1.7] text-white/80">
                Experience the taste of tradition in every bite. Stone-ground
                batters, crisp single Plain Dosa on fresh banana leaves, and
                aromatic degree filter coffee poured in gleaming steel davara sets.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#menu"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#061F12] transition-all duration-200 hover:bg-[#EBF2ED] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore Menu</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#offers"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/35 px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  View Special Offers
                </a>
              </div>
            </div>

            {/* Quiet architectural summary strip */}
            <div className="grid grid-cols-3 gap-6 border-t border-white/15 pt-7 text-white">
              <div>
                <p className="font-display text-2xl font-normal tabular-nums sm:text-3xl">
                  ₹20+
                </p>
                <p className="mt-1 text-xs text-white/70">Single items from</p>
              </div>
              <div>
                <p className="font-display text-2xl font-normal tabular-nums sm:text-3xl">
                  7
                </p>
                <p className="mt-1 text-xs text-white/70">Single classics</p>
              </div>
              <div>
                <p className="font-display text-2xl font-normal sm:text-3xl">
                  100%
                </p>
                <p className="mt-1 text-xs text-white/70">Pure vegetarian</p>
              </div>
            </div>
          </div>

          {/* Right large hero feast photography inside double-hairline frame */}
          <div className="relative lg:col-span-7">
            <div className="relative h-full rounded-[22px] border border-white/15 p-2.5 sm:p-3">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-[14px] bg-[#0E3823] sm:min-h-[440px]">
                <SafeImage
                  src={CAFE_IMAGES.heroFeast}
                  alt="Freshly served South Indian breakfast spread on a green banana leaf featuring crisp Plain Dosa, steamed idli, medu vada, chutneys, and frothy stainless-steel davara filter coffee"
                  loading="eager"
                  className="h-full w-full object-cover"
                  fallbackTitle="Sample Morning Spread"
                />
                <KolamCorner position="tl" tone="light" />
                <KolamCorner position="tr" tone="light" />
                <KolamCorner position="bl" tone="light" />
                <KolamCorner position="br" tone="light" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured food spotlight highlighting Plain Dosa & Traditional Filter Coffee */}
      <div className="border-t border-white/10 bg-white text-[#0E3823]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-medium tracking-[-0.015em] text-[#0E3823] sm:text-3xl">
              Featured <span className="italic font-normal">Favourites</span>
            </h2>
            <p className="text-xs font-medium text-[#164D31]">
              Served single · Prepared fresh to order
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {[featuredDosa, featuredCoffee].map((item) => (
              <article
                key={item.id}
                className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DCE7E0] bg-[#F6FAF7] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#90B5A0] sm:grid-cols-12 card-elevated"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EBF2ED] sm:col-span-5 sm:aspect-auto">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    objectPosition={item.imagePosition}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    fallbackTitle={item.name}
                  />
                </div>
                <div className="flex flex-col justify-between gap-5 p-6 sm:col-span-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#164D31]">
                        {item.category} · Signature
                      </span>
                      <VegIndicator tone="dark" />
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-medium text-[#0E3823]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#2A4938] line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-[#DCE7E0] pt-4">
                    <span className="font-display text-xl font-medium tabular-nums text-[#0E3823]">
                      ₹{item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#0E3823] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#164D31] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to Order</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
