import { BUSINESS_INFO } from '../data/business';

export interface BookingMessagePayload {
  name: string;
  phone: string;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  tripType: string;
  vehicle: string;
  passengers: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function formatBookingWhatsAppMessage(payload: BookingMessagePayload): string {
  return [
    `Hello ${BUSINESS_INFO.name}!`,
    '',
    'I would like to book a cab.',
    '',
    `Name: ${payload.name.trim() || 'Not provided'}`,
    `Phone: ${payload.phone.trim() || 'Not provided'}`,
    `Pickup: ${payload.pickup.trim() || 'Not provided'}`,
    `Destination: ${payload.destination.trim() || 'Not provided'}`,
    `Date: ${payload.date || 'Not specified'}`,
    `Time: ${payload.time || 'Not specified'}`,
    `Trip Type: ${payload.tripType}`,
    `Vehicle: ${payload.vehicle}`,
    `Passengers: ${payload.passengers}`,
    '',
    'Please share the availability and quotation.',
    '',
    'Thank you!',
  ].join('\n');
}

export function buildVehicleWhatsAppUrl(vehicleName: string, category: string): string {
  const message = [
    `Hello ${BUSINESS_INFO.name}!`,
    '',
    `I would like to enquire about booking a ${vehicleName} (${category}).`,
    'Please share availability and quotation for my upcoming trip.',
    '',
    'Thank you!',
  ].join('\n');
  return buildWhatsAppUrl(message);
}

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  const message = [
    `Hello ${BUSINESS_INFO.name}!`,
    '',
    `I am interested in your ${serviceTitle} service in Coimbatore.`,
    'Please share availability, vehicle options, and quotation details.',
    '',
    'Thank you!',
  ].join('\n');
  return buildWhatsAppUrl(message);
}

export function buildDestinationWhatsAppUrl(
  routeTitle: string,
  tripType: string
): string {
  const message = [
    `Hello ${BUSINESS_INFO.name}!`,
    '',
    `I would like to enquire about a cab for ${routeTitle} (${tripType}).`,
    'Please share vehicle availability and quotation.',
    '',
    'Thank you!',
  ].join('\n');
  return buildWhatsAppUrl(message);
}

export function buildContactWhatsAppUrl(
  name: string,
  phone: string,
  messageBody: string
): string {
  const message = [
    `Hello ${BUSINESS_INFO.name}!`,
    '',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Enquiry: ${messageBody.trim()}`,
    '',
    'Thank you!',
  ].join('\n');
  return buildWhatsAppUrl(message);
}

export function buildQuickChatWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}! I would like to enquire about booking a cab.`
  );
}
