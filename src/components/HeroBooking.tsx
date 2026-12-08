import { FormEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
  Users,
  Car,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { BOOKING_VEHICLE_OPTIONS } from '../data/fleet';
import { useAutocompleteSuggestions } from '../hooks/useAutocompleteSuggestions';
import {
  buildQuickChatWhatsAppUrl,
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
} from '../utils/whatsapp';

export interface BookingPrefill {
  destination?: string;
  tripType?: TripTypeOption;
  vehicle?: string;
  timestamp: number;
}

export type TripTypeOption =
  | 'One Way'
  | 'Round Trip'
  | 'Local Rental'
  | 'Outstation';

const TRIP_TYPES: TripTypeOption[] = [
  'One Way',
  'Round Trip',
  'Local Rental',
  'Outstation',
];

const QUICK_PICKUPS = [
  'Kovaipudur, Coimbatore',
  'Coimbatore International Airport',
  'Coimbatore Railway Junction',
  'Gandhipuram, Coimbatore',
  'RS Puram, Coimbatore',
];

const QUICK_DROPS = [
  'Ooty',
  'Kodaikanal',
  'Munnar',
  'Bangalore',
  'Chennai',
  'Valparai',
];

interface HeroBookingProps {
  prefill: BookingPrefill | null;
}

export function HeroBooking({ prefill }: HeroBookingProps) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('09:00');
  const [tripType, setTripType] = useState<TripTypeOption>('One Way');
  const [passengers, setPassengers] = useState('2');
  const [vehicle, setVehicle] = useState(BOOKING_VEHICLE_OPTIONS[0]);
  const [honeypot, setHoneypot] = useState('');

  const [pickupFocused, setPickupFocused] = useState(false);
  const [dropFocused, setDropFocused] = useState(false);

  const [formError, setFormError] = useState<string | null>(null);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(
    null
  );
  const [submittedMessagePreview, setSubmittedMessagePreview] = useState<
    string | null
  >(null);

  const pickupInputRef = useRef<HTMLInputElement | null>(null);

  const pickupAutocomplete = useAutocompleteSuggestions(pickup, pickupFocused);
  const dropAutocomplete = useAutocompleteSuggestions(destination, dropFocused);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.destination) setDestination(prefill.destination);
    if (prefill.tripType) setTripType(prefill.tripType);
    if (prefill.vehicle) setVehicle(prefill.vehicle);
    setSubmittedWhatsAppUrl(null);
    setFormError(null);
  }, [prefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Silent honeypot spam guard
    if (honeypot.trim() !== '') {
      return;
    }

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\s+/g, '');
    const cleanPickup = pickup.trim();
    const cleanDrop = destination.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }

    if (!/^\+?[0-9]{10,14}$/.test(cleanPhone)) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (cleanPickup.length < 2) {
      setFormError('Please enter your pickup location in Coimbatore or nearby.');
      return;
    }

    if (cleanDrop.length < 2) {
      setFormError('Please enter your destination or drop location.');
      return;
    }

    if (!date) {
      setFormError('Please select a travel date.');
      return;
    }

    const message = formatBookingWhatsAppMessage({
      name: cleanName,
      phone: phone.trim(),
      pickup: cleanPickup,
      destination: cleanDrop,
      date,
      time,
      tripType,
      vehicle,
      passengers,
    });

    const url = buildWhatsAppUrl(message);
    setSubmittedMessagePreview(message);
    setSubmittedWhatsAppUrl(url);

    // Trigger clean external link anchor click (avoids window.open / iframe blocks)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#22060B] text-white"
    >
      {/* Hero Vehicle Backdrop with Editorial Burgundy/Wine Scrim */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/assets/aistudio/Gemini_Generated_Image_9lg6vv9lg6vv9lg6__2__d949c9d4.png"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#22060B]/96 via-[#5B101B]/85 to-[#22060B]/88" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#22060B] via-transparent to-[#22060B]/50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Brand Proposition & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:pt-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Coimbatore · Tamil Nadu · South India
            </p>

            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem] [text-wrap:balance]">
              {BUSINESS_INFO.tagline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F2EAE6] sm:text-lg">
              Experience comfortable, reliable and convenient travel with BM
              Tours &amp; Travels. Your journey starts with just one booking.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('booking-widget')
                    ?.scrollIntoView({ behavior: 'smooth' });
                  pickupInputRef.current?.focus();
                }}
                className="inline-flex items-center justify-center rounded-lg bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#202020] hover:bg-[#E2C258] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                Book Your Cab
              </button>

              <a
                href={buildQuickChatWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Direct Contact Line & Clean Unboxed Trust Highlights */}
            <div className="mt-8 border-t border-white/15 pt-6 space-y-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#FAF9F6]">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold hover:text-[#D4AF37] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-white/30 hidden sm:inline">
                  |
                </span>
                <span className="text-[#E6DAD4]">
                  Kovaipudur, Coimbatore – 641042
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#E0D2CB]">
                <span>Local &amp; Outstation Cabs</span>
                <span aria-hidden="true" className="text-[#D4AF37]">
                  ·
                </span>
                <span>Direct Owner Coordination</span>
                <span aria-hidden="true" className="text-[#D4AF37]">
                  ·
                </span>
                <span>Instant WhatsApp Confirmation</span>
                <span aria-hidden="true" className="text-[#D4AF37]">
                  ·
                </span>
                <span>Coimbatore Airport Transfers</span>
              </div>
            </div>

            {/* Secondary Featured Sedan Thumbnail Strip */}
            <div className="mt-8 hidden sm:grid grid-cols-3 gap-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-white/15 bg-black/25">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_9lg6vv9lg6vv9lg6__4__af603b81.png"
                  alt="Dzire Sedan cab in Coimbatore"
                  referrerPolicy="no-referrer"
                  className="h-20 w-full object-cover"
                />
                <p className="px-2.5 py-1.5 text-[11px] font-medium text-[#F2EAE6] truncate">
                  Sedan · City &amp; Airport
                </p>
              </div>
              <div className="overflow-hidden rounded-lg border border-white/15 bg-black/25">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_9lg6vv9lg6vv9lg6__2__d949c9d4.png"
                  alt="Innova Crysta MUV for outstation family trips"
                  referrerPolicy="no-referrer"
                  className="h-20 w-full object-cover"
                />
                <p className="px-2.5 py-1.5 text-[11px] font-medium text-[#F2EAE6] truncate">
                  MUV · Family &amp; Hills
                </p>
              </div>
              <div className="overflow-hidden rounded-lg border border-white/15 bg-black/25">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_9lg6vv9lg6vv9lg6__1__01fd99a1.png"
                  alt="Baleno Hatchback for local rides"
                  referrerPolicy="no-referrer"
                  className="h-20 w-full object-cover"
                />
                <p className="px-2.5 py-1.5 text-[11px] font-medium text-[#F2EAE6] truncate">
                  Hatchback · Daily Rides
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Floating Interactive Cab Booking Widget */}
          <motion.div
            id="booking-widget"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl bg-[#FAF9F6] p-6 sm:p-8 text-[#202020] shadow-2xl border border-[#E6DFD7]">
              <div className="flex items-start justify-between gap-4 border-b border-[#E6DFD7] pb-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#202020]">
                    Quick Cab Enquiry
                  </h2>
                  <p className="mt-1 text-xs text-[#59524E]">
                    Enter your journey details to get instant availability &amp;
                    quotation via WhatsApp.
                  </p>
                </div>
                <ShieldCheck
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 text-[#861E2D]"
                />
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                {/* Honeypot Spam Protection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="booking-company-website">Website</label>
                  <input
                    id="booking-company-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Trip Type Segmented Control */}
                <div>
                  <span className="block text-xs font-semibold text-[#3A3532] mb-2">
                    Trip Type
                  </span>
                  <div
                    role="group"
                    aria-label="Trip Type"
                    className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-xl bg-[#EFEAE4] p-1"
                  >
                    {TRIP_TYPES.map((type) => {
                      const active = tripType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setTripType(type)}
                          className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                            active
                              ? 'bg-[#861E2D] text-white shadow-xs'
                              : 'text-[#3A3532] hover:text-[#202020] hover:bg-white/60'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Customer Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-[#3A3532] mb-1.5"
                    >
                      Your Name
                    </label>
                    <div className="relative">
                      <User
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C]"
                      />
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-[#D8CFC6] bg-white py-2.5 pl-9 pr-3 text-sm text-[#202020] placeholder:text-[#968E87] focus:border-[#861E2D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold text-[#3A3532] mb-1.5"
                    >
                      Mobile / WhatsApp Number
                    </label>
                    <div className="relative">
                      <Phone
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C]"
                      />
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg border border-[#D8CFC6] bg-white py-2.5 pl-9 pr-3 text-sm text-[#202020] placeholder:text-[#968E87] focus:border-[#861E2D] focus:outline-none tabular-nums"
                      />
                    </div>
                  </div>
                </div>

                {/* Pickup Location with Autocomplete */}
                <div className="relative">
                  <label
                    htmlFor="booking-pickup"
                    className="block text-xs font-semibold text-[#3A3532] mb-1.5"
                  >
                    1. Pickup Location
                  </label>
                  <div className="relative">
                    <MapPin
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#861E2D]"
                    />
                    <input
                      ref={pickupInputRef}
                      id="booking-pickup"
                      type="text"
                      required
                      placeholder="e.g. Kovaipudur, Gandhipuram, Coimbatore Airport"
                      value={pickup}
                      onFocus={() => setPickupFocused(true)}
                      onBlur={() => {
                        window.setTimeout(() => setPickupFocused(false), 180);
                      }}
                      onChange={(e) => setPickup(e.target.value)}
                      className="w-full rounded-lg border border-[#D8CFC6] bg-white py-2.5 pl-9 pr-3 text-sm text-[#202020] placeholder:text-[#968E87] focus:border-[#861E2D] focus:outline-none"
                    />
                  </div>

                  {/* Quick Coimbatore Pickup Shortcuts */}
                  {pickupFocused && pickup.trim().length < 3 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {QUICK_PICKUPS.map((spot) => (
                        <button
                          key={spot}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setPickup(spot);
                            setPickupFocused(false);
                          }}
                          className="rounded-md border border-[#E6DFD7] bg-white px-2 py-1 text-[11px] font-medium text-[#3A3532] hover:border-[#861E2D] hover:text-[#861E2D] transition-colors cursor-pointer"
                        >
                          {spot}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Google Places Suggestions */}
                  {pickupFocused && pickupAutocomplete.suggestions.length > 0 && (
                    <ul
                      role="listbox"
                      aria-label="Pickup location suggestions"
                      className="absolute z-20 mt-1 w-full rounded-lg border border-[#D8CFC6] bg-white py-1 shadow-lg max-h-48 overflow-auto"
                    >
                      {pickupAutocomplete.suggestions.map((item, idx) => {
                        const text = item.placePrediction?.text.text;
                        if (!text) return null;
                        return (
                          <li key={item.placePrediction?.placeId || idx}>
                            <button
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setPickup(text);
                                setPickupFocused(false);
                                pickupAutocomplete.resetSession();
                              }}
                              className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-[#202020] hover:bg-[#FAF9F6] hover:text-[#861E2D] cursor-pointer"
                            >
                              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#861E2D]" />
                              <span className="truncate">{text}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* Drop Location with Autocomplete */}
                <div className="relative">
                  <label
                    htmlFor="booking-drop"
                    className="block text-xs font-semibold text-[#3A3532] mb-1.5"
                  >
                    2. Drop Location
                  </label>
                  <div className="relative">
                    <MapPin
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#D4AF37]"
                    />
                    <input
                      id="booking-drop"
                      type="text"
                      required
                      placeholder="e.g. Ooty, Kodaikanal, Munnar, Chennai, Bangalore"
                      value={destination}
                      onFocus={() => setDropFocused(true)}
                      onBlur={() => {
                        window.setTimeout(() => setDropFocused(false), 180);
                      }}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full rounded-lg border border-[#D8CFC6] bg-white py-2.5 pl-9 pr-3 text-sm text-[#202020] placeholder:text-[#968E87] focus:border-[#861E2D] focus:outline-none"
                    />
                  </div>

                  {dropFocused && destination.trim().length < 3 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {QUICK_DROPS.map((spot) => (
                        <button
                          key={spot}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setDestination(spot);
                            setDropFocused(false);
                          }}
                          className="rounded-md border border-[#E6DFD7] bg-white px-2 py-1 text-[11px] font-medium text-[#3A3532] hover:border-[#861E2D] hover:text-[#861E2D] transition-colors cursor-pointer"
                        >
                          {spot}
                        </button>
                      ))}
                    </div>
                  )}

                  {dropFocused && dropAutocomplete.suggestions.length > 0 && (
                    <ul
                      role="listbox"
                      aria-label="Drop location suggestions"
                      className="absolute z-20 mt-1 w-full rounded-lg border border-[#D8CFC6] bg-white py-1 shadow-lg max-h-48 overflow-auto"
                    >
                      {dropAutocomplete.suggestions.map((item, idx) => {
                        const text = item.placePrediction?.text.text;
                        if (!text) return null;
                        return (
                          <li key={item.placePrediction?.placeId || idx}>
                            <button
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setDestination(text);
                                setDropFocused(false);
                                dropAutocomplete.resetSession();
                              }}
                              className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-[#202020] hover:bg-[#FAF9F6] hover:text-[#861E2D] cursor-pointer"
                            >
                              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                              <span className="truncate">{text}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold text-[#3A3532] mb-1.5"
                    >
                      3. Pickup Date
                    </label>
                    <div className="relative">
                      <Calendar
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C]"
                      />
                      <input
                        id="booking-date"
                        type="date"
                        min={todayStr}
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-lg border border-[#D8CFC6] bg-white py-2.5 pl-9 pr-3 text-sm text-[#202020] focus:border-[#861E2D] focus:outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs font-semibold text-[#3A3532] mb-1.5"
                    >
                      4. Pickup Time
                    </label>
                    <div className="relative">
                      <Clock
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C]"
                      />
                      <input
                        id="booking-time"
                        type="time"
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full rounded-lg border border-[#D8CFC6] bg-white py-2.5 pl-9 pr-3 text-sm text-[#202020] focus:border-[#861E2D] focus:outline-none tabular-nums"
                      />
                    </div>
                  </div>
                </div>

                {/* Passengers & Vehicle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="booking-passengers"
                      className="block text-xs font-semibold text-[#3A3532] mb-1.5"
                    >
                      5. Passengers
                    </label>
                    <div className="relative">
                      <Users
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C]"
                      />
                      <select
                        id="booking-passengers"
                        value={passengers}
                        onChange={(e) => setPassengers(e.target.value)}
                        className="w-full rounded-lg border border-[#D8CFC6] bg-white py-2.5 pl-9 pr-3 text-sm text-[#202020] focus:border-[#861E2D] focus:outline-none tabular-nums"
                      >
                        <option value="1">1 Passenger</option>
                        <option value="2">2 Passengers</option>
                        <option value="3">3 Passengers</option>
                        <option value="4">4 Passengers</option>
                        <option value="5">5 Passengers</option>
                        <option value="6">6 Passengers</option>
                        <option value="7+">7+ Passengers (Group)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-xs font-semibold text-[#3A3532] mb-1.5"
                    >
                      6. Select Vehicle
                    </label>
                    <div className="relative">
                      <Car
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C]"
                      />
                      <select
                        id="booking-vehicle"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        className="w-full rounded-lg border border-[#D8CFC6] bg-white py-2.5 pl-9 pr-3 text-sm text-[#202020] focus:border-[#861E2D] focus:outline-none"
                      >
                        {BOOKING_VEHICLE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Validation Error */}
                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-[#861E2D]/30 bg-[#861E2D]/8 px-3.5 py-2.5 text-xs font-medium text-[#861E2D]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                {/* Submit CTA */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#861E2D] px-6 py-3.5 text-sm font-bold tracking-wider text-white hover:bg-[#5B101B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#861E2D]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                  <span>CHECK AVAILABILITY</span>
                </button>

                {/* Confirmation Preview & Direct WhatsApp Link */}
                {submittedWhatsAppUrl && submittedMessagePreview && (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-700/25 bg-emerald-50 p-4 text-xs text-emerald-950 space-y-2.5"
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                      <span>
                        Your WhatsApp enquiry is formatted and ready to send.
                      </span>
                    </div>
                    <pre className="whitespace-pre-wrap rounded-lg bg-white/80 p-2.5 font-sans text-[11px] leading-relaxed text-[#202020] border border-emerald-700/15">
                      {submittedMessagePreview}
                    </pre>
                    <a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
                    >
                      <span>Open WhatsApp with Booking Details</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
