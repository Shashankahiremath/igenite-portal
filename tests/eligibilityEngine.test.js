import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateEligibleSchemes, DEFAULT_WIZARD_FORM_DATA } from '../src/utils/eligibilityEngine.js';
import { SCHEMES_DATA } from '../src/data/schemesData.js';

test('calculateEligibleSchemes filters by income ceiling', () => {
  const lowIncome = calculateEligibleSchemes({
    ...DEFAULT_WIZARD_FORM_DATA,
    persona: 'student',
    caste: 'SC',
    income: 150000
  }, SCHEMES_DATA);

  const highIncome = calculateEligibleSchemes({
    ...DEFAULT_WIZARD_FORM_DATA,
    persona: 'student',
    caste: 'SC',
    income: 1500000
  }, SCHEMES_DATA);

  assert.ok(lowIncome.length > highIncome.length, 'Low income profile should qualify for more income-capped schemes');
  assert.ok(lowIncome.some(s => s.id === 'post-matric-sc-st-obc'));
  assert.ok(!highIncome.some(s => s.id === 'post-matric-sc-st-obc'));
});

test('calculateEligibleSchemes maps Karnataka 2B sub-quota to OBC and Minority schemes', () => {
  const results = calculateEligibleSchemes({
    ...DEFAULT_WIZARD_FORM_DATA,
    persona: 'student',
    state: 'Karnataka',
    religion: 'islam',
    caste: '2B',
    income: 100000
  }, SCHEMES_DATA);

  assert.ok(results.length > 0);
  assert.ok(results.some(s => s.id === 'karnataka-ssp-post-matric'));
});

test('calculateEligibleSchemes enforces Divyangjan and Single Girl Child specific checks', () => {
  const nonPwd = calculateEligibleSchemes({
    ...DEFAULT_WIZARD_FORM_DATA,
    persona: 'student',
    isDivyangjan: false,
    isSingleGirlChild: false,
    gender: 'male',
    income: 200000
  }, SCHEMES_DATA);

  const pwdGirl = calculateEligibleSchemes({
    ...DEFAULT_WIZARD_FORM_DATA,
    persona: 'student',
    isDivyangjan: true,
    isSingleGirlChild: true,
    gender: 'female',
    income: 200000
  }, SCHEMES_DATA);

  assert.ok(!nonPwd.some(s => s.id === 'saksham-scholarship-divyangjan'));
  assert.ok(!nonPwd.some(s => s.id === 'pragati-scholarship-girls'));
  assert.ok(pwdGirl.some(s => s.id === 'saksham-scholarship-divyangjan'));
  assert.ok(pwdGirl.some(s => s.id === 'pragati-scholarship-girls'));
});

test('calculateEligibleSchemes enforces state restriction when state is chosen', () => {
  const upFarmer = calculateEligibleSchemes({
    ...DEFAULT_WIZARD_FORM_DATA,
    persona: 'farmer',
    state: 'Uttar Pradesh',
    hasLand: true,
    income: 120000
  }, SCHEMES_DATA);

  assert.ok(!upFarmer.some(s => s.id === 'karnataka-ssp-post-matric'));
  assert.ok(upFarmer.some(s => s.id === 'pm-kisan-samman-nidhi'));
});
