import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Reviews', href: '#reviews' },
  { label: 'Menu', href: '#menu' },
  { label: 'Filter Kaapi', href: '#filter-coffee' },
  { label: 'Offers', href: '#offers' },
  { label: 'Highlights', href: '#highlights' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DCE7E0] bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0E3823] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E3823]"
        >
          {CAFE_INFO.name}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.01em] text-[#164D31]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap shrink-0 py-1.5 transition-colors duration-200 hover:text-[#061F12] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#0E3823] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E3823]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#0E3823] px-5 py-2 text-xs font-semibold tracking-[0.01em] text-white transition-all duration-200 hover:bg-[#164D31] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3823]"
            aria-label={`Open order bag with ${cartCount} items`}
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Order Bag</span>
            {cartCount > 0 && (
              <span className="tabular-nums font-semibold">({cartCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#C8DCD0] text-[#0E3823] transition-colors hover:bg-[#F6FAF7] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#DCE7E0] bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#EBF2ED]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center text-sm font-medium text-[#0E3823] transition-colors hover:text-[#216B45]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
