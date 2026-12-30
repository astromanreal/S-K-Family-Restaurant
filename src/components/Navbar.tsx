import { useState, useEffect } from 'react';
import { Menu, X, Phone, Sun, Moon } from 'lucide-react';
import { BUSINESS_INFO, type PageRoute } from '../data/restaurantData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS: Array<{ label: string; route: PageRoute }> = [
  { label: 'Home', route: '/' },
  { label: 'Menu', route: '/menu' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'About', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

export function Navbar({
  currentRoute,
  onNavigate,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  const handleLinkClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/90 dark:border-stone-800/90 bg-stone-50/92 dark:bg-[#0f0e0d]/92 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-stone-900 dark:text-[#f5f2ed] hover:text-amber-700 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-md"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: Desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={`#${link.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm ${
                  isActive
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-amber-600 dark:bg-amber-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Call Now CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1a1816] text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-[#24211d] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-amber-400 shrink-0" strokeWidth={1.85} />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-stone-700 shrink-0" strokeWidth={1.85} />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 dark:focus-visible:ring-offset-[#0f0e0d]"
          >
            <Phone className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1a1816] text-stone-900 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-[#24211d] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-[#141210] px-4 py-4">
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = currentRoute === link.route;
              return (
                <a
                  key={link.route}
                  href={`#${link.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-500/12 text-amber-800 dark:text-amber-300'
                      : 'text-stone-700 dark:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800/60'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-xs font-normal text-amber-700 dark:text-amber-400">
                      Current
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-800 grid grid-cols-1 gap-2.5">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-amber-600 text-white dark:bg-amber-500 dark:text-stone-950 font-semibold text-sm hover:bg-amber-700 dark:hover:bg-amber-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <p className="text-xs text-center text-stone-600 dark:text-stone-400">
              {BUSINESS_INFO.hours}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
