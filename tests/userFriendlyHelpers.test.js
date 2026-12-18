import test from 'node:test';
import assert from 'node:assert/strict';
import {
  matchesPersonaFilter,
  getSpeechLocale,
  buildSchemeCalendarIcs,
  getSchemeShareUrl,
  buildSavedPlanBackup,
  parseSavedPlanBackup
} from '../src/utils/userFriendlyHelpers.js';

test('matchesPersonaFilter filters health and business personas accurately', () => {
  const healthScheme = {
    id: 'ayushman',
    name: 'Ayushman Bharat PM-JAY',
    category: 'health',
    targetAudience: ['Families'],
    overview: 'Cashless hospital insurance'
  };
  const scholarshipScheme = {
    id: 'post-matric',
    name: 'Post Matric Scholarship',
    category: 'scholarships',
    targetAudience: ['Students'],
    overview: 'Tuition support for college students'
  };
  const businessScheme = {
    id: 'mudra',
    name: 'PM Mudra Yojana',
    category: 'business',
    targetAudience: ['Small Entrepreneurs'],
    overview: 'Collateral-free MSME loan'
  };

  assert.equal(matchesPersonaFilter(healthScheme, 'health'), true);
  assert.equal(matchesPersonaFilter(scholarshipScheme, 'health'), false);

  assert.equal(matchesPersonaFilter(businessScheme, 'business'), true);
  assert.equal(matchesPersonaFilter(healthScheme, 'business'), false);

  assert.equal(matchesPersonaFilter(scholarshipScheme, 'all'), true);
});

test('buildSchemeCalendarIcs creates valid RFC 5545 reminder for dated deadlines and null for continuous', () => {
  const dated = buildSchemeCalendarIcs({
    id: 'pm-vidyalaxmi-2026',
    name: 'PM Vidyalaxmi Scheme',
    deadline: '31 December 2026',
    ministry: 'Ministry of Education',
    maxBenefit: 'Up to ₹7.5 Lakh',
    officialUrl: 'https://pmvidyalaxmi.gov.in'
  });

  assert.ok(dated);
  assert.equal(dated.filename, 'pm-vidyalaxmi-2026-deadline.ics');
  assert.ok(dated.icsContent.includes('BEGIN:VCALENDAR'));
  assert.ok(dated.icsContent.includes('DTSTART;VALUE=DATE:20261231'));
  assert.ok(dated.icsContent.includes('TRIGGER:-P7D'));
  assert.ok(dated.icsContent.includes('END:VCALENDAR'));

  const continuous = buildSchemeCalendarIcs({
    id: 'pm-kisan',
    name: 'PM-KISAN',
    deadline: 'Always Open / Year-Round'
  });
  assert.equal(continuous, null);
});

test('buildSavedPlanBackup and parseSavedPlanBackup round-trip cleanly and reject invalid JSON', () => {
  const backup = buildSavedPlanBackup({
    savedIds: ['pm-kisan', 'pm-kisan', 'ayushman'],
    statuses: { 'pm-kisan': 'Submitted' },
    notes: { 'pm-kisan': 'App #12345' },
    docChecklists: { ayushman: { 'Aadhaar Card': true } }
  });

  const restored = parseSavedPlanBackup(JSON.stringify(backup));
  assert.deepEqual(restored.savedSchemeIds, ['pm-kisan', 'ayushman']);
  assert.equal(restored.statuses['pm-kisan'], 'Submitted');
  assert.equal(restored.notes['pm-kisan'], 'App #12345');
  assert.equal(restored.docChecklists.ayushman['Aadhaar Card'], true);

  assert.throws(() => parseSavedPlanBackup('{"bad":true}'));
});

test('getSchemeShareUrl and getSpeechLocale return expected formats', () => {
  assert.equal(getSchemeShareUrl('pm-kisan'), '#/scheme/pm-kisan');
  assert.equal(getSpeechLocale('hi'), 'hi-IN');
  assert.equal(getSpeechLocale('kn'), 'kn-IN');
  assert.equal(getSpeechLocale('unknown'), 'en-IN');
});
