import { motion } from 'motion/react';
import { MapPin, Car, ClipboardCheck, MessageCircle } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Select Pickup & Destination',
    description:
      'Enter your Coimbatore pickup point and your local or outstation destination.',
    icon: MapPin,
  },
  {
    step: '02',
    title: 'Choose Your Vehicle',
    description:
      'Pick a comfortable Hatchback, Sedan, SUV, or MUV suited to your group and luggage.',
    icon: Car,
  },
  {
    step: '03',
    title: 'Confirm Your Travel Details',
    description:
      'Set your preferred travel date, pickup time, trip type, and passenger count.',
    icon: ClipboardCheck,
  },
  {
    step: '04',
    title: 'Book Through WhatsApp',
    description:
      'Send your prefilled enquiry directly to BM Tours & Travels for availability and quotation.',
    icon: MessageCircle,
  },
];

export function HowItWorks() {
  return (
    <section className="border-b border-[#E6DFD7] bg-[#FAF9F6] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#861E2D]">
            How It Works
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
            Simple four-step cab booking from Coimbatore
          </h2>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-10 right-10 h-px bg-[#D8CFC6]"
          />

          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative bg-[#FAF9F6]"
              >
                <div className="flex items-center gap-3">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-[#D8CFC6] bg-white text-[#861E2D] shadow-xs">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-xl font-semibold text-[#D4AF37] tabular-nums">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#202020]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#59524E]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
