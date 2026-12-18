import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDeadlineDate, getDeadlineInfo, sortSchemes } from '../src/utils/deadlineUtils.js';

test('parseDeadlineDate parses valid dates and ignores non-date strings', () => {
  const parsed = parseDeadlineDate('31 December 2026 (Rabi)');
  assert.ok(parsed instanceof Date);
  assert.equal(parsed.getFullYear(), 2026);
  assert.equal(parsed.getMonth(), 11);
  assert.equal(parsed.getDate(), 31);

  assert.equal(parseDeadlineDate('Always Open / Year-Round'), null);
});

test('getDeadlineInfo classifies expired, closing_soon, open_far, and continuous schemes accurately', () => {
  const ref = new Date(2026, 11, 8); // 8 Dec 2026

  const expired = getDeadlineInfo({ deadline: '31 October 2026' }, ref);
  assert.equal(expired.isExpired, true);
  assert.equal(expired.statusType, 'expired');

  const closingSoon = getDeadlineInfo({ deadline: '20 December 2026' }, ref);
  assert.equal(closingSoon.isExpired, false);
  assert.equal(closingSoon.statusType, 'closing_soon');

  const openFar = getDeadlineInfo({ deadline: '31 March 2027' }, ref);
  assert.equal(openFar.isExpired, false);
  assert.equal(openFar.statusType, 'open_far');

  const continuous = getDeadlineInfo({ deadline: 'Always Open / Continuous' }, ref);
  assert.equal(continuous.isExpired, false);
  assert.equal(continuous.statusType, 'continuous');
});

test('sortSchemes places active schemes before expired schemes', () => {
  const list = [
    { id: 'old', name: 'Old', deadline: '15 January 2025', popular: true },
    { id: 'active', name: 'Active', deadline: '31 December 2030', popular: false }
  ];
  const sorted = sortSchemes(list, 'popular');
  assert.equal(sorted[0].id, 'active');
  assert.equal(sorted[1].id, 'old');
});
