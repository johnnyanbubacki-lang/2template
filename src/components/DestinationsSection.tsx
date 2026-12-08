import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { DestinationRoute, POPULAR_DESTINATIONS } from '../data/destinations';
import { buildDestinationWhatsAppUrl } from '../utils/whatsapp';
import { TripTypeOption } from './HeroBooking';

interface DestinationsSectionProps {
  onExploreDestination: (destination: string, tripType: TripTypeOption) => void;
}

function DestinationArtwork({ theme }: { theme: DestinationRoute['theme'] }) {
  // Custom inline SVG landscape & skyline route art in Burgundy & Gold
  return (
    <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-[#2B080F] via-[#5B101B] to-[#861E2D]">
      <svg
        aria-hidden="true"
        viewBox="0 0 360 160"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`gold-${theme}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FAF9F6" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Sun / Moon Horizon Disc */}
        <circle
          cx={theme === 'chennai' || theme === 'bangalore' ? 295 : 75}
          cy="44"
          r="20"
          fill="#D4AF37"
          fillOpacity="0.22"
        />

        {(theme === 'ooty' ||
          theme === 'kodaikanal' ||
          theme === 'munnar' ||
          theme === 'valparai') && (
          <>
            <path
              d="M0 140 L55 88 L112 115 L182 62 L252 108 L315 76 L360 105 L360 160 L0 160 Z"
              fill={`url(#gold-${theme})`}
            />
            <path
              d="M0 150 Q90 102 180 124 T360 112 L360 160 L0 160 Z"
              fill="#1E0509"
              fillOpacity="0.55"
            />
            {/* Winding Ghat Road Ribbon */}
            <path
              d="M125 160 Q175 136 145 118 T195 88"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeOpacity="0.75"
            />
          </>
        )}

        {(theme === 'chennai' || theme === 'bangalore') && (
          <>
            {/* Architectural City Skyline Silhouette */}
            <path
              d="M0 160 L0 122 L28 122 L28 96 L58 96 L58 118 L86 118 L86 78 L124 78 L124 112 L156 112 L156 64 L196 64 L196 108 L228 108 L228 84 L268 84 L268 120 L306 120 L306 94 L336 94 L336 124 L360 124 L360 160 Z"
              fill="#1E0509"
              fillOpacity="0.55"
            />
            <path
              d="M0 142 Q180 126 360 142"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.75"
              strokeOpacity="0.7"
            />
          </>
        )}

        {theme === 'palakkad' && (
          <>
            {/* Palakkad Gap Twin Ridges & Highway */}
            <path
              d="M0 160 L0 74 L95 104 L145 130 L215 130 L265 102 L360 72 L360 160 Z"
              fill="#1E0509"
              fillOpacity="0.52"
            />
            <path
              d="M180 160 L180 128"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </>
        )}
      </svg>

      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#FAF9F6]">
        <span className="inline-flex items-center gap-1.5 font-medium tracking-wide">
          <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>From Coimbatore</span>
        </span>
        <span className="font-medium text-[#D4AF37]">
          {theme === 'chennai' || theme === 'bangalore'
            ? 'Highway Corridor'
            : 'Scenic Route'}
        </span>
      </div>
    </div>
  );
}

export function DestinationsSection({
  onExploreDestination,
}: DestinationsSectionProps) {
  return (
    <section
      id="destinations"
      className="bg-white py-16 lg:py-24 border-b border-[#E6DFD7]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#861E2D]">
              Popular Destinations
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
              Curated outstation routes from Coimbatore
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#59524E]">
            Hill stations, metro corridors, and cross-border Kerala journeys.
            Fares are tailored by trip type and vehicle choice.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POPULAR_DESTINATIONS.map((route, idx) => (
            <article
              key={route.id}
              className={`flex flex-col justify-between overflow-hidden rounded-xl border border-[#E6DFD7] bg-[#FAF9F6] transition-colors hover:border-[#861E2D]/45 ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <DestinationArtwork theme={route.theme} />

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B635E]">
                    <span className="font-semibold text-[#861E2D]">
                      {route.regionLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{route.suggestedTripType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{route.fareNote}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-semibold text-[#202020]">
                    {route.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#59524E]">
                    {route.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E6DFD7] bg-white px-6 py-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onExploreDestination(
                      route.destination,
                      route.suggestedTripType
                    )
                  }
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#861E2D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5B101B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore &amp; Book</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
                </button>

                <a
                  href={buildDestinationWhatsAppUrl(
                    route.title,
                    route.suggestedTripType
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D8CFC6] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-semibold text-[#202020] hover:border-[#861E2D] hover:text-[#861E2D] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#861E2D]" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
