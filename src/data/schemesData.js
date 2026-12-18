// Comprehensive authentic dataset of Indian Government Schemes & Scholarships
// Sources: National Scholarship Portal (scholarships.gov.in), myScheme (myscheme.gov.in), DBT Bharat (dbtbharat.gov.in)

import { SCHOLARSHIPS_SCHEMES } from './schemes/scholarships.js';
import { AGRICULTURE_SCHEMES } from './schemes/agriculture.js';
import { HEALTH_SCHEMES } from './schemes/health.js';
import { WOMEN_CHILD_SCHEMES } from './schemes/womenChild.js';
import { BUSINESS_SCHEMES } from './schemes/business.js';
import { HOUSING_SCHEMES } from './schemes/housing.js';
import { SOCIAL_SECURITY_SCHEMES } from './schemes/socialSecurity.js';

export const CATEGORIES = [
  { id: 'all', label: 'All Schemes', icon: 'Grid' },
  { id: 'scholarships', label: 'Scholarships & Education', icon: 'GraduationCap' },
  { id: 'agriculture', label: 'Agriculture & Farmers', icon: 'Sprout' },
  { id: 'health', label: 'Health & Wellness', icon: 'HeartPulse' },
  { id: 'business', label: 'Business & Entrepreneurship', icon: 'Briefcase' },
  { id: 'housing', label: 'Housing & Clean Energy', icon: 'Home' },
  { id: 'women_child', label: 'Women & Child Welfare', icon: 'Users' },
  { id: 'social_security', label: 'Social Security & Pension', icon: 'ShieldCheck' },
  { id: 'banks', label: 'Banks & Nearest Loans', icon: 'Landmark' },
];

export const PERSONAS = [
  { id: 'all', label: 'All Citizens', icon: 'Users' },
  { id: 'student', label: 'Students & Scholars', icon: 'GraduationCap' },
  { id: 'farmer', label: 'Farmers & Kisan', icon: 'Sprout' },
  { id: 'women', label: 'Women & Girls', icon: 'Sparkles' },
  { id: 'youth', label: 'Youth & Job Seekers', icon: 'Zap' },
  { id: 'senior', label: 'Senior Citizens', icon: 'UserCheck' },
  { id: 'divyangjan', label: 'Divyangjan (PWD)', icon: 'Accessibility' },
  { id: 'artisan', label: 'Artisans & MSME', icon: 'Hammer' },
];

// Religion Classification
// Note: Hinduism is the national majority; Maratha is a community/caste identity (OBC/General), not a religion.
// The six nationally notified religious-minority communities under Section 2(c) of NCM Act 1992 are:
// Muslim, Christian, Sikh, Buddhist, Jain, and Parsi/Zoroastrian.
export const RELIGIONS_LIST = [
  { id: 'hinduism', label: 'Hinduism', isNotifiedMinority: false, badge: 'National Majority', note: 'General / OBC / SC / ST' },
  { id: 'islam', label: 'Islam (Muslim)', isNotifiedMinority: true, badge: 'Notified Minority', note: 'Central & State Minority Schemes + Karnataka 2B' },
  { id: 'christianity', label: 'Christianity', isNotifiedMinority: true, badge: 'Notified Minority', note: 'Central & State Minority Schemes' },
  { id: 'sikhism', label: 'Sikhism', isNotifiedMinority: true, badge: 'Notified Minority', note: 'Central & State Minority Schemes' },
  { id: 'buddhism', label: 'Buddhism', isNotifiedMinority: true, badge: 'Notified Minority', note: 'Central & State Minority Schemes' },
  { id: 'jainism', label: 'Jainism', isNotifiedMinority: true, badge: 'Notified Minority', note: 'Central & State Minority Schemes' },
  { id: 'zoroastrianism', label: 'Zoroastrianism (Parsi)', isNotifiedMinority: true, badge: 'Notified Minority', note: 'Central & State Minority Schemes' },
  { id: 'other', label: 'Other Religions / Faiths', isNotifiedMinority: false, badge: 'Other', note: 'Applicable for General / Merit / Income Schemes' }
];

// Government Eligibility & Reservation Hierarchy
export const GOVERNMENT_ELIGIBILITY_CATEGORIES = [
  { id: 'religion_minority', label: 'Religion / Notified Minority', description: 'Muslim, Christian, Sikh, Buddhist, Jain, Parsi' },
  { id: 'sc', label: 'SC (Scheduled Castes)', description: 'Full fee waivers & top-class scholarships' },
  { id: 'st', label: 'ST (Scheduled Tribes)', description: 'Full fee waivers, tribal fellowships & maintenance' },
  { id: 'obc', label: 'OBC (Other Backward Classes)', description: 'Non-creamy layer, Central list' },
  { id: 'karnataka_subquotas', label: 'Karnataka State Quotas (Cat-1, 2A, 2B, 3A, 3B)', description: '2B specifically for Muslims in Karnataka SSP' },
  { id: 'ews', label: 'EWS (Economically Weaker Section)', description: 'General category family income under ₹8 Lakh' },
  { id: 'pwd', label: 'PwD / Divyangjan (Disability 40%+)', description: 'Saksham, ADIP, reservation & escort allowance' },
  { id: 'merit', label: 'Merit / Academic Excellence', description: 'INSPIRE, PMRF, Central Sector CSSS' },
  { id: 'income', label: 'Income / Means / BPL', description: 'Income-capped tuition waivers & DBT grants' },
  { id: 'women_girl', label: 'Girl Student / Single Girl Child / Women', description: 'Pragati, Begum Hazrat Mahal, SSY, Subhadra' },
  { id: 'defense', label: 'Wards of Armed Forces / CAPFs / Police', description: 'PM Scholarship WARB/DESW, AICTE quota' },
  { id: 'general', label: 'General / Open Category', description: 'Merit-based, institution, and open national schemes' }
];

export const STATES_LIST = [
  'All India (Central)',
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Delhi (UT)',
  'Gujarat',
  'Haryana',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal',
  'North Eastern States (NER)'
];

export const SCHEMES_DATA = [
  ...SCHOLARSHIPS_SCHEMES,
  ...AGRICULTURE_SCHEMES,
  ...HEALTH_SCHEMES,
  ...WOMEN_CHILD_SCHEMES,
  ...BUSINESS_SCHEMES,
  ...HOUSING_SCHEMES,
  ...SOCIAL_SECURITY_SCHEMES
];

// Document list for the Document Readiness Checker tool
export const ESSENTIAL_DOCUMENTS = [
  {
    id: 'aadhaar',
    name: 'Aadhaar Card with Active Mobile Link',
    hindiName: 'आधार कार्ड (सक्रिय मोबाइल नंबर से लिंक)',
    kannadaName: 'ಆಧಾರ್ ಕಾರ್ಡ್ (ಸಕ್ರಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಲಿಂಕ್ ಆಗಿರುವ)',
    importance: 'Mandatory for 100% Schemes',
    description: 'Needed for instant OTP verification, One-Time Registration (OTR), and e-KYC authentication.',
    howToGet: 'Visit nearest Aadhaar Seva Kendra or update online on myaadhaar.uidai.gov.in.',
    digiLockerAvailable: true,
    weight: 25
  },
  {
    id: 'npci_bank',
    name: 'Bank Account Seeded with Aadhaar (NPCI / DBT Mapped)',
    hindiName: 'एनपीसीआई मैप्ड बैंक खाता (डीबीटी सक्षम)',
    kannadaName: 'ಎನ್‌ಪಿಸಿಐ ಮ್ಯಾಪ್ ಮಾಡಿದ ಬ್ಯಾಂಕ್ ಖಾತೆ (ಡಿಬಿಟಿ ಸಕ್ರಿಯ)',
    importance: 'Mandatory for DBT Money Transfer',
    description: 'Aadhaar Linking is NOT the same as NPCI Seeding! Direct funds bounce if NPCI Aadhaar bridge is not enabled.',
    howToGet: 'Submit Aadhaar Seeding Mandate form to your bank branch or enable in your mobile banking app.',
    digiLockerAvailable: false,
    weight: 25
  },
  {
    id: 'income_cert',
    name: 'Valid Income Certificate (Current Financial Year)',
    hindiName: 'आय प्रमाण पत्र (सक्षम अधिकारी द्वारा निर्गत)',
    kannadaName: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (ಸಕ್ಷಮ ಪ್ರಾಧಿಕಾರದಿಂದ ನೀಡಲ್ಪಟ್ಟ)',
    importance: 'Essential for Fee Waivers & Scholarships',
    description: 'Issued by Tehsildar, Sub-Divisional Magistrate (SDM), or Revenue Officer. Usually valid for 1 or 3 years.',
    howToGet: 'Apply through your State e-District portal or nearest CSC / Tehsil office.',
    digiLockerAvailable: true,
    weight: 15
  },
  {
    id: 'caste_cert',
    name: 'Caste / Community Certificate (Digital Barcoded)',
    hindiName: 'जाति प्रमाण पत्र (डिजिटल बारकोड युक्त)',
    kannadaName: 'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (ಡಿಜಿಟಲ್ ಬಾರ್‌ಕೋಡ್ ಸಹಿತ)',
    importance: 'Required for SC / ST / OBC / EWS benefits',
    description: 'Digital certificate with application number and verification bar code.',
    howToGet: 'Apply via State e-District portal. Can be fetched directly into DigiLocker.',
    digiLockerAvailable: true,
    weight: 15
  },
  {
    id: 'domicile_cert',
    name: 'Domicile / Residence Certificate',
    hindiName: 'मूल निवास प्रमाण पत्र',
    kannadaName: 'ವಾಸಸ್ಥಳ / ಮೂಲ ನಿವಾಸ ಪ್ರಮಾಣಪತ್ರ',
    importance: 'Required for State Schemes & University Quotas',
    description: 'Proves permanent residency in your state or union territory.',
    howToGet: 'Apply on state revenue portal or local Revenue Inspector / Patwari office.',
    digiLockerAvailable: true,
    weight: 10
  },
  {
    id: 'academic_records',
    name: 'Previous Academic Marksheets & Bonafide Certificate',
    hindiName: 'अंकपत्र एवं संस्था का बोनाफाइड प्रमाण पत्र',
    kannadaName: 'ಅಂಕಪಟ್ಟಿಗಳು ಮತ್ತು ಸಂಸ್ಥೆಯ ಬೋನಫೈಡ್ ಪ್ರಮಾಣಪತ್ರ',
    importance: 'Required for all NSP & AICTE Scholarships',
    description: 'Class 10/12 marksheets, fee receipt of current academic year, and principal-signed bonafide.',
    howToGet: 'Fetch digital marksheet from DigiLocker CBSE/State Board; collect bonafide from your college/school.',
    digiLockerAvailable: true,
    weight: 10
  }
];

// Essential National Helplines
export const NATIONAL_HELPLINES = [
  { service: 'National Scholarship Portal (NSP)', number: '0120-6619540', hours: '24x7 Helpdesk' },
  { service: 'Ayushman Bharat PM-JAY', number: '14555', hours: 'Toll-free 24 Hours' },
  { service: 'PM-KISAN Helpline', number: '155261 / 011-24300606', hours: 'Toll-free Mon-Sat' },
  { service: 'Cyber Financial Fraud Helpline', number: '1930', hours: 'Immediate National Assistance' },
  { service: 'Women Helpline (All India)', number: '1091 / 181', hours: '24x7 Dedicated Support' },
  { service: 'Kisan Call Centre (Agriculture)', number: '1800-180-1551', hours: '6:00 AM to 10:00 PM' }
];
