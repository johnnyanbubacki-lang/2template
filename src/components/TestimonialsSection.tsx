import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Quote,
  Star,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface ReviewSlot {
  id: string;
  slotLabel: string;
  routeExample: string;
  statusLabel: string;
  message: string;
}

/**
 * Editable customer testimonial slots.
 * Intentionally structured as verified-review placeholders until genuine
 * customer feedback is collected and added by the business owner.
 */
const REVIEW_SLOTS: ReviewSlot[] = [
  {
    id: 'slot-1',
    slotLabel: 'Coimbatore Local & Airport Transfers',
    routeExample: 'Kovaipudur · Airport · City Rides',
    statusLabel: 'Awaiting Verified Customer Review',
    message:
      'Genuine customer feedback for local city rides and Coimbatore airport pickups will be published here once submitted by verified travellers.',
  },
  {
    id: 'slot-2',
    slotLabel: 'Hill Station & Family Outstation Trips',
    routeExample: 'Coimbatore to Ooty · Kodaikanal · Munnar',
    statusLabel: 'Awaiting Verified Customer Review',
    message:
      'Verified guest stories and ratings from family trips and tourist packages across the Western Ghats will appear in this slot.',
  },
  {
    id: 'slot-3',
    slotLabel: 'Corporate & Intercity Travel',
    routeExample: 'Coimbatore to Chennai · Bangalore · Palakkad',
    statusLabel: 'Awaiting Verified Customer Review',
    message:
      'Authentic reviews from business travellers and regular corporate commuters will be displayed here as they are received.',
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? REVIEW_SLOTS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === REVIEW_SLOTS.length - 1 ? 0 : prev + 1
    );
  };

  const activeSlot = REVIEW_SLOTS[activeIndex];
  const reviewShareUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}! I recently travelled with you and would like to share my review:`
  );

  return (
    <section className="bg-white py-16 lg:py-24 border-b border-[#E6DFD7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#861E2D]">
              Customer Reviews
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
              Verified traveller feedback
            </h2>
            <p className="mt-3 text-sm text-[#59524E]">
              We publish only genuine reviews shared by BM Tours &amp; Travels
              passengers—never synthetic ratings or fabricated quotes.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review slot"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D8CFC6] bg-[#FAF9F6] text-[#202020] hover:border-[#861E2D] hover:text-[#861E2D] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review slot"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D8CFC6] bg-[#FAF9F6] text-[#202020] hover:border-[#861E2D] hover:text-[#861E2D] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Active Carousel Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-2xl border border-[#E6DFD7] bg-[#FAF9F6] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1" aria-label="Rating placeholder">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 text-[#D4AF37]/50"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 text-xs font-medium text-[#6B635E]">
                    {activeSlot.statusLabel}
                  </span>
                </div>
                <Quote className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
              </div>

              <p className="mt-6 font-display text-xl sm:text-2xl leading-relaxed text-[#202020]">
                “{activeSlot.message}”
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6DFD7] pt-5">
              <div>
                <p className="text-sm font-semibold text-[#202020]">
                  {activeSlot.slotLabel}
                </p>
                <p className="text-xs text-[#6B635E] mt-0.5">
                  {activeSlot.routeExample}
                </p>
              </div>

              <div className="flex items-center gap-2" role="tablist" aria-label="Review slots">
                {REVIEW_SLOTS.map((slot, idx) => (
                  <button
                    key={slot.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`View review slot ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 bg-[#861E2D]'
                        : 'w-2.5 bg-[#D8CFC6] hover:bg-[#861E2D]/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Customer Review Submission CTA Card */}
          <div className="lg:col-span-4 rounded-2xl border border-[#E6DFD7] bg-[#5B101B] p-8 text-white flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                Travelled With Us?
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">
                Share your trip experience
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#EBDCD5]">
                Your honest feedback helps fellow Coimbatore travellers book
                with confidence. Send your review directly to M. Arul Eswara Raja
                on WhatsApp.
              </p>
            </div>

            <div className="mt-8">
              <a
                href={reviewShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-xs font-bold text-[#202020] hover:bg-[#E2C258] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Submit Feedback on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
