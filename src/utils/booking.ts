export interface BookingStepMeta {
  step: 1 | 2 | 3;
  label: string;
}

export const BOOKING_STEPS: BookingStepMeta[] = [
  { step: 1, label: 'Service' },
  { step: 2, label: 'Contact details' },
  { step: 3, label: 'Confirmation' },
];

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

export interface BookingStep1State {
  treatment: string;
  doctor: string;
}

export interface BookingContactValues {
  name: string;
  phone: string;
  email: string;
  comment: string;
}

export interface BookingContactErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export interface BookingPrefill {
  treatment?: TreatmentSlug;
  doctor?: DoctorSlug;
}

export function isTreatmentSlug(value: string | undefined | null): value is TreatmentSlug {
  return Boolean(value && (VALID_TREATMENT_SLUGS as readonly string[]).includes(value));
}

export function isDoctorSlug(value: string | undefined | null): value is DoctorSlug {
  return Boolean(value && (VALID_DOCTOR_SLUGS as readonly string[]).includes(value));
}

export function isStep1Valid(state: BookingStep1State): boolean {
  return isTreatmentSlug(state.treatment) && isDoctorSlug(state.doctor);
}

/**
 * Normalizes a phone string into digits and formats US/international-like 10-digit numbers
 * cleanly without relying on jQuery Inputmask. Preserves leading '+' or formats 10-digit
 * numbers as `(XXX) XXX-XXXX`.
 */
export function formatPhoneInput(raw: string): string {
  const trimmed = raw.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = raw.replace(/\D/g, '').slice(0, 15);

  if (!digits) {
    return hasPlus ? '+' : '';
  }

  if (hasPlus) {
    if (digits.startsWith('1') && digits.length <= 11) {
      const national = digits.slice(1);
      if (national.length === 0) return '+1';
      if (national.length <= 3) return `+1 (${national}`;
      if (national.length <= 6) return `+1 (${national.slice(0, 3)}) ${national.slice(3)}`;
      return `+1 (${national.slice(0, 3)}) ${national.slice(3, 6)}-${national.slice(6, 10)}`;
    }
    return `+${digits}`;
  }

  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  }
  return `+${digits}`;
}

export function countPhoneDigits(value: string): number {
  return value.replace(/\D/g, '').length;
}

export function validateStep2(values: BookingContactValues): BookingContactErrors {
  const errors: BookingContactErrors = {};
  const trimmedName = values.name.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedEmail = values.email.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your full name';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  const digitCount = countPhoneDigits(trimmedPhone);
  if (!trimmedPhone) {
    errors.phone = 'Please enter your mobile number';
  } else if (digitCount < 10) {
    errors.phone = 'Please enter a valid mobile number';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email';
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address';
  }

  return errors;
}

export function hasValidationErrors(errors: BookingContactErrors): boolean {
  return Boolean(errors.name || errors.phone || errors.email);
}

/**
 * Resolves prefill parameters from trigger attributes or explicit booking context.
 * Also safely maps known treatment slugs if passed via legacy `bookDoctor` attribute.
 */
export function resolveBookingPrefill(input: {
  treatment?: string | null;
  doctor?: string | null;
}): BookingPrefill {
  const prefill: BookingPrefill = {};
  if (isTreatmentSlug(input.treatment)) {
    prefill.treatment = input.treatment;
  } else if (isTreatmentSlug(input.doctor)) {
    prefill.treatment = input.doctor;
  }

  if (isDoctorSlug(input.doctor)) {
    prefill.doctor = input.doctor;
  }
  return prefill;
}
