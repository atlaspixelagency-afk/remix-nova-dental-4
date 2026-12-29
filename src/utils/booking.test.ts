import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isStep1Valid,
  formatPhoneInput,
  validateStep2,
  hasValidationErrors,
  resolveBookingPrefill,
} from './booking';

test('isStep1Valid requires both a valid treatment and doctor slug', () => {
  assert.equal(isStep1Valid({ treatment: '', doctor: '' }), false);
  assert.equal(isStep1Valid({ treatment: 'veneers', doctor: '' }), false);
  assert.equal(isStep1Valid({ treatment: 'invalid-slug', doctor: 'emily-peterson' }), false);
  assert.equal(isStep1Valid({ treatment: 'veneers', doctor: 'emily-peterson' }), true);
});

test('formatPhoneInput formats 10-digit domestic and +1 numbers cleanly', () => {
  assert.equal(formatPhoneInput('5551234567'), '(555) 123-4567');
  assert.equal(formatPhoneInput('+15551234567'), '+1 (555) 123-4567');
  assert.equal(formatPhoneInput('555'), '(555');
  assert.equal(formatPhoneInput(''), '');
});

test('validateStep2 reports required, min length, phone digits, and email syntax errors', () => {
  const emptyErrors = validateStep2({ name: '', phone: '', email: '', comment: '' });
  assert.equal(emptyErrors.name, 'Please enter your full name');
  assert.equal(emptyErrors.phone, 'Please enter your mobile number');
  assert.equal(emptyErrors.email, 'Please enter your email');
  assert.equal(hasValidationErrors(emptyErrors), true);

  const shortErrors = validateStep2({
    name: 'A',
    phone: '555123',
    email: 'invalid-email',
    comment: '',
  });
  assert.equal(shortErrors.name, 'Name must be at least 2 characters');
  assert.equal(shortErrors.phone, 'Please enter a valid mobile number');
  assert.equal(shortErrors.email, 'Please enter a valid email address');

  const validErrors = validateStep2({
    name: 'Sophia Miller',
    phone: '(555) 123-4567',
    email: 'sophia@example.com',
    comment: 'Prefer morning slot',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});

test('resolveBookingPrefill maps treatment and doctor slugs accurately', () => {
  assert.deepEqual(resolveBookingPrefill({ treatment: 'implantation', doctor: 'liam-brooks' }), {
    treatment: 'implantation',
    doctor: 'liam-brooks',
  });

  // Legacy data-book-doctor carrying a treatment slug falls back to treatment prefill cleanly
  assert.deepEqual(resolveBookingPrefill({ doctor: 'aesthetic-dentistry' }), {
    treatment: 'aesthetic-dentistry',
  });
});
