import { Phone, Clock, MapPin, Navigation, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, type PageRoute } from '../data/restaurantData';
import { SatelliteMap } from './SatelliteMap';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  showSatelliteMap?: boolean;
}

const FOOTER_LINKS: Array<{ label: string; route: PageRoute }> = [
  { label: 'Home', route: '/' },
  { label: 'Menu', route: '/menu' },
  { label: 'Gallery & Owner', route: '/gallery' },
  { label: 'Reviews & About', route: '/about' },
  { label: 'Contact & Location', route: '/contact' },
];

export function Footer({ onNavigate, showSatelliteMap = true }: FooterProps) {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 bg-stone-100/80 dark:bg-[#141210] mt-16 sm:mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Identity & Contact Details */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed]">
                {BUSINESS_INFO.name}
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed">
                {BUSINESS_INFO.tagline}
              </p>
            </div>

            <div className="space-y-3 text-sm text-stone-700 dark:text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                  strokeWidth={1.85}
                />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0"
                  strokeWidth={1.85}
                />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-medium hover:text-amber-700 dark:hover:text-amber-400 transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock
                  className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0"
                  strokeWidth={1.85}
                />
                <span className="tabular-nums">{BUSINESS_INFO.hours}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 text-white dark:bg-amber-500 dark:text-stone-950 text-xs font-semibold hover:bg-amber-700 dark:hover:bg-amber-400 transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-200/70 dark:hover:bg-stone-800 text-xs font-medium transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-stone-900 dark:text-stone-100">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={`#${link.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 space-y-1">
              <p className="font-medium text-stone-800 dark:text-stone-200 tabular-nums">
                Rated {BUSINESS_INFO.rating}/5 on Google ({BUSINESS_INFO.reviewCount} reviews)
              </p>
              <a
                href={BUSINESS_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 hover:underline"
              >
                <Navigation className="w-3 h-3" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Column 3: Embedded Zoomed-In Satellite View Map */}
          {showSatelliteMap && (
            <div className="lg:col-span-5">
              <SatelliteMap
                variant="compact"
                title="Find Us — Satellite View (Chirki, Giridih)"
              />
            </div>
          )}
        </div>

        <div className="mt-10 pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono-data">
            {BUSINESS_INFO.plusCode} · Chirki, Giridih, Jharkhand 825108
          </p>
        </div>
      </div>
    </footer>
  );
}
