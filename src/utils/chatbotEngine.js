// Comprehensive Rule-based & RAG Chatbot Engine for IGENITE Portal
// Multilingual support: All 22 Indian Official Languages + English
// Strictly grounded in authentic Indian Government Schemes & National Scholarship data

import { getLiveSchemes } from './schemesSyncService.js';
import { BANKS_DATA } from '../data/banksData.js';
import { getDeadlineInfo } from './deadlineUtils.js';
import { parseQualificationQuery } from './qualificationSearch.js';

// Storage keys
const ANALYTICS_STORAGE_KEY = 'shrie_bot_analytics';
const REMINDERS_STORAGE_KEY = 'shrie_bot_reminders';
const UNANSWERED_STORAGE_KEY = 'shrie_bot_unanswered';

/**
 * Enriches a bank loan scheme with its parent bank metadata and portal URLs
 */
export function enrichLoanScheme(bankId, loanId) {
  const bank = BANKS_DATA.find(b => b.id === bankId);
  if (!bank) return null;
  const loan = bank.loanSchemes?.find(l => l.id === loanId);
  if (!loan) return null;
  return {
    ...loan,
    bankId: bank.id,
    bankName: bank.name,
    bankShortName: bank.shortName,
    portalUrl: bank.portalUrl || 'https://www.vidyalakshmi.co.in',
    officialWebsite: bank.officialWebsite,
    tollFree: bank.tollFree
  };
}

/**
 * Enriches all loan schemes of a particular bank
 */
export function getEnrichedBankLoans(bankId) {
  const bank = BANKS_DATA.find(b => b.id === bankId);
  if (!bank || !bank.loanSchemes) return [];
  return bank.loanSchemes.map(loan => ({
    ...loan,
    bankId: bank.id,
    bankName: bank.name,
    bankShortName: bank.shortName,
    portalUrl: bank.portalUrl || 'https://www.vidyalakshmi.co.in',
    officialWebsite: bank.officialWebsite,
    tollFree: bank.tollFree
  }));
}

/**
 * Detect query language from unicode ranges and common words
 */
export function detectLanguage(text) {
  if (!text || typeof text !== 'string') return 'en';

  // Unicode script detection across Indian languages
  if (/[\u0C80-\u0CFF]/.test(text)) return 'kn'; // Kannada
  if (/[\u0B80-\u0BFF]/.test(text)) return 'ta'; // Tamil
  if (/[\u0C00-\u0C7F]/.test(text)) return 'te'; // Telugu
  if (/[\u0D00-\u0D7F]/.test(text)) return 'ml'; // Malayalam
  if (/[\u0A80-\u0AFF]/.test(text)) return 'gu'; // Gujarati
  if (/[\u0B00-\u0B7F]/.test(text)) return 'or'; // Odia
  if (/[\u0A00-\u0A7F]/.test(text)) return 'pa'; // Punjabi (Gurmukhi)
  if (/[\u0980-\u09FF]/.test(text)) return 'bn'; // Bengali / Assamese
  if (/[\u0600-\u06FF]/.test(text)) return 'ur'; // Urdu / Kashmiri / Sindhi
  if (/[\u1C50-\u1C7F]/.test(text)) return 'sat'; // Santali (Ol Chiki)
  if (/[\uABC0-\uABFF]/.test(text)) return 'mni'; // Manipuri (Meitei Mayek)
  if (/[\u0900-\u097F]/.test(text)) return 'hi'; // Devanagari (Hindi / Marathi / Nepali / Sanskrit / Konkani / Maithili / Bodo / Dogri)

  // Check for transliterated Kannada / Hindi greetings or tokens
  const lower = text.toLowerCase();
  if (lower.includes('namaskara') || lower.includes('yavudu') || lower.includes('arhate') || lower.includes('vidyarthi')) {
    return 'kn';
  }
  if (lower.includes('namaste') || lower.includes('kya') || lower.includes('chhatravritti') || lower.includes('yojana') || lower.includes('patrata')) {
    return 'hi';
  }

  return 'en';
}

/**
 * Pre-defined multilingual system responses and guides
 */
export const BOT_KNOWLEDGE = {
  en: {
    welcome: "Hello! How can I help you?",
    fallback: "I couldn't find an exact match for this specific query. Here are the closest verified schemes. If you have an unresolved issue, you can escalate to our human helpdesk via Email or National Helplines.",
    needMoreInfo: "To provide the exact eligibility, could you please specify your current course/class, state, and category?",
    sourcesLabel: "Verified Official Sources",
    commonMistakesTitle: "Top 5 Mistakes to Avoid in Scholarship Applications:",
    commonMistakesList: [
      "**Aadhaar Name/DOB Mismatch:** Name on Aadhaar must match Class 10 marksheet letter-for-letter.",
      "**NPCI Unseeded Account:** Having a bank account linked to Aadhaar is NOT enough. It must be seeded with NPCI for Direct Benefit Transfer (DBT).",
      "**Expired Income Certificate:** Income certificate must be issued in the current financial year by a competent authority (Tehsildar/SDO/Revenue Officer).",
      "**Pending Institute Verification (L1):** After online submission, immediately submit physical copies to your college Institute Nodal Officer (INO).",
      "**Double Application:** Do NOT apply for both Central and State post-matric schemes for the same course as it leads to automatic PFMS rejection."
    ],
    applicationProcessTitle: "Step-by-Step Application Guide for AY 2026-27:",
    applicationProcessList: [
      "**Step 1:** Download 'Aadhaar Face RD' app and complete One-Time Registration (OTR) on scholarships.gov.in (or ssp.postmatric.karnataka.gov.in for Karnataka).",
      "**Step 2:** Fill academic and institutional details (enter your college AISHE/DISE code).",
      "**Step 3:** Upload required PDF certificates (Income, Caste, Bonafide, Marksheets).",
      "**Step 4:** Final submit, take a printout, and submit to your college scholarship officer for L1 INO approval.",
      "**Step 5:** Track verification at District (L2) and State (L3) levels on the portal."
    ],
    reminderSuccess: "Your reminder has been registered! You will receive timely alerts before the scheme application closes.",
    feedbackThanks: "Thank you for your feedback! This helps us improve the assistant."
  },
  kn: {
    welcome: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
    fallback: "ಈ ನಿರ್ದಿಷ್ಟ ಪ್ರಶ್ನೆಗೆ ನಮ್ಮ ದೃಢೀಕೃತ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ನಿಖರವಾದ ಹೊಂದಾಣಿಕೆ ಕಂಡುಬಂದಿಲ್ಲ. ಹತ್ತಿರದ ಯೋಜನೆಗಳು ಕೆಳಗಿವೆ. ಹೆಚ್ಚಿನ ಸಹಾಯಕ್ಕಾಗಿ ನಮ್ಮ ಇಮೇಲ್ ಅಥವಾ ರಾಷ್ಟ್ರೀಯ ಸಹಾಯವಾಣಿಯನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.",
    needMoreInfo: "ನಿಖರ ಫಲಿತಾಂಶಕ್ಕಾಗಿ, ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಕೋರ್ಸ್, ರಾಜ್ಯ ಮತ್ತು ಜಾತಿ ವರ್ಗವನ್ನು ತಿಳಿಸಿ.",
    sourcesLabel: "ದೃಢೀಕೃತ ಅಧಿಕೃತ ಮೂಲಗಳು",
    commonMistakesTitle: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಯಲ್ಲಿ ತಪ್ಪಿಸಬೇಕಾದ 5 ಪ್ರಮುಖ ತಪ್ಪುಗಳು:",
    commonMistakesList: [
      "**ಆಧಾರ್ ಹೆಸರು/ಜನ್ಮದಿನಾಂಕ ವ್ಯತ್ಯಾಸ:** ಆಧಾರ್‌ನಲ್ಲಿರುವ ಹೆಸರು 10ನೇ ತರಗತಿ ಅಂಕಪಟ್ಟಿಗೆ ನಿಖರವಾಗಿ ಹೊಂದಿಕೆಯಾಗಬೇಕು.",
      "**NPCI ಸೀಡಿಂಗ್ ಆಗದಿರುವುದು:** ಕೇವಲ ಆಧಾರ್ ಲಿಂಕ್ ಸಾಲದು, DBT ಗಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ NPCI ಸೀಡಿಂಗ್ ಕಡ್ಡಾಯವಾಗಿದೆ.",
      "**ಅವಧಿ ಮೀರಿದ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ:** ಚಾಲ್ತಿ ಸಾಲಿನ ತಹಶೀಲ್ದಾರ್ ನೀಡಿದ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರವೇ ಇರಬೇಕು (RD ಸಂಖ್ಯೆ).",
      "**ಕಾಲೇಜು ಪರಿಶೀಲನೆ (L1) ಬಾಕಿ:** ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ನಂತರ ಕಾಲೇಜು ಇನ್‌ಸ್ಟಿಟ್ಯೂಟ್ ನೋಡಲ್ ಅಧಿಕಾರಿಗೆ (INO) ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ.",
      "**ದ್ವಿಮುಖ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ:** ಒಂದೇ ಕೋರ್ಸ್‌ಗೆ ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಎರಡೂ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳಿಗೆ ಏಕಕಾಲದಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಡಿ."
    ],
    applicationProcessTitle: "ಹಂತ-ಹಂತದ ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶಿ (2026-27):",
    applicationProcessList: [
      "**ಹಂತ 1:** 'Aadhaar Face RD' ಆಪ್ ಬಳಸಿ scholarships.gov.in (ಅಥವಾ ಕರ್ನಾಟಕಕ್ಕೆ ssp.postmatric.karnataka.gov.in) ನಲ್ಲಿ OTR ನೋಂದಣಿ ಮಾಡಿ.",
      "**ಹಂತ 2:** ಕುಟುಂಬ (Kutumba ID) ಮತ್ತು ಕಾಲೇಜು ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
      "**ಹಂತ 3:** ಅಗತ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು (ಆದಾಯ, ಜಾತಿ, ಅಂಕಪಟ್ಟಿ) e-Attestation ಮೂಲಕ ಪರಿಶೀಲಿಸಿ.",
      "**ಹಂತ 4:** ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಮತ್ತು ಪ್ರಿಂಟ್‌ಔಟ್ ಅನ್ನು ಕಾಲೇಜಿಗೆ ನೀಡಿ.",
      "**ಹಂತ 5:** ಜಿಲ್ಲಾ (L2) ಮತ್ತು ರಾಜ್ಯ (L3) ಹಂತದ ಪರಿಶೀಲನೆಯನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ."
    ],
    reminderSuccess: "ನಿಮ್ಮ ರಿಮೈಂಡರ್ ನೋಂದಣಿಯಾಗಿದೆ! ಗಡುವಿಗೂ ಮುನ್ನ ನಿಮಗೆ ಸಂದೇಶ ತಲುಪಲಿದೆ.",
    feedbackThanks: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗೆ ಧನ್ಯವಾದಗಳು!"
  },
  hi: {
    welcome: "नमस्ते! मैं आपकी क्या सहायता कर सकता हूँ?",
    fallback: "इस विशिष्ट प्रश्न के लिए हमारे सत्यापित डेटाबेस में सटीक विवरण नहीं मिला। सबसे प्रासंगिक योजनाएँ नीचे दी गई हैं। यदि आपकी समस्या हल नहीं हुई है, तो आप ईमेल या राष्ट्रीय हेल्पलाइन द्वारा सहायता ले सकते हैं।",
    needMoreInfo: "सटीक जानकारी के लिए कृपया अपनी कक्षा/कोर्स, राज्य और श्रेणी साझा करें।",
    sourcesLabel: "सत्यापित आधिकारिक स्रोत",
    commonMistakesTitle: "छात्रवृत्ति आवेदन में होने वाली 5 सामान्य गलतियाँ:",
    commonMistakesList: [
      "**आधार और अंकपत्र में नाम का अंतर:** आधार में नाम और जन्मतिथि 10वीं की मार्कशीट से अक्षरशः मेल खानी चाहिए।",
      "**NPCI सीडिंग न होना:** बैंक खाता केवल आधार से लिंक होना पर्याप्त नहीं है, DBT के लिए NPCI मैपिंग आवश्यक है।",
      "**पुराना आय प्रमाण पत्र:** आय प्रमाण पत्र चालू वित्तीय वर्ष का और सक्षम अधिकारी (तहसीलदार/एसडीएम) द्वारा जारी होना चाहिए।",
      "**संस्थान सत्यापन (L1) शेष रहना:** ऑनलाइन आवेदन के बाद कॉलेज के नोडल अधिकारी (INO) को तुरंत हार्ड कॉपी जमा करें।",
      "**दोहरी छात्रवृत्ति आवेदन:** एक ही कोर्स के लिए केंद्रीय और राज्य दोनों छात्रवृत्तियों में आवेदन न करें, इससे PFMS रिजेक्ट हो सकता है।"
    ],
    applicationProcessTitle: "चरणबद्ध आवेदन प्रक्रिया (2026-27):",
    applicationProcessList: [
      "**चरण 1:** 'Aadhaar Face RD' ऐप के साथ scholarships.gov.in पर OTR (One-Time Registration) पूरा करें।",
      "**चरण 2:** शैक्षणिक और कॉलेज विवरण (AISHE/DISE कोड) भरें।",
      "**चरण 3:** आवश्यक प्रमाण पत्र (आय, जाति, बोनाफाइड, मार्कशीट) अपलोड करें।",
      "**चरण 4:** फाइनल सबमिट करके प्रिंटआउट कॉलेज के INO अधिकारी को जमा करें।",
      "**चरण 5:** पोर्टल पर संस्थान (L1), जिला (L2) और राज्य (L3) स्तर की स्थिति ट्रैक करें।"
    ],
    reminderSuccess: "आपका रिमाइंडर सफलतापूर्वक दर्ज हो गया है! अंतिम तिथि से पहले आपको अलर्ट भेजा जाएगा।",
    feedbackThanks: "आपकी प्रतिक्रिया के लिए धन्यवाद!"
  }
};

/**
 * 6-Step Guided Eligibility Flow Definitions
 */
export const ELIGIBILITY_WIZARD_STEPS = [
  {
    id: 'course',
    question: {
      en: "Let's find schemes tailored for you. What is your current class or course of study?",
      kn: "ನಿಮಗಾಗಿ ಸೂಕ್ತ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕೋಣ. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ತರಗತಿ ಅಥವಾ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ಕೋರ್ಸ್ ಯಾವುದು?",
      hi: "आइए आपके लिए सही योजनाएँ खोजें। आपकी वर्तमान कक्षा या अध्ययन का कोर्स क्या है?"
    },
    options: [
      { id: 'class_10', label: 'Class 9 - 10 (Secondary)', queryVal: 'class 10' },
      { id: 'class_12', label: 'Class 11 - 12 (Higher Secondary / PUC)', queryVal: 'class 12' },
      { id: 'bsc_deg', label: '1st Year B.Sc / B.A / B.Com (UG)', queryVal: '1st year bsc' },
      { id: 'btech', label: 'B.Tech / B.E / MBBS / Professional', queryVal: 'btech' },
      { id: 'diploma', label: 'Diploma / Polytechnic / ITI', queryVal: 'diploma' },
      { id: 'pg_phd', label: 'Postgraduate (M.Sc/M.Tech/MA) / Ph.D.', queryVal: 'postgraduate' }
    ]
  },
  {
    id: 'state',
    question: {
      en: "Which state or union territory do you have permanent residence / domicile in?",
      kn: "ನಿಮ್ಮ ಕಾಯಂ ನಿವಾಸ ಅಥವಾ ಡೊಮಿಸೈಲ್ ಇರುವ ರಾಜ್ಯ ಯಾವುದು?",
      hi: "आप किस राज्य या केंद्र शासित प्रदेश के स्थायी निवासी (मूल निवासी) हैं?"
    },
    options: [
      { id: 'karnataka', label: 'Karnataka (ಕರ್ನಾಟಕ)', val: 'Karnataka' },
      { id: 'all_india', label: 'All India / Central Level', val: 'All India' },
      { id: 'maharashtra', label: 'Maharashtra', val: 'Maharashtra' },
      { id: 'uttar_pradesh', label: 'Uttar Pradesh', val: 'Uttar Pradesh' },
      { id: 'west_bengal', label: 'West Bengal', val: 'West Bengal' },
      { id: 'other_state', label: 'Other State / UT', val: 'Other' }
    ]
  },
  {
    id: 'income',
    question: {
      en: "What is your family's total annual household income from all sources?",
      kn: "ಎಲ್ಲಾ ಮೂಲಗಳಿಂದ ನಿಮ್ಮ ಕುಟುಂಬದ ಒಟ್ಟು ವಾರ್ಷಿಕ ಆದಾಯ ಎಷ್ಟು?",
      hi: "सभी स्रोतों से आपके परिवार की कुल वार्षिक आय कितनी है?"
    },
    options: [
      { id: 'inc_1_5', label: 'Up to ₹1.5 Lakh / year', val: 150000, labelShort: '₹1.5 Lakh' },
      { id: 'inc_2_5', label: '₹1.5 Lakh - ₹2.5 Lakh / year', val: 250000, labelShort: '₹2.5 Lakh' },
      { id: 'inc_4_5', label: '₹2.5 Lakh - ₹4.5 Lakh / year', val: 450000, labelShort: '₹4.5 Lakh' },
      { id: 'inc_8', label: '₹4.5 Lakh - ₹8.0 Lakh / year (EWS limit)', val: 800000, labelShort: '₹8.0 Lakh' },
      { id: 'inc_above', label: 'Above ₹8.0 Lakh / year', val: 9999999, labelShort: 'Above ₹8L' }
    ]
  },
  {
    id: 'category',
    question: {
      en: "Which social or community reservation category do you belong to?",
      kn: "ನೀವು ಯಾವ ಸಾಮಾಜಿಕ ಅಥವಾ ಸಮುದಾಯ ಮೀಸಲಾತಿ ವರ್ಗಕ್ಕೆ ಸೇರಿದ್ದೀರಿ?",
      hi: "आप किस सामाजिक या समुदाय आरक्षण श्रेणी से संबंधित हैं?"
    },
    options: [
      { id: 'sc', label: 'SC (Scheduled Castes)', val: 'SC' },
      { id: 'st', label: 'ST (Scheduled Tribes)', val: 'ST' },
      { id: 'obc', label: 'OBC / BC / Cat-1 / 2A / 3A / 3B', val: 'OBC' },
      { id: 'minority', label: 'Religious Minority (Muslim, Christian, Jain, etc.) / 2B', val: 'Minority' },
      { id: 'ews', label: 'EWS (Economically Weaker Section)', val: 'EWS' },
      { id: 'general', label: 'General / Open Category', val: 'General' }
    ]
  },
  {
    id: 'gender',
    question: {
      en: "What is your gender, and do you qualify for any special categories?",
      kn: "ನಿಮ್ಮ ಲಿಂಗ ಮತ್ತು ಯಾವುದೇ ವಿಶೇಷ ವರ್ಗದ ಅರ್ಹತೆ ಇದೆಯೇ?",
      hi: "आपका लिंग क्या है, और क्या आप किसी विशेष श्रेणी में आते हैं?"
    },
    options: [
      { id: 'female', label: 'Female / Girl Student (Special quotas)', val: 'female' },
      { id: 'pwd', label: 'Differently Abled / Divyangjan (PwD 40%+)', val: 'pwd' },
      { id: 'single_girl', label: 'Single Girl Child in family', val: 'single_girl' },
      { id: 'male', label: 'Male / General', val: 'male' }
    ]
  },
  {
    id: 'institution',
    question: {
      en: "What type of educational institution are you studying in?",
      kn: "ನೀವು ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಯ ಪ್ರಕಾರ ಯಾವುದು?",
      hi: "आप किस प्रकार के शैक्षणिक संस्थान में अध्ययन कर रहे हैं?"
    },
    options: [
      { id: 'govt', label: 'Government College / University', val: 'govt' },
      { id: 'govt_aided', label: 'Government-Aided Institution', val: 'govt_aided' },
      { id: 'private', label: 'Private / Self-Financing College', val: 'private' },
      { id: 'autonomous', label: 'National Institute (IIT/NIT/IISER/Central Univ)', val: 'autonomous' }
    ]
  }
];

/**
 * Filter schemes accurately based on user collected criteria
 */
export function evaluateInteractiveProfile(profile) {
  const { course, state, income, category, gender } = profile;
  
  const parsedCourse = parseQualificationQuery(course || '');
  const liveSchemes = getLiveSchemes();

  return liveSchemes.filter((scheme) => {
    // 1. Target audience check: Must apply to students if checking for scholarships
    if (scheme.targetAudience && !scheme.targetAudience.includes('student') && scheme.category !== 'scholarships') {
      return false;
    }

    const checks = scheme.criteriaChecks || {};

    // 2. State Check
    if (state && state !== 'All India' && state !== 'Other') {
      if (checks.states && checks.states !== 'all') {
        const schemeState = String(checks.states).toLowerCase();
        const userState = state.toLowerCase();
        if (!schemeState.includes(userState) && !userState.includes(schemeState)) {
          return false;
        }
      }
    } else if (state === 'Other') {
      // If user is from another state, exclude state-specific schemes for other states
      if (checks.states && checks.states !== 'all' && checks.states !== 'All India') {
        return false;
      }
    }

    // 3. Income Check
    if (income !== undefined && income !== null && checks.maxIncome) {
      if (income > checks.maxIncome) {
        return false;
      }
    }

    // 4. Social Category Check
    if (category && checks.categories && checks.categories.length > 0) {
      const matchCat = checks.categories.some((c) => {
        const cLower = c.toLowerCase();
        const userCatLower = category.toLowerCase();
        if (cLower === 'all' || cLower === 'open') return true;
        if (userCatLower === 'minority' && (cLower.includes('minority') || cLower === '2b')) return true;
        if (userCatLower === 'obc' && (cLower === 'obc' || cLower === 'ebc' || cLower.includes('2a') || cLower.includes('3b'))) return true;
        if (userCatLower === 'sc' && cLower === 'sc') return true;
        if (userCatLower === 'st' && cLower === 'st') return true;
        if (userCatLower === 'ews' && (cLower === 'ews' || cLower === 'general')) return true;
        if (userCatLower === 'general' && (cLower === 'general' || cLower === 'open')) return true;
        return cLower.includes(userCatLower);
      });
      if (!matchCat) return false;
    }

    // 5. Gender / PwD Check
    const nameLower = (scheme.name + ' ' + scheme.shortDesc + ' ' + (scheme.overview || '')).toLowerCase();
    if (gender === 'female' || gender === 'single_girl') {
      // Fits girl schemes AND general schemes
    } else if (gender === 'male') {
      // Must not be an exclusive girl scheme
      if (nameLower.includes('for girls') || nameLower.includes('girl student') || nameLower.includes('single girl') || nameLower.includes('pragati') || nameLower.includes('begum hazrat')) {
        return false;
      }
    }

    if (gender === 'pwd') {
      // PwD fits Saksham, Divyangjan, and all general
    }

    // 6. Course Level Check
    if (parsedCourse.qualification) {
      const minEd = (checks.minEducation || '').toLowerCase();
      const qRank = parsedCourse.qualification.rank;
      if (qRank >= 4) { // Graduate/UG
        // Matches post-matric, college, degree, engineering
        if (minEd.includes('class 8') && !nameLower.includes('post-matric')) {
          // pre-matric only scheme
          return false;
        }
      } else if (qRank <= 2) { // 10th
        if (minEd.includes('graduate') || minEd.includes('degree') || minEd.includes('college')) {
          return false;
        }
      }
    }

    return true;
  });
}

/**
 * RAG search over SCHEMES_DATA
 * Generates verified answers with citations
 */
export function searchSchemesKnowledgeBase(query, language = 'en', sessionContext = {}) {
  const liveSchemes = getLiveSchemes();
  const queryLower = query.toLowerCase().trim();
  const detectedLang = detectLanguage(query);
  const activeLang = language || detectedLang || 'en';

  // Helper to retrieve saved user name
  const getStoredUserName = () => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const storedName = window.localStorage.getItem('shrie_user_name');
        if (storedName && storedName.trim()) return storedName.trim();
        const wizardData = JSON.parse(window.localStorage.getItem('shrie_wizard_form_data') || '{}');
        if (wizardData && wizardData.name && wizardData.name.trim()) return wizardData.name.trim();
      }
    } catch {}
    return '';
  };

  // 0. Name introduction matching (e.g. "my name is Rahul", "i am Rahul", "mera naam Rahul hai")
  const nameIntroMatch = query.match(/(?:my\s+name\s+is|i\s+am|i'm|myself|call\s+me|mera\s+naam\s+hai|mera\s+naam|nanna\s+hesaru)\s+([a-zA-Z\u0900-\u097F\u0C80-\u0CFF]+)/i);
  if (nameIntroMatch && nameIntroMatch[1]) {
    const extractedName = nameIntroMatch[1].trim();
    if (extractedName.length > 1 && !['a', 'the', 'an', 'looking', 'student', 'searching', 'applying', 'here', 'fine', 'good'].includes(extractedName.toLowerCase())) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem('shrie_user_name', extractedName);
        }
      } catch {}
      const greeting = activeLang === 'kn' 
        ? `ನಮಸ್ಕಾರ ${extractedName}! ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?`
        : activeLang === 'hi'
        ? `नमस्ते ${extractedName}! मैं आपकी क्या सहायता कर सकता हूँ?`
        : `Hello ${extractedName}! How can I help you?`;
      return {
        type: 'greeting',
        intent: 'name_introduction',
        confidence: 1.0,
        answer: greeting,
        matchedSchemes: [],
        quickChips: [
          { id: 'quiz', label: activeLang === 'kn' ? '🎯 ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ' : activeLang === 'hi' ? '🎯 पात्रता चेक करें' : '🎯 Check Eligibility', action: 'start_quiz' },
          { id: 'karnataka', label: activeLang === 'kn' ? '🏛️ ಸ್ಕಾಲರ್‌ಶಿಪ್‌ಗಳು' : activeLang === 'hi' ? '🏛️ छात्रवृत्तियाँ' : '🏛️ Find Scholarships', query: 'Which scholarships are currently open?' },
          { id: 'loans', label: activeLang === 'kn' ? '🏦 ಶೈಕ್ಷಣಿಕ ಸಾಲಗಳು' : activeLang === 'hi' ? '🏦 शिक्षा ऋण' : '🏦 Education Loans', query: 'What education loan schemes are available?' }
        ]
      };
    }
  }

  // 0a. Conversational & Interactive Intents (Greetings, Small Talk, Identity, Guidance)
  // Ensure casual greetings like "hi" don't dump a list of random schemes!
  const isGreeting = /^(hi|hello|hey|heyy|heya|hlo|hai|hy|hola|namaste|namaskar|namaskara|vanakkam|pranam|pranaam|adaab|sat\s*sri\s*akal|ram\s*ram|good\s*(morning|afternoon|evening|day)|howdy|sup|yo|ನಮಸ್ಕಾರ|ನಮಸ್ತೆ|ಹಲೋ|नमस्ते|नमस्कार|प्रणाम)(\s+(there|bot|igenite|assistant|friend|all|team))?[!.]*$/i.test(queryLower) ||
    queryLower === 'hi' || queryLower === 'hello' || queryLower === 'hey' || queryLower === 'hlo' || queryLower === 'hai' ||
    queryLower === 'ನಮಸ್ಕಾರ' || queryLower === 'ನಮಸ್ತೆ' || queryLower === 'ಹಲೋ' ||
    queryLower === 'नमस्ते' || queryLower === 'नमस्कार' || queryLower === 'प्रणाम';

  if (isGreeting) {
    const userName = getStoredUserName();
    const cleanName = userName ? ` ${userName}` : '';
    let answer = '';
    if (activeLang === 'kn') {
      answer = cleanName ? `ನಮಸ್ಕಾರ${cleanName}! ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?` : `ನಮಸ್ಕಾರ! ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?`;
    } else if (activeLang === 'hi') {
      answer = cleanName ? `नमस्ते${cleanName}! मैं आपकी क्या सहायता कर सकता हूँ?` : `नमस्ते! मैं आपकी क्या सहायता कर सकता हूँ?`;
    } else {
      answer = cleanName ? `Hello${cleanName}! How can I help you?` : `Hello! How can I help you?`;
    }

    return {
      type: 'greeting',
      intent: 'conversational_greeting',
      confidence: 1.0,
      answer,
      matchedSchemes: [], // Do NOT dump schemes on a greeting!
      quickChips: [
        { id: 'quiz', label: activeLang === 'kn' ? '🎯 ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ' : activeLang === 'hi' ? '🎯 पात्रता चेक करें' : '🎯 Check Eligibility', action: 'start_quiz' },
        { id: 'karnataka', label: activeLang === 'kn' ? '🏛️ ಸ್ಕಾಲರ್‌ಶಿಪ್‌ಗಳು' : activeLang === 'hi' ? '🏛️ छात्रवृत्तियाँ' : '🏛️ Find Scholarships', query: 'Which scholarships are currently open?' },
        { id: 'loans', label: activeLang === 'kn' ? '🏦 ಶೈಕ್ಷಣಿಕ ಸಾಲಗಳು' : activeLang === 'hi' ? '🏦 शिक्षा ऋण' : '🏦 Education Loans', query: 'What education loan schemes are available?' },
        { id: 'nsp_docs', label: activeLang === 'kn' ? '📑 ಅಗತ್ಯ ದಾಖಲೆಗಳು' : activeLang === 'hi' ? '📑 आवश्यक दस्तावेज' : '📑 Required Documents', query: 'What documents are needed for scholarship applications?' }
      ]
    };
  }

  // 0b. Well-being & Chit-Chat (e.g., "how are you", "kaise ho", "hegiddeera")
  const isWellbeing = /^(how\s+are\s+you|how\s+r\s+u|how\s+do\s+you\s+do|how\s+is\s+it\s+going|how's\s+it\s+going|kaise\s+ho|kaisa\s+hai|hegiddeera|hegiddira|all\s+good|kya\s+haal\s+hai|kya\s+chal\s+raha\s+hai|ಹೇಗಿದ್ದೀರಾ|ಹೇಗಿದ್ದೀರಿ|कैसे\s+हो|कैसा\s+है)[?!.]*$/i.test(queryLower);
  if (isWellbeing) {
    let answer = '';
    if (activeLang === 'kn') {
      answer = `ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ, ವಿಚಾರಿಸಿದ್ದಕ್ಕೆ ತುಂಬಾ ಧನ್ಯವಾದಗಳು! 😊 ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮತ್ತು ನಾಗರಿಕರಿಗೆ ಸೂಕ್ತ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು ನಾನು ಸದಾ ಸಿದ್ಧ. ನಿಮ್ಮ ವ್ಯಾಸಂಗ ಹೇಗಿದೆ?`;
    } else if (activeLang === 'hi') {
      answer = `मैं बहुत बढ़िया हूँ, पूछने के लिए धन्यवाद! 😊 आपके लिए सही छात्रवृत्तियाँ और सरकारी योजनाएँ खोजने के लिए सदैव तत्पर हूँ। आपकी पढ़ाई कैसी चल रही है?`;
    } else {
      answer = `I'm doing fantastic, thank you for asking! 😊 I'm always energized and ready to help students and citizens discover scholarships and financial aid. What are you studying or looking for today?`;
    }

    return {
      type: 'conversational',
      intent: 'conversational_wellbeing',
      confidence: 1.0,
      answer,
      matchedSchemes: [],
      quickChips: [
        { id: 'quiz', label: '🎯 Start Eligibility Quiz', action: 'start_quiz' },
        { id: 'deadlines', label: '⏰ Check Deadlines Closing Soon', query: 'Which scholarships close this month?' },
        { id: 'docs', label: '📑 Document Checklist', query: 'What documents are needed for NSP pre-matric scholarship?' }
      ]
    };
  }

  // 0c. Bot Identity / Capabilities / "Who are you?"
  const isIdentity = /^(who\s+are\s+you|what\s+is\s+your\s+name|what\s+can\s+you\s+do|what\s+do\s+you\s+do|tell\s+me\s+about\s+yourself|introduce\s+yourself|who\s+made\s+you|who\s+created\s+you|are\s+you\s+ai|are\s+you\s+a\s+bot|koun\s+ho|tum\s+kaun\s+ho|aap\s+kaun\s+hain|neevu\s+yaaru|ninna\s+hesarenu|ಯಾರು\s+ನೀವು|ನೀವು\s+ಯಾರು|तुम\s+कौन\s+हो|आप\s+कौन\s+हैं)[?!.]*$/i.test(queryLower);
  if (isIdentity) {
    let answer = '';
    if (activeLang === 'kn') {
      answer = `ನಾನು **IGENITE AI** - ಭಾರತೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಯೋಜನೆಗಳ ಡಿಜಿಟಲ್ ಸಹಾಯಕ.\n\n` +
        `**ನನ್ನ ಮುಖ್ಯ ಸಾಮರ್ಥ್ಯಗಳು:**\n` +
        `• 100% ದೃಢೀಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಮಾಹಿತಿ (NSP, SSP, myScheme, DBT Bharat).\n` +
        `• 35+ ಅಧಿಕೃತ ಯೋಜನೆಗಳ ಆಧಾರದ ಮೇಲೆ ನಿಖರ ಅರ್ಹತಾ ಪರಿಶೀಲನೆ.\n` +
        `• ಅರ್ಜಿ ಹಂತಗಳು ಮತ್ತು ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ.\n` +
        `• ಗಡುವು ಮುಕ್ತಾಯವಾಗುವ ಮುನ್ನ ಉಚಿತ SMS/ಇಮೇಲ್ ಜ್ಞಾಪನೆಗಳು.\n` +
        `• ಪರಿಹರಿಸಲಾಗದ ಸಮಸ್ಯೆಗಳಿಗೆ ಮಾನವ ಸಹಾಯವಾಣಿ ಸಂಪರ್ಕ.`;
    } else if (activeLang === 'hi') {
      answer = `मैं **IGENITE AI** हूँ - भारतीय विद्यार्थियों और नागरिकों के लिए समर्पित छात्रवृत्ति एवं सरकारी योजना सहायक।\n\n` +
        `**मेरी प्रमुख विशेषताएँ:**\n` +
        `• आधिकारिक पोर्टल्स (NSP, SSP, myScheme, DBT Bharat) से 100% सत्यापित जानकारी।\n` +
        `• 35+ सत्यापित योजनाओं पर आधारित 6-चरणीय पात्रता मूल्यांकन।\n` +
        `• आवेदन के चरण, आवश्यक दस्तावेज़ और बचने योग्य गलतियों का मार्गदर्शन।\n` +
        `• SMS व ईमेल पर निःशुल्क अंतिम तिथि रिमाइंडर सुविधा।\n` +
        `• जटिल समस्याओं के लिए मानव हेल्पडेस्क ट्रांसफर।`;
    } else {
      answer = `I am **IGENITE AI**, an authentic Scholarship & Government Scheme Navigator designed specifically for Indian students and citizens.\n\n` +
        `**What I can do for you:**\n` +
        `• **Official Portal Grounding:** Direct RAG retrieval from scholarships.gov.in, ssp.karnataka.gov.in, myscheme.gov.in, and dbtbharat.gov.in.\n` +
        `• **Interactive Eligibility Wizard:** 6-question flow to find your matching schemes out of 35+ programs.\n` +
        `• **Document & Process Guides:** Step-by-step checklists to guarantee zero application rejections.\n` +
        `• **Deadline Reminders:** Free Email & SMS alert subscriptions.\n` +
        `• **Human Counselor Escalation:** Direct escalation via Email & National Helplines for edge cases.`;
    }

    return {
      type: 'conversational',
      intent: 'bot_identity',
      confidence: 1.0,
      answer,
      matchedSchemes: [],
      quickChips: [
        { id: 'quiz', label: '🎯 Try Eligibility Finder', action: 'start_quiz' },
        { id: 'karnataka', label: '🏛️ Karnataka Schemes', query: 'Am I eligible for post-matric SC scholarship in Karnataka?' },
        { id: 'deadlines', label: '⏰ Closing This Month', query: 'Which scholarships close this month?' }
      ]
    };
  }

  // 0d. Gratitude & Appreciation (e.g., "thank you", "thanks", "dhanyavada")
  const isGratitude = /^(thank\s*you|thanks|tysm|thank\s+u|dhanyavadagalu|dhanyavada|dhanyavad|shukriya|great\s*job|helpful|awesome|cool|nice|good\s+bot|superb|well\s+done|ಧನ್ಯವಾದ|ಧನ್ಯವಾದಗಳು|धन्यवाद|शुक्रिया)[!.]*$/i.test(queryLower);
  if (isGratitude) {
    let answer = '';
    if (activeLang === 'kn') {
      answer = `ನಿಮಗೆ ಹೃತ್ಪೂರ್ವಕ ಸ್ವಾಗತ! 😊 ನಿಮ್ಮ ವಿದ್ಯಾಭ್ಯಾಸ ಹಾಗೂ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳಲ್ಲಿ ಯಶಸ್ಸು ಸಿಗಲಿ ಎಂದು ಹಾರೈಸುತ್ತೇನೆ. ಬೇರೆ ಯಾವುದೇ ಮಾಹಿತಿ ಬೇಕಿದ್ದರೂ ಕೇಳಿ!`;
    } else if (activeLang === 'hi') {
      answer = `आपका बहुत-बहुत स्वागत है! 😊 आपकी पढ़ाई और छात्रवृत्ति आवेदनों में सफलता की कामना करता हूँ। यदि कोई अन्य सहायता चाहिए, तो निसंकोच पूछें!`;
    } else {
      answer = `You're very welcome! 😊 Wishing you immense success with your studies and scholarship applications. Let me know if you need help with anything else!`;
    }

    return {
      type: 'conversational',
      intent: 'gratitude',
      confidence: 1.0,
      answer,
      matchedSchemes: [],
      quickChips: [
        { id: 'deadlines', label: '⏰ Check Closing Deadlines', query: 'Which scholarships close this month?' },
        { id: 'docs', label: '📑 Check Document Checklist', query: 'What documents are needed for NSP pre-matric scholarship?' },
        { id: 'esc_mail', label: '📧 Email Support Desk', action: 'email' }
      ]
    };
  }

  // 0e. Farewell (e.g., "bye", "goodbye", "alvida")
  const isFarewell = /^(bye|goodbye|see\s+you|cya|take\s+care|alvida|tata|ok\s+bye|have\s+a\s+good\s+day|ವಿದಾಯ|ಅಲ್ವಿದಾ|अलविदा|बाय)[!.]*$/i.test(queryLower);
  if (isFarewell) {
    let answer = '';
    if (activeLang === 'kn') {
      answer = `ಶುಭ ವಿದಾಯ! 🌟 ನಿಮ್ಮ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳನ್ನು ಗಡುವಿಗೂ ಮುನ್ನವೇ ಸಲ್ಲಿಸಲು ಮರೆಯದಿರಿ. ನಿಮ್ಮ ವ್ಯಾಸಂಗಕ್ಕೆ ಶುಭವಾಗಲಿ!`;
    } else if (activeLang === 'hi') {
      answer = `अलविदा! 🌟 आपका दिन शुभ हो और अंतिम तिथि से पहले अपना आवेदन ज़रूर पूरा कर लें। पढ़ाई के लिए शुभकामनाएँ!`;
    } else {
      answer = `Goodbye! 🌟 Have a wonderful day, and make sure to submit your applications before the portal closes. Come back anytime!`;
    }

    return {
      type: 'conversational',
      intent: 'farewell',
      confidence: 1.0,
      answer,
      matchedSchemes: []
    };
  }

  // 0f. General Help Request (e.g., "help", "can you help me", "i need help")
  const isHelpRequest = /^(help|can\s+you\s+help\s+me|i\s+need\s+help|guide\s+me|assist\s+me|what\s+should\s+i\s+do|i'm\s+confused|confused|help\s+me|sahaya|madad)[?!.]*$/i.test(queryLower);
  if (isHelpRequest) {
    let answer = '';
    if (activeLang === 'kn') {
      answer = `ಚಿಂತಿಸಬೇಡಿ, ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ಇಲ್ಲಿದ್ದೇನೆ! 😊\n\n` +
        `ನಾವು 3 ಸರಳ ವಿಧಾನಗಳಲ್ಲಿ ಪ್ರಾರಂಭಿಸಬಹುದು:\n` +
        `1. 🎯 **ಅರ್ಹತಾ ಕ್ವಿಜ್:** 5 ಸರಳ ಪ್ರಶ್ನೆಗಳ ಮೂಲಕ ನಿಮಗೆ ಲಭ್ಯವಿರುವ ಯೋಜನೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.\n` +
        `2. 📑 **ದಾಖಲೆಗಳ ಪಟ್ಟಿ:** ಯಾವ ಪ್ರಮಾಣಪತ್ರಗಳು (ಆದಾಯ, ಜಾತಿ, ಅಂಕಪಟ್ಟಿ) ಅಗತ್ಯವೆಂದು ತಿಳಿಯಿರಿ.\n` +
        `3. ⏰ **ಗಡುವುಗಳು:** ಶೀಘ್ರದಲ್ಲೇ ಮುಕ್ತಾಯಗೊಳ್ಳಲಿರುವ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ.\n\n` +
        `ನೀವು ಯಾವುದರಿಂದ ಪ್ರಾರಂಭಿಸಲು ಬಯಸುತ್ತೀರಿ?`;
    } else if (activeLang === 'hi') {
      answer = `चिंता न करें, मैं आपकी पूरी सहायता करूँगा! 😊\n\n` +
        `हम इन 3 तरीकों से शुरुआत कर सकते हैं:\n` +
        `1. 🎯 **पात्रता क्विज़:** 5 सरल सवालों के जवाब देकर अपनी योग्य योजनाएँ जानें।\n` +
        `2. 📑 **दस्तावेज़ चेकलिस्ट:** आय, जाति और अंकपत्र प्रमाण पत्र संबंधी जानकारी लें।\n` +
        `3. ⏰ **अंतिम तिथियाँ:** जल्द समाप्त होने वाली छात्रवृत्तियों की सूची देखें।\n\n` +
        `आप किस विकल्प से शुरू करना चाहेंगे?`;
    } else {
      answer = `Don't worry, I'm right here to guide you step-by-step! 😊\n\n` +
        `Here are 3 quick ways to find what you need:\n` +
        `1. 🎯 **Run the 5-Question Eligibility Quiz:** To discover every scholarship you qualify for.\n` +
        `2. 📑 **Get Document Checklist:** Learn which certificates you must prepare before applying.\n` +
        `3. ⏰ **Check Upcoming Deadlines:** See which schemes close in the next few weeks.\n\n` +
        `Which would you like to start with?`;
    }

    return {
      type: 'conversational',
      intent: 'help_guidance',
      confidence: 1.0,
      answer,
      matchedSchemes: [],
      quickChips: [
        { id: 'quiz', label: '🎯 Start Eligibility Quiz', action: 'start_quiz' },
        { id: 'docs', label: '📑 Document Checklist', query: 'What documents are needed for NSP pre-matric scholarship?' },
        { id: 'deadlines', label: '⏰ Deadlines This Month', query: 'Which scholarships close this month?' },
        { id: 'esc_mail', label: '📧 Email Human Desk', action: 'email' }
      ]
    };
  }

  // 0g. Broad Scheme Inquiries (e.g. "scholarships", "schemes", "tell me about scholarships")
  const isBroadScholarshipQuery = /^(scholarships?|schemes?|yojana|chhatravritti|tell\s+me\s+about\s+scholarships?|give\s+me\s+scholarships?|list\s+scholarships?|scholarship\s+list)[?!.]*$/i.test(queryLower);
  if (isBroadScholarshipQuery) {
    const flagshipSchemes = [
      liveSchemes.find(s => s.id === 'post-matric-sc-st-obc'),
      liveSchemes.find(s => s.id === 'central-sector-scholarship-csss'),
      liveSchemes.find(s => s.id === 'pragati-scholarship-girls'),
      liveSchemes.find(s => s.id === 'karnataka-ssp-post-matric')
    ].filter(Boolean);

    let answer = '';
    if (activeLang === 'kn') {
      answer = `ನಮ್ಮ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ **35+ ಕ್ಕೂ ಹೆಚ್ಚು ದೃಢೀಕೃತ ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು** ಇವೆ! ಪ್ರಮುಖ ರಾಷ್ಟ್ರೀಯ ಯೋಜನೆಗಳು:\n\n` +
        `• **ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ (SC/ST/OBC):** 100% ಶುಲ್ಕ ವಿನಾಯಿತಿ + ಮಾಸಿಕ ಭತ್ಯೆ\n` +
        `• **ಕೇಂದ್ರ ವಲಯ ಯೋಜನೆ (CSSS):** 12ನೇ ತರಗತಿಯಲ್ಲಿ ಉನ್ನತ ಅಂಕ ಪಡೆದವರಿಗೆ ₹12,000 - ₹20,000/ವರ್ಷ\n` +
        `• **AICTE ಪ್ರಗತಿ (ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ):** ತಾಂತ್ರಿಕ/ಪದವಿ ಕೋರ್ಸ್‌ಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹50,000\n` +
        `• **ಕರ್ನಾಟಕ SSP ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್:** ಕರ್ನಾಟಕದ ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಂಪೂರ್ಣ ಶುಲ್ಕ ಮರುಪಾವತಿ\n\n` +
        `💡 **ನಿಮಗೆ ನಿಖರವಾಗಿ ಹೊಂದಿಕೆಯಾಗುವ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು 'ಅರ್ಹತಾ ಕ್ವಿಜ್' ಕ್ಲಿಕ್ ಮಾಡಿ!**`;
    } else if (activeLang === 'hi') {
      answer = `हमारे डेटाबेस में **35+ से अधिक सत्यापित केंद्रीय व राज्य छात्रवृत्तियाँ** उपलब्ध हैं! प्रमुख राष्ट्रीय योजनाएँ:\n\n` +
        `• **पोस्ट-मैट्रिक छात्रवृत्ति (SC/ST/OBC):** 100% फीस प्रतिपूर्ति + मासिक भत्ता\n` +
        `• **सेंट्रल सेक्टर स्कीम (CSSS):** 12वीं में उच्च अंक पाने वालों को ₹12,000 - ₹20,000/वर्ष\n` +
        `• **AICTE प्रगति छात्रवृत्ति (बालिकाओं हेतु):** तकनीकी/डिग्री कोर्स में ₹50,000/वर्ष\n` +
        `• **कर्नाटक SSP पोस्ट-मैट्रिक:** कॉलेज स्तर के छात्रों के लिए पूरी फीस प्रतिपूर्ति\n\n` +
        `💡 **अपने लिए सटीक योजनाएँ खोजने हेतु नीचे 'पात्रता क्विज़' पर क्लिक करें!**`;
    } else {
      answer = `We have **35+ verified Central & State scholarships** indexed in our portal! Here are four major national flagship programs:\n\n` +
        `• **Post-Matric Scholarship (SC/ST/OBC):** 100% Tuition fee waiver + monthly maintenance allowance\n` +
        `• **Central Sector Scheme (CSSS):** ₹12,000 - ₹20,000/year for undergraduate students scoring in the top 20th percentile in Class 12\n` +
        `• **AICTE Pragati (Girls):** ₹50,000/year for girls pursuing technical/engineering degree or diploma\n` +
        `• **Karnataka SSP Post-Matric:** Complete tuition fee reimbursement for Karnataka college students\n\n` +
        `💡 **To get a personalized list matching your course, income & state, click 'Start Eligibility Quiz' below!**`;
    }

    return {
      type: 'scheme_match',
      intent: 'broad_scholarship_inquiry',
      confidence: 0.95,
      answer,
      matchedSchemes: flagshipSchemes,
      quickChips: [
        { id: 'quiz', label: '🎯 Start Eligibility Quiz', action: 'start_quiz' },
        { id: 'karnataka', label: '🏛️ Karnataka SSP', query: 'Am I eligible for post-matric SC scholarship in Karnataka?' },
        { id: 'bsc_girls', label: '👩‍🎓 1st Year BSc Girls', query: 'Which schemes are open for 1st year BSc girls?' },
        { id: 'deadlines', label: '⏰ Closing This Month', query: 'Which scholarships close this month?' }
      ]
    };
  }

  // 1. Direct High-Value Intent: Karnataka Post-Matric SC Scholarship
  if (
    (queryLower.includes('post-matric') || queryLower.includes('post matric') || queryLower.includes('ssp')) &&
    (queryLower.includes('karnataka') || queryLower.includes('ಕರ್ನಾಟಕ') || sessionContext.state === 'Karnataka') &&
    (queryLower.includes('sc') || queryLower.includes('scheduled caste') || queryLower.includes('dalit') || sessionContext.category === 'SC')
  ) {
    const karnatakaScheme = liveSchemes.find(s => s.id === 'karnataka-ssp-post-matric');
    const centralScheme = liveSchemes.find(s => s.id === 'post-matric-sc-st-obc');

    let answer = '';
    if (activeLang === 'kn') {
      answer = `**ಹೌದು, ನೀವು ಕರ್ನಾಟಕದಲ್ಲಿ ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ SC ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಖಂಡಿತವಾಗಿಯೂ ಅರ್ಹರಾಗಿದ್ದೀರಿ!**\n\n` +
        `ಕರ್ನಾಟಕದಲ್ಲಿ SC ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ **SSP (State Scholarship Portal)** ಮೂಲಕ ಪೂರ್ಣ ಬೋಧನಾ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ಮಾಸಿಕ ನಿರ್ವಹಣಾ ಭತ್ಯೆ (ತಿಂಗಳಿಗೆ ₹1,500 - ₹3,500) ದೊರೆಯುತ್ತದೆ.\n\n` +
        `**ಮುಖ್ಯ ಅರ್ಹತಾ ಮಾನದಂಡಗಳು:**\n` +
        `• ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು (ಡೊಮಿಸೈಲ್).\n` +
        `• SC (ಪರಿಶಿಷ್ಟ ಜಾತಿ) ಸಮುದಾಯಕ್ಕೆ ಸೇರಿರಬೇಕು ಮತ್ತು ಸಿಂಧುತ್ವ ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರಬೇಕು.\n` +
        `• ವಾರ್ಷಿಕ ಕುಟುಂಬದ ಆದಾಯ **₹2,50,000 (2.5 ಲಕ್ಷ)** ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.\n` +
        `• ಮಾನ್ಯತೆ ಪಡೆದ ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಅಥವಾ ಇಂಜಿನಿಯರಿಂಗ್/ಮೆಡಿಕಲ್ ಕೋರ್ಸ್‌ಗೆ ಪ್ರವೇಶ ಪಡೆದಿರಬೇಕು.\n` +
        `• ಆಧಾರ್ ಸೀಡ್ ಆಗಿರುವ ಬ್ಯಾಂಕ್ ಖಾತೆ ಹಾಗೂ ಕುಟುಂಬ (Kutumba ID) ಹೊಂದಿರಬೇಕು.\n\n` +
        `ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಕೊನೆಯ ದಿನಾಂಕ: **30 ನವೆಂಬರ್ 2026**.`;
    } else if (activeLang === 'hi') {
      answer = `**हाँ, आप कर्नाटक में पोस्ट-मैट्रिक SC छात्रवृत्ति के लिए पूर्णतः पात्र हैं!**\n\n` +
        `कर्नाटक में अनुसूचित जाति (SC) के छात्रों को **कर्नाटक SSP पोर्टल** के माध्यम से 100% ट्यूशन फीस प्रतिपूर्ति और ₹1,500 से ₹3,500 प्रति माह रख-रखाव भत्ता दिया जाता है।\n\n` +
        `**मुख्य पात्रता शर्तें:**\n` +
        `• कर्नाटक का स्थायी निवासी (डोमिसाइल) होना अनिवार्य है।\n` +
        `• परिवार की वार्षिक आय **₹2.50 लाख** से अधिक नहीं होनी चाहिए।\n` +
        `• मान्यता प्राप्त PUC, डिग्री, डिप्लोमा या प्रोफेशनल कोर्स में नामांकित हों।\n` +
        `• आधार सीडेड बैंक खाता और कुटुम्ब आईडी (Kutumba ID) अनिवार्य है।\n\n` +
        `आवेदन की अंतिम तिथि: **30 नवंबर 2026**।`;
    } else {
      answer = `**Yes! You qualify for the Post-Matric SC Scholarship in Karnataka.**\n\n` +
        `In Karnataka, Scheduled Caste (SC) students can avail benefits through the **Karnataka State Scholarship Portal (SSP)** and Centrally Sponsored DBT.\n\n` +
        `**Key Eligibility Requirements:**\n` +
        `• **Domicile:** Permanent resident of Karnataka.\n` +
        `• **Family Income:** Annual household income must be ≤ **₹2,50,000** (₹2.5 Lakh).\n` +
        `• **Enrolment:** Studying in PUC, ITI, Diploma, Undergraduate (BSc/BA/BCom/BTech/MBBS) or Postgraduate courses.\n` +
        `• **Mandatory Identifiers:** Aadhaar-seeded active bank account + Karnataka Kutumba Family ID.\n` +
        `• **Financial Benefit:** 100% compulsory tuition & exam fee concession + ₹1,500 to ₹3,500/month maintenance allowance.\n\n` +
        `Current Deadline: **30 November 2026** (SSP AY 2026-27).`;
    }

    return {
      type: 'scheme_match',
      intent: 'karnataka_sc_scholarship',
      confidence: 0.98,
      answer,
      matchedSchemes: [karnatakaScheme, centralScheme].filter(Boolean),
      sources: [
        { title: 'Karnataka State Scholarship Portal (SSP)', url: 'https://ssp.postmatric.karnataka.gov.in', domain: 'karnataka.gov.in' },
        { title: 'National Scholarship Portal (NSP)', url: 'https://scholarships.gov.in', domain: 'scholarships.gov.in' },
        { title: 'Social Welfare Department Karnataka', url: 'https://sw.kar.nic.in', domain: 'sw.kar.nic.in' }
      ]
    };
  }

  // 2. Direct High-Value Intent: 1st Year BSc Girls
  if (
    (queryLower.includes('1st year') || queryLower.includes('first year') || queryLower.includes('bsc') || queryLower.includes('degree')) &&
    (queryLower.includes('girl') || queryLower.includes('girls') || queryLower.includes('female') || queryLower.includes('mahila') || queryLower.includes('kanya') || queryLower.includes('ಮಹಿಳಾ'))
  ) {
    const pragati = liveSchemes.find(s => s.id === 'pragati-scholarship-girls');
    const csss = liveSchemes.find(s => s.id === 'central-sector-scholarship-csss');
    const inspire = liveSchemes.find(s => s.id === 'inspire-scholarship-she');
    const postMatric = liveSchemes.find(s => s.id === 'post-matric-sc-st-obc');

    let answer = '';
    if (activeLang === 'kn') {
      answer = `**1ನೇ ವರ್ಷದ B.Sc ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ಮುಕ್ತವಾಗಿರುವ ಪ್ರಮುಖ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು:**\n\n` +
        `1. **AICTE ಪ್ರಗತಿ ವಿದ್ಯಾರ್ಥಿವೇತನ (ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ):** ತಾಂತ್ರಿಕ/ವಿಜ್ಞಾನ ಕೋರ್ಸ್‌ಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹50,000 ನೆರವು (ಕುಟುಂಬದ ಆದಾಯ < ₹8 ಲಕ್ಷ).\n` +
        `2. **ಕೇಂದ್ರ ವಲಯ ವಿದ್ಯಾರ್ಥಿವೇತನ (CSSS):** 12ನೇ ತರಗತಿಯಲ್ಲಿ ಉನ್ನತ ಶ್ರೇಣಿ ಪಡೆದ ಪದವಿ ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ವರ್ಷಕ್ಕೆ ₹12,000 - ₹20,000.\n` +
        `3. **INSPIRE ವಿದ್ಯಾರ್ಥಿವೇತನ (SHE):** ಮೂಲ ವಿಜ್ಞಾನ (B.Sc Physics, Chemistry, Maths, Biology) ಓದುತ್ತಿರುವ ಪ್ರತಿಭಾವಂತರಿಗೆ ವರ್ಷಕ್ಕೆ ₹80,000 ವಿದ್ಯಾರ್ಥಿವೇತನ.\n` +
        `4. **ಕರ್ನಾಟಕ SSP ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್:** ನೀವು ಕರ್ನಾಟಕದಲ್ಲಿದ್ದರೆ ಪೂರ್ಣ ಕಾಲೇಜು ಶುಲ್ಕ ವಿನಾಯಿತಿ ಸಿಗುತ್ತದೆ.`;
    } else if (activeLang === 'hi') {
      answer = `**प्रथम वर्ष B.Sc की छात्राओं के लिए खुली प्रमुख छात्रवृत्तियाँ:**\n\n` +
        `1. **AICTE प्रगति छात्रवृत्ति (बालिकाओं हेतु):** प्रति वर्ष ₹50,000 की वित्तीय सहायता (पारिवारिक आय < ₹8 लाख)।\n` +
        `2. **सेंट्रल सेक्टर स्कीम (CSSS - शिक्षा मंत्रालय):** 12वीं में टॉप 20 परसेंटाइल लाने वाली छात्राओं को ₹12,000 - ₹20,000 प्रति वर्ष।\n` +
        `3. **INSPIRE छात्रवृत्ति (SHE - DST):** बेसिक व नेचुरल साइंसेज में B.Sc कर रही मेधावी छात्राओं को ₹80,000 प्रति वर्ष।\n` +
        `4. **पोस्ट-मैट्रिक छात्रवृत्ति:** SC/ST/OBC/अल्पसंख्यक वर्ग के लिए पूरी फीस प्रतिपूर्ति।`;
    } else {
      answer = `**Here are the top schemes currently open for 1st Year B.Sc Girl Students:**\n\n` +
        `1. **AICTE Pragati Scholarship for Girls:** Grants ₹50,000/year towards tuition & college contingency. Income limit: Up to ₹8 Lakh/year.\n` +
        `2. **Central Sector Scheme (CSSS - MoE):** ₹12,000/year for undergraduate students scoring above the 80th percentile in Class 12.\n` +
        `3. **INSPIRE Scholarship for Higher Education (SHE):** Prestigious ₹80,000/year scholarship by DST for students pursuing Natural & Basic Sciences (B.Sc Physics, Chemistry, Life Sciences, Mathematics).\n` +
        `4. **Post-Matric State/Central Scholarships:** If you belong to SC, ST, OBC, or Minority categories, full tuition fee waiver is provided.`;
    }

    return {
      type: 'scheme_match',
      intent: 'bsc_girls_scholarship',
      confidence: 0.96,
      answer,
      matchedSchemes: [pragati, csss, inspire, postMatric].filter(Boolean),
      sources: [
        { title: 'National Scholarship Portal (NSP)', url: 'https://scholarships.gov.in', domain: 'scholarships.gov.in' },
        { title: 'AICTE Pragati Portal', url: 'https://aicte-india.org', domain: 'aicte-india.org' },
        { title: 'INSPIRE Online DST', url: 'https://online-inspire.gov.in', domain: 'online-inspire.gov.in' }
      ]
    };
  }

  // 3. Direct High-Value Intent: Documents needed for NSP pre-matric scholarship
  if (
    (queryLower.includes('document') || queryLower.includes('documents') || queryLower.includes('ದಾಖಲೆ') || queryLower.includes('दस्तावेज')) &&
    (queryLower.includes('nsp') || queryLower.includes('pre-matric') || queryLower.includes('pre matric') || queryLower.includes('scholarship'))
  ) {
    const preMatricScheme = liveSchemes.find(s => s.id === 'pre-matric-minority-scholarship') || liveSchemes.find(s => s.id === 'national-means-cum-merit-scholarship');

    let answer = '';
    if (activeLang === 'kn') {
      answer = `**NSP ಪ್ರಿ-ಮೆಟ್ರಿಕ್ (Pre-Matric) ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳ ಪಟ್ಟಿ:**\n\n` +
        `1. **ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್** (ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಲಿಂಕ್ ಆಗಿರಬೇಕು).\n` +
        `2. **ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ** (ಕನಿಷ್ಠ 50% ಅಂಕಗಳೊಂದಿಗೆ ಉತ್ತೀರ್ಣ).\n` +
        `3. **ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (Income Certificate):** ತಹಶೀಲ್ದಾರ್ ನೀಡಿದ ಚಾಲ್ತಿ ಸಾಲಿನ ಪ್ರಮಾಣಪತ್ರ (ವಾರ್ಷಿಕ ಆದಾಯ ₹1 ಲಕ್ಷದೊಳಗೆ).\n` +
        `4. **ಜಾತಿ/ಸಮುದಾಯ ಪ್ರಮಾಣಪತ್ರ (Caste/Community Certificate):** ಸಕ್ಷಮ ಪ್ರಾಧಿಕಾರ ನೀಡಿದ ಡಿಜಿಟಲ್ ಪ್ರಮಾಣಪತ್ರ.\n` +
        `5. **ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ವಿವರಗಳು:** ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರಿನಲ್ಲೇ ಇರುವ, ಆಧಾರ್-ಸೀಡೆಡ್ (NPCI mapped) ಬ್ಯಾಂಕ್ ಖಾತೆ.\n` +
        `6. **ಶಾಲಾ ಮುಖ್ಯೋಪಾಧ್ಯಾಯರ ಬೋನಾಫೈಡ್ ಸರ್ಟಿಫಿಕೇಟ್ (Bonafide Certificate).**\n` +
        `7. **ಪಾಸ್‌ಪೋರ್ಟ್ ಅಳತೆಯ ಇತ್ತೀಚಿನ ಭಾವಚಿತ್ರ.**`;
    } else if (activeLang === 'hi') {
      answer = `**NSP प्री-मैट्रिक छात्रवृत्ति के लिए आवश्यक दस्तावेजों की चेकलिस्ट:**\n\n` +
        `1. **छात्र का आधार कार्ड** (सक्रिय मोबाइल नंबर से लिंक)।\n` +
        `2. **पिछली कक्षा की मार्कशीट** (न्यूनतम 50% अंकों के साथ उत्तीर्ण)।\n` +
        `3. **आय प्रमाण पत्र (Income Certificate):** सक्षम अधिकारी द्वारा जारी चालू वर्ष का प्रमाण पत्र (वार्षिक आय ₹1 लाख तक)।\n` +
        `4. **जाति/समुदाय प्रमाण पत्र:** डिजिटल जाति प्रमाण पत्र।\n` +
        `5. **बैंक पासबुक विवरण:** छात्र के नाम का सक्रिय बैंक खाता जो NPCI आधार से सीडेड हो।\n` +
        `6. **स्कूल का बोनाफाइड प्रमाण पत्र (Bonafide Certificate):** प्रधानाचार्य द्वारा हस्ताक्षरित।\n` +
        `7. **हालिया पासपोर्ट साइज फोटो।**`;
    } else {
      answer = `**Here is the official document checklist for NSP Pre-Matric Scholarships:**\n\n` +
        `1. **Student's Aadhaar Card** (Must be linked with an active mobile number for OTR OTP verification).\n` +
        `2. **Previous Academic Marksheet** (Passed with at least 50% marks in the last annual exam).\n` +
        `3. **Valid Annual Income Certificate:** Issued by Tehsildar/SDO for the current fiscal year (Family income limit ≤ ₹1,00,000/yr).\n` +
        `4. **Caste / Community Certificate:** Valid digital certificate verifying SC/ST/OBC or notified religious minority status.\n` +
        `5. **Aadhaar-Seeded Bank Passbook:** In the name of the student (or joint account with parent for minors), actively seeded with NPCI.\n` +
        `6. **Bonafide Student Certificate:** Downloaded from NSP and signed/stamped by the School Headmaster/Principal.\n` +
        `7. **Current Passport-size Photograph.**`;
    }

    return {
      type: 'document_guide',
      intent: 'nsp_prematric_docs',
      confidence: 0.97,
      answer,
      matchedSchemes: preMatricScheme ? [preMatricScheme] : [],
      sources: [
        { title: 'National Scholarship Portal - Guidelines', url: 'https://scholarships.gov.in', domain: 'scholarships.gov.in' },
        { title: 'DigiLocker Document Verification', url: 'https://digilocker.gov.in', domain: 'digilocker.gov.in' }
      ]
    };
  }

  // 4. Direct High-Value Intent: Deadlines closing this month / closing soon
  if (
    queryLower.includes('close this month') ||
    queryLower.includes('closing this month') ||
    queryLower.includes('last date') ||
    queryLower.includes('deadline') ||
    queryLower.includes('ಕೊನೆಯ ದಿನಾಂಕ') ||
    queryLower.includes('अंतिम तिथि')
  ) {
    const closingSoonSchemes = liveSchemes.filter(s => {
      const info = getDeadlineInfo(s);
      return !info.isExpired && (info.statusType === 'closing_soon' || (info.daysRemaining !== null && info.daysRemaining <= 45));
    });

    const activeList = closingSoonSchemes.slice(0, 5);

    let answer = '';
    if (activeLang === 'kn') {
      answer = `**ಈ ತಿಂಗಳು ಮತ್ತು ಶೀಘ್ರದಲ್ಲೇ ಮುಕ್ತಾಯಗೊಳ್ಳಲಿರುವ ಪ್ರಮುಖ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು:**\n\n` +
        activeList.map(s => {
          const info = getDeadlineInfo(s);
          return `• **${s.name}**\n  ಗಡುವು: **${s.deadline}** (${info.daysRemaining !== null ? `${info.daysRemaining} ದಿನಗಳು ಬಾಕಿ` : 'ಶೀಘ್ರದಲ್ಲೇ ಮುಕ್ತಾಯ'}) | ಲಾಭ: ${s.maxBenefit}`;
        }).join('\n\n') +
        `\n\n🔔 **ಉಚಿತ SMS/ಇಮೇಲ್ ರಿಮೈಂಡರ್:** ಈ ಗಡುವು ತಪ್ಪಿಸಿಕೊಳ್ಳದಿರಲು ನೀವು ಕೆಳಗಿನ ಫಾರ್ಮ್‌ನಲ್ಲಿ ರಿಮೈಂಡರ್‌ಗೆ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಬಹುದು!`;
    } else if (activeLang === 'hi') {
      answer = `**इस महीने और जल्द समाप्त होने वाली प्रमुख छात्रवृत्तियाँ:**\n\n` +
        activeList.map(s => {
          const info = getDeadlineInfo(s);
          return `• **${s.name}**\n  अंतिम तिथि: **${s.deadline}** (${info.daysRemaining !== null ? `${info.daysRemaining} दिन शेष` : 'जल्द बंद'}) | लाभ: ${s.maxBenefit}`;
        }).join('\n\n') +
        `\n\n🔔 **SMS/ईमेल रिमाइंडर सुविधा:** अंतिम तिथि से पहले अलर्ट पाने के लिए नीचे अपना नंबर या ईमेल दर्ज करें।`;
    } else {
      answer = `**Here are the prominent scholarships closing this month and in upcoming weeks:**\n\n` +
        activeList.map(s => {
          const info = getDeadlineInfo(s);
          return `• **${s.name}**\n  ⏰ Deadline: **${s.deadline}** (${info.daysRemaining !== null ? `${info.daysRemaining} days left` : 'Closing soon'}) • Benefit: ${s.maxBenefit}`;
        }).join('\n\n') +
        `\n\n🔔 **Free Reminder Alert:** Never miss a government deadline! You can sign up for Email or SMS reminders below.`;
    }

    return {
      type: 'deadlines_list',
      intent: 'deadline_inquiry',
      confidence: 0.95,
      answer,
      matchedSchemes: activeList,
      showReminderSignup: true,
      sources: [
        { title: 'National Scholarship Portal Timelines', url: 'https://scholarships.gov.in', domain: 'scholarships.gov.in' },
        { title: 'Karnataka State Scholarship Portal (SSP)', url: 'https://ssp.postmatric.karnataka.gov.in', domain: 'karnataka.gov.in' }
      ]
    };
  }

  // 5. Common Mistakes & Application Guidance
  if (
    queryLower.includes('mistake') || queryLower.includes('mistakes') ||
    queryLower.includes('reject') || queryLower.includes('rejected') ||
    queryLower.includes('how to apply') || queryLower.includes('apply on nsp') ||
    queryLower.includes('ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು') || queryLower.includes('आवेदन कैसे करें')
  ) {
    const kb = BOT_KNOWLEDGE[activeLang] || BOT_KNOWLEDGE.en;
    const answer = `${kb.applicationProcessTitle}\n` +
      kb.applicationProcessList.join('\n') +
      `\n\n${kb.commonMistakesTitle}\n` +
      kb.commonMistakesList.join('\n');

    return {
      type: 'guide',
      intent: 'application_steps',
      confidence: 0.94,
      answer,
      matchedSchemes: [
        liveSchemes.find(s => s.id === 'post-matric-sc-st-obc'),
        liveSchemes.find(s => s.id === 'pm-yasasvi-scholarship')
      ].filter(Boolean),
      sources: [
        { title: 'NSP One-Time Registration (OTR) Manual', url: 'https://scholarships.gov.in', domain: 'scholarships.gov.in' },
        { title: 'Direct Benefit Transfer (DBT) Bharat FAQs', url: 'https://dbtbharat.gov.in', domain: 'dbtbharat.gov.in' }
      ]
    };
  }

  // 6. DBT & NPCI Bank Seeding Inquiries
  if (
    queryLower.includes('npci') || queryLower.includes('dbt') ||
    queryLower.includes('bank seed') || queryLower.includes('aadhaar link') ||
    queryLower.includes('ಆಧಾರ್ ಸೀಡಿಂಗ್') || queryLower.includes('एनपीसीआई')
  ) {
    let answer = '';
    if (activeLang === 'kn') {
      answer = `**ಆಧಾರ್ ಲಿಂಕಿಂಗ್ ಮತ್ತು NPCI ಸೀಡಿಂಗ್ ನಡುವಿನ ವ್ಯತ್ಯಾಸ:**\n\n` +
        `• **ಆಧಾರ್ ಲಿಂಕ್ (KYC):** ಕೇವಲ ಗುರುತಿನ ದೃಢೀಕರಣಕ್ಕಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ ಜೋಡಿಸುವುದು.\n` +
        `• **NPCI ಆಧಾರ್ ಸೀಡಿಂಗ್ (DBT):** ಸರ್ಕಾರಿ ಸಹಾಯಧನ, ಸ್ಕಾಲರ್‌ಶಿಪ್ ಹಣ ನೇರವಾಗಿ ಜಮೆಯಾಗಲು NPCI ಮ್ಯಾಪರ್‌ನಲ್ಲಿ ಖಾತೆಯನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುವುದು.\n\n` +
        `**ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸುವುದು ಹೇಗೆ?**\n` +
        `1. UIDAI ಅಧಿಕೃತ ಪೋರ್ಟಲ್ (\`myaadhaar.uidai.gov.in\`) ಗೆ ಲಾಗಿನ್ ಆಗಿ 'Bank Seeding Status' ಪರಿಶೀಲಿಸಿ.\n` +
        `2. ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮೊಬೈಲ್ ಆಪ್ (SBI YONO, Canara ai1 ಇತ್ಯಾದಿ) ನಲ್ಲಿ DBT Seeding ಆಯ್ಕೆ ಬಳಸಿ.\n` +
        `3. ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ 'NPCI Seeding Consent Form' ಸಲ್ಲಿಸಿ.`;
    } else if (activeLang === 'hi') {
      answer = `**आधार लिंकिंग और NPCI आधार सीडिंग में अंतर:**\n\n` +
        `• **आधार लिंकिंग:** बैंक खाते के साथ केवल KYC सत्यापन।\n` +
        `• **NPCI आधार सीडिंग:** सरकारी छात्रवृत्ति और DBT राशि सीधे खाते में प्राप्त करने के लिए NPCI मैपर पर बैंक खाते का सक्रिय होना अनिवार्य है।\n\n` +
        `**अपनी स्थिति कैसे जांचें:**\n` +
        `1. UIDAI पोर्टल (\`myaadhaar.uidai.gov.in\`) पर 'Bank Seeding Status' चेक करें।\n` +
        `2. बैंक के नेटबैंकिंग या ऐप से DBT सक्रियता देखें।\n` +
        `3. यदि सीडेड नहीं है, तो तुरंत अपनी बैंक शाखा में जाकर NPCI मैंडेट फॉर्म जमा करें।`;
    } else {
      answer = `**The Critical Difference: Aadhaar Linking vs NPCI Aadhaar Seeding**\n\n` +
        `The **#1 reason** scholarship funds fail to credit is unseeded bank accounts:\n` +
        `• **Aadhaar Linking:** Simply maps your 12-digit number to bank KYC records.\n` +
        `• **NPCI Aadhaar Seeding:** Connects your bank account to the National Payments Corporation of India (NPCI) Aadhaar Payment Bridge (APB) for government DBT deposits.\n\n` +
        `**3 Ways to Verify Active Seeding:**\n` +
        `1. **UIDAI Resident Portal:** Go to \`myaadhaar.uidai.gov.in\` ➔ Check 'Bank Seeding Status'.\n` +
        `2. **Mobile Netbanking:** Use SBI YONO / Canara ai1 / PNB One ➔ Services ➔ 'Aadhaar Seeding for DBT'.\n` +
        `3. **Bank Branch Visit:** Submit a signed NPCI DBT Mandate Application Form.`;
    }

    return {
      type: 'dbt_guide',
      intent: 'dbt_npci_inquiry',
      confidence: 0.95,
      answer,
      matchedSchemes: [],
      sources: [
        { title: 'DBT Bharat Official Portal', url: 'https://dbtbharat.gov.in', domain: 'dbtbharat.gov.in' },
        { title: 'NPCI Aadhaar Payment Bridge', url: 'https://www.npci.org.in', domain: 'npci.org.in' },
        { title: 'UIDAI Aadhaar Seeding Check', url: 'https://myaadhaar.uidai.gov.in', domain: 'myaadhaar.uidai.gov.in' }
      ]
    };
  }

  // 6B. Comprehensive Bank Loans & Education Financing Knowledge Base
  const isBankLoanTopic = (
    queryLower.includes('loan') || queryLower.includes('loans') ||
    queryLower.includes('education loan') || queryLower.includes('student loan') ||
    queryLower.includes('bank loan') || queryLower.includes('vidya lakshmi') ||
    queryLower.includes('vidyalakshmi') || queryLower.includes('csis') ||
    queryLower.includes('interest subsidy') || queryLower.includes('collateral') ||
    queryLower.includes('moratorium') || queryLower.includes('cgfsel') ||
    queryLower.includes('jansamarth') || queryLower.includes('arivu') ||
    queryLower.includes('bank branch') || queryLower.includes('bank radar') ||
    queryLower.includes('nearest bank') || queryLower.includes('ಸಾಲ') ||
    queryLower.includes('ಬ್ಯಾಂಕ್') || queryLower.includes('ऋण') ||
    queryLower.includes('बैंक')
  );

  if (isBankLoanTopic) {
    // 6B-1: Arivu Education Loan Scheme (KMDC Karnataka - 2% Nominal Interest)
    if (
      queryLower.includes('arivu') || queryLower.includes('ಅರಿವು') || queryLower.includes('अरीवू') ||
      (queryLower.includes('kmdc') && (queryLower.includes('loan') || queryLower.includes('ಸಾಲ') || queryLower.includes('ऋण'))) ||
      ((queryLower.includes('minority') || queryLower.includes('ಅಲ್ಪಸಂಖ್ಯಾತ') || queryLower.includes('अल्पसंख्यक')) && (queryLower.includes('loan') || queryLower.includes('ಸಾಲ') || queryLower.includes('ऋण')))
    ) {
      const arivuScheme = liveSchemes.find(s => s.id === 'karnataka-arivu-education-loan');
      const arivuLoanCard = {
        id: 'arivu-kmdc-loan',
        name: 'Arivu Education Loan Scheme (KMDC Karnataka)',
        minQualificationLabel: 'Class 12 / CET / NEET / Professional Course Enrolment',
        maxAmount: 'Up to ₹12.00 Lakhs (₹1L - ₹3L/year)',
        interestRate: '2.00% p.a. (Nominal Subsidized Rate)',
        moratoriumPeriod: 'Course Duration + Flexible EMI',
        collateralRequirement: 'Nil / Personal Co-obligation (No Tangible Property Required)',
        subsidyAvailable: 'State subsidized 2% nominal interest for Karnataka religious minorities',
        bankId: 'kmdc',
        bankName: 'Karnataka Minorities Development Corp (KMDC)',
        bankShortName: 'KMDC Karnataka',
        portalUrl: 'https://kmdc.karnataka.gov.in',
        officialWebsite: 'https://kmdc.karnataka.gov.in',
        tollFree: '080-22864440'
      };
      let answer = '';
      if (activeLang === 'kn') {
        answer = `**ಅರಿವು (Arivu) ಶೈಕ್ಷಣಿಕ ಸಾಲ ಯೋಜನೆ - KMDC ಕರ್ನಾಟಕ:**\n\n` +
          `ಕರ್ನಾಟಕ ಅಲ್ಪಸಂಖ್ಯಾತರ ಅಭಿವೃದ್ಧಿ ನಿಗಮ (KMDC) ವತಿಯಿಂದ ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯದ (ಮುಸ್ಲಿಂ, ಕ್ರಿಶ್ಚಿಯನ್, ಜೈನ, ಸಿಖ್, ಬೌದ್ಧ, ಪಾರ್ಸಿ) ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕೇವಲ **2% ರಿಯಾಯಿತಿ ಬಡ್ಡಿದರದಲ್ಲಿ** ಸಾಲ ನೀಡಲಾಗುತ್ತದೆ.\n\n` +
          `**ಮುಖ್ಯ ಸೌಲಭ್ಯಗಳು & ಮಾನದಂಡಗಳು:**\n` +
          `• **ಸಾಲದ ಮೊತ್ತ:** ವರ್ಷಕ್ಕೆ ₹1,00,000 ರಿಂದ ₹3,00,000 (ಒಟ್ಟು ಗರಿಷ್ಠ **₹12 ಲಕ್ಷ**ದವರೆಗೆ).\n` +
          `• **ಬಡ್ಡಿದರ:** ಕೇವಲ **2% ನಾಮಮಾತ್ರ ಬಡ್ಡಿ** (ವಾರ್ಷಿಕ).\n` +
          `• **ಅರ್ಹ ಕೋರ್ಸ್‌ಗಳು:** MBBS, BDS, B.Tech/B.E, MBA, MCA, M.Tech, LLB ಮತ್ತು ಮಾನ್ಯತೆ ಪಡೆದ ವೃತ್ತಿಪರ ಪದವಿಗಳು.\n` +
          `• **ಆದಾಯ ಮಿತಿ:** ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ **₹3,50,000 (3.5 ಲಕ್ಷ)** ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.\n` +
          `• **ಡೊಮಿಸೈಲ್:** ಕರ್ನಾಟಕದ ಕಾಯಂ ನಿವಾಸಿಯಾಗಿರಬೇಕು ಮತ್ತು KEA ಮೂಲಕ ಪ್ರವೇಶ ಪಡೆದಿರಬೇಕು.\n\n` +
          `ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಪೋರ್ಟಲ್: \`kmdc.karnataka.gov.in\``;
      } else if (activeLang === 'hi') {
        answer = `**अरीवू (Arivu) शिक्षा ऋण योजना - KMDC कर्नाटक:**\n\n` +
          `कर्नाटक अल्पसंख्यक विकास निगम (KMDC) द्वारा अल्पसंख्यक समुदाय (मुस्लिम, ईसाई, जैन, सिख, बौद्ध, पारसी) के विद्यार्थियों को केवल **2% वार्षिक ब्याज दर** पर उच्च शिक्षा ऋण दिया जाता है।\n\n` +
          `**मुख्य विशेषताएँ एवं पात्रता:**\n` +
          `• **ऋण राशि:** ₹1,00,000 से ₹3,00,000 प्रति वर्ष (कुल अधिकतम **₹12 लाख** तक)।\n` +
          `• **ब्याज दर:** केवल **2% नाममात्र ब्याज** (वार्षिक)।\n` +
          `• **पात्र कोर्स:** MBBS, B.Tech, BDS, MBA, MCA और तकनीकी/व्यावसायिक डिग्री।\n` +
          `• **आय सीमा:** परिवार की वार्षिक आय **₹3.50 लाख** से अधिक न हो।\n` +
          `• **मूल निवास:** कर्नाटक का स्थायी निवासी होना अनिवार्य है।\n\n` +
          `आवेदन पोर्टल: \`kmdc.karnataka.gov.in\``;
      } else {
        answer = `**Arivu Education Loan Scheme (KMDC Karnataka):**\n\n` +
          `A flagship state government initiative by the Karnataka Minorities Development Corporation (KMDC) providing highly subsidized loans at just **2% nominal annual interest** for minority students (Muslim, Christian, Jain, Buddhist, Sikh, Parsi).\n\n` +
          `**Key Benefits & Eligibility:**\n` +
          `• **Loan Amount:** ₹1,00,000 to ₹3,00,000 per year (Up to **₹12.00 Lakhs total** across course duration).\n` +
          `• **Interest Rate:** Unmatched **2% nominal interest** p.a.\n` +
          `• **Eligible Programs:** Professional degrees (MBBS, BDS, B.Tech, B.E., M.Tech, MBA, MCA, B.Sc Nursing, LLB).\n` +
          `• **Family Income Limit:** Annual household income must be ≤ **₹3,50,000** (₹3.5 Lakhs).\n` +
          `• **Admission Mode:** Selected through KEA (CET / NEET) or recognized institutional quota in Karnataka.\n` +
          `• **Repayment:** Starts after completing the course with flexible EMIs.\n\n` +
          `Official Portal: \`kmdc.karnataka.gov.in\``;
      }

      return {
        type: 'loan_guide',
        intent: 'arivu_loan_inquiry',
        confidence: 0.98,
        answer,
        matchedSchemes: arivuScheme ? [arivuScheme] : [],
        matchedLoanSchemes: [arivuLoanCard],
        sources: [
          { title: 'KMDC Official Karnataka Portal', url: 'https://kmdc.karnataka.gov.in', domain: 'kmdc.karnataka.gov.in' },
          { title: 'Karnataka State Minorities Welfare Department', url: 'https://minoritywelfare.karnataka.gov.in', domain: 'minoritywelfare.karnataka.gov.in' }
        ],
        quickChips: [
          { id: 'vidya_lakshmi', label: '🏛️ Vidya Lakshmi Central Portal', query: 'What is Vidya Lakshmi Portal and CSIS subsidy?' },
          { id: 'collateral_free', label: '🛡️ Collateral-Free Loans (₹7.5L)', query: 'What are the collateral free education loan rules?' },
          { id: 'loan_docs', label: '📑 Education Loan Documents', query: 'What documents are required for an education loan?' }
        ]
      };
    }

    // 6B-2: Vidya Lakshmi Portal & CSIS 100% Interest Subsidy Scheme
    if (
      queryLower.includes('vidya lakshmi') || queryLower.includes('vidyalakshmi') ||
      queryLower.includes('csis') || queryLower.includes('interest subsidy') ||
      queryLower.includes('subsidy') || queryLower.includes('subsidies')
    ) {
      let answer = '';
      if (activeLang === 'kn') {
        answer = `**ವಿದ್ಯಾ ಲಕ್ಷ್ಮಿ ಪೋರ್ಟಲ್ (Vidya Lakshmi) ಮತ್ತು CSIS ಪೂರ್ಣ ಬಡ್ಡಿ ಸಬ್ಸಿಡಿ ಯೋಜನೆ:**\n\n` +
          `• **ವಿದ್ಯಾ ಲಕ್ಷ್ಮಿ ಪೋರ್ಟಲ್ (\`vidyalakshmi.co.in\`):** ಕೇಂದ್ರ ಶಿಕ್ಷಣ ಸಚಿವಾಲಯ ಮತ್ತು IBA ಯ ಏಕಗವಾಕ್ಷಿ ಪೋರ್ಟಲ್. ಒಂದೇ ಅರ್ಜಿಯೊಂದಿಗೆ (CELAF) 40+ ಬ್ಯಾಂಕುಗಳಿಗೆ ಸಾಲಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.\n` +
          `• **CSIS ಕೇಂದ್ರ ವಲಯ ಬಡ್ಡಿ ಸಬ್ಸಿಡಿ ಯೋಜನೆ:**\n` +
          `  - ವಾರ್ಷಿಕ ಕುಟುಂಬದ ಆದಾಯ **₹4,50,000 (4.5 ಲಕ್ಷ)** ಗಿಂತ ಕಡಿಮೆ ಇರುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವ್ಯಾಸಂಗ ಅವಧಿ + 1 ವರ್ಷದವರೆಗಿನ **ಪೂರ್ಣ 100% ಬಡ್ಡಿಯನ್ನು ಕೇಂದ್ರ ಸರ್ಕಾರವೇ ಭರಿಸುತ್ತದೆ**.\n` +
          `  - ತಾಂತ್ರಿಕ ಹಾಗೂ ವೃತ್ತಿಪರ ಕೋರ್ಸ್‌ಗಳಿಗೆ (ಇಂಜಿನಿಯರಿಂಗ್, ಮೆಡಿಕಲ್, ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಇತ್ಯಾದಿ) ಅನ್ವಯಿಸುತ್ತದೆ.\n` +
          `  - ವಿದ್ಯಾರ್ಥಿಯು ವ್ಯಾಸಂಗದ ಅವಧಿಯಲ್ಲಿ ಯಾವುದೇ ಬಡ್ಡಿ ಕಟ್ಟಬೇಕಾಗಿಲ್ಲ!`;
      } else if (activeLang === 'hi') {
        answer = `**विद्या लक्ष्मी पोर्टल (Vidya Lakshmi) एवं CSIS 100% ब्याज सब्सिडी योजना:**\n\n` +
          `• **विद्या लक्ष्मी पोर्टल (\`vidyalakshmi.co.in\`):** भारत सरकार के शिक्षा मंत्रालय एवं IBA का एकीकृत पोर्टल, जहाँ एक कॉमन फॉर्म (CELAF) से 40+ बैंकों में शिक्षा ऋण के लिए आवेदन किया जा सकता है।\n` +
          `• **CSIS (सेंट्रल सेक्टर इंटरेस्ट सब्सिडी):**\n` +
          `  - जिन परिवारों की वार्षिक आय **₹4.50 लाख** या उससे कम है, उनके तकनीकी/व्यावसायिक कोर्स की पढ़ाई के दौरान और उसके 1 वर्ष बाद तक का **100% पूरा ब्याज केंद्र सरकार वहन करती है**।\n` +
          `  - मोरेटोरियम अवधि (Course + 1 Year) में छात्र को ₹1 भी ब्याज नहीं देना होता!`;
      } else {
        answer = `**Vidya Lakshmi Portal & CSIS 100% Interest Subsidy Scheme:**\n\n` +
          `• **Vidya Lakshmi Portal (\`vidyalakshmi.co.in\`):** The official Government of India single-window platform developed by the Ministry of Education (MoE), Department of Financial Services (DFS), and Indian Banks' Association (IBA). Fill one **Common Education Loan Application Form (CELAF)** to apply to multiple public and private banks.\n\n` +
          `• **Central Sector Interest Subsidy Scheme (CSIS):**\n` +
          `  - **100% Full Interest Waiver** during the moratorium period (Course Duration + 1 Year).\n` +
          `  - **Income Criterion:** Annual household income must be ≤ **₹4,50,000** (₹4.50 Lakhs).\n` +
          `  - **Course Scope:** Professional and technical degree/diploma programs in India accredited by AICTE, UGC, or Medical Council.\n` +
          `  - **Financial Impact:** Saves students ₹1.5 Lakh to ₹4 Lakhs in accrued compound interest during study years!\n` +
          `  - **Participating Banks:** SBI, Canara Bank, PNB, Bank of Baroda, Union Bank, and all PSBs.`;
      }

      return {
        type: 'loan_guide',
        intent: 'vidya_lakshmi_csis_inquiry',
        confidence: 0.98,
        answer,
        matchedSchemes: [],
        matchedLoanSchemes: [
          enrichLoanScheme('sbi', 'sbi-student-loan'),
          enrichLoanScheme('canara', 'canara-vidya-turan'),
          enrichLoanScheme('pnb', 'pnb-saraswati'),
          enrichLoanScheme('bob', 'bob-scholar')
        ].filter(Boolean),
        sources: [
          { title: 'Vidya Lakshmi Official Portal (MoE/IBA)', url: 'https://www.vidyalakshmi.co.in', domain: 'vidyalakshmi.co.in' },
          { title: 'JanSamarth National Credit Portal', url: 'https://www.jansamarth.in', domain: 'jansamarth.in' },
          { title: 'Ministry of Education CSIS Guidelines', url: 'https://education.gov.in', domain: 'education.gov.in' }
        ],
        quickChips: [
          { id: 'collateral_free', label: '🛡️ Collateral-Free Loans (₹7.5L)', query: 'What are the collateral free education loan rules?' },
          { id: 'loan_docs', label: '📑 Loan Documents Checklist', query: 'What documents are required for an education loan?' },
          { id: 'bank_rates', label: '📊 Bank Interest Rates Comparison', query: 'Which bank offers the lowest education loan interest rate?' },
          { id: 'bank_radar', label: '📍 Find Nearest Bank Branches', query: 'How to find nearest bank branch for education loan?' }
        ]
      };
    }

    // 6B-3: Collateral-Free Loans & RBI / CGFSEL Rules (up to ₹7.5 Lakhs & ₹40L for Premier Institutes)
    if (
      queryLower.includes('collateral') || queryLower.includes('security') ||
      queryLower.includes('property') || queryLower.includes('guarantee') ||
      queryLower.includes('without collateral') || queryLower.includes('7.5 lakh') ||
      queryLower.includes('cgfsel')
    ) {
      let answer = '';
      if (activeLang === 'kn') {
        answer = `**ಶೈಕ್ಷಣಿಕ ಸಾಲಕ್ಕೆ ಕೊಲ್ಯಾಟರಲ್ (ಆಸ್ತಿ ಅಡಮಾನ) ಮತ್ತು ಗ್ಯಾರಂಟಿ ನಿಯಮಗಳು:**\n\n` +
          `• **₹7.50 ಲಕ್ಷದವರೆಗೆ (100% ಕೊಲ್ಯಾಟರಲ್ ಮುಕ್ತ):** RBI ಮತ್ತು CGFSEL ನಿಯಮಾವಳಿ ಪ್ರಕಾರ, ₹7.50 ಲಕ್ಷದವರೆಗಿನ ಸಾಲಕ್ಕೆ ಯಾವುದೇ ಆಸ್ತಿ ಅಡಮಾನ ಅಥವಾ ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಗ್ಯಾರಂಟಿ ಅಗತ್ಯವಿಲ್ಲ. ಕೇವಲ ಪೋಷಕರ ಸಹ-ಸಾಲಗಾರ (Co-borrower) ಸಹಿ ಸಾಕು.\n` +
          `• **ಪ್ರತಿಷ್ಠಿತ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳಿಗೆ ₹40 - ₹50 ಲಕ್ಷದವರೆಗೆ:** IIT, IIM, NIT, AIIMS, BITS, IISc ಸಂಸ್ಥೆಗಳಿಗೆ ಪ್ರವೇಶ ಪಡೆದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ SBI Scholar Loan ಮತ್ತು Canara Vidya Turant ಅಡಿಯಲ್ಲಿ ₹40 ಲಕ್ಷದವರೆಗೆ ಸಂಪೂರ್ಣ ಕೊಲ್ಯಾಟರಲ್-ಮುಕ್ತ ಸಾಲ ದೊರೆಯುತ್ತದೆ.\n` +
          `• **₹7.50 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೊತ್ತಕ್ಕೆ:** ಆಸ್ತಿ, ನಿವೇಶನ, ಅಥವಾ ಸ್ಥಿರ ಠೇವಣಿ (FD) ಅಡಮಾನ ನೀಡಬೇಕಾಗುತ್ತದೆ.`;
      } else if (activeLang === 'hi') {
        answer = `**शिक्षा ऋण हेतु कोलैटरल (संपत्ति बंधक) एवं गारंटी के आधिकारिक नियम:**\n\n` +
          `• **₹7.50 लाख तक (100% कोलैटरल-फ्री):** RBI एवं CGFSEL क्रेडिट गारंटी नियमों के अनुसार, ₹7.50 लाख तक के ऋण पर बैंक कोई भी संपत्ति बंधक या तीसरे व्यक्ति की गारंटी नहीं मांग सकते। केवल माता-पिता का सह-उधारकर्ता होना पर्याप्त है।\n` +
          `• **प्रीमियर संस्थानों हेतु ₹40 लाख तक:** IIT, IIM, NIT, AIIMS, BITS में नामांकित छात्रों को SBI Scholar Loan एवं Canara Vidya Turant के तहत बिना किसी कोलैटरल के ₹40 लाख तक का ऋण मिलता है।\n` +
          `• **₹7.50 लाख से अधिक के ऋण:** इसके लिए अचल संपत्ति या सावधि जमा (FD) को सिक्योरिटी के रूप में प्रस्तुत करना होता है।`;
      } else {
        answer = `**Official Collateral & Security Guidelines for Education Loans (RBI & CGFSEL):**\n\n` +
          `• **Up to ₹7.50 Lakhs (100% Collateral-Free):** Under Reserve Bank of India (RBI) mandates and the Credit Guarantee Fund Scheme for Education Loans (CGFSEL), **no tangible collateral security and no third-party guarantee can be required** by any bank for loans up to ₹7.50 Lakhs. Only parent/guardian is required as joint co-borrower.\n\n` +
          `• **Up to ₹40.00 - ₹50.00 Lakhs for Premier Institutes:** Students entering top-tier institutes (IIT, IIM, NIT, AIIMS, BITS Pilani, IISc, NLU) qualify for specialized programs like **SBI Scholar Loan** and **Canara Vidya Turant** with **Zero Collateral** up to ₹40.00 Lakhs!\n\n` +
          `• **Above ₹7.50 Lakhs (Non-Premier):** Tangible collateral security (residential house, commercial property, plot, or Fixed Deposit assignment) is required along with assignment of student's future income.\n\n` +
          `• **Margin Money:** 0% for loans up to ₹4 Lakhs; 5% for studies in India above ₹4L; 15% for studies abroad.`;
      }

      return {
        type: 'loan_guide',
        intent: 'collateral_free_loan_inquiry',
        confidence: 0.97,
        answer,
        matchedSchemes: [],
        matchedLoanSchemes: [
          enrichLoanScheme('sbi', 'sbi-scholar-loan'),
          enrichLoanScheme('canara', 'canara-vidya-turan'),
          enrichLoanScheme('pnb', 'pnb-pratibha')
        ].filter(Boolean),
        sources: [
          { title: 'RBI Priority Sector Lending Circular', url: 'https://rbi.org.in', domain: 'rbi.org.in' },
          { title: 'National Credit Guarantee Trustee Company (NCGTC - CGFSEL)', url: 'https://ncgtc.in', domain: 'ncgtc.in' },
          { title: 'Vidya Lakshmi Guidelines', url: 'https://www.vidyalakshmi.co.in', domain: 'vidyalakshmi.co.in' }
        ],
        quickChips: [
          { id: 'vidya_lakshmi', label: '🏛️ Apply via Vidya Lakshmi', query: 'What is Vidya Lakshmi Portal and CSIS subsidy?' },
          { id: 'loan_docs', label: '📑 Documents Required for Loan', query: 'What documents are required for an education loan?' },
          { id: 'bank_rates', label: '📊 Lowest Interest Rates', query: 'Which bank offers the lowest education loan interest rate?' }
        ]
      };
    }

    // 6B-4: Education Loan Documents Checklist
    if (
      queryLower.includes('document') || queryLower.includes('documents') ||
      queryLower.includes('checklist') || queryLower.includes('papers') ||
      queryLower.includes('ದಾಖಲೆ') || queryLower.includes('दस्तावेज')
    ) {
      let answer = '';
      if (activeLang === 'kn') {
        answer = `**ಶೈಕ್ಷಣಿಕ ಸಾಲಕ್ಕೆ ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳ ಸಂಪೂರ್ಣ ಚೆಕ್‌ಲಿಸ್ಟ್:**\n\n` +
          `1. **ವ್ಯಾಸಂಗ & ಪ್ರವೇಶ ದಾಖಲೆಗಳು:** ಕಾಲೇಜು ಪ್ರವೇಶ ಪತ್ರ (Admission Offer Letter), ಶುಲ್ಕದ ವಿವರ (Fee Structure), 10ನೇ, 12ನೇ ಹಾಗೂ ಪ್ರವೇಶ ಪರೀಕ್ಷೆಯ (CET, NEET, JEE, GATE) ಅಂಕಪಟ್ಟಿ.\n` +
          `2. **ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಪೋಷಕರ KYC:** ಆಧಾರ್ ಕಾರ್ಡ್, ಪ್ಯಾನ್ ಕಾರ್ಡ್ (PAN Card ಕಡ್ಡಾಯ), ವೋಟರ್ ಐಡಿ ಅಥವಾ ಪಾಸ್‌ಪೋರ್ಟ್.\n` +
          `3. **ಪೋಷಕರ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ / ವೇತನ ಪುರಾವೆ:** ಸಂಬಳ ಪಡೆಯುವವರಿಗೆ 3 ತಿಂಗಳ Pay Slip + Form 16; ವ್ಯವಹಾರಸ್ಥರಿಗೆ 2 ವರ್ಷದ ITR; ಅಥವಾ ತಹಶೀಲ್ದಾರ್ ನೀಡಿದ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ.\n` +
          `4. **ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್:** ಪೋಷಕರ/ಸಹ-ಸಾಲಗಾರರ ಕಳೆದ 6 ತಿಂಗಳ ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್.\n` +
          `5. **ಬಡ್ಡಿ ಸಬ್ಸಿಡಿಗೆ (CSIS):** ₹4.50 ಲಕ್ಷ ಮಿತಿಯ ಚಾಲ್ತಿ ಸಾಲಿನ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ.\n` +
          `6. **ಪಾಸ್‌ಪೋರ್ಟ್ ಸೈಜ್ ಭಾವಚಿತ್ರಗಳು:** ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಪೋಷಕರ ತಲಾ 2 ಇತ್ತೀಚಿನ ಫೋಟೋಗಳು.`;
      } else if (activeLang === 'hi') {
        answer = `**शिक्षा ऋण (Education Loan) हेतु आवश्यक दस्तावेजों की पूरी चेकलिस्ट:**\n\n` +
          `1. **शैक्षणिक एवं प्रवेश संबंधी दस्तावेज़:** कॉलेज एडमिशन/ऑफर लेटर, अनुमोदित फीस स्ट्रक्चर, 10वीं, 12वीं की मार्कशीट और प्रवेश परीक्षा स्कोरकार्ड (JEE/NEET/CET/GATE)।\n` +
          `2. **छात्र एवं सह-उधारकर्ता की KYC:** आधार कार्ड, पैन कार्ड (PAN अनिवार्य), वोटर आईडी या पासपोर्ट।\n` +
          `3. **सह-उधारकर्ता (माता-पिता) का आय प्रमाण:** वेतनभोगी हेतु पिछले 3 माह की सैलरी स्लिप + Form 16; स्व-रोजगार/व्यापार हेतु 2 साल का ITR; अथवा सक्षम राजस्व अधिकारी द्वारा जारी आय प्रमाण पत्र।\n` +
          `4. **बैंक स्टेटमेंट:** सह-उधारकर्ता के खाते का पिछले 6 महीने का बैंक स्टेटमेंट।\n` +
          `5. **CSIS ब्याज सब्सिडी हेतु:** ₹4.50 लाख तक का सक्षम अधिकारी (SDO/तहसीलदार) द्वारा जारी वार्षिक आय प्रमाण पत्र।\n` +
          `6. **पासपोर्ट साइज फोटो:** छात्र एवं माता-पिता के 2-2 हालिया फोटो।`;
      } else {
        answer = `**Complete Education Loan Document Checklist for Fast Approval:**\n\n` +
          `1. **Academic & Admission Proofs:**\n` +
          `   • College Admission Letter / Offer Letter with branch code.\n` +
          `   • Detailed Year-wise Fee Structure on official college letterhead.\n` +
          `   • Class 10, Class 12, Degree Marksheets and Entrance Exam Scorecard (JEE, NEET, CAT, GATE, CET).\n\n` +
          `2. **Identity & Address Proof (Student & Co-Borrower):**\n` +
          `   • Aadhaar Card (Must be active with linked mobile number).\n` +
          `   • PAN Card (Mandatory for both student and parent).\n` +
          `   • Valid Passport (Compulsory for study abroad loans).\n\n` +
          `3. **Income Proof of Co-Borrower (Parent / Guardian):**\n` +
          `   • **Salaried:** Last 3 months' pay slips, Form 16, and IT Returns of last 2 years.\n` +
          `   • **Self-Employed / Agriculturist:** 2 years ITR / Revenue Authority Income Certificate (Tehsildar issued).\n\n` +
          `4. **Financial Verification:**\n` +
          `   • Last 6 months' bank account statement showing salary credits or business transactions.\n\n` +
          `5. **CSIS 100% Interest Subsidy Certificate:**\n` +
          `   • Valid authorized income certificate showing family income ≤ ₹4.50 Lakhs.\n\n` +
          `6. **Photographs:** 2 passport-size photographs of both student and co-applicant.`;
      }

      return {
        type: 'loan_guide',
        intent: 'education_loan_documents_checklist',
        confidence: 0.98,
        answer,
        matchedSchemes: [],
        matchedLoanSchemes: [],
        sources: [
          { title: 'Vidya Lakshmi Document Guidelines', url: 'https://www.vidyalakshmi.co.in', domain: 'vidyalakshmi.co.in' },
          { title: 'Indian Banks Association (IBA) Model Scheme', url: 'https://iba.org.in', domain: 'iba.org.in' }
        ],
        quickChips: [
          { id: 'vidya_lakshmi', label: '🏛️ Apply on Vidya Lakshmi', query: 'What is Vidya Lakshmi Portal and CSIS subsidy?' },
          { id: 'collateral_free', label: '🛡️ Collateral-Free Rules (₹7.5L)', query: 'What are the collateral free education loan rules?' },
          { id: 'bank_rates', label: '📊 Compare Bank Interest Rates', query: 'Which bank offers the lowest education loan interest rate?' },
          { id: 'bank_radar', label: '📍 Find Nearest Loan Branch', query: 'How to find nearest bank branch for education loan?' }
        ]
      };
    }

    // 6B-5: Nearest Bank Branches & Bank Radar Hubs
    if (
      queryLower.includes('nearest') || queryLower.includes('branch') ||
      queryLower.includes('branches') || queryLower.includes('radar') ||
      queryLower.includes('near me') || queryLower.includes('locate') ||
      queryLower.includes('ifsc') || queryLower.includes('ಶಾಖೆ') ||
      queryLower.includes('शाखा')
    ) {
      let answer = '';
      if (activeLang === 'kn') {
        answer = `**ಬ್ಯಾಂಕ್ ಶಾಖಾ ರೇಡಾರ್ & ಹತ್ತಿರದ ಶೈಕ್ಷಣಿಕ ಸಾಲ ಶಾಖೆಗಳು:**\n\n` +
          `ನಮ್ಮ ಪೋರ್ಟಲ್‌ನಲ್ಲಿರುವ **Bank Loan Radar** ಮೂಲಕ ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳದಿಂದ 5km, 10km, 25km ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ SBI, Canara, PNB, Bank of Baroda ಹಾಗೂ ಕರ್ನಾಟಕ ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ (KGB) ಶಾಖೆಗಳನ್ನು ಗುರುತಿಸಬಹುದು.\n\n` +
          `**ಪ್ರಮುಖ ನೊಡಲ್ ಕೇಂದ್ರಗಳು:**\n` +
          `• **SBI Bengaluru City Branch:** St. Marks Road, ಬೆಂಗಳೂರು (ವಿದ್ಯಾ ಲಕ್ಷ್ಮಿ & ಇಂಜಿನಿಯರಿಂಗ್ ಡೆಸ್ಕ್)\n` +
          `• **Canara Bank Bangalore Town Hall:** ಜೆ.ಸಿ. ರಸ್ತೆ (ವಿದ್ಯಾ ತುರಂತ್ ಹಬ್)\n` +
          `• **Karnataka Gramin Bank:** ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕೃಷಿ ಹಾಗೂ ಉನ್ನತ ಶಿಕ್ಷಣ ಸಾಲ ಕೋಶ\n\n` +
          `ಹೆಚ್ಚಿನ ಶಾಖೆಗಳಿಗಾಗಿ ಮೇಲಿನ ಮೆನುವಿನಲ್ಲಿರುವ 'Bank Loans & Location' ಪುಟವನ್ನು ವೀಕ್ಷಿಸಿ.`;
      } else if (activeLang === 'hi') {
        answer = `**बैंक शाखा लोकेशन एवं निकटतम शिक्षा ऋण केंद्र:**\n\n` +
          `हमारे **Bank Loan Location** के माध्यम से आप अपने जिले में SBI, Canara Bank, PNB, Bank of Baroda और ग्रामीण बैंकों की निकटतम शाखाओं की दूरी (km), IFSC कोड और विशेष शिक्षा ऋण डेस्क की जानकारी पा सकते हैं।\n\n` +
          `**प्रमुख विशेष शाखाएँ:**\n` +
          `• **SBI Main Branch:** संसद मार्ग, नई दिल्ली / एम.जी. रोड, लखनऊ / समता भवन, कोलकाता\n` +
          `• **Canara Bank Nodal Hub:** टाउन हॉल, बेंगलुरु / जनपथ, नई दिल्ली\n` +
          `• **PNB Nodal Desk:** कनाट प्लेस, नई दिल्ली / सेक्टर 17, चंडीगढ़\n\n` +
          `मानचित्र एवं सटीक दूरी देखने के लिए हमारे 'Bank Loans & Location' पेज पर जाएँ।`;
      } else {
        answer = `**Bank Branch Location & Specialized Higher Education Loan Desks:**\n\n` +
          `Our integrated **Bank Location** finder uses your geolocation to instantly pinpoint participating public sector and regional rural banks within a 5 km to 50 km radius.\n\n` +
          `**Key Nodal Education Loan Centers:**\n` +
          `• **State Bank of India (SBI):**\n` +
          `  - Parliament Street, New Delhi (Vidya Lakshmi Nodal Hub)\n` +
          `  - St. Marks Road, Bengaluru (Tech & Engineering Scholar Desk)\n` +
          `  - Madame Cama Road, Fort, Mumbai (Higher Education Loan Centre - HELC)\n` +
          `  - Hazratganj, Lucknow & Strand Road, Kolkata\n\n` +
          `• **Canara Bank:**\n` +
          `  - Town Hall, Bengaluru (Specialized Vidya Turant Premier Desk)\n` +
          `  - Janpath, New Delhi & Mount Road, Chennai\n\n` +
          `• **Punjab National Bank (PNB):**\n` +
          `  - Connaught Circus, New Delhi & Sector 17, Chandigarh\n\n` +
          `• **Regional Gramin Banks:** Karnataka Gramin Bank (KGB) & Aryavart Bank (UP) offering doorstep service for semi-urban students.`;
      }

      return {
        type: 'loan_guide',
        intent: 'bank_branch_radar_inquiry',
        confidence: 0.96,
        answer,
        matchedSchemes: [],
        matchedLoanSchemes: [],
        sources: [
          { title: 'Vidya Lakshmi Branch Locator', url: 'https://www.vidyalakshmi.co.in', domain: 'vidyalakshmi.co.in' },
          { title: 'RBI Bank Branch Directory', url: 'https://rbi.org.in', domain: 'rbi.org.in' }
        ],
        quickChips: [
          { id: 'vidya_lakshmi', label: '🏛️ Apply on Vidya Lakshmi', query: 'What is Vidya Lakshmi Portal and CSIS subsidy?' },
          { id: 'collateral_free', label: '🛡️ Collateral-Free Loans (₹7.5L)', query: 'What are the collateral free education loan rules?' },
          { id: 'loan_docs', label: '📑 Loan Documents Checklist', query: 'What documents are required for an education loan?' }
        ]
      };
    }

    // 6B-6A: Specific SBI (State Bank of India) Loan Inquiry
    if (queryLower.includes('sbi') || queryLower.includes('state bank')) {
      let answer = '';
      if (activeLang === 'kn') {
        answer = `**ಸ್ಟೇಟ್ ಬ್ಯಾಂಕ್ ಆಫ್ ಇಂಡಿಯಾ (SBI) ಶೈಕ್ಷಣಿಕ ಸಾಲ ಯೋಜನೆಗಳು:**\n\n` +
          `SBI ಭಾರತದ ಅತಿ ದೊಡ್ಡ ಸಾರ್ವಜನಿಕ ಬ್ಯಾಂಕ್ ಆಗಿದ್ದು, ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಅತ್ಯಂತ ಕಡಿಮೆ ಬಡ್ಡಿದರ ಮತ್ತು ಸುಲಭ ನಿಯಮಗಳನ್ನು ನೀಡುತ್ತದೆ:\n\n` +
          `1. **SBI Student Loan Scheme:** ಭಾರತ ಮತ್ತು ವಿದೇಶಗಳಲ್ಲಿ ಪದವಿ/ಸ್ನಾತಕೋತ್ತರ ಕೋರ್ಸ್‌ಗಳಿಗೆ ₹7.50 ಲಕ್ಷದವರೆಗೆ ಕೊಲ್ಯಾಟರಲ್ ಮುಕ್ತ (ಬಡ್ಡಿದರ 8.15% - 8.55%). ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ 0.50% ವಿಶೇಷ ರಿಯಾಯಿತಿ.\n` +
          `2. **SBI Scholar Loan:** IIT, IIM, NIT, AIIMS, BITS ಸೇರಿದಂತೆ 100+ ಉನ್ನತ ಸಂಸ್ಥೆಗಳ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ₹40 ಲಕ್ಷದವರೆಗೆ ಯಾವುದೇ ಆಸ್ತಿ ಅಡಮಾನವಿಲ್ಲದೆ ಸಾಲ (ಬಡ್ಡಿದರ ಕೇವಲ 7.85% - 8.15%).\n` +
          `3. **SBI Skill Loan:** ITI ಮತ್ತು ಪಾಲಿಟೆಕ್ನಿಕ್ ತಾಂತ್ರಿಕ ಕೋರ್ಸ್‌ಗಳಿಗೆ ₹5,000 ರಿಂದ ₹1.50 ಲಕ್ಷದವರೆಗೆ ಸಾಲ.\n\n` +
          `ಮರುಪಾವತಿ: ಕೋರ್ಸ್ ಮುಗಿದ 1 ವರ್ಷದ ನಂತರ ಆರಂಭವಾಗಿ 15 ವರ್ಷಗಳವರೆಗೆ ಇರುತ್ತದೆ.`;
      } else if (activeLang === 'hi') {
        answer = `**भारतीय स्टेट बैंक (SBI) शिक्षा ऋण योजनाएँ:**\n\n` +
          `SBI देश का सबसे बड़ा नोडल बैंक है जो विद्या लक्ष्मी और CSIS ब्याज सब्सिडी से सीधे जुड़ा हुआ है:\n\n` +
          `1. **SBI Student Loan:** ₹7.50 लाख तक 100% कोलैटरल-फ्री (CGFSEL गारंटी)। ब्याज दर 8.15% - 8.55% (छात्राओं हेतु 0.50% छूट)।\n` +
          `2. **SBI Scholar Loan:** IIT, IIM, NIT, AIIMS, BITS आदि शीर्ष संस्थानों हेतु ₹40 लाख तक बिना किसी प्रॉपर्टी या तीसरे व्यक्ति की गारंटी के।\n` +
          `3. **SBI Skill Loan:** ITI एवं पॉलिटेक्निक कोर्सेज हेतु ₹5,000 से ₹1.50 लाख तक त्वरित स्वीकृति।\n\n` +
          `मोरेटोरियम: कोर्स अवधि + 1 वर्ष तक कोई मूलधन नहीं चुकाना। धारा 80E के तहत पूर्ण टैक्स छूट!`;
      } else {
        answer = `**State Bank of India (SBI) Education Loan Portfolio:**\n\n` +
          `SBI is India's premier public sector lender and principal nodal partner for Vidya Lakshmi and CSIS:\n\n` +
          `• **SBI Student Loan Scheme:** Up to ₹7.50 Lakhs collateral-free under CGFSEL (8.15% - 8.55% p.a., with 0.50% concession for girl students). Up to ₹1.50 Cr with tangible security.\n` +
          `• **SBI Scholar Loan Scheme:** Up to ₹40.00 Lakhs **100% Collateral-Free** for 100+ premier institutions (IIT, IIM, NIT, AIIMS, BITS Pilani, IISc, NLU).\n` +
          `• **SBI Skill Loan:** ₹5,000 to ₹1,50,000 for vocational ITI, diploma, and skill courses.\n` +
          `• **Key Advantage:** Fast digital processing via Vidya Lakshmi and Section 80E income tax deduction on entire interest paid for 8 continuous years.`;
      }

      return {
        type: 'loan_guide',
        intent: 'sbi_loan_inquiry',
        confidence: 0.98,
        answer,
        matchedSchemes: [],
        matchedLoanSchemes: [
          enrichLoanScheme('sbi', 'sbi-student-loan'),
          enrichLoanScheme('sbi', 'sbi-scholar-loan'),
          enrichLoanScheme('sbi', 'sbi-skill-loan')
        ].filter(Boolean),
        sources: [
          { title: 'SBI Official Education Loan Portal', url: 'https://sbi.co.in', domain: 'sbi.co.in' },
          { title: 'Vidya Lakshmi Portal', url: 'https://www.vidyalakshmi.co.in', domain: 'vidyalakshmi.co.in' }
        ],
        quickChips: [
          { id: 'vidya_lakshmi', label: '🏛️ Apply via Vidya Lakshmi', query: 'What is Vidya Lakshmi Portal and CSIS subsidy?' },
          { id: 'collateral_free', label: '🛡️ Collateral-Free Rules (₹7.5L)', query: 'What are the collateral free education loan rules?' },
          { id: 'loan_docs', label: '📑 Loan Documents Checklist', query: 'What documents are required for an education loan?' }
        ]
      };
    }

    // 6B-6B: Specific Canara Bank Loan Inquiry
    if (queryLower.includes('canara')) {
      let answer = '';
      if (activeLang === 'kn') {
        answer = `**ಕೆನರಾ ಬ್ಯಾಂಕ್ (Canara Bank) ಶೈಕ್ಷಣಿಕ ಸಾಲ ಮತ್ತು CSIS ಸಬ್ಸಿಡಿ ಕೇಂದ್ರ:**\n\n` +
          `ಕೇಂದ್ರ ಶಿಕ್ಷಣ ಸಚಿವಾಲಯವು ಕೆನರಾ ಬ್ಯಾಂಕನ್ನು ಭಾರತದ **ಕೇಂದ್ರ ವಲಯ ಬಡ್ಡಿ ಸಬ್ಸಿಡಿ (CSIS) ಯೋಜನೆಗೆ ರಾಷ್ಟ್ರೀಯ ನೊಡಲ್ ಬ್ಯಾಂಕ್** ಎಂದು ನೇಮಿಸಿದೆ.\n\n` +
          `• **Canara Vidya Turan:** ಇಂಜಿನಿಯರಿಂಗ್, ಎಂಬಿಬಿಎಸ್, ಎಂಬಿಎ, ಕಾನೂನು ಕೋರ್ಸ್‌ಗಳಿಗೆ ₹7.50 ಲಕ್ಷದವರೆಗೆ ಕೊಲ್ಯಾಟರಲ್ ಮುಕ್ತ, ಹಾಗೂ ಪ್ರತಿಷ್ಠಿತ ಕಾಲೇಜುಗಳಿಗೆ ₹40 ಲಕ್ಷದವರೆಗೆ ಸಾಲ.\n` +
          `• **ಬಡ್ಡಿದರ:** ಕೇವಲ 8.15% (ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ 0.50% ವಿಶೇಷ ರಿಯಾಯಿತಿ).\n` +
          `• **ಸಬ್ಸಿಡಿ ಸೌಲಭ್ಯ:** ಕುಟುಂಬದ ಆದಾಯ ₹4.50 ಲಕ್ಷದೊಳಗಿದ್ದರೆ ವ್ಯಾಸಂಗದ ಅವಧಿಯಲ್ಲಿ 100% ಬಡ್ಡಿಯನ್ನು ಸರ್ಕಾರವೇ ಭರಿಸುತ್ತದೆ!`;
      } else if (activeLang === 'hi') {
        answer = `**केनरा बैंक (Canara Bank) शिक्षा ऋण एवं CSIS नोडल हब:**\n\n` +
          `केनरा बैंक को शिक्षा मंत्रालय (MoE) द्वारा पूरे भारत में **CSIS 100% ब्याज सब्सिडी का आधिकारिक नोडल बैंक** नियुक्त किया गया है।\n\n` +
          `• **Canara Vidya Turan:** B.Tech, MBBS, MBA, Law हेतु ₹7.50 लाख तक शून्य कोलैटरल, तथा शीर्ष संस्थानों हेतु ₹40 लाख तक का त्वरित ऋण।\n` +
          `• **ब्याज दर:** 8.15% वार्षिक (छात्राओं हेतु 0.50% की विशेष छूट)।\n` +
          `• **सब्सिडी लाभ:** ₹4.50 लाख तक की आय वाले परिवारों के लिए पढ़ाई के दौरान पूरा ब्याज सरकार वहन करती है।`;
      } else {
        answer = `**Canara Bank Education Loans & CSIS Central Nodal Authority:**\n\n` +
          `Canara Bank holds a unique national mandate: it is the **exclusive Designated Central Nodal Bank appointed by the Ministry of Education (MoE)** to administer and disburse 100% CSIS interest subsidies across all Indian banks.\n\n` +
          `• **Canara Vidya Turan Scheme:** Flagship education loan covering higher technical degrees (B.Tech, MBBS, MBA, Law, Architecture).\n` +
          `• **Interest Rate:** 8.15% p.a. with 0.50% concession for girl students.\n` +
          `• **Loan Limits:** Up to ₹7.50 Lakhs (100% Collateral-Free under CGFSEL) and up to ₹40.00 Lakhs for premier institutes.\n` +
          `• **CSIS Processing:** Direct fast-track subsidy claim integration with the Ministry portal.`;
      }

      return {
        type: 'loan_guide',
        intent: 'canara_loan_inquiry',
        confidence: 0.98,
        answer,
        matchedSchemes: [],
        matchedLoanSchemes: [
          enrichLoanScheme('canara', 'canara-vidya-turan')
        ].filter(Boolean),
        sources: [
          { title: 'Canara Bank Education Loans', url: 'https://canarabank.com', domain: 'canarabank.com' },
          { title: 'Vidya Lakshmi Portal', url: 'https://www.vidyalakshmi.co.in', domain: 'vidyalakshmi.co.in' }
        ],
        quickChips: [
          { id: 'vidya_lakshmi', label: '🏛️ Apply via Vidya Lakshmi', query: 'What is Vidya Lakshmi Portal and CSIS subsidy?' },
          { id: 'collateral_free', label: '🛡️ Collateral-Free Rules (₹7.5L)', query: 'What are the collateral free education loan rules?' },
          { id: 'bank_rates', label: '📊 Compare Other Bank Rates', query: 'Which bank offers the lowest education loan interest rate?' }
        ]
      };
    }

    // 6B-6C: Specific PNB (Punjab National Bank) Loan Inquiry
    if (queryLower.includes('pnb') || queryLower.includes('punjab national')) {
      let answer = '';
      if (activeLang === 'kn') {
        answer = `**ಪಂಜಾಬ್ ನ್ಯಾಷನಲ್ ಬ್ಯಾಂಕ್ (PNB) ಶೈಕ್ಷಣಿಕ ಸಾಲ ಯೋಜನೆಗಳು:**\n\n` +
          `• **PNB Saraswati:** ಭಾರತದಲ್ಲಿ ಪದವಿ/ಸ್ನಾತಕೋತ್ತರ ವ್ಯಾಸಂಗ ಮಾಡುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ₹7.50 ಲಕ್ಷದವರೆಗೆ ಕೊಲ್ಯಾಟರಲ್ ಮುಕ್ತ ಸಾಲ (ಬಡ್ಡಿದರ 8.20% - 8.60%).\n` +
          `• **PNB Pratibha:** ದೇಶದ ಪ್ರಮುಖ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳಿಗೆ (IIT, IIM, NIT) ₹40 ಲಕ್ಷದವರೆಗೆ ತ್ವರಿತ ಅನುಮೋದನೆ.\n` +
          `• JanSamarth ಮತ್ತು ವಿದ್ಯಾ ಲಕ್ಷ್ಮಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ಸುಲಭ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ.`;
      } else if (activeLang === 'hi') {
        answer = `**पंजाब नेशनल बैंक (PNB) शिक्षा ऋण योजनाएँ:**\n\n` +
          `• **PNB सरस्वती (Saraswati):** भारत में उच्च शिक्षा हेतु ₹7.50 लाख तक बिना किसी कोलैटरल के ऋण (ब्याज दर 8.20% - 8.60%)।\n` +
          `• **PNB प्रतिभा (Pratibha):** आईआईटी, आईआईएम जैसे प्रीमियर संस्थानों हेतु ₹40 लाख तक का त्वरित ऋण।\n` +
          `• JanSamarth और विद्या लक्ष्मी पोर्टल के माध्यम से डिजिटल स्वीकृति।`;
      } else {
        answer = `**Punjab National Bank (PNB) Education Loan Schemes:**\n\n` +
          `PNB is one of India's top public sector lenders offering digitized JanSamarth & Vidya Lakshmi processing:\n\n` +
          `• **PNB Saraswati:** Standard higher education loan up to ₹7.50 Lakhs collateral-free (8.20% - 8.60% p.a.) with CGFSEL credit guarantee.\n` +
          `• **PNB Pratibha:** Premier campus scheme offering up to ₹40.00 Lakhs collateral-free with zero margin money.\n` +
          `• **Key Feature:** Covers college tuition, boarding charges, books, computers, and exam fees.`;
      }

      return {
        type: 'loan_guide',
        intent: 'pnb_loan_inquiry',
        confidence: 0.98,
        answer,
        matchedSchemes: [],
        matchedLoanSchemes: [
          enrichLoanScheme('pnb', 'pnb-saraswati'),
          enrichLoanScheme('pnb', 'pnb-pratibha')
        ].filter(Boolean),
        sources: [
          { title: 'PNB Official Portal', url: 'https://pnbindia.in', domain: 'pnbindia.in' },
          { title: 'Vidya Lakshmi Portal', url: 'https://www.vidyalakshmi.co.in', domain: 'vidyalakshmi.co.in' }
        ],
        quickChips: [
          { id: 'vidya_lakshmi', label: '🏛️ Apply via Vidya Lakshmi', query: 'What is Vidya Lakshmi Portal and CSIS subsidy?' },
          { id: 'collateral_free', label: '🛡️ Collateral-Free Rules (₹7.5L)', query: 'What are the collateral free education loan rules?' },
          { id: 'bank_rates', label: '📊 Compare Other Bank Rates', query: 'Which bank offers the lowest education loan interest rate?' }
        ]
      };
    }

    // 6B-6D: Specific Bank of Baroda (BOB) Loan Inquiry
    if (queryLower.includes('baroda') || queryLower.includes('bob')) {
      let answer = '';
      if (activeLang === 'kn') {
        answer = `**ಬ್ಯಾಂಕ್ ಆಫ್ ಬರೋಡಾ (Bank of Baroda - BOB) ಶೈಕ್ಷಣಿಕ ಸಾಲ:**\n\n` +
          `• **Baroda Scholar:** ಭಾರತ ಹಾಗೂ ವಿದೇಶಿ ವಿಶ್ವವಿದ್ಯಾನಿಲಯಗಳಲ್ಲಿ ವ್ಯಾಸಂಗಕ್ಕೆ ₹7.50 ಲಕ್ಷದವರೆಗೆ ಕೊಲ್ಯಾಟರಲ್ ಮುಕ್ತ, ಹಾಗೂ ₹1.50 ಕೋಟಿಯವರೆಗೆ ಸಾಲ.\n` +
          `• **Baroda Vidya:** ಶಾಲಾ ಹಾಗೂ ವೃತ್ತಿಪರ ಡಿಪ್ಲೊಮಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ₹4 ಲಕ್ಷದವರೆಗೆ ಸುಲಭ ಸಾಲ.\n` +
          `• ಬಡ್ಡಿದರ: 8.10% - 8.50% p.a. ಮತ್ತು CSIS ಸಬ್ಸಿಡಿ ಅರ್ಹತೆ.`;
      } else if (activeLang === 'hi') {
        answer = `**बैंक ऑफ बड़ौदा (Bank of Baroda - BOB) शिक्षा ऋण योजनाएँ:**\n\n` +
          `• **बड़ौदा स्कॉलर (Baroda Scholar):** घरेलू एवं विदेशी विश्वविद्यालयों में उच्च शिक्षा हेतु ₹7.50 लाख तक कोलैटरल-फ्री तथा विदेश अध्ययन हेतु ₹1.50 करोड़ तक ऋण (8.10% - 8.50% p.a.)।\n` +
          `• **बड़ौदा विद्या (Baroda Vidya):** स्कूल एवं प्रारंभिक व्यावसायिक शिक्षा हेतु ₹4.00 लाख तक आसान ऋण।\n` +
          `• CSIS 100% ब्याज सब्सिडी एवं धारा 80E टैक्स कटौती की पूर्ण सुविधा।`;
      } else {
        answer = `**Bank of Baroda (BOB) Education Loans:**\n\n` +
          `• **Baroda Scholar Scheme:** Premier domestic and overseas higher education loan up to ₹7.50 Lakhs collateral-free and up to ₹1.50 Crore for recognized global universities (8.10% - 8.50% p.a.).\n` +
          `• **Baroda Vidya:** School and secondary vocational study loan up to ₹4.00 Lakhs with zero processing charges.\n` +
          `• **Benefits:** Comprehensive cover for tuition, hostel, airfare, study laptops, and exam fees with Section 80E tax benefits.`;
      }

      return {
        type: 'loan_guide',
        intent: 'bob_loan_inquiry',
        confidence: 0.98,
        answer,
        matchedSchemes: [],
        matchedLoanSchemes: [
          enrichLoanScheme('bob', 'bob-scholar'),
          enrichLoanScheme('bob', 'bob-vidya')
        ].filter(Boolean),
        sources: [
          { title: 'Bank of Baroda Education Loans', url: 'https://bankofbaroda.in', domain: 'bankofbaroda.in' },
          { title: 'Vidya Lakshmi Portal', url: 'https://www.vidyalakshmi.co.in', domain: 'vidyalakshmi.co.in' }
        ],
        quickChips: [
          { id: 'vidya_lakshmi', label: '🏛️ Apply via Vidya Lakshmi', query: 'What is Vidya Lakshmi Portal and CSIS subsidy?' },
          { id: 'collateral_free', label: '🛡️ Collateral-Free Rules (₹7.5L)', query: 'What are the collateral free education loan rules?' },
          { id: 'bank_rates', label: '📊 Compare Other Bank Rates', query: 'Which bank offers the lowest education loan interest rate?' }
        ]
      };
    }

    // 6B-6E: Specific Regional Rural / Gramin Banks Loan Inquiry
    if (
      queryLower.includes('gramin') || queryLower.includes('rrb') ||
      queryLower.includes('rural bank') || queryLower.includes('kvgb') ||
      queryLower.includes('vikas grameena') || queryLower.includes('aryavart')
    ) {
      let answer = '';
      if (activeLang === 'kn') {
        answer = `**ಪ್ರಾದೇಶಿಕ ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕುಗಳ (Gramin Banks) ಶೈಕ್ಷಣಿಕ ಸಾಲ ಯೋಜನೆಗಳು:**\n\n` +
          `ಕರ್ನಾಟಕ ವಿಕಾಸ ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ (KVGB), ಕರ್ನಾಟಕ ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ (KGB) ಮತ್ತು ಆರ್ಯಾವರ್ತ್ ಬ್ಯಾಂಕ್ ಗ್ರಾಮೀಣ ಮತ್ತು ಕೃಷಿ ಕುಟುಂಬಗಳ ಮಕ್ಕಳಿಗೆ ಮನೆಬಾಗಿಲ ಸಾಲ ಸೇವೆ ಒದಗಿಸುತ್ತವೆ:\n\n` +
          `• **KVGB ವಿದ್ಯಾ ಚೇತನ:** ಕರ್ನಾಟಕದ ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ₹7.50 ಲಕ್ಷದವರೆಗೆ ಕೊಲ್ಯಾಟರಲ್ ಮುಕ್ತ ಸಾಲ (ಬಡ್ಡಿದರ 8.45% p.a.). ಕೃಷಿ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಆಧಾರಿತ ಸುಲಭ ನಿಯಮಗಳು.\n` +
          `• **CSIS ಸಬ್ಸಿಡಿ:** ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳ ಕುಟುಂಬದ ಆದಾಯ ₹4.50 ಲಕ್ಷದೊಳಗಿದ್ದರೆ 100% ಬಡ್ಡಿ ಮನ್ನಾ ಲಭ್ಯ.\n` +
          `• **ಮರುಪಾವತಿ:** ಕೋರ್ಸ್ ಮುಗಿದ 1 ವರ್ಷದ ನಂತರ ಆರಂಭ.`;
      } else if (activeLang === 'hi') {
        answer = `**क्षेत्रीय ग्रामीण बैंक (Gramin Banks) शिक्षा ऋण योजनाएँ:**\n\n` +
          `आर्यावर्त बैंक, कर्नाटक विकास ग्रामीण बैंक (KVGB) और बड़ौदा यूपी बैंक जैसे क्षेत्रीय ग्रामीण बैंक (RRBs) किसानों और ग्रामीण परिवारों के छात्रों को उनके गाँव-कस्बे में शिक्षा ऋण उपलब्ध कराते हैं:\n\n` +
          `• **आर्यावर्त विद्या ग्रामीण:** ₹7.50 लाख तक बिना किसी कोलैटरल के ऋण (8.35% p.a.)।\n` +
          `• **सरल दस्तावेजीकरण:** स्थानीय तहसीलदार आय प्रमाण पत्र एवं कृषि भूमि अभिलेखों के आधार पर आसान सत्यापन।\n` +
          `• **CSIS सब्सिडी:** ग्रामीण छात्रों हेतु 100% ब्याज सब्सिडी की पूरी सुविधा।`;
      } else {
        answer = `**Regional Rural Banks (Gramin Banks / RRBs) Education Loan Support:**\n\n` +
          `Leading RRBs including Karnataka Vikas Grameena Bank (KVGB), Aryavart Bank, and Kerala Gramin Bank (KGB) offer specialized doorstep education loans for agricultural and semi-urban students:\n\n` +
          `• **KVGB Vidya Chetana (Karnataka):** Up to ₹7.50 Lakhs collateral-free (8.45% p.a.) tailored for students from rural Karnataka.\n` +
          `• **Aryavart Vidya Gramin:** Up to ₹7.50 Lakhs collateral-free with doorstep document verification for agrarian families.\n` +
          `• **100% CSIS Eligibility:** Students with family income ≤ ₹4.50 Lakhs qualify for complete interest waiver during study years.\n` +
          `• **Simple Local Verification:** Accepts Revenue Authority Tehsildar income certificates and local farming passbooks.`;
      }

      return {
        type: 'loan_guide',
        intent: 'gramin_bank_loan_inquiry',
        confidence: 0.98,
        answer,
        matchedSchemes: [],
        matchedLoanSchemes: [
          enrichLoanScheme('karnataka-vikas-bank', 'kvgb-vidya-chetana'),
          enrichLoanScheme('aryavart-bank', 'arya-vidya-gramin'),
          enrichLoanScheme('kerala-gramin-bank', 'kgb-vidyanidhi')
        ].filter(Boolean),
        sources: [
          { title: 'Vidya Lakshmi Portal', url: 'https://www.vidyalakshmi.co.in', domain: 'vidyalakshmi.co.in' },
          { title: 'NABARD Rural Credit Guidelines', url: 'https://nabard.org', domain: 'nabard.org' }
        ],
        quickChips: [
          { id: 'vidya_lakshmi', label: '🏛️ Apply via Vidya Lakshmi', query: 'What is Vidya Lakshmi Portal and CSIS subsidy?' },
          { id: 'collateral_free', label: '🛡️ Collateral-Free Rules (₹7.5L)', query: 'What are the collateral free education loan rules?' },
          { id: 'bank_rates', label: '📊 Compare Other Bank Rates', query: 'Which bank offers the lowest education loan interest rate?' }
        ]
      };
    }

    // 6B-6F: General Bank Education Loans Comparison & Interest Rates
    let answer = '';
    if (activeLang === 'kn') {
      answer = `**ಪ್ರಮುಖ ಬ್ಯಾಂಕುಗಳ ಶೈಕ್ಷಣಿಕ ಸಾಲ ಮತ್ತು ಬಡ್ಡಿದರಗಳ ಹೋಲಿಕೆ (2026-27):**\n\n` +
        `• **ಸ್ಟೇಟ್ ಬ್ಯಾಂಕ್ ಆಫ್ ಇಂಡಿಯಾ (SBI):**\n` +
        `  - ಬಡ್ಡಿದರ: **8.15% - 8.55%** (ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ 0.50% ರಿಯಾಯಿತಿ)\n` +
        `  - ಮೊತ್ತ: ₹7.5 ಲಕ್ಷ (ಕೊಲ್ಯಾಟರಲ್ ಮುಕ್ತ) / ₹1.5 ಕೋಟಿಯವರೆಗೆ (ಅಡಮಾನದೊಂದಿಗೆ)\n` +
        `  - IIT/IIM/NIT ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ: ₹40 ಲಕ್ಷದವರೆಗೆ ಸಂಪೂರ್ಣ ಕೊಲ್ಯಾಟರಲ್-ಮುಕ್ತ (SBI Scholar Loan)\n\n` +
        `• **ಕೆನರಾ ಬ್ಯಾಂಕ್ (Canara Bank - CSIS Nodal Bank):**\n` +
        `  - ಬಡ್ಡಿದರ: **8.15% - 8.50%** (Canara Vidya Turan)\n` +
        `  - ₹7.5 ಲಕ್ಷದವರೆಗೆ ಕೊಲ್ಯಾಟರಲ್ ಮುಕ್ತ; ಪ್ರಮುಖ ಸಂಸ್ಥೆಗಳಿಗೆ ₹40 ಲಕ್ಷದವರೆಗೆ\n\n` +
        `• **ಪಂಜಾಬ್ ನ್ಯಾಷನಲ್ ಬ್ಯಾಂಕ್ (PNB):**\n` +
        `  - PNB ಸರಸ್ವತಿ: **8.20% - 8.60%** | PNB ಪ್ರತಿಭಾ: ₹40 ಲಕ್ಷದವರೆಗೆ\n\n` +
        `• **ಬ್ಯಾಂಕ್ ಆಫ್ ಬರೋಡಾ (BOB):**\n` +
        `  - ಬರೋಡಾ ಸ್ಕಾಲರ್: **8.10% - 8.50%** | ವಿದೇಶ ವ್ಯಾಸಂಗಕ್ಕೆ ₹1.50 ಕೋಟಿ\n\n` +
        `• **ಕರ್ನಾಟಕ ವಿಕಾಸ ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ (KVGB):**\n` +
        `  - ಗ್ರಾಮೀಣ ಹಾಗೂ ಅರೆ-ನಗರ ಪ್ರದೇಶದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ₹7.5 ಲಕ್ಷದವರೆಗೆ ಸುಲಭ ಸಾಲ\n\n` +
        `💡 **ಮರುಪಾವತಿ & ತೆರಿಗೆ ವಿನಾಯಿತಿ:** ಕೋರ್ಸ್ ಮುಗಿದ 1 ವರ್ಷದ ನಂತರ ಮರುಪಾವತಿ ಆರಂಭವಾಗುತ್ತದೆ (ಗರಿಷ್ಠ 15 ವರ್ಷ). ಪಾವತಿಸಿದ ಸಂಪೂರ್ಣ ಬಡ್ಡಿಗೆ **ಆದಾಯ ತೆರಿಗೆ ಸೆಕ್ಷನ್ 80E ಅಡಿಯಲ್ಲಿ 100% ತೆರಿಗೆ ವಿನಾಯಿತಿ** ಸಿಗುತ್ತದೆ!`;
    } else if (activeLang === 'hi') {
      answer = `**प्रमुख बैंकों की शिक्षा ऋण योजनाएँ एवं ब्याज दरें (2026-27):**\n\n` +
        `• **भारतीय स्टेट बैंक (SBI):**\n` +
        `  - ब्याज दर: **8.15% - 8.55%** (छात्राओं हेतु 0.50% की विशेष छूट)\n` +
        `  - राशि: ₹7.5 लाख (कोलैटरल-फ्री) / ₹1.5 करोड़ तक (संपत्ति बंधक के साथ)\n` +
        `  - IIT/IIM/NIT हेतु: ₹40 लाख तक बिना किसी कोलैटरल के (SBI Scholar Loan)\n\n` +
        `• **केनरा बैंक (Canara Bank - CSIS नोडल बैंक):**\n` +
        `  - ब्याज दर: **8.15%** (Canara Vidya Turan)\n` +
        `  - ₹7.5 लाख तक बिना गारंटी; प्रीमियर संस्थानों हेतु ₹40 लाख तक त्वरित स्वीकृति\n\n` +
        `• **पंजाब नेशनल बैंक (PNB):**\n` +
        `  - PNB सरस्वती: **8.20% - 8.60%** | PNB प्रतिभा: प्रीमियर संस्थानों हेतु\n\n` +
        `• **बैंक ऑफ बड़ौदा (BOB):**\n` +
        `  - बड़ौदा स्कॉलर: **8.10% - 8.50%** | विदेश अध्ययन हेतु ₹1.50 करोड़ तक\n\n` +
        `💡 **मोरेटोरियम एवं टैक्स लाभ:** कोर्स समाप्ति के 1 वर्ष बाद पुनर्भुगतान शुरू होता है (15 वर्ष तक की अवधि)। भुगतान किए गए पूरे ब्याज पर **इनकम टैक्स धारा 80E के तहत 100% टैक्स छूट** मिलती है!`;
    } else {
      answer = `**National Bank Education Loan Schemes & Interest Rates (AY 2026-27):**\n\n` +
        `• **State Bank of India (SBI):**\n` +
        `  - **SBI Student Loan:** 8.15% - 8.55% p.a. (0.50% concession for girl students). Up to ₹7.50L collateral-free / Up to ₹1.50 Cr with collateral.\n` +
        `  - **SBI Scholar Loan:** Up to ₹40.00 Lakhs 100% collateral-free for premier institutes (IIT, IIM, NIT, AIIMS, BITS).\n` +
        `  - **SBI Skill Loan:** ₹5,000 to ₹1,50,000 for ITI & Polytechnic vocational courses.\n\n` +
        `• **Canara Bank (Designated CSIS Nodal Bank):**\n` +
        `  - **Canara Vidya Turan:** 8.15% p.a. (0.50% concession for girls). Up to ₹40L collateral-free for premier campuses.\n\n` +
        `• **Punjab National Bank (PNB):**\n` +
        `  - **PNB Saraswati:** 8.20% - 8.60% p.a. with fast JanSamarth approval.\n` +
        `  - **PNB Pratibha:** Collateral-free up to ₹40L for premier institutions.\n\n` +
        `• **Bank of Baroda (BOB):**\n` +
        `  - **Baroda Scholar:** 8.10% - 8.50% p.a. for domestic and top overseas universities.\n\n` +
        `• **Regional Gramin Banks (KVGB, KGB, Aryavart):**\n` +
        `  - Doorstep service and agricultural family flexible collateral terms up to ₹7.50L.\n\n` +
        `💡 **Key Safeguards:**\n` +
        `• **Moratorium Holiday:** Course Duration + 1 Year (no principal repayment during study).\n` +
        `• **Repayment Tenure:** Up to 15 years after moratorium.\n` +
        `• **Section 80E Tax Deduction:** 100% deduction on total interest paid for 8 continuous assessment years!`;
    }

    return {
      type: 'loan_guide',
      intent: 'general_education_loans_comparison',
      confidence: 0.97,
      answer,
      matchedSchemes: [],
      matchedLoanSchemes: [
        enrichLoanScheme('sbi', 'sbi-student-loan'),
        enrichLoanScheme('sbi', 'sbi-scholar-loan'),
        enrichLoanScheme('canara', 'canara-vidya-turan'),
        enrichLoanScheme('pnb', 'pnb-saraswati'),
        enrichLoanScheme('bob', 'bob-scholar')
      ].filter(Boolean),
      sources: [
        { title: 'Vidya Lakshmi Portal (MoE/IBA)', url: 'https://www.vidyalakshmi.co.in', domain: 'vidyalakshmi.co.in' },
        { title: 'JanSamarth National Portal', url: 'https://www.jansamarth.in', domain: 'jansamarth.in' },
        { title: 'State Bank of India (SBI)', url: 'https://sbi.co.in', domain: 'sbi.co.in' },
        { title: 'Canara Bank Education Loans', url: 'https://canarabank.com', domain: 'canarabank.com' }
      ],
      quickChips: [
        { id: 'vidya_lakshmi', label: '🏛️ Apply on Vidya Lakshmi', query: 'What is Vidya Lakshmi Portal and CSIS subsidy?' },
        { id: 'collateral_free', label: '🛡️ Collateral-Free Loans (₹7.5L)', query: 'What are the collateral free education loan rules?' },
        { id: 'loan_docs', label: '📑 Loan Documents Checklist', query: 'What documents are required for an education loan?' },
        { id: 'arivu_loan', label: '🛕 Arivu 2% Loan (KMDC Karnataka)', query: 'Tell me about KMDC Arivu education loan scheme in Karnataka' }
      ]
    };
  }

  // 7. Context Memory Refinement:
  // e.g. User previously got SC scholarships and now asks: "For Karnataka only?" or "What about girls?"
  if (sessionContext.lastMatchedSchemes && sessionContext.lastMatchedSchemes.length > 0) {
    if (queryLower.includes('karnataka') || queryLower.includes('ಕರ್ನಾಟಕ')) {
      const refined = sessionContext.lastMatchedSchemes.filter(s => {
        const text = JSON.stringify(s).toLowerCase();
        return text.includes('karnataka') || (s.criteriaChecks && s.criteriaChecks.states === 'all');
      });

      if (refined.length > 0) {
        return {
          type: 'scheme_match',
          intent: 'context_refinement_state',
          confidence: 0.92,
          answer: activeLang === 'kn'
            ? `**ಹಿಂದಿನ ಫಲಿತಾಂಶದಿಂದ ಕರ್ನಾಟಕಕ್ಕೆ ಸೀಮಿತವಾದ ಯೋಜನೆಗಳು:**`
            : activeLang === 'hi'
            ? `**कर्नाटक राज्य के लिए फ़िल्टर किए गए परिणाम:**`
            : `**Refined list specifically for Karnataka (based on your previous query):**`,
          matchedSchemes: refined,
          sources: [
            { title: 'Karnataka State Scholarship Portal (SSP)', url: 'https://ssp.postmatric.karnataka.gov.in', domain: 'karnataka.gov.in' }
          ]
        };
      }
    }

    if (queryLower.includes('girl') || queryLower.includes('female') || queryLower.includes('women')) {
      const refined = sessionContext.lastMatchedSchemes.filter(s => {
        const text = (s.name + ' ' + s.shortDesc).toLowerCase();
        return text.includes('girl') || text.includes('pragati') || text.includes('women') || (s.criteriaChecks && s.criteriaChecks.categories?.includes('General'));
      });

      if (refined.length > 0) {
        return {
          type: 'scheme_match',
          intent: 'context_refinement_gender',
          confidence: 0.92,
          answer: activeLang === 'kn'
            ? `**ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ (Girls) ಅನ್ವಯವಾಗುವ ಯೋಜನೆಗಳನ್ನು ಪರಿಷ್ಕರಿಸಲಾಗಿದೆ:**`
            : activeLang === 'hi'
            ? `**छात्राओं के लिए परिष्कृत सूची:**`
            : `**Refined list prioritized for female / girl applicants:**`,
          matchedSchemes: refined,
          sources: [
            { title: 'National Scholarship Portal', url: 'https://scholarships.gov.in', domain: 'scholarships.gov.in' }
          ]
        };
      }
    }
  }

  // 8. General Semantic & Keyword RAG search over liveSchemes
  const parsedAcademic = parseQualificationQuery(query);
  const words = queryLower.split(/[\s,?.!]+/).filter(w => w.length > 2);

  const scoredSchemes = liveSchemes.map((scheme) => {
    let score = 0;
    const nameLower = scheme.name.toLowerCase();
    const hindiName = (scheme.hindiName || '').toLowerCase();
    const kannadaName = (scheme.kannadaName || '').toLowerCase();
    const descLower = (scheme.shortDesc + ' ' + (scheme.overview || '')).toLowerCase();
    const catLower = (scheme.category || '').toLowerCase();
    const ministryLower = (scheme.ministry || '').toLowerCase();

    // Check parsed qualification match
    if (parsedAcademic.isAcademicQuery && scheme.category === 'scholarships') {
      score += 15;
    }

    // Direct phrase matching
    if (nameLower.includes(queryLower)) score += 50;
    if (hindiName.includes(queryLower)) score += 50;
    if (kannadaName.includes(queryLower)) score += 50;

    // Word tokens matching
    for (const w of words) {
      if (['the', 'for', 'and', 'what', 'which', 'how', 'are', 'you', 'can', 'with'].includes(w)) continue;
      if (nameLower.includes(w)) score += 10;
      if (hindiName.includes(w)) score += 10;
      if (kannadaName.includes(w)) score += 10;
      if (descLower.includes(w)) score += 4;
      if (catLower.includes(w)) score += 6;
      if (ministryLower.includes(w)) score += 5;
      if (scheme.criteriaChecks?.categories?.some(c => c.toLowerCase() === w)) score += 8;
      const schemeStatesList = Array.isArray(scheme.criteriaChecks?.states)
        ? scheme.criteriaChecks.states
        : (typeof scheme.criteriaChecks?.states === 'string' ? [scheme.criteriaChecks.states] : []);
      if (schemeStatesList.some(st => st.toLowerCase().includes(w))) score += 12;
    }

    return { scheme, score };
  })
  .filter(item => item.score > 0)
  .sort((a, b) => b.score - a.score);

  // If high confidence match found
  if (scoredSchemes.length > 0 && scoredSchemes[0].score >= 12) {
    const topSchemes = scoredSchemes.slice(0, 4).map(item => item.scheme);
    
    let answer = '';
    if (activeLang === 'kn') {
      answer = `ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಅಧಿಕೃತ ಯೋಜನೆಗಳು:\n\n` +
        topSchemes.map(s => `• **${s.name}**\n  ಲಾಭ: ${s.maxBenefit}\n  ಗಡುವು: ${s.deadline}`).join('\n\n');
    } else if (activeLang === 'hi') {
      answer = `आपकी खोज के अनुसार सत्यापित सरकारी योजनाएँ:\n\n` +
        topSchemes.map(s => `• **${s.name}**\n  लाभ: ${s.maxBenefit}\n  अंतिम तिथि: ${s.deadline}`).join('\n\n');
    } else {
      answer = `Here are the matching verified schemes found in national portals:\n\n` +
        topSchemes.map(s => `• **${s.name}**\n  Benefit: ${s.maxBenefit}\n  Deadline: ${s.deadline}`).join('\n\n');
    }

    return {
      type: 'scheme_match',
      intent: 'scheme_search',
      confidence: Math.min(0.9, scoredSchemes[0].score / 50),
      answer,
      matchedSchemes: topSchemes,
      sources: topSchemes.map(s => ({
        title: s.portalName || s.name,
        url: s.officialUrl || 'https://scholarships.gov.in',
        domain: (s.officialUrl || '').replace(/https?:\/\//, '').split('/')[0]
      })).slice(0, 3)
    };
  }

  // 9. Fallback & Handover for Edge Cases / Low Confidence
  // Log unanswered query for analytics
  logUnansweredQuery(query, activeLang);

  let fallbackAnswer = '';
  if (activeLang === 'kn') {
    fallbackAnswer = `ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆಗಳಲ್ಲಿ **"${query}"** ಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ನೇರ ಹೊಂದಾಣಿಕೆ ಕಂಡುಬಂದಿಲ್ಲ.\n\n` +
      `ನಿಖರವಾದ ಸ್ಕಾಲರ್‌ಶಿಪ್ ಹುಡುಕಲು ನೀವು ಹೀಗೆ ಮಾಡಬಹುದು:\n` +
      `1. ನಿಮ್ಮ **ಕೋರ್ಸ್, ರಾಜ್ಯ ಮತ್ತು ಜಾತಿ ವರ್ಗವನ್ನು** ತಿಳಿಸಿ (ಉದಾ: *"1st year BSc in Karnataka OBC"*).\n` +
      `2. ನಮ್ಮ **5-ಪ್ರಶ್ನೆಗಳ ಮಾರ್ಗದರ್ಶಿ ಅರ್ಹತಾ ಪರೀಕ್ಷೆಯನ್ನು (Quiz)** ಪ್ರಯತ್ನಿಸಿ.\n` +
      `3. ನಮ್ಮ ಇಮೇಲ್ ಅಥವಾ ರಾಷ್ಟ್ರೀಯ ಸಹಾಯವಾಣಿಗೆ ಸಂಪರ್ಕಿಸಿ ನೇರ ಮಾನವ ಅಧಿಕಾರಿಯ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.`;
  } else if (activeLang === 'hi') {
    fallbackAnswer = `सत्यापित योजनाओं में **"${query}"** के लिए कोई सीधा परिणाम नहीं मिला।\n\n` +
      `सटीक छात्रवृत्ति खोजने के लिए आप निम्न कर सकते हैं:\n` +
      `1. अपना **कोर्स, राज्य और श्रेणी** साझा करें (जैसे: *"1st year BSc in Karnataka OBC"*).\n` +
      `2. हमारा **5-प्रश्नों वाला पात्रता क्विज़ (Quiz)** आज़माएँ।\n` +
      `3. या सीधे हमारे ईमेल हेल्पडेस्क व राष्ट्रीय हेल्पलाइन से जुड़कर सहायता प्राप्त करें।`;
  } else {
    fallbackAnswer = `I couldn't find a direct verified match for **"${query}"**.\n\n` +
      `Here is how to get the exact financial aid you need:\n` +
      `1. Specify your **course, state, and category** (e.g. *"1st year BSc in Karnataka OBC"*).\n` +
      `2. Click **Start 5-Question Quiz** below to filter all 35+ verified programs automatically.\n` +
      `3. Connect with our student counselor desk via Email or National Helplines.`;
  }

  return {
    type: 'fallback',
    intent: 'edge_case_handover',
    confidence: 0.25,
    answer: fallbackAnswer,
    isFallback: true,
    matchedSchemes: [], // Do NOT dump unrelated schemes when not found!
    quickChips: [
      { id: 'quiz', label: '🎯 Start Eligibility Quiz (5 Questions)', action: 'start_quiz' },
      { id: 'karnataka', label: '🏛️ Karnataka SSP Post-Matric', query: 'Am I eligible for post-matric SC scholarship in Karnataka?' },
      { id: 'esc_mail', label: '📧 Email Counselor Desk', action: 'email' },
      { id: 'docs', label: '📑 NSP Documents Checklist', query: 'What documents are needed for NSP pre-matric scholarship?' }
    ],
    sources: [
      { title: 'National Scholarship Portal (NSP)', url: 'https://scholarships.gov.in', domain: 'scholarships.gov.in' },
      { title: 'myScheme Central Platform', url: 'https://myscheme.gov.in', domain: 'myscheme.gov.in' },
      { title: 'Karnataka State Scholarship Portal (SSP)', url: 'https://ssp.postmatric.karnataka.gov.in', domain: 'karnataka.gov.in' }
    ]
  };
}

/**
 * Safe LocalStorage helpers (works seamlessly in browser, SSR, or Node test environments)
 */
function safeGetItem(key) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch (err) {
    console.warn('Storage read warning:', err);
  }
  return null;
}

function safeSetItem(key, value) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch (err) {
    console.warn('Storage write warning:', err);
  }
}

function safeRemoveItem(key) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  } catch (err) {
    console.warn('Storage remove warning:', err);
  }
}

/**
 * Analytics Tracking Helpers
 */
export function getChatAnalytics() {
  try {
    const raw = safeGetItem(ANALYTICS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed reading analytics:', err);
  }

  return {
    totalQueries: 0,
    matchedQueries: 0,
    escalatedQueries: 0,
    helpfulVotes: 0,
    unhelpfulVotes: 0,
    topTopics: {},
    recentQuestions: []
  };
}

export function logChatQuery(query, intent, wasMatched, language) {
  try {
    const stats = getChatAnalytics();
    stats.totalQueries += 1;
    if (wasMatched) stats.matchedQueries += 1;
    else stats.escalatedQueries += 1;

    // Track topic
    const topicKey = intent || 'general';
    stats.topTopics[topicKey] = (stats.topTopics[topicKey] || 0) + 1;

    // Recent question log (last 50)
    stats.recentQuestions.unshift({
      timestamp: new Date().toISOString(),
      query: query.slice(0, 120),
      intent,
      language,
      wasMatched
    });
    if (stats.recentQuestions.length > 50) {
      stats.recentQuestions = stats.recentQuestions.slice(0, 50);
    }

    safeSetItem(ANALYTICS_STORAGE_KEY, JSON.stringify(stats));
  } catch (err) {
    console.warn('Analytics log error:', err);
  }
}

export function logFeedback(isHelpful, _query) {
  try {
    const stats = getChatAnalytics();
    if (isHelpful) stats.helpfulVotes += 1;
    else stats.unhelpfulVotes += 1;
    safeSetItem(ANALYTICS_STORAGE_KEY, JSON.stringify(stats));
  } catch (err) {
    console.warn('Feedback log error:', err);
  }
}

export function logUnansweredQuery(query, language) {
  try {
    const raw = safeGetItem(UNANSWERED_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.unshift({
      id: 'uq_' + Date.now(),
      query,
      language,
      timestamp: new Date().toISOString(),
      status: 'pending_review'
    });
    safeSetItem(UNANSWERED_STORAGE_KEY, JSON.stringify(list.slice(0, 50)));
  } catch (err) {
    console.warn('Unanswered log error:', err);
  }
}

export function getUnansweredQueries() {
  try {
    const raw = safeGetItem(UNANSWERED_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearUnansweredQueries() {
  safeRemoveItem(UNANSWERED_STORAGE_KEY);
}

export function registerSchemeReminder(contactInfo, schemeName, type = 'email') {
  try {
    const raw = safeGetItem(REMINDERS_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.unshift({
      id: 'rem_' + Date.now(),
      contact: contactInfo,
      schemeName,
      type, // 'email' | 'sms'
      createdAt: new Date().toISOString()
    });
    safeSetItem(REMINDERS_STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch (err) {
    console.warn('Reminder error:', err);
    return false;
  }
}

export function getRegisteredReminders() {
  try {
    const raw = safeGetItem(REMINDERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
