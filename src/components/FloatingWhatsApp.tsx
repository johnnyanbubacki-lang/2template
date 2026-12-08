import { MessageCircle } from 'lucide-react';
import { buildQuickChatWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildQuickChatWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BM Tours & Travels on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#1F7A4D] px-4 text-white shadow-lg border border-white/20 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#19633E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp Booking
      </span>
    </a>
  );
}
