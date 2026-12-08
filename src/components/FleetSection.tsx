import { useState } from 'react';
import {
  Briefcase,
  Car,
  Check,
  MessageCircle,
  Snowflake,
  Users,
} from 'lucide-react';
import {
  FLEET_VEHICLES,
  FleetVehicle,
  VEHICLE_CATEGORIES,
  VehicleCategory,
} from '../data/fleet';
import { buildVehicleWhatsAppUrl } from '../utils/whatsapp';

interface FleetSectionProps {
  onSelectVehicleForBooking: (vehicleLabel: string) => void;
}

function VehicleImageFrame({ vehicle }: { vehicle: FleetVehicle }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!vehicle.imageSrc || imgFailed) {
    return (
      <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#2C080F] via-[#5B101B] to-[#861E2D] p-6 text-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 240 100"
          className="h-24 w-48 text-[#D4AF37]/85"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M24 68 L36 42 Q44 30 64 28 L138 28 Q162 28 178 44 L212 52 Q222 55 222 68 Z" />
          <path d="M68 32 L62 46 L112 46 L112 32 Z" strokeOpacity="0.65" />
          <path d="M120 32 L120 46 L166 46 L154 32 Z" strokeOpacity="0.65" />
          <circle cx="66" cy="70" r="14" fill="#22060B" />
          <circle cx="66" cy="70" r="6" strokeOpacity="0.8" />
          <circle cx="182" cy="70" r="14" fill="#22060B" />
          <circle cx="182" cy="70" r="6" strokeOpacity="0.8" />
        </svg>
        <p className="mt-2 font-display text-sm font-medium text-[#FAF9F6]">
          {vehicle.category} · Arranged on Request
        </p>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEAE4]">
      <img
        src={vehicle.imageSrc}
        alt={vehicle.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function FleetSection({ onSelectVehicleForBooking }: FleetSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | VehicleCategory
  >('All');

  const filteredVehicles =
    selectedCategory === 'All'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === selectedCategory);

  return (
    <section
      id="fleet"
      className="bg-[#FAF9F6] py-16 lg:py-24 border-b border-[#E6DFD7]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#861E2D]">
              Our Fleet
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
              Representative vehicles for city &amp; outstation comfort
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#59524E]">
              Choose from Hatchback, Sedan, MUV, SUV, and Premium SUV
              categories. Exact vehicle model, specifications, and schedule
              availability are confirmed directly on WhatsApp.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter fleet by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EFEAE4] p-1.5 self-start lg:self-auto"
          >
            {VEHICLE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#861E2D] text-white shadow-xs'
                      : 'text-[#3A3532] hover:bg-white/70 hover:text-[#202020]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredVehicles.map((vehicle) => (
            <article
              key={vehicle.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E6DFD7] bg-white transition-colors duration-200 hover:border-[#861E2D]/45"
            >
              <div>
                <VehicleImageFrame vehicle={vehicle} />

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6B635E]">
                    <span className="font-semibold text-[#861E2D]">
                      {vehicle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{vehicle.availabilityNote}</span>
                  </div>

                  <h3 className="mt-1.5 text-xl font-semibold text-[#202020]">
                    {vehicle.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#59524E]">
                    {vehicle.summary}
                  </p>

                  {/* Clean Structured Specifications */}
                  <dl className="mt-5 space-y-2.5 border-t border-[#EFEAE4] pt-4 text-xs text-[#3A3532]">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="inline-flex items-center gap-2 text-[#6B635E]">
                        <Users className="h-3.5 w-3.5 text-[#861E2D]" />
                        <span>Passengers</span>
                      </dt>
                      <dd className="font-medium text-right">
                        {vehicle.passengerCapacity}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <dt className="inline-flex items-center gap-2 text-[#6B635E]">
                        <Briefcase className="h-3.5 w-3.5 text-[#861E2D]" />
                        <span>Luggage</span>
                      </dt>
                      <dd className="font-medium text-right">
                        {vehicle.luggageCapacity}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <dt className="inline-flex items-center gap-2 text-[#6B635E]">
                        <Snowflake className="h-3.5 w-3.5 text-[#861E2D]" />
                        <span>Climate</span>
                      </dt>
                      <dd className="font-medium text-right">
                        {vehicle.acInfo}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="border-t border-[#EFEAE4] bg-[#FAF9F6]/60 px-6 py-4 flex items-center gap-2.5">
                <a
                  href={buildVehicleWhatsAppUrl(vehicle.name, vehicle.category)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#861E2D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5B101B] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Book Now</span>
                </a>

                <button
                  type="button"
                  onClick={() => onSelectVehicleForBooking(vehicle.name)}
                  title="Pre-fill this vehicle in the booking calculator"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D8CFC6] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#202020] hover:border-[#861E2D] hover:text-[#861E2D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Select</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-2 text-xs text-[#6B635E]">
          <Car className="h-4 w-4 text-[#861E2D] shrink-0" />
          <span>
            Representative fleet categories shown. Final vehicle model and
            tariff are shared prior to booking confirmation.
          </span>
        </div>
      </div>
    </section>
  );
}
