export interface TravelService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  iconName:
    | 'car'
    | 'compass'
    | 'plane'
    | 'arrowRight'
    | 'repeat'
    | 'briefcase'
    | 'users'
    | 'map';
}

export const TRAVEL_SERVICES: TravelService[] = [
  {
    id: 'local-city-rides',
    number: '01',
    title: 'Local City Rides',
    subtitle: 'Coimbatore Urban Travel',
    description:
      'Comfortable city transportation across RS Puram, Gandhipuram, Peelamedu, Race Course, and Kovaipudur with flexible local travel bookings.',
    highlights: ['Point-to-point pickups', 'Flexible hourly packages'],
    iconName: 'car',
  },
  {
    id: 'outstation-cabs',
    number: '02',
    title: 'Outstation Cabs',
    subtitle: 'Intercity Journeys',
    description:
      'Dependable long-distance journeys connecting Coimbatore with Tamil Nadu, Kerala, and Karnataka destinations at your own schedule.',
    highlights: ['Hill station & highway routes', 'Direct driver coordination'],
    iconName: 'compass',
  },
  {
    id: 'airport-transfers',
    number: '03',
    title: 'Airport Transfers',
    subtitle: 'Coimbatore & Regional Airports',
    description:
      'Pre-booked airport pickup and drop services tailored around your flight itinerary for a calm start or finish to your journey.',
    highlights: ['Coimbatore International Airport', 'Pre-scheduled pickups'],
    iconName: 'plane',
  },
  {
    id: 'one-way-trips',
    number: '04',
    title: 'One-Way Trips',
    subtitle: 'Single-Leg Intercity',
    description:
      'Convenient one-way travel bookings when you need direct drop-off service to neighbouring cities without planning a return leg.',
    highlights: ['Direct city-to-city drop', 'Tailored route quotation'],
    iconName: 'arrowRight',
  },
  {
    id: 'round-trip-packages',
    number: '05',
    title: 'Round-Trip Packages',
    subtitle: 'Return Journey Bookings',
    description:
      'Planned return journey bookings for weekend retreats, temple visits, weddings, and multi-day outstation schedules.',
    highlights: ['Multi-day flexibility', 'Dedicated cab throughout'],
    iconName: 'repeat',
  },
  {
    id: 'corporate-travel',
    number: '06',
    title: 'Corporate Travel',
    subtitle: 'Executive & Business Mobility',
    description:
      'Professional transportation for business travel, client pickups, industrial estate visits, and scheduled executive commutes.',
    highlights: ['Clean, courteous service', 'Direct booking support'],
    iconName: 'briefcase',
  },
  {
    id: 'family-trips',
    number: '07',
    title: 'Family Trips',
    subtitle: 'Comfort for Every Generation',
    description:
      'Comfortable transportation for family outings, temple circuits, and gatherings with spacious seating and luggage room.',
    highlights: ['Hatchbacks, Sedans & MUVs', 'Relaxed pace & stops'],
    iconName: 'users',
  },
  {
    id: 'tourist-packages',
    number: '08',
    title: 'Tourist Packages',
    subtitle: 'South India Sightseeing',
    description:
      'Personalized travel assistance for sightseeing and holidays across the Nilgiris, Western Ghats, and heritage circuits.',
    highlights: ['Customizable itineraries', 'Local route familiarity'],
    iconName: 'map',
  },
];
