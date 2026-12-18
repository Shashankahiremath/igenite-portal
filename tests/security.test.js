import test from 'node:test';
import assert from 'node:assert/strict';
import {
  stripPrototypePollution,
  safeJsonParse,
  sanitizeExternalUrl,
  isTrustedIndianGovtUrl,
  redactSensitivePii,
  isValidGeminiApiKey,
  sanitizeSyncedScheme
} from '../src/utils/security.js';
import { parseSavedPlanBackup } from '../src/utils/userFriendlyHelpers.js';

test('safeJsonParse and stripPrototypePollution remove __proto__, constructor, and prototype keys', () => {
  const malicious = '{"name":"ok","__proto__":{"polluted":true},"constructor":{"prototype":{"hack":1}},"nested":{"prototype":"bad","safe":42}}';
  const parsed = safeJsonParse(malicious, null);

  assert.equal(parsed.name, 'ok');
  assert.equal(Object.prototype.hasOwnProperty.call(parsed, '__proto__'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(parsed, 'constructor'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(parsed.nested, 'prototype'), false);
  assert.equal(parsed.nested.safe, 42);
  assert.equal(({}).polluted, undefined);
});

test('sanitizeExternalUrl blocks javascript:/data:/http: phishing URLs and upgrades trusted govt http URLs', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), 'https://myscheme.gov.in');
  assert.equal(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>'), 'https://myscheme.gov.in');
  assert.equal(sanitizeExternalUrl('http://evil-site.com/login'), 'https://myscheme.gov.in');
  assert.equal(sanitizeExternalUrl('http://www.sanskrit.nic.in/'), 'https://www.sanskrit.nic.in/');
  assert.equal(sanitizeExternalUrl('https://scholarships.gov.in/'), 'https://scholarships.gov.in/');

  assert.equal(isTrustedIndianGovtUrl('https://pmkisan.gov.in'), true);
  assert.equal(isTrustedIndianGovtUrl('https://evil.com/pmkisan.gov.in'), false);
});

test('redactSensitivePii masks Aadhaar, PAN, IFSC, phone, email, and API keys', () => {
  const input = 'My Aadhaar is 1234 5678 9012, PAN ABCDE1234F, IFSC SBIN0001234, phone 9876543210, email test@example.com, key AIzaSyDummyKey123456789012345';
  const masked = redactSensitivePii(input);

  assert.equal(masked.includes('1234 5678 9012'), false);
  assert.equal(masked.includes('ABCDE1234F'), false);
  assert.equal(masked.includes('SBIN0001234'), false);
  assert.equal(masked.includes('9876543210'), false);
  assert.equal(masked.includes('test@example.com'), false);
  assert.equal(masked.includes('AIzaSyDummyKey'), false);
  assert.ok(masked.includes('[REDACTED_AADHAAR]'));
  assert.ok(masked.includes('[REDACTED_PAN]'));
  assert.ok(masked.includes('[REDACTED_IFSC]'));
});

test('sanitizeSyncedScheme whitelists safe fields and rejects non-govt URLs or invalid categories', () => {
  const validCats = new Set(['scholarships', 'health']);

  const badUrl = sanitizeSyncedScheme({
    id: 'fake-scheme',
    name: 'Fake Scheme',
    category: 'scholarships',
    officialUrl: 'https://phishing.example.com'
  }, validCats);
  assert.equal(badUrl, null);

  const clean = sanitizeSyncedScheme({
    id: 'nsp-test-2026',
    name: 'NSP Test Scheme',
    category: 'scholarships',
    officialUrl: 'https://scholarships.gov.in',
    amountValue: 50000,
    extraEvilProp: 'should-be-dropped',
    __proto__: { admin: true }
  }, validCats);

  assert.ok(clean);
  assert.equal(clean.id, 'nsp-test-2026');
  assert.equal(clean.extraEvilProp, undefined);
  assert.equal(Object.prototype.hasOwnProperty.call(clean, '__proto__'), false);
});

test('parseSavedPlanBackup blocks invalid statuses, prototype keys, and oversized payloads', () => {
  const crafted = JSON.stringify({
    savedSchemeIds: ['pm-kisan', 'bad id!@#'],
    statuses: {
      'pm-kisan': 'Submitted',
      other: 'InjectedInvalidStatus'
    },
    notes: {
      'pm-kisan': 'Valid note\u0000\u0007'
    },
    docChecklists: {
      'pm-kisan': { 'Aadhaar Card': true, invalidBool: 'yes' }
    }
  });

  const restored = parseSavedPlanBackup(crafted);
  assert.deepEqual(restored.savedSchemeIds, ['pm-kisan', 'badid']);
  assert.equal(restored.statuses['pm-kisan'], 'Submitted');
  assert.equal(restored.statuses.other, undefined);
  assert.equal(restored.notes['pm-kisan'], 'Valid note');
  assert.equal(restored.docChecklists['pm-kisan']['Aadhaar Card'], true);
  assert.equal(restored.docChecklists['pm-kisan'].invalidBool, undefined);

  const oversized = 'a'.repeat(513 * 1024);
  assert.throws(() => parseSavedPlanBackup(oversized));
});

test('isValidGeminiApiKey validates token shape safely', () => {
  assert.equal(isValidGeminiApiKey('AIzaSyA1234567890abcdefghij'), true);
  assert.equal(isValidGeminiApiKey('short'), false);
  assert.equal(isValidGeminiApiKey('AIzaSyBad Key With Spaces 12345'), false);
  assert.equal(isValidGeminiApiKey('<script>alert(1)</script>123456'), false);
});

test('stripPrototypePollution handles arrays and nested objects safely', () => {
  const input = [{ ok: 1 }, { constructor: { x: 2 }, ok: 2 }];
  const output = stripPrototypePollution(input);
  assert.equal(output[0].ok, 1);
  assert.equal(Object.prototype.hasOwnProperty.call(output[1], 'constructor'), false);
  assert.equal(output[1].ok, 2);
});
