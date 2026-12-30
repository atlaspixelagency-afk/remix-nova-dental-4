import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  getTreatmentTitleBySlug,
  normalizeWhatsAppNumber,
  resolveBookingPrefill,
} from './booking';

test('normalizeWhatsAppNumber strips formatting characters and handles missing values', () => {
  assert.equal(normalizeWhatsAppNumber('+1 (555) 123-4567'), '15551234567');
  assert.equal(normalizeWhatsAppNumber('  +44 20 7946 0958  '), '442079460958');
  assert.equal(normalizeWhatsAppNumber(''), '');
  assert.equal(normalizeWhatsAppNumber(undefined), '');
  assert.equal(normalizeWhatsAppNumber(null), '');
});

test('getTreatmentTitleBySlug resolves known service titles and ignores unknown slugs', () => {
  const services = [
    { slug: 'aesthetic-dentistry', plainTitle: 'Aesthetic dentistry' },
    { slug: 'veneers', plainTitle: 'Veneers' },
  ];

  assert.equal(getTreatmentTitleBySlug('veneers', services), 'Veneers');
  assert.equal(getTreatmentTitleBySlug('aesthetic-dentistry', services), 'Aesthetic dentistry');
  assert.equal(getTreatmentTitleBySlug('unknown', services), null);
  assert.equal(getTreatmentTitleBySlug('', services), null);
});

test('buildWhatsAppBookingMessage matches the exact required prefilled format', () => {
  assert.equal(
    buildWhatsAppBookingMessage('Veneers'),
    'Hello, I would like to book an appointment.\n\nTreatment: Veneers'
  );
  assert.equal(
    buildWhatsAppBookingMessage('  Aesthetic dentistry  '),
    'Hello, I would like to book an appointment.\n\nTreatment: Aesthetic dentistry'
  );
});

test('buildWhatsAppBookingUrl encodes message properly and uses normalized configured number', () => {
  const url = buildWhatsAppBookingUrl('+1 (555) 123-4567', 'Wisdom tooth extraction');
  assert.equal(
    url,
    'https://wa.me/15551234567?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment.%0A%0ATreatment%3A%20Wisdom%20tooth%20extraction'
  );

  // Round-trip decoding matches the exact required text
  const parsed = new URL(url!);
  assert.equal(parsed.origin, 'https://wa.me');
  assert.equal(parsed.pathname, '/15551234567');
  assert.equal(
    parsed.searchParams.get('text'),
    'Hello, I would like to book an appointment.\n\nTreatment: Wisdom tooth extraction'
  );
});

test('buildWhatsAppBookingUrl returns null when WhatsApp number or treatment is missing', () => {
  assert.equal(buildWhatsAppBookingUrl('', 'Braces'), null);
  assert.equal(buildWhatsAppBookingUrl('   ', 'Braces'), null);
  assert.equal(buildWhatsAppBookingUrl('15551234567', ''), null);
  assert.equal(buildWhatsAppBookingUrl('15551234567', '   '), null);
  assert.equal(buildWhatsAppBookingUrl(undefined, 'Braces'), null);
});

test('resolveBookingPrefill keeps only valid treatment slugs', () => {
  assert.deepEqual(resolveBookingPrefill({ treatment: 'implantation' }), {
    treatment: 'implantation',
  });
  assert.deepEqual(resolveBookingPrefill({ treatment: 'invalid-slug' }), {});
  assert.deepEqual(resolveBookingPrefill({}), {});
});
