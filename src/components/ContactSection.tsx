import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import {
  buildContactWhatsAppUrl,
  buildQuickChatWhatsAppUrl,
} from '../utils/whatsapp';
import { LocationMap } from './LocationMap';

interface ContactSectionProps {
  quotaExceeded: boolean;
  hasApiKey: boolean;
}

export function ContactSection({
  quotaExceeded,
  hasApiKey,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (honeypot.trim() !== '') {
      return;
    }

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\s+/g, '');
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setError('Please enter your name.');
      return;
    }

    if (!/^\+?[0-9]{10,14}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    if (cleanMsg.length < 5) {
      setError('Please enter a brief note about your travel requirement.');
      return;
    }

    const url = buildContactWhatsAppUrl(cleanName, phone.trim(), cleanMsg);
    setWhatsappUrl(url);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="contact" className="bg-[#FAF9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#861E2D]">
            Contact &amp; Location
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
            Reach BM Tours &amp; Travels in Coimbatore
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Details + Google Map */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-[#E6DFD7] bg-white p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                    Business &amp; Owner
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold text-[#202020]">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="mt-1 text-sm text-[#59524E]">
                    Owner: {BUSINESS_INFO.owner}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-[#861E2D] hover:text-[#5B101B] transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8CFC6] bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold text-[#202020] hover:border-[#861E2D] hover:text-[#861E2D] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#861E2D]" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={buildQuickChatWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#861E2D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5B101B] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#EFEAE4] pt-5 flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-[#861E2D] mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                    Office Address
                  </p>
                  <address className="mt-1 not-italic text-sm leading-relaxed text-[#3A3532]">
                    {BUSINESS_INFO.address.line1}
                    <br />
                    {BUSINESS_INFO.address.line2}
                    <br />
                    {BUSINESS_INFO.address.line3}
                  </address>
                </div>
              </div>
            </div>

            <LocationMap quotaExceeded={quotaExceeded} hasApiKey={hasApiKey} />
          </div>

          {/* Right Column: General Enquiry Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E6DFD7] bg-white p-6 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#202020]">
                  Send a Travel Enquiry
                </h3>
                <p className="mt-2 text-sm text-[#59524E]">
                  Have a custom route, corporate schedule, or multi-day tour in
                  mind? Share your message and continue directly on WhatsApp.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-4"
                  noValidate
                >
                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-name"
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
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-[#D8CFC6] bg-[#FAF9F6] py-2.5 pl-9 pr-3 text-sm text-[#202020] placeholder:text-[#968E87] focus:border-[#861E2D] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#3A3532] mb-1.5"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <div className="relative">
                      <Phone
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C]"
                      />
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg border border-[#D8CFC6] bg-[#FAF9F6] py-2.5 pl-9 pr-3 text-sm text-[#202020] placeholder:text-[#968E87] focus:border-[#861E2D] focus:bg-white focus:outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#3A3532] mb-1.5"
                    >
                      Travel Details or Question
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="Share your pickup area, destination, travel dates, or vehicle preference..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-lg border border-[#D8CFC6] bg-[#FAF9F6] p-3 text-sm text-[#202020] placeholder:text-[#968E87] focus:border-[#861E2D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-lg border border-[#861E2D]/30 bg-[#861E2D]/8 px-3.5 py-2.5 text-xs font-medium text-[#861E2D]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#861E2D] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#5B101B] transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4 text-[#D4AF37]" />
                    <span>Send Enquiry via WhatsApp</span>
                  </button>

                  {whatsappUrl && (
                    <div
                      role="status"
                      className="rounded-xl border border-emerald-700/25 bg-emerald-50 p-4 text-xs text-emerald-950 space-y-2.5"
                    >
                      <div className="flex items-center gap-2 font-semibold">
                        <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                        <span>Your enquiry is ready in WhatsApp.</span>
                      </div>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </form>
              </div>

              <div className="mt-6 border-t border-[#EFEAE4] pt-4 text-xs text-[#6B635E]">
                Direct calls are also welcomed at{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-[#861E2D] hover:underline tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                .
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
