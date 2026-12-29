import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizePathname,
  parseRoute,
  clampSlideIndex,
  formatSlideCounter,
} from './navigation';

test('normalizePathname strips trailing slashes, hashes, and query strings', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/services/veneers/?utm=1#top'), '/services/veneers');
  assert.equal(normalizePathname('/privacy-policy/'), '/privacy-policy');
});

test('parseRoute resolves home, all valid services, legal routes, and unknown paths', () => {
  assert.deepEqual(parseRoute('/'), { kind: 'home' });
  assert.deepEqual(parseRoute('/index.html'), { kind: 'home' });
  assert.deepEqual(parseRoute('/services/orthodontic-treatment'), {
    kind: 'service',
    slug: 'orthodontic-treatment',
  });
  assert.deepEqual(parseRoute('/privacy-policy'), { kind: 'privacy-policy' });
  assert.deepEqual(parseRoute('/terms-and-conditions'), { kind: 'terms-and-conditions' });
  assert.deepEqual(parseRoute('/services/non-existent'), {
    kind: 'not-found',
    path: '/services/non-existent',
  });
});

test('slide helpers clamp bounds and format two-digit counters', () => {
  assert.equal(clampSlideIndex(-2, 5), 0);
  assert.equal(clampSlideIndex(9, 5), 4);
  assert.equal(formatSlideCounter(0, 5), '01/05');
  assert.equal(formatSlideCounter(4, 5), '05/05');
  assert.equal(formatSlideCounter(0, 0), '00/00');
});
