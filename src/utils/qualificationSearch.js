// Utility for intelligent natural language parsing of qualifications & marks in search queries

export const QUALIFICATION_LEVELS = {
  class_8: {
    id: 'class_8',
    label: 'Class 8 / Middle School',
    rank: 1,
    synonyms: ['8th', 'class 8', 'class 8th', '8th pass', 'middle school', 'grade 8', 'standard 8']
  },
  class_10: {
    id: 'class_10',
    label: 'Class 10 / Matriculation',
    rank: 2,
    synonyms: ['10th', 'class 10', 'class 10th', '10th pass', 'matric', 'matriculation', 'ssc', 'madhyamik', 'high school', 'grade 10', 'standard 10']
  },
  class_12: {
    id: 'class_12',
    label: 'Class 12 / Higher Secondary (10+2)',
    rank: 3,
    synonyms: ['12th', 'class 12', 'class 12th', '12th pass', 'inter', 'intermediate', 'hsc', 'higher secondary', '10+2', 'plus two', '+2', 'senior secondary', 'grade 12', 'standard 12']
  },
  diploma: {
    id: 'diploma',
    label: 'Diploma / Polytechnic / ITI',
    rank: 3.5,
    synonyms: ['diploma', 'polytechnic', 'iti', 'vocational diploma', 'technical diploma']
  },
  graduate: {
    id: 'graduate',
    label: 'Undergraduate / College Degree / B.Tech / B.Sc',
    rank: 4,
    synonyms: ['graduate', 'graduation', 'undergraduate', 'undergrad', 'ug', 'degree', 'bachelor', 'btech', 'b.tech', 'be', 'b.e', 'bsc', 'b.sc', 'bcom', 'b.com', 'ba', 'b.a', 'bba', 'bca', 'mbbs', 'engineering', 'college']
  },
  postgraduate: {
    id: 'postgraduate',
    label: 'Postgraduate / Masters / M.Tech / M.Sc',
    rank: 5,
    synonyms: ['postgraduate', 'postgrad', 'post graduation', 'pg', 'masters', 'master', 'mtech', 'm.tech', 'msc', 'm.sc', 'mba', 'mca', 'mcom', 'm.com', 'ma', 'm.a']
  },
  phd: {
    id: 'phd',
    label: 'Doctorate / Ph.D. / Research Fellowship',
    rank: 6,
    synonyms: ['phd', 'ph.d', 'doctorate', 'doctoral', 'research scholar', 'fellowship']
  }
};

// Helper for regex escaping
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Parses user input for academic qualification and marks/percentages.
 * Supports:
 * - "12th 85%"
 * - "class 10 75 marks"
 * - "btech 8.0 cgpa"
 * - "graduate with 60 percent"
 * - "12th pass 80 marks"
 * - "diploma 65%"
 */
export function parseQualificationQuery(query) {
  if (!query || typeof query !== 'string') {
    return { 
      isAcademicQuery: false, 
      isProfileQuery: false,
      qualification: null, 
      marks: null, 
      rawScore: null, 
      age: null,
      gender: null,
      genderLabel: null,
      remainingTokens: [], 
      originalQuery: '' 
    };
  }

  const rawLower = query.toLowerCase().trim();
  let detectedQualification = null;
  let detectedMarks = null;
  let rawScore = null;
  let detectedAge = null;
  let detectedGender = null;
  let matchedQualificationText = '';
  let matchedMarksText = '';
  let matchedAgeText = '';
  let matchedGenderText = '';

  // 1. Detect Qualification Level First
  for (const qObj of Object.values(QUALIFICATION_LEVELS)) {
    for (const syn of qObj.synonyms) {
      const regex = new RegExp(`\\b${escapeRegex(syn)}\\b`, 'i');
      const match = rawLower.match(regex);
      if (match) {
        detectedQualification = qObj;
        matchedQualificationText = match[0];
        break;
      }
    }
    if (detectedQualification) break;
  }

  // Work on remainder after qualification is extracted to avoid numeric class conflicts (e.g. 10th, 12th)
  let remaining = rawLower;
  if (matchedQualificationText) {
    remaining = remaining.replace(matchedQualificationText, ' ');
  }

  // 2. Detect Gender
  const femaleTerms = ['female', 'woman', 'women', 'girl', 'girls', 'mahila', 'kanya', 'beti', 'balika', 'lady'];
  const maleTerms = ['male', 'man', 'men', 'boy', 'boys', 'purush', 'ladka'];
  const transTerms = ['transgender', 'trans', 'third gender'];

  for (const term of femaleTerms) {
    const reg = new RegExp(`\\b${escapeRegex(term)}\\b`, 'i');
    const m = remaining.match(reg);
    if (m) {
      detectedGender = 'female';
      matchedGenderText = m[0];
      break;
    }
  }

  if (!detectedGender) {
    for (const term of transTerms) {
      const reg = new RegExp(`\\b${escapeRegex(term)}\\b`, 'i');
      const m = remaining.match(reg);
      if (m) {
        detectedGender = 'transgender';
        matchedGenderText = m[0];
        break;
      }
    }
  }

  if (!detectedGender) {
    for (const term of maleTerms) {
      const reg = new RegExp(`\\b${escapeRegex(term)}\\b`, 'i');
      const m = remaining.match(reg);
      if (m) {
        detectedGender = 'male';
        matchedGenderText = m[0];
        break;
      }
    }
  }

  if (matchedGenderText) {
    remaining = remaining.replace(new RegExp(`\\b${escapeRegex(matchedGenderText)}\\b`, 'i'), ' ');
  }

  // 3. Detect Age
  const ageWithPrefixRegex = /\b(?:age|aged)\s*[:=]?\s*(\d{1,2})\b/i;
  const ageWithSuffixRegex = /\b(\d{1,2})\s*(?:years?\s*(?:old)?|yrs?\s*(?:old)?|yr|saal|varsh)\b/i;

  const agePrefixMatch = remaining.match(ageWithPrefixRegex);
  if (agePrefixMatch) {
    const val = parseInt(agePrefixMatch[1], 10);
    if (val >= 5 && val <= 100) {
      detectedAge = val;
      matchedAgeText = agePrefixMatch[0];
      remaining = remaining.replace(matchedAgeText, ' ');
    }
  } else {
    const ageSuffixMatch = remaining.match(ageWithSuffixRegex);
    if (ageSuffixMatch) {
      const val = parseInt(ageSuffixMatch[1], 10);
      if (val >= 5 && val <= 100) {
        detectedAge = val;
        matchedAgeText = ageSuffixMatch[0];
        remaining = remaining.replace(matchedAgeText, ' ');
      }
    }
  }

  // 4. Detect CGPA / CPI (e.g. 8.5 CGPA, 9.0 CPI, CGPA 8)
  const cgpaRegex = /\b(?:cgpa|cpi|gpa)\s*[:=]?\s*(\d(?:\.\d+)?)\b|\b(\d(?:\.\d+)?)\s*(?:cgpa|cpi|gpa)\b/i;
  const cgpaMatch = remaining.match(cgpaRegex);
  if (cgpaMatch) {
    matchedMarksText = cgpaMatch[0];
    const val = parseFloat(cgpaMatch[1] || cgpaMatch[2]);
    if (val >= 0 && val <= 10) {
      detectedMarks = Math.min(100, Math.round(val * 10)); // AICTE / UGC standard 10x percentage conversion
      rawScore = `${val} CGPA (≈${detectedMarks}%)`;
    }
  }

  // 5. Detect Percentage / Marks with % or percent (e.g. 85%, 75 percent, 90 percentage)
  if (detectedMarks === null) {
    const percentRegex = /\b(\d{1,2}(?:\.\d+)?)\s*(?:%|percent|percentage|pct)(?!\w)/i;
    const percentMatch = remaining.match(percentRegex);
    if (percentMatch) {
      matchedMarksText = percentMatch[0];
      const val = parseFloat(percentMatch[1]);
      if (val >= 0 && val <= 100) {
        detectedMarks = val;
        rawScore = `${val}%`;
      }
    }
  }

  // 6. Detect "marks: 85", "score 75", "85 marks"
  if (detectedMarks === null) {
    const marksRegex = /\b(?:marks|score)\s*[:=]?\s*(\d{1,3})\b|\b(\d{1,3})\s*(?:marks|score)\b/i;
    const marksMatch = remaining.match(marksRegex);
    if (marksMatch) {
      matchedMarksText = marksMatch[0];
      const val = parseInt(marksMatch[1] || marksMatch[2], 10);
      if (val >= 0 && val <= 100) {
        detectedMarks = val;
        rawScore = `${val} Marks`;
      }
    }
  }

  // 7. Detect standalone 2-digit number (valid score range: 35% to 99%)
  if (detectedMarks === null) {
    const standaloneNumRegex = /\b([3-9]\d)\b/;
    const numMatch = remaining.match(standaloneNumRegex);
    if (numMatch) {
      const val = parseInt(numMatch[1], 10);
      if (val >= 35 && val <= 99) {
        matchedMarksText = numMatch[0];
        detectedMarks = val;
        rawScore = `${val}%`;
      }
    }
  }

  // 8. If marks was detected, check if there is an unparsed standalone age (e.g. "12th 85% girl 18")
  if (detectedAge === null && detectedMarks !== null) {
    let checkRemaining = remaining;
    if (matchedMarksText) checkRemaining = checkRemaining.replace(matchedMarksText, ' ');
    const leftoverNumRegex = /\b([1-9]\d)\b/;
    const leftoverMatch = checkRemaining.match(leftoverNumRegex);
    if (leftoverMatch) {
      const val = parseInt(leftoverMatch[1], 10);
      if (val >= 10 && val <= 85 && val !== detectedMarks) {
        detectedAge = val;
        matchedAgeText = leftoverMatch[0];
        remaining = remaining.replace(matchedAgeText, ' ');
      }
    }
  }

  const isAcademicQuery = detectedQualification !== null || detectedMarks !== null || detectedAge !== null || detectedGender !== null;

  // Extract leftover keywords/tokens if any (e.g. "minority", "sc", "up", etc.)
  let cleaned = remaining;
  if (matchedMarksText) {
    cleaned = cleaned.replace(matchedMarksText, ' ');
  }
  // Remove filler search words
  cleaned = cleaned.replace(/\b(with|scored|having|pass|passed|in|for|got|marks|score|percent|percentage|cgpa|cpi|gpa|scheme|schemes|scholarship|scholarships|years?|old|age|aged)\b/gi, ' ');
  const remainingTokens = cleaned.trim().split(/[\s,+/]+/).filter(t => t.length > 2);

  return {
    isAcademicQuery,
    isProfileQuery: isAcademicQuery,
    qualification: detectedQualification,
    marks: detectedMarks,
    rawScore: rawScore || (detectedMarks !== null ? `${detectedMarks}%` : null),
    age: detectedAge,
    gender: detectedGender,
    genderLabel: detectedGender === 'female' ? 'Female (Girl / Woman)' : detectedGender === 'male' ? 'Male (Boy / Man)' : detectedGender === 'transgender' ? 'Transgender' : null,
    remainingTokens,
    originalQuery: query
  };
}

/**
 * Evaluates whether a scheme matches the user's parsed qualification, marks, age & gender.
 * Returns an evaluation result object:
 * {
 *   matches: boolean,
 *   isMarksEligible: boolean,
 *   isGenderEligible: boolean,
 *   isAgeEligible: boolean,
 *   cutoffMarks: number | null,
 *   reason: string
 * }
 */
export function evaluateSchemeAcademicEligibility(scheme, academicProfile) {
  if (!academicProfile || !academicProfile.isAcademicQuery) {
    return { matches: true, isMarksEligible: true, isGenderEligible: true, isAgeEligible: true, cutoffMarks: null, reason: '' };
  }

  const { qualification, marks, age, gender } = academicProfile;

  // Retrieve scheme's criteria mapping
  const schemeCriteria = getSchemeAcademicCriteria(scheme);

  if (!schemeCriteria) {
    // If scheme has no academic or demographic criteria in registry
    // and user queried for academic qualification/marks, filter it out
    if (qualification || marks) {
      return { matches: false, isMarksEligible: false, isGenderEligible: false, isAgeEligible: false, cutoffMarks: null, reason: 'Not an academic/scholarship scheme' };
    }
  }

  // 1. Gender Compatibility Check
  let isGenderEligible = true;
  if (gender) {
    const allowedGenders = schemeCriteria?.allowedGenders || (scheme.targetAudience.includes('women') && !scheme.targetAudience.includes('all') && !scheme.targetAudience.includes('student') ? ['female'] : ['all', 'male', 'female', 'transgender']);
    if (allowedGenders && !allowedGenders.includes('all') && !allowedGenders.includes(gender)) {
      isGenderEligible = false;
      return {
        matches: false,
        isMarksEligible: false,
        isGenderEligible: false,
        isAgeEligible: true,
        cutoffMarks: schemeCriteria?.minMarks || null,
        reason: `Exclusively for ${allowedGenders.join('/')} applicants`
      };
    }
  }

  // 2. Age Range Check
  let isAgeEligible = true;
  if (age !== null && schemeCriteria) {
    const minAge = schemeCriteria.minAge || scheme.criteriaChecks?.minAge;
    const maxAge = schemeCriteria.maxAge || scheme.criteriaChecks?.maxAge;
    if (minAge && age < minAge) {
      isAgeEligible = false;
      return {
        matches: false,
        isMarksEligible: false,
        isGenderEligible,
        isAgeEligible: false,
        cutoffMarks: schemeCriteria.minMarks || null,
        reason: `Minimum required age is ${minAge} (You are ${age})`
      };
    }
    if (maxAge && age > maxAge) {
      isAgeEligible = false;
      return {
        matches: false,
        isMarksEligible: false,
        isGenderEligible,
        isAgeEligible: false,
        cutoffMarks: schemeCriteria.minMarks || null,
        reason: `Maximum eligible age is ${maxAge} (You are ${age})`
      };
    }
  }

  // 3. Qualification Level Match
  let qualificationMatched = true;
  if (qualification && schemeCriteria) {
    const acceptedLevels = schemeCriteria.acceptedLevels || [];
    const minRank = schemeCriteria.minRank || 1;
    const maxRank = schemeCriteria.maxRank || 10;

    const rankMatches = qualification.rank >= minRank && qualification.rank <= maxRank;
    const explicitMatches = acceptedLevels.includes(qualification.id);

    qualificationMatched = rankMatches || explicitMatches;

    // Specific scheme boundaries
    if (scheme.id === 'national-means-cum-merit-scholarship') {
      qualificationMatched = qualification.id === 'class_8' || qualification.id === 'class_10';
    }
    if (scheme.id === 'central-sector-scholarship-csss') {
      qualificationMatched = qualification.id === 'class_12' || qualification.id === 'graduate';
    }
    if (scheme.id === 'pm-yasasvi-scholarship') {
      qualificationMatched = qualification.id === 'class_8' || qualification.id === 'class_10' || qualification.id === 'class_12';
    }
    if (scheme.id === 'pm-research-fellowship') {
      qualificationMatched = qualification.id === 'graduate' || qualification.id === 'postgraduate' || qualification.id === 'phd';
    }
  }

  if (qualification && !qualificationMatched) {
    return { 
      matches: false, 
      isMarksEligible: false, 
      isGenderEligible,
      isAgeEligible,
      cutoffMarks: schemeCriteria?.minMarks || null, 
      reason: `Requires ${schemeCriteria?.minEduLabel || 'higher qualification'}` 
    };
  }

  // 4. Marks / Percentage Cutoff Evaluation
  let isMarksEligible = true;
  const cutoff = schemeCriteria?.minMarks || 0;

  if (marks !== null && cutoff > 0) {
    isMarksEligible = marks >= cutoff;
  }

  const overallMatches = isMarksEligible && isGenderEligible && isAgeEligible;

  // Build descriptive reason
  const reasons = [];
  if (marks !== null && cutoff > 0) {
    reasons.push(isMarksEligible ? `Marks Cutoff: ${cutoff}% (You have ${marks}%)` : `Requires min ${cutoff}% marks`);
  }
  if (gender) {
    reasons.push(isGenderEligible ? `Gender: Eligible` : `Gender restricted`);
  }
  if (age !== null) {
    reasons.push(isAgeEligible ? `Age ${age}: Eligible` : `Age outside limit`);
  }

  return {
    matches: overallMatches,
    isMarksEligible,
    isGenderEligible,
    isAgeEligible,
    cutoffMarks: cutoff,
    userMarks: marks,
    minEduLabel: schemeCriteria?.minEduLabel || '',
    reason: reasons.length > 0 ? reasons.join(' • ') : 'Academic & profile criteria satisfied'
  };
}

/**
 * Returns structured academic rules for all scholarship schemes.
 */
export function getSchemeAcademicCriteria(scheme) {
  // Built-in criteria registry for verified schemes
  const REGISTRY = {
    'post-matric-sc-st-obc': {
      minMarks: 35, // Passing marks
      minRank: 2, // Class 10+
      maxRank: 5,
      acceptedLevels: ['class_10', 'class_12', 'diploma', 'graduate', 'postgraduate'],
      minEduLabel: 'Class 10 Pass (Matriculation)',
      allowedGenders: ['all'],
      minAge: 14,
      maxAge: 35
    },
    'pm-yasasvi-scholarship': {
      minMarks: 60,
      minRank: 1, // Class 8 or 10 pass
      maxRank: 3,
      acceptedLevels: ['class_8', 'class_10', 'class_12'],
      minEduLabel: 'Class 8 or 10 Pass (Min 60%)',
      allowedGenders: ['all'],
      minAge: 13,
      maxAge: 22
    },
    'pragati-scholarship-girls': {
      minMarks: 50,
      minRank: 3, // Class 12 / Diploma admitted to technical degree
      maxRank: 4,
      acceptedLevels: ['class_12', 'diploma', 'graduate'],
      minEduLabel: 'Class 12 / Diploma (Technical Course)',
      allowedGenders: ['female'],
      minAge: 16,
      maxAge: 30
    },
    'pm-research-fellowship': {
      minMarks: 80, // 8.0 CGPA or 80%
      minRank: 4, // B.Tech / M.Sc / PhD
      maxRank: 6,
      acceptedLevels: ['graduate', 'postgraduate', 'phd'],
      minEduLabel: 'B.Tech / Masters with min 8.0 CGPA (80%)',
      allowedGenders: ['all'],
      minAge: 20,
      maxAge: 35
    },
    'saksham-scholarship-divyangjan': {
      minMarks: 40,
      minRank: 3,
      maxRank: 4,
      acceptedLevels: ['class_12', 'diploma', 'graduate'],
      minEduLabel: 'Class 12 / Diploma (Technical Course)',
      allowedGenders: ['all'],
      minAge: 16,
      maxAge: 35
    },
    'national-means-cum-merit-scholarship': {
      minMarks: 55,
      minRank: 1,
      maxRank: 2,
      acceptedLevels: ['class_8', 'class_10'],
      minEduLabel: 'Class 8 Pass (Min 55% marks)',
      allowedGenders: ['all'],
      minAge: 12,
      maxAge: 16
    },
    'central-sector-scholarship-csss': {
      minMarks: 80, // Top 20th percentile (typically 80%+)
      minRank: 3,
      maxRank: 4,
      acceptedLevels: ['class_12', 'graduate'],
      minEduLabel: 'Class 12 Pass (Above 80th percentile / 80%)',
      allowedGenders: ['all'],
      minAge: 17,
      maxAge: 25
    },
    'swami-vivekananda-svmcm-bengal': {
      minMarks: 60,
      minRank: 2,
      maxRank: 5,
      acceptedLevels: ['class_10', 'class_12', 'graduate', 'postgraduate'],
      minEduLabel: 'Class 10 or 12 Pass (Min 60% aggregate)',
      allowedGenders: ['all'],
      minAge: 15,
      maxAge: 30
    },
    'inspire-scholarship-she': {
      minMarks: 85,
      minRank: 3,
      maxRank: 4,
      acceptedLevels: ['class_12', 'graduate'],
      minEduLabel: 'Class 12 Pass (Top 1% or 85%+ in Science)',
      allowedGenders: ['all'],
      minAge: 17,
      maxAge: 22
    },
    'begum-hazrat-mahal-scholarship': {
      minMarks: 50,
      minRank: 2,
      maxRank: 3,
      acceptedLevels: ['class_10', 'class_12'],
      minEduLabel: 'Class 9 to 12 (Min 50% marks in previous exam)',
      allowedGenders: ['female'],
      minAge: 13,
      maxAge: 20
    },
    'ishan-uday-ner-scholarship': {
      minMarks: 50,
      minRank: 3,
      maxRank: 4,
      acceptedLevels: ['class_12', 'graduate'],
      minEduLabel: 'Class 12 Pass (Enrolled in UG Degree in NER)',
      allowedGenders: ['all'],
      minAge: 17,
      maxAge: 25
    },
    'ayushman-bharat-pmjay': {
      minMarks: 0,
      minRank: 0,
      maxRank: 10,
      acceptedLevels: ['all'],
      minEduLabel: 'Any / No Education Barrier',
      allowedGenders: ['all'],
      minAge: 0,
      maxAge: 120
    },
    'atal-pension-yojana': {
      minMarks: 0,
      minRank: 0,
      maxRank: 10,
      acceptedLevels: ['all'],
      minEduLabel: 'Any Citizen',
      allowedGenders: ['all'],
      minAge: 18,
      maxAge: 40
    },
    'pm-suraksha-bima': {
      minMarks: 0,
      minRank: 0,
      maxRank: 10,
      acceptedLevels: ['all'],
      minEduLabel: 'Any Citizen',
      allowedGenders: ['all'],
      minAge: 18,
      maxAge: 70
    },
    'pm-jeevan-jyoti': {
      minMarks: 0,
      minRank: 0,
      maxRank: 10,
      acceptedLevels: ['all'],
      minEduLabel: 'Any Citizen',
      allowedGenders: ['all'],
      minAge: 18,
      maxAge: 50
    },
    'pm-kisan': {
      minMarks: 0,
      minRank: 0,
      maxRank: 10,
      acceptedLevels: ['all'],
      minEduLabel: 'Any Landholder Farmer',
      allowedGenders: ['all'],
      minAge: 18,
      maxAge: 100
    },
    'sukanya-samriddhi-yojana': {
      minMarks: 0,
      minRank: 0,
      maxRank: 10,
      acceptedLevels: ['all'],
      minEduLabel: 'Girl Child Account',
      allowedGenders: ['female'],
      minAge: 0,
      maxAge: 10
    }
  };

  if (REGISTRY[scheme.id]) {
    return REGISTRY[scheme.id];
  }

  // Fallback to inspection of eligibility criteria strings
  if (scheme.category === 'scholarships') {
    const text = (scheme.eligibilityCriteria || []).join(' ') + ' ' + (scheme.overview || '');
    let foundMarks = 40;
    const match = text.match(/(\d{2})%\s*marks/i);
    if (match) {
      foundMarks = parseInt(match[1], 10);
    }
    return {
      minMarks: foundMarks,
      minRank: 2,
      maxRank: 5,
      acceptedLevels: ['class_10', 'class_12', 'graduate'],
      minEduLabel: `Minimum ${foundMarks}% marks in previous standard`
    };
  }

  return null;
}

// Comprehensive stopwords across English, Hindi, and Kannada that should not prevent matching
export const SCHEME_STOPWORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'of', 'for', 'in', 'on', 'at', 'to', 'from', 'by', 'with', 'about',
  'as', 'into', 'like', 'through', 'after', 'over', 'between', 'out', 'against', 'during', 'without',
  'before', 'under', 'around', 'among', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have',
  'has', 'had', 'do', 'does', 'did', 'can', 'could', 'should', 'would', 'will', 'shall', 'may',
  'might', 'must', 'get', 'give', 'how', 'what', 'which', 'who', 'whom', 'where', 'when', 'why',
  'scheme', 'schemes', 'yojana', 'yojane', 'yojanagalu', 'yojanas', 'योजना', 'योजनाएं', 'योजनाओं',
  'ಯೋಜನೆ', 'ಯೋಜನೆಗಳು', 'ಯೋಜನೆಗಳ', 'sarkari', 'government', 'govt', 'bharat', 'india', 'portal',
  'any', 'all', 'new', 'related', 'regarding', 'online', 'apply', 'details', 'info', 'information',
  'benefit', 'benefits', 'help', 'support', 'assistance', 'money',
  'pan', 'pan-india', 'panindia', 'over', 'across', 'entire', 'throughout',
  // Hindi common connecting and generic terms
  'ke', 'liye', 'ki', 'ka', 'me', 'se', 'hai', 'bhi', 'ko', 'aur', 'evam',
  'के', 'लिए', 'की', 'का', 'में', 'से', 'है', 'भी', 'को', 'और', 'एवं', 'तथा', 'विकास', 'कल्याण', 'देश', 'भारत',
  // Kannada common connecting and generic terms
  'ಬಗ್ಗೆ', 'ಮಾಹಿತಿ', 'ಸಹಾಯ', 'ಹೊಂದಿರುವ', 'ಮತ್ತು', 'ಹಾಗೂ', 'ಅಥವಾ', 'ಕಲ್ಯಾಣ', 'ದೇಶ', 'ಭಾರತ'
]);

/**
 * Basic word stemmer for English plurals and standard suffixes
 */
export function stemToken(word) {
  if (!word || word.length <= 3) return word;
  if (word.endsWith('ies')) return word.slice(0, -3) + 'y';
  if (word.endsWith('ing')) return word.slice(0, -3);
  if (word.endsWith('ers')) return word.slice(0, -3) + 'er';
  if (word.endsWith('es') && word.length > 4) return word.slice(0, -2);
  if (word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  if (word.endsWith('ed')) return word.slice(0, -2);
  return word;
}

export const CATEGORY_KEYWORDS = {
  scholarships: ['scholarship', 'scholarships', 'student', 'students', 'education', 'school', 'college', 'degree', 'tuition', 'fee waiver', 'fellowship', 'study', 'chhatravritti', 'vidyarthi', 'nsp', 'otr', 'ವಿದ್ಯಾರ್ಥಿ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ', 'ಶಿಕ್ಷಣ', 'छात्र', 'छात्रवृत्ति', 'शिक्षा'],
  agriculture: ['agriculture', 'farmer', 'farmers', 'farming', 'kisan', 'krishi', 'kheti', 'crop', 'crops', 'tractor', 'fertilizer', 'soil', 'harvest', 'rythu', 'raita', 'raithara', 'fasal', 'bima', 'kcc', 'kusum', 'irrigation', 'ರೈತ', 'ರೈತರ', 'ಕೃಷಿ', 'ಬೆಳೆ', 'किसान', 'कृषि', 'खेती'],
  health: ['health', 'healthcare', 'hospital', 'hospitals', 'medical', 'medicine', 'treatment', 'doctor', 'cashless', 'ayushman', 'pm-jay', 'pmjay', 'swasthya', 'arogya', 'bima', 'insurance', 'operation', 'surgery', 'card', 'ಆರೋಗ್ಯ', 'ಆಸ್ಪತ್ರೆ', 'ಚಿಕಿತ್ಸೆ', 'ವಿಮೆ', 'स्वास्थ्य', 'अस्पताल', 'इलाज', 'बीमा'],
  business: ['business', 'msme', 'sme', 'shop', 'shopkeeper', 'enterprise', 'entrepreneur', 'startup', 'mudra', 'loan', 'credit', 'subsidy', 'vishwakarma', 'artisan', 'craft', 'pmegp', 'cgtmse', 'self-employed', 'self employment', 'shishu', 'kishore', 'tarun', 'toolkit', 'trade', 'ವ್ಯವಹಾರ', 'ಉದ್ಯೋಗ', 'ಸಾಲ', 'ವ್ಯಾಪಾರ', 'ಅಂಗಡಿ', 'व्यापार', 'व्यवसाय', 'दुकान', 'ऋण', 'लोन', 'मुद्रा'],
  housing: ['housing', 'house', 'home', 'awas', 'pucca', 'flat', 'shelter', 'solar', 'rooftop', 'electricity', 'bijli', 'power', 'surya ghar', '300 units', 'subsidy', 'lpg', 'gas', 'cylinder', 'ujjwala', 'ವಸತಿ', 'ಮನೆ', 'ಸೌರ', 'ವಿದ್ಯುತ್', 'ಆವಾಸ್', 'आवास', 'मकान', 'घर', 'सौर', 'बिजली', 'गैस', 'उज्ज्वला'],
  women_child: ['women', 'woman', 'girl', 'girls', 'daughter', 'female', 'mother', 'child', 'children', 'maternity', 'pregnant', 'pregnancy', 'lactating', 'mahila', 'kanya', 'balika', 'sukanya', 'lakhpati', 'didi', 'shg', 'subhadra', 'stree', 'matru', 'pmmvy', 'ಮಹಿಳೆ', 'ಹೆಣ್ಣು', 'ತಾಯಿ', 'ಮಗು', 'ಗರ್ಭಿಣಿ', 'ಸುಕನ್ಯಾ', 'महिला', 'नारी', 'बेटी', 'कन्या', 'गर्भवती', 'मातृ'],
  social_security: ['social security', 'pension', 'pensions', 'pensioner', 'senior', 'seniors', 'elderly', 'old age', 'old', 'vriddha', 'atal pension', 'apy', 'ignaps', 'nsap', 'widow', 'destitute', 'disability', 'disabled', 'handicap', 'handicapped', 'pwd', 'divyang', 'divyangjan', 'udid', 'adip', 'assistive devices', 'wheelchair', 'ಸಾಮಾಜಿಕ ಭದ್ರತೆ', 'ಪಿಂಚಣಿ', 'ಹಿರಿಯ', 'ವೃದ್ಧ', 'ದಿವ್ಯಾಂಗ', 'ವಿಕಲಾಂಗ', 'पेंशन', 'बुजुर्ग', 'वरिष्ठ', 'वृद्धावस्था', 'दिव्यांग', 'विकलांग']
};

export const KEYWORD_ALIASES = {
  // Agriculture
  farmer: ['kisan', 'farmer', 'agriculture', 'krishi', 'raita', 'raithara', 'fasal', 'crop', 'soil', 'kcc', 'kusum', 'fertilizer', 'tractor', 'farming', 'ರೈತ', 'ರೈತರ', 'ಕೃಷಿ', 'ಬೆಳೆ', 'किसान', 'कृषि', 'खेती'],
  farmers: ['kisan', 'farmer', 'agriculture', 'krishi', 'raita', 'raithara', 'fasal', 'crop', 'soil', 'kcc', 'kusum', 'fertilizer', 'tractor', 'farming', 'ರೈತ', 'ರೈತರ', 'ಕೃಷಿ', 'ಬೆಳೆ', 'किसान', 'कृषि', 'खेती'],
  kisan: ['farmer', 'kisan', 'agriculture', 'krishi', 'raita', 'raithara', 'fasal', 'crop', 'soil', 'kcc', 'kusum', 'fertilizer', 'tractor', 'farming', 'ರೈತ', 'ರೈತರ', 'ಕೃಷಿ', 'ಬೆಳೆ', 'किसान', 'कृषि', 'खेती'],
  krishi: ['farmer', 'kisan', 'agriculture', 'krishi', 'raita', 'raithara', 'fasal', 'crop', 'soil', 'kcc', 'kusum', 'fertilizer', 'tractor', 'farming', 'ರೈತ', 'ರೈತರ', 'ಕೃಷಿ', 'ಬೆಳೆ', 'किसान', 'कृषि', 'खेती'],
  agriculture: ['farmer', 'kisan', 'agriculture', 'krishi', 'raita', 'raithara', 'fasal', 'crop', 'soil', 'kcc', 'kusum', 'fertilizer', 'tractor', 'farming', 'ರೈತ', 'ರೈತರ', 'ಕೃಷಿ', 'ಬೆಳೆ', 'किसान', 'कृषि', 'खेती'],
  farming: ['farmer', 'kisan', 'agriculture', 'krishi', 'crop', 'fasal', 'soil', 'kcc', 'kusum', 'tractor', 'ರೈತ', 'ಕೃಷಿ', 'किसान'],
  crop: ['crop', 'crops', 'fasal', 'pmfby', 'bima', 'insurance', 'harvest', 'agriculture', 'farmer', 'ಬೆಳೆ', 'ಫಸಲ್'],
  crops: ['crop', 'crops', 'fasal', 'pmfby', 'bima', 'insurance', 'harvest', 'agriculture', 'farmer', 'ಬೆಳೆ', 'ಫಸಲ್'],
  fasal: ['crop', 'crops', 'fasal', 'pmfby', 'bima', 'insurance', 'harvest', 'agriculture', 'farmer', 'ಬೆಳೆ', 'ಫಸಲ್'],
  tractor: ['tractor', 'machinery', 'agriculture', 'farm', 'equipment', 'kisan'],
  raita: ['farmer', 'kisan', 'agriculture', 'krishi', 'raita', 'raithara', 'ರೈತ', 'ರೈತರ'],
  raithara: ['farmer', 'kisan', 'agriculture', 'krishi', 'raita', 'raithara', 'ರೈತ', 'ರೈತರ'],
  'ರೈತ': ['farmer', 'kisan', 'agriculture', 'krishi', 'raita', 'raithara', 'pm-kisan', 'pmfby', 'kcc', 'ರೈತ', 'ರೈತರ'],
  'ರೈತರ': ['farmer', 'kisan', 'agriculture', 'krishi', 'raita', 'raithara', 'pm-kisan', 'pmfby', 'kcc', 'ರೈತ', 'ರೈತರ'],
  'ಕೃಷಿ': ['farmer', 'kisan', 'agriculture', 'krishi', 'fasal', 'crop', 'ಕೃಷಿ', 'ರೈತ'],
  'किसान': ['farmer', 'kisan', 'agriculture', 'krishi', 'pm-kisan', 'pmfby', 'किसान', 'कृषि'],
  'कृषि': ['farmer', 'kisan', 'agriculture', 'krishi', 'pm-kisan', 'pmfby', 'किसान', 'कृषि'],

  // Scholarships & Education
  student: ['student', 'scholarship', 'chhatravritti', 'vidyarthi', 'education', 'school', 'college', 'degree', 'tuition', 'fee', 'otr', 'nsp', 'fellowship', 'study', 'ವಿದ್ಯಾರ್ಥಿ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ', 'ಶಿಕ್ಷಣ', 'छात्र', 'विद्यार्थी', 'छात्रवृत्ति'],
  students: ['student', 'scholarship', 'chhatravritti', 'vidyarthi', 'education', 'school', 'college', 'degree', 'tuition', 'fee', 'otr', 'nsp', 'fellowship', 'study', 'ವಿದ್ಯಾರ್ಥಿ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ', 'ಶಿಕ್ಷಣ', 'छात्र', 'विद्यार्थी', 'छात्रवृत्ति'],
  scholarship: ['scholarship', 'chhatravritti', 'student', 'fellowship', 'grant', 'tuition', 'education', 'nsp', 'vidyarthi', 'fee reimbursement', 'ವಿದ್ಯಾರ್ಥಿವೇತನ', 'छात्रवृत्ति'],
  scholarships: ['scholarship', 'chhatravritti', 'student', 'fellowship', 'grant', 'tuition', 'education', 'nsp', 'vidyarthi', 'fee reimbursement', 'ವಿದ್ಯಾರ್ಥಿವೇತನ', 'छात्रवृत्ति'],
  education: ['scholarship', 'student', 'education', 'school', 'college', 'tuition', 'degree', 'study', 'ಶಿಕ್ಷಣ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ', 'शिक्षा'],
  college: ['college', 'undergraduate', 'postgraduate', 'degree', 'b.tech', 'diploma', 'university', 'student', 'scholarship', 'ಕಾಲೇಜು'],
  school: ['school', 'pre-matric', 'class 9', 'class 10', 'class 11', 'class 12', 'student', 'scholarship', 'ಶಾಲೆ'],
  vidyarthi: ['student', 'scholarship', 'vidyarthi', 'education', 'ವಿದ್ಯಾರ್ಥಿ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'],
  chhatravritti: ['scholarship', 'chhatravritti', 'student', 'छात्रवृत्ति'],
  'ವಿದ್ಯಾರ್ಥಿ': ['student', 'scholarship', 'education', 'college', 'school', 'ವಿದ್ಯಾರ್ಥಿ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'],
  'ವಿದ್ಯಾರ್ಥಿವೇತನ': ['scholarship', 'student', 'fellowship', 'nsp', 'education', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'],
  'ಶಿಕ್ಷಣ': ['education', 'scholarship', 'student', 'college', 'school', 'ಶಿಕ್ಷಣ'],
  'छात्रवृत्ति': ['scholarship', 'student', 'fellowship', 'nsp', 'education', 'छात्रवृत्ति'],
  'छात्र': ['student', 'scholarship', 'education', 'college', 'school', 'छात्र'],
  'विद्यार्थी': ['student', 'scholarship', 'education', 'college', 'school', 'विद्यार्थी'],

  // Health & Insurance
  health: ['health', 'hospital', 'ayushman', 'pm-jay', 'pmjay', 'swasthya', 'medical', 'medicine', 'treatment', 'doctor', 'cashless', 'arogya', 'bima', 'insurance', 'card', 'ಆರೋಗ್ಯ', 'ಆಸ್ಪತ್ರೆ', 'ವಿಮೆ', 'स्वास्थ्य', 'अस्पताल', 'इलाज'],
  hospital: ['health', 'hospital', 'ayushman', 'pmjay', 'cashless', 'medical', 'treatment', 'swasthya', 'arogya', 'ಆಸ್ಪತ್ರೆ'],
  hospitals: ['health', 'hospital', 'ayushman', 'pmjay', 'cashless', 'medical', 'treatment', 'swasthya', 'arogya', 'ಆಸ್ಪತ್ರೆ'],
  ayushman: ['ayushman', 'pm-jay', 'pmjay', 'health cover', 'hospital', 'cashless', 'swasthya', '5 lakh', 'card', 'ಆಯುಷ್ಮಾನ್', 'आयुष्मान'],
  medical: ['health', 'hospital', 'medical', 'medicine', 'ayushman', 'treatment', 'doctor', 'cashless', 'ಆರೋಗ್ಯ'],
  treatment: ['health', 'hospital', 'treatment', 'medical', 'cashless', 'ayushman', 'surgery', 'इलाज', 'ಚಿಕಿತ್ಸೆ'],
  insurance: ['insurance', 'bima', 'pmjjby', 'pmsby', 'pmfby', 'ayushman', 'cover', 'life cover', 'accident', 'claim', 'ವಿಮೆ', 'बीमा'],
  bima: ['insurance', 'bima', 'pmjjby', 'pmsby', 'pmfby', 'ayushman', 'cover', 'life cover', 'accident', 'ವಿಮೆ', 'बीमा'],
  arogya: ['health', 'hospital', 'ayushman', 'medical', 'arogya', 'swasthya', 'ಆರೋಗ್ಯ'],
  swasthya: ['health', 'hospital', 'ayushman', 'medical', 'swasthya', 'स्वास्थ्य'],
  'ಆರೋಗ್ಯ': ['health', 'hospital', 'ayushman', 'medical', 'treatment', 'insurance', 'ಆರೋಗ್ಯ'],
  'ಆಸ್ಪತ್ರೆ': ['health', 'hospital', 'ayushman', 'medical', 'cashless', 'ಆಸ್ಪತ್ರೆ'],
  'ವಿಮೆ': ['insurance', 'bima', 'health cover', 'pmjjby', 'pmsby', 'pmfby', 'ವಿಮೆ'],
  'स्वास्थ्य': ['health', 'hospital', 'ayushman', 'medical', 'treatment', 'insurance', 'स्वास्थ्य'],
  'अस्पताल': ['health', 'hospital', 'ayushman', 'medical', 'cashless', 'अस्पताल'],
  'इलाज': ['treatment', 'hospital', 'medical', 'health', 'cashless', 'इलाज'],
  'बीमा': ['insurance', 'bima', 'health cover', 'pmjjby', 'pmsby', 'pmfby', 'बीमा'],

  // Business & MSME
  business: ['business', 'msme', 'sme', 'mudra', 'loan', 'credit', 'startup', 'shop', 'shopkeeper', 'enterprise', 'entrepreneur', 'vishwakarma', 'artisan', 'pmegp', 'cgtmse', 'self-employment', 'ವ್ಯವಹಾರ', 'ಉದ್ಯೋಗ', 'ವ್ಯಾಪಾರ', 'व्यापार', 'व्यवसाय', 'उद्यम'],
  msme: ['msme', 'business', 'mudra', 'loan', 'credit', 'enterprise', 'pmegp', 'vishwakarma', 'cgtmse', 'subsidy', 'micro', 'small', 'medium', 'ಎಂಎಸ್‌ಎಂಇ'],
  shop: ['business', 'msme', 'mudra', 'loan', 'shop', 'retail', 'shishu', 'kishore', 'artisan', 'self-employment', 'enterprise', 'ವ್ಯಾಪಾರ', 'ಅಂಗಡಿ', 'दुकान'],
  shopkeeper: ['business', 'msme', 'mudra', 'loan', 'shop', 'retail', 'shishu', 'artisan', 'self-employed', 'दुकानदार', 'ಅಂಗಡಿಕಾರ'],
  loan: ['loan', 'credit', 'mudra', 'kcc', 'rin', 'subsidy', 'advance', 'shishu', 'kishore', 'tarun', 'cgtmse', 'interest subvention', 'borrow', 'ಸಾಲ', 'ऋण', 'लोन'],
  loans: ['loan', 'credit', 'mudra', 'kcc', 'rin', 'subsidy', 'advance', 'shishu', 'kishore', 'tarun', 'cgtmse', 'interest subvention', 'borrow', 'ಸಾಲ', 'ऋण', 'लोन'],
  mudra: ['mudra', 'loan', 'shishu', 'kishore', 'tarun', 'business', 'msme', 'collateral-free', '50,000', '10 lakh', '20 lakh', 'मुद्रा'],
  vishwakarma: ['vishwakarma', 'artisan', 'craft', 'toolkit', 'carpenter', 'blacksmith', 'goldsmith', 'barber', 'cobbler', 'mason', 'tailor', 'ವಿಶ್ವಕರ್ಮ', 'विश्वकर्मा'],
  artisan: ['artisan', 'vishwakarma', 'craft', 'handicraft', 'weaver', 'potter', 'toolkit', 'shg', 'ಕುಶಲಕರ್ಮಿ', 'कारीगर'],
  startup: ['startup', 'standup', 'entrepreneur', 'business', 'msme', 'pmegp', 'incubation', 'venture', 'seed'],
  'ವ್ಯವಹಾರ': ['business', 'msme', 'trade', 'enterprise', 'mudra', 'loan', 'ವ್ಯವಹಾರ'],
  'ಉದ್ಯೋಗ': ['employment', 'job', 'business', 'msme', 'pmegp', 'enterprise', 'ಉದ್ಯೋಗ'],
  'ಸಾಲ': ['loan', 'credit', 'mudra', 'kcc', 'rin', 'subsidy', 'ಸಾಲ'],
  'ವ್ಯಾಪಾರ': ['business', 'trade', 'shop', 'msme', 'mudra', 'ವ್ಯಾಪಾರ'],
  'ಅಂಗಡಿ': ['shop', 'retail', 'business', 'mudra', 'msme', 'ಅಂಗಡಿ'],
  'व्यापार': ['business', 'msme', 'trade', 'shop', 'mudra', 'loan', 'व्यापार'],
  'व्यवसाय': ['business', 'msme', 'trade', 'enterprise', 'mudra', 'loan', 'व्यवसाय'],
  'दुकान': ['shop', 'retail', 'business', 'mudra', 'msme', 'दुकान'],
  'ऋण': ['loan', 'credit', 'mudra', 'kcc', 'rin', 'ऋण'],
  'लोन': ['loan', 'credit', 'mudra', 'kcc', 'लोन'],

  // Women & Child
  women: ['women', 'woman', 'girl', 'mahila', 'female', 'kanya', 'balika', 'sukanya', 'mother', 'maternity', 'pregnant', 'pregnancy', 'lactating', 'shg', 'lakhpati', 'didi', 'subhadra', 'stree', 'ಮಹಿಳೆ', 'ಹೆಣ್ಣು', 'ತಾಯಿ', 'महिला', 'नारी', 'बेटी'],
  woman: ['women', 'woman', 'girl', 'mahila', 'female', 'kanya', 'balika', 'sukanya', 'mother', 'maternity', 'pregnant', 'pregnancy', 'ಮಹಿಳೆ', 'महिला'],
  girl: ['girl', 'girls', 'women', 'kanya', 'balika', 'sukanya', 'daughter', 'female', 'child', 'single girl', 'ಹೆಣ್ಣು', 'ಮಗಳು', 'लड़की', 'बेटी', 'कन्या', 'बालिका'],
  girls: ['girl', 'girls', 'women', 'kanya', 'balika', 'sukanya', 'daughter', 'female', 'child', 'single girl', 'ಹೆಣ್ಣು', 'ಮಗಳು', 'लड़की', 'बेटी', 'कन्या', 'बालिका'],
  daughter: ['girl', 'daughter', 'kanya', 'balika', 'sukanya', 'child', 'female', 'ಮಗಳು', 'बेटी'],
  female: ['women', 'woman', 'girl', 'mahila', 'female', 'kanya', 'balika', 'ಮಹಿಳೆ', 'ಹೆಣ್ಣು', 'महिला'],
  mother: ['mother', 'maternal', 'maternity', 'matru', 'pmmvy', 'pregnant', 'lactating', 'infant', 'child', 'ತಾಯಿ', 'माँ', 'माता'],
  maternity: ['maternity', 'maternal', 'matru', 'pmmvy', 'pregnant', 'pregnancy', 'lactating', 'child', 'nutrition', '5,000', 'ಗರ್ಭಿಣಿ', 'गर्भवती', 'मातृ'],
  pregnant: ['pregnant', 'pregnancy', 'maternity', 'maternal', 'matru', 'pmmvy', 'lactating', 'mother', 'ಗರ್ಭಿಣಿ', 'गर्भवती'],
  pregnancy: ['pregnant', 'pregnancy', 'maternity', 'maternal', 'matru', 'pmmvy', 'lactating', 'mother', 'ಗರ್ಭಿಣಿ', 'गर्भवती'],
  sukanya: ['sukanya', 'girl child', 'ssy', 'savings', 'post office', '8.2%', 'deposit', 'ಸುಕನ್ಯಾ', 'सुकन्या'],
  lakhpati: ['lakhpati didi', 'shg', 'self help group', 'women enterprise', 'livelihood', 'ಲಕ್ಷಪತಿ', 'लखपति'],
  'ಮಹಿಳೆ': ['women', 'woman', 'female', 'girl', 'mahila', 'sukanya', 'lakhpati', 'ಮಹಿಳೆ'],
  'ಹೆಣ್ಣು': ['girl', 'female', 'woman', 'daughter', 'kanya', 'sukanya', 'ಹೆಣ್ಣು'],
  'ತಾಯಿ': ['mother', 'maternal', 'maternity', 'pregnant', 'pmmvy', 'ತಾಯಿ'],
  'ಗರ್ಭಿಣಿ': ['pregnant', 'pregnancy', 'maternity', 'pmmvy', 'ಗರ್ಭಿಣಿ'],
  'ಸುಕನ್ಯಾ': ['sukanya', 'girl child', 'savings', 'ಸುಕನ್ಯಾ'],
  'महिला': ['women', 'woman', 'female', 'girl', 'mahila', 'sukanya', 'lakhpati', 'महिला'],
  'नारी': ['women', 'female', 'girl', 'mahila', 'नारी'],
  'लड़की': ['girl', 'daughter', 'kanya', 'balika', 'sukanya', 'female', 'लड़की'],
  'बेटी': ['girl', 'daughter', 'kanya', 'sukanya', 'balika', 'बेटी'],
  'गर्भवती': ['pregnant', 'pregnancy', 'maternity', 'pmmvy', 'गर्भवती'],

  // Housing & Clean Energy
  housing: ['housing', 'house', 'home', 'awas', 'pmay', 'pucca', 'shelter', 'rural house', 'urban house', 'construction', 'roof', 'ವಸತಿ', 'ಮನೆ', 'ಆವಾಸ್', 'आवास', 'मकान', 'घर'],
  house: ['housing', 'house', 'home', 'awas', 'pmay', 'pucca', 'shelter', 'ಮನೆ', 'घर', 'मकान'],
  home: ['housing', 'house', 'home', 'awas', 'pmay', 'ಮನೆ', 'घर'],
  solar: ['solar', 'surya', 'rooftop', 'kusum', 'urja', 'electricity', 'power', 'free units', '300 units', 'muft bijli', 'subsidy', '78,000', 'ಸೌರ', 'ವಿದ್ಯುತ್', 'सौर', 'बिजली'],
  electricity: ['electricity', 'solar', 'power', 'bijli', '300 units', 'muft', 'free', 'surya ghar', 'rooftop', 'ವಿದ್ಯುತ್', 'बिजली'],
  gas: ['gas', 'lpg', 'cylinder', 'ujjwala', 'clean cooking', 'connection', 'ಅನಿಲ', 'ಉಜ್ವಲ', 'गैस', 'उज्ज्वला'],
  lpg: ['lpg', 'gas', 'cylinder', 'ujjwala', 'cooking', 'उज्ज्वला', 'ಗ್ಯಾಸ್'],
  ujjwala: ['ujjwala', 'lpg', 'gas', 'cylinder', 'connection', 'free refill', 'उज्ज्वला', 'ಉಜ್ವಲ'],
  'ವಸತಿ': ['housing', 'house', 'home', 'awas', 'pmay', 'ವಸತಿ'],
  'ಮನೆ': ['house', 'housing', 'home', 'awas', 'pmay', 'ಮನೆ'],
  'ಸೌರ': ['solar', 'rooftop', 'surya ghar', 'kusum', 'electricity', 'ಸೌರ'],
  'ವಿದ್ಯುತ್': ['electricity', 'power', 'solar', 'bijli', 'surya ghar', 'ವಿದ್ಯುತ್'],
  'ಆವಾಸ್': ['awas', 'housing', 'house', 'pmay', 'ಆವಾಸ್'],
  'आवास': ['housing', 'house', 'home', 'awas', 'pmay', 'आवास'],
  'मकान': ['house', 'housing', 'home', 'awas', 'मकान'],
  'घर': ['house', 'home', 'housing', 'awas', 'घर'],
  'सौर': ['solar', 'surya', 'rooftop', 'kusum', 'सौर'],
  'बिजली': ['electricity', 'power', 'solar', 'bijli', 'बिजली'],

  // Social Security, Pensions, Divyangjan
  pension: ['pension', 'pensioner', 'senior', 'vriddha', 'old age', 'elderly', 'monthly pension', 'atal', 'apy', 'ignaps', 'nsap', 'social security', '60', 'widow', 'ದಿವ್ಯಾಂಗ', 'ಪಿಂಚಣಿ', 'ಹಿರಿಯ', 'पेंशन', 'बुजुर्ग', 'वृद्धावस्था'],
  pensions: ['pension', 'pensioner', 'senior', 'vriddha', 'old age', 'elderly', 'monthly pension', 'atal', 'apy', 'ignaps', 'nsap', 'social security', '60', 'widow', 'ದಿವ್ಯಾಂಗ', 'ಪಿಂಚಣಿ', 'ಹಿರಿಯ', 'पेंशन', 'बुजुर्ग', 'वृद्धावस्था'],
  senior: ['senior', 'elderly', 'old age', '60', '70', 'vaya vandana', 'pension', 'ayushman 70', 'ignaps', 'geriatric', 'ಹಿರಿಯ', 'ವೃದ್ಧ', 'वरिष्ठ', 'बुजुर्ग'],
  seniors: ['senior', 'elderly', 'old age', '60', '70', 'vaya vandana', 'pension', 'ayushman 70', 'ignaps', 'geriatric', 'ಹಿರಿಯ', 'ವೃದ್ಧ', 'वरिष्ठ', 'बुजुर्ग'],
  elderly: ['senior', 'elderly', 'old age', '60', '70', 'pension', 'ignaps', 'vaya vandana', 'ಹಿರಿಯ', 'ಬುಜುರ್ಗ್'],
  old: ['senior', 'elderly', 'old age', 'pension', '60', '70', 'vriddha', 'ವೃದ್ಧ', 'ಬುಜುರ್ಗ್'],
  disability: ['disability', 'disabled', 'disab', 'divyang', 'divyangjan', 'pwd', 'handicap', 'handicapped', 'udid', 'adip', 'assistive', 'wheelchair', 'trike', 'hearing aid', 'prosthetic', '40%', 'ವಿಕಲಾಂಗ', 'ದಿವ್ಯಾಂಗ', 'ಅಂಗವಿಕಲ', 'दिव्यांग', 'विकलांग'],
  disabled: ['disability', 'disabled', 'disab', 'divyang', 'divyangjan', 'pwd', 'handicap', 'handicapped', 'udid', 'adip', 'assistive', 'ವಿಕಲಾಂಗ', 'ದಿವ್ಯಾಂಗ', 'दिव्यांग', 'विकलांग'],
  handicap: ['disability', 'disabled', 'disab', 'divyang', 'divyangjan', 'pwd', 'handicap', 'handicapped', 'udid', 'adip', 'assistive', 'ವಿಕಲಾಂಗ', 'ದಿವ್ಯಾಂಗ', 'दिव्यांग', 'विकलांग'],
  handicapped: ['disability', 'disabled', 'disab', 'divyang', 'divyangjan', 'pwd', 'handicap', 'handicapped', 'udid', 'adip', 'assistive', 'ವಿಕಲಾಂಗ', 'ದಿವ್ಯಾಂಗ', 'दिव्यांग', 'विकलांग'],
  pwd: ['disability', 'disabled', 'divyang', 'pwd', 'handicap', 'udid', 'adip', '40%', 'ದಿವ್ಯಾಂಗ', 'ವಿಕಲಾಂಗ', 'दिव्यांग'],
  divyang: ['disability', 'disabled', 'divyang', 'divyangjan', 'pwd', 'handicap', 'udid', 'adip', 'assistive', 'ದಿವ್ಯಾಂಗ', 'ವಿಕಲಾಂಗ', 'दिव्यांग'],
  divyangjan: ['disability', 'disabled', 'divyang', 'divyangjan', 'pwd', 'handicap', 'udid', 'adip', 'assistive', 'ದಿವ್ಯಾಂಗ', 'ವಿಕಲಾಂಗ', 'दिव्यांग'],
  udid: ['udid', 'disability card', 'pwd', 'divyang', 'swavlamban', '40% disability', 'ಯುಡಿಐಡಿ', 'यूडीआईडी'],
  'ಪಿಂಚಣಿ': ['pension', 'pensioner', 'senior', 'old age', 'atal', 'apy', 'ignaps', 'social security', 'ಪಿಂಚಣಿ'],
  'ಹಿರಿಯ': ['senior', 'elderly', 'old age', 'pension', 'vaya vandana', 'ayushman 70', 'ಹಿರಿಯ'],
  'ವೃದ್ಧ': ['senior', 'elderly', 'old age', 'pension', 'vriddha', 'ವೃದ್ಧ'],
  'ದಿವ್ಯಾಂಗ': ['disability', 'disabled', 'divyang', 'pwd', 'handicap', 'udid', 'adip', 'ದಿವ್ಯಾಂಗ'],
  'ವಿಕಲಾಂಗ': ['disability', 'disabled', 'divyang', 'pwd', 'handicap', 'udid', 'adip', 'ವಿಕಲಾಂಗ'],
  'ಅಂಗವಿಕಲ': ['disability', 'disabled', 'divyang', 'pwd', 'handicap', 'udid', 'adip', 'ಅಂಗವಿಕಲ'],
  'पेंशन': ['pension', 'pensioner', 'senior', 'old age', 'atal', 'apy', 'ignaps', 'social security', 'पेंशन'],
  'बुजुर्ग': ['senior', 'elderly', 'old age', 'pension', 'वरिष्ठ', 'बुजुर्ग'],
  'वरिष्ठ': ['senior', 'elderly', 'old age', 'pension', 'वरिष्ठ', 'बुजुर्ग'],
  'वृद्धावस्था': ['old age', 'senior', 'elderly', 'pension', 'वृद्धावस्था'],
  'दिव्यांग': ['disability', 'disabled', 'divyang', 'pwd', 'handicap', 'udid', 'adip', 'दिव्यांग'],
  'विकलांग': ['disability', 'disabled', 'divyang', 'pwd', 'handicap', 'udid', 'adip', 'विकलांग'],

  // Financial / Subsidies / Benefits / Assistive Aids
  aid: ['assistive', 'appliance', 'adip', 'wheelchair', 'aid', 'devices', 'help', 'financial assistance', 'aids', 'prosthetic', 'सहायता'],
  aids: ['assistive', 'appliance', 'adip', 'wheelchair', 'aids', 'devices', 'handicap', 'aid', 'prosthetic'],
  'बाल': ['child', 'children', 'balika', 'girl', 'women_child', 'vatsalya', 'infant', 'maternal', 'पोषण'],
  subsidy: ['subsidy', 'subsidies', 'grant', 'waiver', 'concession', 'discount', 'margin money', 'financial assistance', 'ಸಬ್ಸಿಡಿ', 'अनुदान'],
  subsidies: ['subsidy', 'subsidies', 'grant', 'waiver', 'concession', 'discount', 'margin money', 'financial assistance', 'ಸಬ್ಸಿಡಿ', 'अनुदान'],
  money: ['financial assistance', 'grant', 'subsidy', 'dbt', 'cash', 'allowance', 'benefit', 'amount', 'disbursal', 'income', 'ಸಹಾಯಧನ', 'सहायता', 'पैसे'],
  help: ['support', 'assistance', 'grant', 'subsidy', 'benefit', 'welfare', 'relief', 'aid', 'ಸಹಾಯ', 'मदद', 'सहायता'],
  financial: ['financial assistance', 'grant', 'subsidy', 'dbt', 'monetary', 'economic', 'allowance', 'loan', 'credit']
};

/**
 * Builds normalized combined searchable text representation for any scheme.
 * Safely guards against missing/undefined properties to eliminate TypeErrors.
 */
export function buildSchemeSearchText(scheme) {
  if (!scheme) return '';
  const catKeywords = (scheme.category && CATEGORY_KEYWORDS[scheme.category]) ? CATEGORY_KEYWORDS[scheme.category].join(' ') : '';
  const faqText = Array.isArray(scheme.faqs) 
    ? scheme.faqs.map(f => (f.q || '') + ' ' + (f.a || '')).join(' ') 
    : '';
  const stepsText = Array.isArray(scheme.stepsToApply) ? scheme.stepsToApply.join(' ') : '';
  const stateScope = (!scheme.criteriaChecks?.states || scheme.criteriaChecks?.states === 'all' || (scheme.level && scheme.level.toLowerCase().includes('central')))
    ? 'all india pan india all over india national central all states and union territories pan-india panindia across india ಭಾರತ ದೇಶ'
    : (scheme.criteriaChecks?.states || '');

  const parts = [
    scheme.id || '',
    scheme.name || '',
    scheme.hindiName || '',
    scheme.kannadaName || '',
    scheme.shortDesc || '',
    scheme.overview || '',
    scheme.ministry || '',
    scheme.category || '',
    scheme.level || '',
    scheme.portalName || '',
    scheme.benefitType || '',
    scheme.maxBenefit || '',
    stateScope,
    catKeywords,
    faqText,
    stepsText,
    Array.isArray(scheme.targetAudience) ? scheme.targetAudience.join(' ') : (scheme.targetAudience || ''),
    Array.isArray(scheme.targetCitizens) ? scheme.targetCitizens.join(' ') : '',
    Array.isArray(scheme.eligibilityCriteria) ? scheme.eligibilityCriteria.join(' ') : '',
    Array.isArray(scheme.documentsRequired) ? scheme.documentsRequired.join(' ') : '',
    scheme.criteriaChecks ? JSON.stringify(scheme.criteriaChecks) : ''
  ];
  return parts.join(' ').toLowerCase();
}

/**
 * Universal text search matching for any scheme.
 * Supports whole phrases, tokenized keyword matching, stopword filtration,
 * suffix stemming, and cross-lingual aliases.
 */
export function matchesSchemeQuery(scheme, query) {
  if (!query || !query.trim()) return true;
  const qClean = query.toLowerCase().trim();
  const fullText = buildSchemeSearchText(scheme);

  // 1. Direct whole phrase match
  if (fullText.includes(qClean)) return true;

  // 2. Tokenize (handles punctuation, symbols, and spaced words)
  const rawTokens = qClean
    .replace(/[₹,()/\\#$*+?.:;!@^&_\-"'[\]{}|<>]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 0);

  if (rawTokens.length === 0) return true;

  // Check if every raw token is a generic stopword or scheme keyword
  const nonStopwordTokens = rawTokens.filter(t => !SCHEME_STOPWORDS.has(t));
  if (nonStopwordTokens.length === 0) {
    // User typed purely generic query like "schemes", "government yojana", "sarkari scheme", "ಯೋಜನೆ"
    return true;
  }

  // Helper to check if a single token matches in text or via aliases/stems
  const tokenMatches = (t) => {
    if (fullText.includes(t)) return true;
    const stem = stemToken(t);
    if (stem !== t && fullText.includes(stem)) return true;

    const aliases = KEYWORD_ALIASES[t] || (stem !== t ? KEYWORD_ALIASES[stem] : null);
    if (aliases) {
      if (aliases.some(a => fullText.includes(a) || fullText.includes(stemToken(a)))) return true;
    }
    return false;
  };

  // Count how many significant tokens matched
  let matchCount = 0;
  for (const t of nonStopwordTokens) {
    if (tokenMatches(t)) {
      matchCount++;
    }
  }

  const totalTokens = nonStopwordTokens.length;

  if (totalTokens === 1) {
    return matchCount === 1;
  } else if (totalTokens === 2) {
    return matchCount === 2;
  } else {
    // 3 or more tokens: require at least 65% match or at most 1 missing token
    const ratio = matchCount / totalTokens;
    return ratio >= 0.65 || (totalTokens <= 4 && matchCount >= totalTokens - 1);
  }
}

/**
 * Calculates a search relevance score for a scheme against a query.
 * Higher scores should be ranked first in search results.
 */
export function scoreSchemeMatch(scheme, query) {
  if (!scheme || !query || !query.trim()) return 1;
  const qClean = query.toLowerCase().trim();
  const fullText = buildSchemeSearchText(scheme);
  let score = 0;

  const name = (scheme.name || '').toLowerCase();
  const hindiName = (scheme.hindiName || '').toLowerCase();
  const kannadaName = (scheme.kannadaName || '').toLowerCase();

  // Exact phrase match in title
  if (name === qClean || hindiName === qClean || kannadaName === qClean) {
    score += 1000;
  } else if (name.includes(qClean) || hindiName.includes(qClean) || kannadaName.includes(qClean)) {
    score += 500;
  }

  // Exact phrase match in full text
  if (fullText.includes(qClean)) {
    score += 200;
  }

  const rawTokens = qClean
    .replace(/[₹,()/\\#$*+?.:;!@^&_\-"'[\]{}|<>]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 0);

  const nonStopwordTokens = rawTokens.filter(t => !SCHEME_STOPWORDS.has(t));
  for (const t of nonStopwordTokens) {
    if (name.includes(t) || hindiName.includes(t) || kannadaName.includes(t)) {
      score += 60;
    } else if (fullText.includes(t)) {
      score += 25;
    } else {
      const stem = stemToken(t);
      if (stem !== t && fullText.includes(stem)) {
        score += 20;
      } else {
        const aliases = KEYWORD_ALIASES[t] || (stem !== t ? KEYWORD_ALIASES[stem] : null);
        if (aliases && aliases.some(a => fullText.includes(a))) {
          score += 15;
        }
      }
    }
  }

  // Bonus for direct category match
  if (scheme.category && nonStopwordTokens.some(t => {
    const aliases = KEYWORD_ALIASES[t];
    return aliases && aliases.includes(scheme.category);
  })) {
    score += 40;
  }

  return score;
}

/**
 * Matches category dedicated page quick filter tags against scheme data
 */
export function matchesCategoryQuickFilter(scheme, filterLabel) {
  if (!filterLabel || filterLabel === 'All') return true;
  const fullText = buildSchemeSearchText(scheme);
  const fl = filterLabel.toLowerCase().trim();

  // Direct match
  if (fullText.includes(fl)) return true;

  // Semantic category filter mappings
  const mappings = {
    'class 9-10': ['class 9', 'class 10', 'pre-matric', 'school (class 9-12)'],
    'class 11-12': ['class 11', 'class 12', 'higher secondary', '10+2'],
    'undergraduate': ['undergraduate', 'college', 'degree', 'b.tech', 'diploma', 'bachelor'],
    'postgraduate / ph.d': ['postgraduate', 'masters', 'phd', 'ph.d', 'fellowship', 'research'],
    'engineering & tech': ['engineering', 'technical', 'aicte', 'polytechnic', 'b.tech'],
    'single girl child': ['girl child', 'girl student', 'female', 'girls', 'women'],
    'pm-kisan': ['pm-kisan', 'kisan samman nidhi'],
    'kcc credit': ['kcc', 'kisan credit card', 'credit', 'loan'],
    'crop insurance': ['crop insurance', 'fasal bima', 'pmfby', 'insurance'],
    'solar irrigation': ['solar', 'kusum', 'irrigation', 'pump'],
    'small & marginal': ['small and marginal', 'small & marginal', 'landholding', 'marginal farmers'],
    'ayushman card (pm-jay)': ['ayushman', 'pm-jay', 'pmjay', 'health cover'],
    'seniors 70+ universal': ['senior', '70', 'vaya vandana', 'elderly'],
    'maternity welfare (pmmvy)': ['matru', 'maternity', 'pregnant', 'lactating'],
    'cashless network': ['cashless', 'hospital', 'coverage'],
    'shishu (up to ₹50k)': ['shishu', '50,000', 'mudra'],
    'kishore (₹50k-₹5l)': ['kishore', '5 lakh', 'mudra'],
    'tarun (₹5l-₹20l)': ['tarun', '10 lakh', '20 lakh', 'mudra'],
    'vishwakarma artisans': ['vishwakarma', 'artisan', 'craft'],
    'pmegp subsidy': ['pmegp', 'employment generation', 'margin money'],
    'pm surya ghar (solar)': ['surya ghar', 'solar', 'rooftop'],
    'pmay gramin (rural)': ['gramin', 'rural', 'awas'],
    'pmay urban': ['urban', 'city', 'awas'],
    'pm ujjwala 2.0': ['ujjwala', 'lpg', 'gas'],
    'girl child savings': ['sukanya', 'girl child', 'savings', 'ssy'],
    'lakhpati didi shg': ['lakhpati', 'shg', 'self help group'],
    'maternal health': ['matru', 'maternal', 'mother'],
    'senior citizens 60+': ['senior', '60', 'pension', 'old age'],
    'divyangjan (pwd 40%+)': ['divyang', 'disability', 'pwd'],
    'monthly pensions': ['pension', 'monthly', 'nsap', 'apy'],
    'assistive devices (adip)': ['adip', 'assistive', 'aids', 'appliances', 'disability']
  };

  const aliases = mappings[fl];
  if (aliases) {
    return aliases.some(alias => fullText.includes(alias.toLowerCase()));
  }

  // Token fallback
  const tokens = fl.replace(/[₹,()/\\#$*+?.:;!@^&_\-"'[\]{}|<>]/g, ' ').split(/\s+/).filter(t => t.length > 2);
  if (tokens.length > 0) {
    return tokens.some(t => fullText.includes(t));
  }

  return false;
}
