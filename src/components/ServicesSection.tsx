import {
  ArrowRight,
  Briefcase,
  Car,
  Compass,
  Map,
  MessageCircle,
  Plane,
  Repeat,
  Users,
} from 'lucide-react';
import { TRAVEL_SERVICES, TravelService } from '../data/services';
import { buildServiceWhatsAppUrl } from '../utils/whatsapp';

function ServiceIcon({ name }: { name: TravelService['iconName'] }) {
  const cls = 'h-5 w-5 text-[#861E2D]';
  switch (name) {
    case 'car':
      return <Car className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'plane':
      return <Plane className={cls} />;
    case 'arrowRight':
      return <ArrowRight className={cls} />;
    case 'repeat':
      return <Repeat className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'map':
      return <Map className={cls} />;
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-16 lg:py-24 border-b border-[#E6DFD7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#861E2D]">
              Our Services
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
              Tailored cab services for every Coimbatore &amp; outstation journey
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#59524E]">
            Every service connects directly with BM Tours &amp; Travels on
            WhatsApp for clear scheduling and personalized assistance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TRAVEL_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-xl border border-[#E6DFD7] bg-[#FAF9F6] p-6 transition-colors duration-200 hover:border-[#861E2D]/50 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E6DFD7] bg-white">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-display text-lg font-semibold text-[#D4AF37] tabular-nums">
                    {service.number}
                  </span>
                </div>

                <p className="mt-5 text-xs font-medium text-[#78716C]">
                  {service.subtitle}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#202020] group-hover:text-[#861E2D] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#59524E]">
                  {service.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B635E]">
                  {service.highlights.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6DFD7]">
                <a
                  href={buildServiceWhatsAppUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#861E2D]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#861E2D] hover:bg-[#861E2D] hover:text-white transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
