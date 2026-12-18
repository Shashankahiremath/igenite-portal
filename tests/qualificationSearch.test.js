import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseQualificationQuery,
  evaluateSchemeAcademicEligibility,
  matchesSchemeQuery
} from '../src/utils/qualificationSearch.js';
import { SCHEMES_DATA } from '../src/data/schemesData.js';

test('parseQualificationQuery extracts class, marks percentage, age, and gender', () => {
  const parsed = parseQualificationQuery('12th 85% girl 18');
  assert.equal(parsed.isAcademicQuery, true);
  assert.equal(parsed.qualification?.id, 'class_12');
  assert.equal(parsed.marks, 85);
  assert.equal(parsed.gender, 'female');
  assert.equal(parsed.age, 18);
});

test('parseQualificationQuery converts CGPA to percentage', () => {
  const parsed = parseQualificationQuery('btech 8.5 cgpa');
  assert.equal(parsed.isAcademicQuery, true);
  assert.equal(parsed.qualification?.id, 'graduate');
  assert.equal(parsed.marks, 85);
});

test('evaluateSchemeAcademicEligibility rejects male query for women-only scheme', () => {
  const pragati = SCHEMES_DATA.find(s => s.id === 'pragati-scholarship-girls');
  assert.ok(pragati, 'Expected pragati-scholarship-girls in SCHEMES_DATA');

  const maleProfile = parseQualificationQuery('12th 85% boy');
  const femaleProfile = parseQualificationQuery('12th 85% girl');

  const maleEval = evaluateSchemeAcademicEligibility(pragati, maleProfile);
  const femaleEval = evaluateSchemeAcademicEligibility(pragati, femaleProfile);

  assert.equal(maleEval.matches, false);
  assert.equal(maleEval.isGenderEligible, false);
  assert.equal(femaleEval.matches, true);
});

test('matchesSchemeQuery matches scheme name, category, and state tokens', () => {
  const pmKisan = SCHEMES_DATA.find(s => s.id === 'pm-kisan-samman-nidhi');
  assert.ok(pmKisan);
  assert.equal(matchesSchemeQuery(pmKisan, 'PM-KISAN'), true);
  assert.equal(matchesSchemeQuery(pmKisan, 'nonexistent-xyz-token'), false);
});
