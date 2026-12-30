import { Clock, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { BananaLeafEmblem, KolamDivider } from './KolamMotifs';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#061F12] text-white pattern-banana-dark">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-5 md:col-span-4">
            <div className="flex items-center gap-3">
              <BananaLeafEmblem className="h-7 w-7 text-white" stroke="#FFFFFF" />
              <span className="font-display text-3xl font-normal tracking-[-0.02em] text-white">
                {CAFE_INFO.name}
              </span>
            </div>
            <p className="max-w-xs text-sm leading-[1.7] text-white/75">
              Authentic South Indian tiffin, crisp single Plain Dosa, wholesome
              veg meals, and freshly brewed degree filter coffee served daily.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Sample on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[#061F12]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Sample on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[#061F12]"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-4 md:col-span-3">
            <h3 className="font-display text-sm italic text-[#DCE7E0]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#top" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-white">
                  Guest Reviews
                </a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-white">
                  Full Food Menu
                </a>
              </li>
              <li>
                <a
                  href="#filter-coffee"
                  className="transition-colors hover:text-white"
                >
                  South Indian Kaapi
                </a>
              </li>
              <li>
                <a href="#offers" className="transition-colors hover:text-white">
                  Special Offers
                </a>
              </li>
              <li>
                <a
                  href="#highlights"
                  className="transition-colors hover:text-white"
                >
                  Café Highlights
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="space-y-4 md:col-span-5">
            <h3 className="font-display text-sm italic text-[#DCE7E0]">
              Visit &amp; Contact
            </h3>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DCE7E0]"
                  aria-hidden="true"
                />
                <span>{CAFE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#DCE7E0]"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${CAFE_INFO.phone.replace(/\s+/g, '')}`}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {CAFE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#DCE7E0]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${CAFE_INFO.email}`}
                  className="transition-colors hover:text-white"
                >
                  {CAFE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DCE7E0]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-white">{CAFE_INFO.hours}</p>
                  <p className="mt-0.5 text-xs text-white/65">
                    {CAFE_INFO.morningHours}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <KolamDivider className="my-12" tone="light" />

        <div className="flex flex-col items-center justify-between gap-2 text-xs text-white/65 sm:flex-row">
          <p>© {year} {CAFE_INFO.name}. All rights reserved.</p>
          <p>Sample menu prices listed in Indian Rupees (₹) · Editable inline.</p>
        </div>
      </div>
    </footer>
  );
}
