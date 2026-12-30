import { ArrowUpRight } from 'lucide-react';
import { PROMOTIONAL_OFFERS } from '../data/cafeData';
import type { PromotionalOffer } from '../types/cafe';
import { KolamCorner, KolamDivider } from './KolamMotifs';
import { SafeImage } from './SafeImage';

interface OffersSectionProps {
  onOfferAction: (offer: PromotionalOffer) => void;
}

export function OffersSection({ onOfferAction }: OffersSectionProps) {
  const [heroOffer, ...secondaryOffers] = PROMOTIONAL_OFFERS;
  const pairedOffers = secondaryOffers.slice(0, 2);
  const compactOffers = secondaryOffers.slice(2);

  return (
    <section
      id="offers"
      className="bg-white py-20 pattern-banana-light sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#164D31]">
              Promotions &amp; Daily Specials
            </p>
            <h2 className="font-display text-3xl font-normal tracking-[-0.015em] text-[#0E3823] sm:text-4xl">
              Special Offers &amp;{' '}
              <span className="italic">Café Advertisements</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#2A4938] sm:text-base">
              Curated morning highlights, freshly brewed filter coffee specials,
              and everyday banana-leaf plates presented in calm green and white.
            </p>
          </div>
          <a
            href="#menu"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0E3823] underline decoration-[#90B5A0] underline-offset-4 transition-colors hover:decoration-[#0E3823] whitespace-nowrap shrink-0"
          >
            <span>Browse Full Menu</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <KolamDivider className="my-10" tone="dark" />

        {/* Featured Full-Width Promotional Banner (Today's Special) */}
        <article className="relative grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#0E3823] bg-[#0E3823] text-white pattern-banana-dark card-elevated lg:grid-cols-12">
          <KolamCorner position="tl" tone="light" />
          <KolamCorner position="bl" tone="light" />

          <div className="flex flex-col justify-between gap-8 p-8 sm:p-11 lg:col-span-6 lg:p-14">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#DCE7E0]">
                {heroOffer.label} · Sample
              </p>
              <h3 className="font-display text-3xl font-normal leading-[1.1] text-white sm:text-4xl">
                {heroOffer.headline}
              </h3>
              <p className="max-w-md text-sm leading-[1.7] text-white/80 sm:text-base">
                {heroOffer.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
              <span className="text-sm font-medium tabular-nums text-white/90">
                {heroOffer.priceNote}
              </span>
              <button
                type="button"
                onClick={() => onOfferAction(heroOffer)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#0E3823] transition-colors hover:bg-[#EBF2ED] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{heroOffer.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative min-h-[260px] bg-[#061F12] lg:col-span-6 lg:min-h-[400px]">
            <SafeImage
              src={heroOffer.image}
              alt={heroOffer.headline}
              className="h-full w-full object-cover"
              fallbackTitle={heroOffer.label}
            />
          </div>
        </article>

        {/* Two Paired Editorial Banners */}
        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {pairedOffers.map((offer) => (
            <article
              key={offer.id}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#DCE7E0] bg-[#F6FAF7] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#90B5A0] card-elevated"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EBF2ED]">
                <SafeImage
                  src={offer.image}
                  alt={offer.headline}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackTitle={offer.label}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-6 p-7 sm:p-8">
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#164D31]">
                    {offer.label}
                  </p>
                  <h3 className="font-display text-2xl font-normal leading-snug text-[#0E3823]">
                    {offer.headline}
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#2A4938]">
                    {offer.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE7E0] pt-5">
                  <span className="text-xs font-semibold tabular-nums text-[#0E3823]">
                    {offer.priceNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOfferAction(offer)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#0E3823] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#164D31] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{offer.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Three Compact Promotional Banners */}
        <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-3">
          {compactOffers.map((offer) => {
            const isDark = offer.theme === 'dark';
            return (
              <article
                key={offer.id}
                className={`group flex flex-col overflow-hidden rounded-[20px] border transition-all duration-200 hover:-translate-y-0.5 card-elevated ${
                  isDark
                    ? 'border-[#0E3823] bg-[#0E3823] text-white'
                    : 'border-[#DCE7E0] bg-white text-[#0E3823] hover:border-[#90B5A0]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EBF2ED]">
                  <SafeImage
                    src={offer.image}
                    alt={offer.headline}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackTitle={offer.label}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-2">
                    <p
                      className={`text-xs font-semibold ${
                        isDark ? 'text-[#DCE7E0]' : 'text-[#164D31]'
                      }`}
                    >
                      {offer.label}
                    </p>
                    <h3
                      className={`font-display text-xl font-normal leading-snug ${
                        isDark ? 'text-white' : 'text-[#0E3823]'
                      }`}
                    >
                      {offer.headline}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? 'text-white/75' : 'text-[#2A4938]'
                      }`}
                    >
                      {offer.description}
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
                      isDark ? 'border-white/15' : 'border-[#EBF2ED]'
                    }`}
                  >
                    <span
                      className={`text-xs font-medium tabular-nums ${
                        isDark ? 'text-white/85' : 'text-[#164D31]'
                      }`}
                    >
                      {offer.priceNote}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOfferAction(offer)}
                      className={`inline-flex min-h-[38px] items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isDark
                          ? 'bg-white text-[#0E3823] hover:bg-[#EBF2ED]'
                          : 'bg-[#0E3823] text-white hover:bg-[#164D31]'
                      }`}
                    >
                      <span>{offer.ctaLabel}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
