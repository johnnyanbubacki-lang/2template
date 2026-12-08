import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { Navbar } from './components/Navbar';
import {
  BookingPrefill,
  HeroBooking,
  TripTypeOption,
} from './components/HeroBooking';
import { HowItWorks } from './components/HowItWorks';
import { ServicesSection } from './components/ServicesSection';
import { FleetSection } from './components/FleetSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DestinationsSection } from './components/DestinationsSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(
    null
  );
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handler = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  const scrollToBookingWidget = () => {
    document
      .getElementById('booking-widget')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectVehicleForBooking = (vehicleName: string) => {
    let mapped = 'Any Suitable Cab';
    if (vehicleName.toLowerCase().includes('dzire')) {
      mapped = 'Sedan (Dzire / Equivalent)';
    } else if (vehicleName.toLowerCase().includes('innova')) {
      mapped = 'MUV (Innova Crysta / Equivalent)';
    } else if (
      vehicleName.toLowerCase().includes('baleno') ||
      vehicleName.toLowerCase().includes('i20') ||
      vehicleName.toLowerCase().includes('swift')
    ) {
      mapped = 'Hatchback (Swift / Baleno / i20)';
    } else if (vehicleName.toLowerCase().includes('premium suv')) {
      mapped = 'Premium SUV (On Enquiry)';
    }

    setBookingPrefill({
      vehicle: mapped,
      timestamp: Date.now(),
    });
    scrollToBookingWidget();
  };

  const handleExploreDestination = (
    destination: string,
    tripType: TripTypeOption
  ) => {
    setBookingPrefill({
      destination,
      tripType,
      timestamp: Date.now(),
    });
    scrollToBookingWidget();
  };

  const pageContent = (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#202020]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onBookNowClick={scrollToBookingWidget} />

      <main className="flex-1">
        <HeroBooking prefill={bookingPrefill} />
        <HowItWorks />
        <ServicesSection />
        <FleetSection
          onSelectVehicleForBooking={handleSelectVehicleForBooking}
        />
        <WhyChooseUs />
        <DestinationsSection
          onExploreDestination={handleExploreDestination}
        />
        <AboutSection />
        <TestimonialsSection />
        <ContactSection
          quotaExceeded={quotaExceeded}
          hasApiKey={Boolean(GOOGLE_MAPS_API_KEY)}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );

  if (!GOOGLE_MAPS_API_KEY) {
    return pageContent;
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      libraries={['places', 'marker']}
      language="en"
      region="IN"
    >
      {pageContent}
    </APIProvider>
  );
}
