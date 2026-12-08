import {
  Armchair,
  CalendarClock,
  CarFront,
  HeartHandshake,
  MessageCircle,
  Route,
} from 'lucide-react';

const TRUST_PILLARS = [
  {
    title: 'Convenient Booking',
    description:
      'Submit your pickup, destination, and schedule in seconds without complicated registration forms.',
    icon: CalendarClock,
  },
  {
    title: 'Customer-Focused Service',
    description:
      'Personalized attention from BM Tours & Travels owner M. Arul Eswara Raja for every enquiry.',
    icon: HeartHandshake,
  },
  {
    title: 'Comfortable Travel',
    description:
      'Air-conditioned cabs suited for relaxed city rides, airport runs, and long highway journeys.',
    icon: Armchair,
  },
  {
    title: 'Multiple Vehicle Categories',
    description:
      'Hatchbacks, Sedans, SUVs, MUVs, and Premium SUV options arranged according to your group size.',
    icon: CarFront,
  },
  {
    title: 'Flexible Travel Options',
    description:
      'Book one-way drops, round-trip packages, hourly local rentals, or custom tourist itineraries.',
    icon: Route,
  },
  {
    title: 'Direct WhatsApp Communication',
    description:
      'Clear, responsive coordination and transparent trip quotations directly over WhatsApp.',
    icon: MessageCircle,
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-[#5B101B] text-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Travel backed by personal accountability
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#EBDCD5]">
              Based in Kovaipudur, Coimbatore, BM Tours &amp; Travels focuses on
              straightforward communication, clean vehicles, and dependable
              journey planning.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-white/15 bg-[#460B14]/70 p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#861E2D] text-[#D4AF37] border border-white/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#E3D1CA]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
