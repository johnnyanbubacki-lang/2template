import { MapPin, MessageCircle, Phone, UserCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildQuickChatWhatsAppUrl } from '../utils/whatsapp';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#FAF9F6] py-16 lg:py-24 border-b border-[#E6DFD7]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Visual Brand Showcase */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#E6DFD7] bg-white min-h-[320px]">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_9lg6vv9lg6vv9lg6__4__af603b81.png"
                alt="BM Tours & Travels Sedan cab serving Coimbatore and Tamil Nadu"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#22060B]/90 via-[#22060B]/55 to-transparent p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                  Coimbatore Rooted
                </p>
                <p className="mt-1 font-display text-xl font-semibold">
                  {BUSINESS_INFO.name}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Company Story & Owner Details */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#861E2D]">
              About Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
              {BUSINESS_INFO.subTagline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#3A3532]">
              BM Tours &amp; Travels is a Coimbatore-based travel and cab service
              focused on making journeys convenient through accessible booking
              and personalized travel assistance.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#59524E]">
              Whether you are arranging an early morning airport drop, a family
              pilgrimage, an executive visit across industrial corridors, or a
              weekend retreat into the Western Ghats, every trip is coordinated
              with clear communication from enquiry to drop-off.
            </p>

            {/* Business Identity Details */}
            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#E6DFD7] pt-6">
              <div>
                <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                  <UserCheck className="h-4 w-4 text-[#861E2D]" />
                  <span>Proprietor</span>
                </dt>
                <dd className="mt-1.5 text-base font-semibold text-[#202020]">
                  {BUSINESS_INFO.owner}
                </dd>
              </div>

              <div>
                <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                  <Phone className="h-4 w-4 text-[#861E2D]" />
                  <span>Direct Contact</span>
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-base font-semibold text-[#202020] hover:text-[#861E2D] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="sm:col-span-2">
                <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                  <MapPin className="h-4 w-4 text-[#861E2D]" />
                  <span>Office Address</span>
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#3A3532]">
                  {BUSINESS_INFO.address.full}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={buildQuickChatWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#861E2D] px-5 py-3 text-xs font-semibold text-white hover:bg-[#5B101B] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                <span>Connect on WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8CFC6] bg-white px-5 py-3 text-xs font-semibold text-[#202020] hover:border-[#861E2D] hover:text-[#861E2D] transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#861E2D]" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
