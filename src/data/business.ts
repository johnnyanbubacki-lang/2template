export interface SocialLinkConfig {
  id: 'whatsapp' | 'instagram' | 'facebook' | 'maps';
  label: string;
  href: string;
  enabled: boolean;
}

export const BUSINESS_INFO = {
  name: 'BM Tours & Travels',
  shortName: 'BM Travels',
  tagline: 'Your Journey, Our Responsibility.',
  subTagline: 'Making Every Journey Comfortable.',
  owner: 'M. Arul Eswara Raja',
  phoneDisplay: '+91 99527 80809',
  phoneHref: 'tel:+919952780809',
  whatsappNumber: '919952780809',
  whatsappBaseUrl: 'https://wa.me/919952780809',
  primaryMarket: 'Coimbatore & South India',
  address: {
    line1: 'A2, O Block, New Police Quarters,',
    line2: 'Kovaipudur, Coimbatore – 641042,',
    line3: 'Tamil Nadu, India.',
    short: 'Kovaipudur, Coimbatore, Tamil Nadu.',
    full: 'A2, O Block, New Police Quarters, Kovaipudur, Coimbatore – 641042, Tamil Nadu, India.',
    mapsQuery: 'Kovaipudur, Coimbatore, Tamil Nadu 641042, India',
    mapsSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Kovaipudur+Coimbatore+641042+Tamil+Nadu+India',
  },
  socialLinks: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: 'https://wa.me/919952780809',
      enabled: true,
    },
    {
      id: 'maps',
      label: 'Google Maps',
      href: 'https://www.google.com/maps/search/?api=1&query=Kovaipudur+Coimbatore+641042+Tamil+Nadu+India',
      enabled: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: '',
      enabled: false,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: '',
      enabled: false,
    },
  ] satisfies SocialLinkConfig[],
};
