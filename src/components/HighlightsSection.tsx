import { CAFE_HIGHLIGHTS } from '../data/cafeData';
import { KolamDivider } from './KolamMotifs';

export function HighlightsSection() {
  return (
    <section
      id="highlights"
      className="border-t border-[#DCE7E0] bg-[#F6FAF7] py-20 pattern-banana-light sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold text-[#164D31]">
            Why Guests Return Every Morning
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.015em] text-[#0E3823] sm:text-4xl">
            Rooted in South Indian{' '}
            <span className="italic">Craft &amp; Warmth</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2A4938] sm:text-base">
            Simple ingredients, disciplined kitchen standards, and traditional
            filter kaapi brewed with patience.
          </p>
        </div>

        <KolamDivider className="mx-auto my-12 max-w-xl" tone="dark" />

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {CAFE_HIGHLIGHTS.map((highlight) => (
            <div
              key={highlight.id}
              className="flex flex-col border-t border-[#C8DCD0] pt-6"
            >
              <span className="font-display text-2xl italic tabular-nums text-[#216B45]">
                {highlight.index}
              </span>
              <h3 className="mt-3 font-display text-xl font-medium text-[#0E3823]">
                {highlight.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#2A4938]">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
