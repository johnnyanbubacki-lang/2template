export type VehicleCategory =
  | 'Hatchback'
  | 'Sedan'
  | 'SUV'
  | 'MUV'
  | 'Premium SUV';

export interface FleetVehicle {
  id: string;
  name: string;
  category: VehicleCategory;
  imageSrc: string | null;
  imageAlt: string;
  passengerCapacity: string;
  luggageCapacity: string;
  acInfo: string;
  availabilityNote: string;
  summary: string;
  editableNote: string;
}

/**
 * Business-owner editable fleet configuration.
 * Vehicle models, representative specifications, and availability notes
 * can be updated directly here without modifying UI components.
 */
export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'dzire-sedan',
    name: 'Maruti Suzuki Dzire (or Equivalent)',
    category: 'Sedan',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_9lg6vv9lg6vv9lg6__4__af603b81.png',
    imageAlt: 'Champagne gold sedan suitable for city and intercity cab travel in Coimbatore',
    passengerCapacity: 'Up to 4 Passengers (Editable)',
    luggageCapacity: 'Standard Sedan Boot (Editable)',
    acInfo: 'Full Cabin AC',
    availabilityNote: 'Confirmed on enquiry',
    summary:
      'Refined three-box sedan ideal for Coimbatore airport transfers, business meetings, and comfortable intercity journeys.',
    editableNote: 'Model & specs configurable by owner',
  },
  {
    id: 'innova-crysta-muv',
    name: 'Toyota Innova Crysta (or Equivalent)',
    category: 'MUV',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_9lg6vv9lg6vv9lg6__2__d949c9d4.png',
    imageAlt: 'White Toyota Innova Crysta MUV for family and hill station tours from Coimbatore',
    passengerCapacity: '6–7 Passengers (Editable)',
    luggageCapacity: 'Spacious Group Luggage (Editable)',
    acInfo: 'Dual-Zone / Rear AC Vents',
    availabilityNote: 'Confirmed on enquiry',
    summary:
      'Spacious multi-utility vehicle built for family holidays, Western Ghats hill climbs, and executive group travel.',
    editableNote: 'Model & specs configurable by owner',
  },
  {
    id: 'baleno-hatchback',
    name: 'Maruti Suzuki Baleno (or Equivalent)',
    category: 'Hatchback',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_9lg6vv9lg6vv9lg6__1__01fd99a1.png',
    imageAlt: 'Silver hatchback car parked outside modern building for Coimbatore local rides',
    passengerCapacity: 'Up to 4 Passengers (Editable)',
    luggageCapacity: 'Compact Travel Boot (Editable)',
    acInfo: 'Climate Control AC',
    availabilityNote: 'Confirmed on enquiry',
    summary:
      'Well-proportioned premium hatchback offering relaxed legroom for Coimbatore city commutes and day excursions.',
    editableNote: 'Model & specs configurable by owner',
  },
  {
    id: 'i20-hatchback',
    name: 'Hyundai i20 (or Equivalent)',
    category: 'Hatchback',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_9lg6vv9lg6vv9lg6_d5e8b1cd.png',
    imageAlt: 'Red Hyundai i20 hatchback vehicle for urban and short outstation cab trips',
    passengerCapacity: 'Up to 4 Passengers (Editable)',
    luggageCapacity: 'Compact Travel Boot (Editable)',
    acInfo: 'Cabin AC',
    availabilityNote: 'Confirmed on enquiry',
    summary:
      'Agile city-ready hatchback suited for solo travellers, couples, and quick point-to-point trips across Coimbatore.',
    editableNote: 'Model & specs configurable by owner',
  },
  {
    id: 'swift-hatchback',
    name: 'Maruti Suzuki Swift (or Equivalent)',
    category: 'Hatchback',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_9lg6vv9lg6vv9lg6__3__ff7d2b33.png',
    imageAlt: 'Orange hatchback cab for convenient local city rides in Coimbatore',
    passengerCapacity: 'Up to 4 Passengers (Editable)',
    luggageCapacity: 'Compact Boot (Editable)',
    acInfo: 'Cabin AC',
    availabilityNote: 'Confirmed on enquiry',
    summary:
      'Practical and nimble everyday hatchback for errands, railway station pickups, and flexible local travel.',
    editableNote: 'Model & specs configurable by owner',
  },
  {
    id: 'suv-premium-category',
    name: 'SUV & Premium SUV Category',
    category: 'Premium SUV',
    imageSrc: null,
    imageAlt: 'SUV and Premium SUV category arranged on customer request',
    passengerCapacity: '4–7 Passengers (On Request)',
    luggageCapacity: 'Extended Luggage Space (On Request)',
    acInfo: 'Multi-Row Climate AC',
    availabilityNote: 'Arranged on enquiry',
    summary:
      'Need a specific SUV or Premium SUV for VIP guests, corporate delegations, or multi-day South India tours? Share your preference on WhatsApp.',
    editableNote: 'Arranged based on route & schedule',
  },
];

export const VEHICLE_CATEGORIES: Array<'All' | VehicleCategory> = [
  'All',
  'Sedan',
  'Hatchback',
  'MUV',
  'Premium SUV',
];

export const BOOKING_VEHICLE_OPTIONS = [
  'Any Suitable Cab',
  'Hatchback (Swift / Baleno / i20)',
  'Sedan (Dzire / Equivalent)',
  'SUV (On Enquiry)',
  'MUV (Innova Crysta / Equivalent)',
  'Premium SUV (On Enquiry)',
];
