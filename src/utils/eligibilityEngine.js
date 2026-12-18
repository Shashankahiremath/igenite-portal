import { SCHEMES_DATA } from '../data/schemesData.js';

export const DEFAULT_WIZARD_FORM_DATA = {
  persona: 'student',
  age: 20,
  gender: 'all',
  state: 'All India (Central)',
  residence: 'all', // all, rural, urban
  religion: 'hinduism', // hinduism, islam, christianity, sikhism, buddhism, jainism, zoroastrianism, other
  caste: 'OBC', // General, OBC, SC, ST, EWS (or Cat-1, 2A, 2B, 3A, 3B in Karnataka)
  income: 200000,
  isStudent: true,
  educationLevel: 'college', // school, college, higher
  isDivyangjan: false,
  isSingleGirlChild: false,
  hasLand: false,
  wantsBusinessLoan: false
};

export function calculateEligibleSchemes(formData = DEFAULT_WIZARD_FORM_DATA, schemesList = SCHEMES_DATA) {
  return schemesList.filter((scheme) => {
    const checks = scheme.criteriaChecks;
    if (!checks) return true;

    // 1. Persona & Life-Stage match (includes scholarships for students/youth & special tags)
    if (formData.persona && formData.persona !== 'all') {
      const targetList = Array.isArray(scheme.targetAudience) ? scheme.targetAudience : [];
      const matchesSelectedPersona = targetList.includes('all') || targetList.includes(formData.persona);
      const matchesScholarshipAge = scheme.category === 'scholarships' && (formData.persona === 'student' || (formData.age && formData.age <= 35));
      const matchesWomenTag = (formData.isSingleGirlChild || formData.gender === 'female') && targetList.includes('women');
      const matchesDivyangjanTag = formData.isDivyangjan && targetList.includes('divyangjan');
      const matchesSeniorAge = formData.age >= 60 && targetList.includes('senior');

      if (!matchesSelectedPersona && !matchesScholarshipAge && !matchesWomenTag && !matchesDivyangjanTag && !matchesSeniorAge) {
        return false;
      }
    }

    // 2. Gender match
    if (checks.gender && checks.gender !== 'all' && formData.gender !== 'all') {
      if (checks.gender !== formData.gender) return false;
    }

    // 3. State / Territory check
    if (checks.states && checks.states !== 'all' && formData.state && formData.state !== 'All India (Central)') {
      const stateList = Array.isArray(checks.states)
        ? checks.states.map(s => String(s).toLowerCase())
        : [String(checks.states).toLowerCase()];
      const userState = formData.state.toLowerCase();
      const matchesState = stateList.some(s => s === userState || userState.includes(s) || s.includes(userState));
      if (!matchesState) {
        return false;
      }
    }

    // 4. Religion & Notified Minority check
    const notifiedMinorities = ['islam', 'christianity', 'sikhism', 'buddhism', 'jainism', 'zoroastrianism'];
    const userReligion = (formData.religion || 'hinduism').toLowerCase();
    const userIsMinority = notifiedMinorities.includes(userReligion) || formData.caste === '2B';

    // If scheme has explicit religion list restriction (e.g. MoMA schemes)
    if (checks.religion && Array.isArray(checks.religion) && checks.religion.length > 0) {
      const allowedReligions = checks.religion.map(r => r.toLowerCase());
      const hasRelMatch = allowedReligions.includes(userReligion) || (formData.caste === '2B' && allowedReligions.includes('islam'));
      if (!hasRelMatch) {
        return false;
      }
    }

    // 5. Caste / Social Category match (accounting for Karnataka sub-quotas Cat-1, 2A, 2B, 3A, 3B)
    if (checks.categories && !checks.categories.includes('All')) {
      const userCaste = formData.caste || 'General';
      const schemeCats = checks.categories;

      let isCategoryEligible = false;

      // Exact match
      if (schemeCats.includes(userCaste)) {
        isCategoryEligible = true;
      }

      // Karnataka state OBC sub-quotas mapping to OBC
      const karnatakaObcList = ['Cat-1', '2A', '2B', '3A', '3B'];
      if (!isCategoryEligible && schemeCats.includes('OBC') && karnatakaObcList.includes(userCaste)) {
        isCategoryEligible = true;
      }

      // Minority category mapping
      if (!isCategoryEligible && schemeCats.includes('Minority') && userIsMinority) {
        isCategoryEligible = true;
      }

      if (!isCategoryEligible) {
        return false;
      }
    }

    // 6. Income limit check
    if (checks.maxIncome !== null && checks.maxIncome !== undefined) {
      if (formData.income > checks.maxIncome) {
        return false;
      }
    }

    // 7. Min age check
    if (checks.minAge && formData.age < checks.minAge) {
      return false;
    }

    // 8. Residence check (rural only)
    if (checks.residence === 'rural' && formData.residence === 'urban') {
      return false;
    }

    // 9. Divyangjan specific
    if (scheme.id === 'saksham-scholarship-divyangjan' && !formData.isDivyangjan) {
      return false;
    }

    // 10. Single Girl Child / Female specific
    if ((scheme.id === 'pragati-scholarship-girls' || scheme.id === 'aicte-pragati-scholarship-girls') && !formData.isSingleGirlChild && formData.gender !== 'female') {
      return false;
    }

    return true;
  });
}
