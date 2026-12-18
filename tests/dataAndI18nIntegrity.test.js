import test from 'node:test';
import assert from 'node:assert/strict';
import { SCHEMES_DATA, CATEGORIES } from '../src/data/schemesData.js';
import { isOfficialGovtUrl } from '../src/utils/schemesSyncService.js';
import { CURRENCY_LANGUAGES, TRANSLATIONS, t } from '../src/i18n/translations.js';

test('SCHEMES_DATA contains unique valid schemes with official government URLs', () => {
  assert.ok(SCHEMES_DATA.length >= 82);
  const validCategories = new Set(CATEGORIES.map(c => c.id));
  const ids = new Set();

  for (const scheme of SCHEMES_DATA) {
    assert.ok(scheme.id && typeof scheme.id === 'string');
    assert.equal(ids.has(scheme.id), false, `Duplicate scheme id: ${scheme.id}`);
    ids.add(scheme.id);

    assert.ok(scheme.name && typeof scheme.name === 'string');
    assert.ok(validCategories.has(scheme.category), `Invalid category ${scheme.category} on ${scheme.id}`);
    assert.ok(
      isOfficialGovtUrl(scheme.officialUrl),
      `Expected official .gov.in or .nic.in URL for ${scheme.id}, got: ${scheme.officialUrl}`
    );
  }
});

test('isOfficialGovtUrl accepts .gov.in / .nic.in and rejects spoofed/unsafe URLs', () => {
  assert.equal(isOfficialGovtUrl('https://scholarships.gov.in'), true);
  assert.equal(isOfficialGovtUrl('https://sw.kar.nic.in/path'), true);
  assert.equal(isOfficialGovtUrl('https://evil.com/scholarships.gov.in'), false);
  assert.equal(isOfficialGovtUrl('javascript:alert(1)'), false);
  assert.equal(isOfficialGovtUrl('ftp://scholarships.gov.in'), false);
});

test('TRANSLATIONS has 100% key parity across all languages', () => {
  assert.equal(CURRENCY_LANGUAGES.length, 23); // English + 22 Indian constitutional languages
  const enKeys = Object.keys(TRANSLATIONS.en);

  for (const langObj of CURRENCY_LANGUAGES) {
    const dict = TRANSLATIONS[langObj.code];
    assert.ok(dict, `Missing translation dictionary for ${langObj.code}`);
    for (const key of enKeys) {
      assert.ok(key in dict, `Language ${langObj.code} missing key: ${key}`);
      assert.ok(typeof dict[key] === 'string' && dict[key].length > 0, `Empty value for ${langObj.code}.${key}`);
    }
  }

  assert.equal(
    t('crossSectorMatchesFound', 'en', { count: 5 }),
    'Found 5 Matching Schemes Across Other Sectors'
  );
});
