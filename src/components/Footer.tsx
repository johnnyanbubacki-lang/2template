import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import {
  buildQuickChatWhatsAppUrl,
  buildServiceWhatsAppUrl,
} from '../utils/whatsapp';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const activeSocials = BUSINESS_INFO.socialLinks.filter(
    (s) => s.enabled && s.href
  );

  return (
    <footer className="bg-[#22060B] text-[#F2EAE6] border-t border-[#5B101B]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#861E2D] text-[#D4AF37] font-display text-sm font-bold border border-[#D4AF37]/30"
              >
                BM
              </span>
              <span className="font-display text-lg font-bold text-white">
                {BUSINESS_INFO.name}
              </span>
            </div>
            <p className="mt-3 font-display text-base italic text-[#D4AF37]">
              “{BUSINESS_INFO.tagline}”
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#CBB8B0]">
              Coimbatore-based cab booking &amp; travel assistance managed by{' '}
              {BUSINESS_INFO.owner}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D4AF37] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4AF37] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-[#D4AF37] transition-colors">
                  Fleet
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D4AF37] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={buildServiceWhatsAppUrl('Local City Rides')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Local Rides
                </a>
              </li>
              <li>
                <a
                  href={buildServiceWhatsAppUrl('Outstation Cabs')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Outstation
                </a>
              </li>
              <li>
                <a
                  href={buildServiceWhatsAppUrl('Airport Transfers')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Airport Transfers
                </a>
              </li>
              <li>
                <a
                  href={buildServiceWhatsAppUrl('Corporate Travel')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Corporate Travel
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Configurable Social Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
              Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2 font-semibold text-white hover:text-[#D4AF37] transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <div className="flex items-start gap-2 text-xs leading-relaxed text-[#CBB8B0]">
                <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address.short}</span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2">
                {activeSocials.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    {item.id === 'whatsapp' && (
                      <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                    )}
                    <span>{item.label}</span>
                  </a>
                ))}
                {activeSocials.length === 0 && (
                  <a
                    href={buildQuickChatWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#A9958D]">
          <p>
            © {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            Kovaipudur, Coimbatore – 641042, Tamil Nadu, India.
          </p>
        </div>
      </div>
    </footer>
  );
}
