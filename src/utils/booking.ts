export const VALID_TREATMENT_SLUGS = [
  'aesthetic-dentistry',
  'veneers',
  'surgical-dentistry',
  'implantation',
  'orthodontic-treatment',
  'professional-hygiene',
  'teeth-whitening',
  'braces',
  'wisdom-tooth-extraction',
] as const;

export const VALID_DOCTOR_SLUGS = [
  'emily-peterson',
  'adrian-keller',
  'olivia-hartman',
  'marcus-bennett',
  'liam-brooks',
] as const;

export type TreatmentSlug = (typeof VALID_TREATMENT_SLUGS)[number];
export type DoctorSlug = (typeof VALID_DOCTOR_SLUGS)[number];

export interface BookingPrefill {
  treatment?: TreatmentSlug;
}

export function isTreatmentSlug(value: string | undefined | null): value is TreatmentSlug {
  return Boolean(value && (VALID_TREATMENT_SLUGS as readonly string[]).includes(value));
}

export function isDoctorSlug(value: string | undefined | null): value is DoctorSlug {
  return Boolean(value && (VALID_DOCTOR_SLUGS as readonly string[]).includes(value));
}

/**
 * Resolves treatment prefill from trigger attributes or explicit booking context.
 */
export function resolveBookingPrefill(input: {
  treatment?: string | null;
}): BookingPrefill {
  const prefill: BookingPrefill = {};
  if (isTreatmentSlug(input.treatment)) {
    prefill.treatment = input.treatment;
  }
  return prefill;
}

/**
 * Strips all non-digit characters so WhatsApp click-to-chat URLs use digits only.
 */
export function normalizeWhatsAppNumber(raw: string | undefined | null): string {
  if (!raw) return '';
  return raw.replace(/\D/g, '');
}

/**
 * Resolves the human-readable treatment title from the configured services list.
 */
export function getTreatmentTitleBySlug(
  slug: string | undefined | null,
  services: ReadonlyArray<{ slug: string; plainTitle: string }>
): string | null {
  if (!slug) return null;
  const match = services.find((service) => service.slug === slug);
  return match ? match.plainTitle : null;
}

/**
 * Builds the exact prefilled WhatsApp booking message required for click-to-chat.
 */
export function buildWhatsAppBookingMessage(treatmentTitle: string): string {
  return `Hello, I would like to book an appointment.\n\nTreatment: ${treatmentTitle.trim()}`;
}

/**
 * Builds a properly encoded WhatsApp click-to-chat URL using the configured clinic number.
 * Returns null if either the WhatsApp number or treatment title is missing.
 */
export function buildWhatsAppBookingUrl(
  whatsappNumber: string | undefined | null,
  treatmentTitle: string | undefined | null
): string | null {
  const normalizedNumber = normalizeWhatsAppNumber(whatsappNumber);
  const trimmedTitle = treatmentTitle?.trim() ?? '';

  if (!normalizedNumber || !trimmedTitle) {
    return null;
  }

  const message = buildWhatsAppBookingMessage(trimmedTitle);
  return `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(message)}`;
}
