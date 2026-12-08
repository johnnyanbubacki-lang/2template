export interface DestinationRoute {
  id: string;
  origin: string;
  destination: string;
  title: string;
  regionLabel: string;
  description: string;
  suggestedTripType: 'One Way' | 'Round Trip' | 'Outstation';
  fareNote: string;
  theme:
    | 'ooty'
    | 'kodaikanal'
    | 'munnar'
    | 'chennai'
    | 'bangalore'
    | 'palakkad'
    | 'valparai';
}

/**
 * Editable destination routes from Coimbatore.
 * Fare notes and descriptions can be updated by the business owner at any time.
 */
export const POPULAR_DESTINATIONS: DestinationRoute[] = [
  {
    id: 'coimbatore-ooty',
    origin: 'Coimbatore',
    destination: 'Ooty',
    title: 'Coimbatore to Ooty',
    regionLabel: 'Nilgiris Hill Station',
    description:
      'Scenic climb through Mettupalayam and Coonoor tea estates to the Queen of Hill Stations.',
    suggestedTripType: 'Round Trip',
    fareNote: 'Tariff shared on WhatsApp enquiry',
    theme: 'ooty',
  },
  {
    id: 'coimbatore-kodaikanal',
    origin: 'Coimbatore',
    destination: 'Kodaikanal',
    title: 'Coimbatore to Kodaikanal',
    regionLabel: 'Palani Hills',
    description:
      'Misty pine forests, star-shaped lake views, and serene mountain viewpoints across the Palani range.',
    suggestedTripType: 'Round Trip',
    fareNote: 'Tariff shared on WhatsApp enquiry',
    theme: 'kodaikanal',
  },
  {
    id: 'coimbatore-munnar',
    origin: 'Coimbatore',
    destination: 'Munnar',
    title: 'Coimbatore to Munnar',
    regionLabel: 'Kerala Western Ghats',
    description:
      'Winding ghat roads via Udumalpet and Chinnar leading into rolling emerald tea plantations.',
    suggestedTripType: 'Round Trip',
    fareNote: 'Tariff shared on WhatsApp enquiry',
    theme: 'munnar',
  },
  {
    id: 'coimbatore-chennai',
    origin: 'Coimbatore',
    destination: 'Chennai',
    title: 'Coimbatore to Chennai',
    regionLabel: 'Tamil Nadu Capital',
    description:
      'Comfortable long-distance highway travel for business visits, family travel, or airport connections.',
    suggestedTripType: 'One Way',
    fareNote: 'Tariff shared on WhatsApp enquiry',
    theme: 'chennai',
  },
  {
    id: 'coimbatore-bangalore',
    origin: 'Coimbatore',
    destination: 'Bangalore',
    title: 'Coimbatore to Bangalore',
    regionLabel: 'Karnataka Metro Corridor',
    description:
      'Smooth intercity connectivity for corporate travellers, Kempegowda Airport drops, and weekend visits.',
    suggestedTripType: 'Outstation',
    fareNote: 'Tariff shared on WhatsApp enquiry',
    theme: 'bangalore',
  },
  {
    id: 'coimbatore-palakkad',
    origin: 'Coimbatore',
    destination: 'Palakkad',
    title: 'Coimbatore to Palakkad',
    regionLabel: 'Gateway to Kerala',
    description:
      'Short, pleasant cross-border drives through the Palakkad Gap for family events and day trips.',
    suggestedTripType: 'One Way',
    fareNote: 'Tariff shared on WhatsApp enquiry',
    theme: 'palakkad',
  },
  {
    id: 'coimbatore-valparai',
    origin: 'Coimbatore',
    destination: 'Valparai',
    title: 'Coimbatore to Valparai',
    regionLabel: 'Anamalai Rainforest',
    description:
      'Forty hairpin bends past Aliyar Dam into tranquil rainforest estates and mountain reservoirs.',
    suggestedTripType: 'Round Trip',
    fareNote: 'Tariff shared on WhatsApp enquiry',
    theme: 'valparai',
  },
];
