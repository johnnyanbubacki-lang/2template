import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface NavbarProps {
  onBookNowClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onBookNowClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E6DFD7] shadow-xs'
          : 'bg-[#FAF9F6]/90 backdrop-blur-sm border-b border-[#E6DFD7]/60'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#861E2D] rounded-sm"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#861E2D] text-[#D4AF37] font-display text-sm font-bold tracking-tight border border-[#5B101B]"
          >
            BM
          </span>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#202020] group-hover:text-[#861E2D] transition-colors">
            {BUSINESS_INFO.name}
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#3A3532]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#861E2D] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#861E2D] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#861E2D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookNowClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#861E2D] px-5 py-2.5 text-xs font-semibold tracking-wide text-white hover:bg-[#5B101B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#861E2D]"
          >
            Book Your Cab
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E6DFD7] bg-white text-[#202020] hover:border-[#861E2D] hover:text-[#861E2D] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#E6DFD7] bg-[#FAF9F6] px-4 py-4 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-3 text-base font-medium text-[#202020] hover:bg-[#861E2D]/5 hover:text-[#861E2D] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#E6DFD7]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookNowClick();
                }}
                className="w-full rounded-lg bg-[#861E2D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#5B101B] transition-colors cursor-pointer"
              >
                Book Your Cab
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
