// Comprehensive authentic dataset of Indian Government Schemes & Scholarships
// Sources: National Scholarship Portal (scholarships.gov.in), myScheme (myscheme.gov.in), DBT Bharat (dbtbharat.gov.in)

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
  {
    id: 'post-matric-sc-st-obc',
    name: 'Post Matric Scholarship for SC/ST/OBC Students',
    hindiName: 'अनुसूचित जाति/जनजाति/अन्य पिछड़ा वर्ग हेतु पोस्ट-मैट्रिक छात्रवृत्ति',
    kannadaName: 'ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡ/ಹಿಂದುಳಿದ ವರ್ಗಗಳ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    category: 'scholarships',
    ministry: 'Ministry of Social Justice and Empowerment / Tribal Affairs',
    level: 'Centrally Sponsored',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: 'Up to ₹13,500/year + Full Tuition Reimbursement',
    amountValue: 13500,
    applicationStatus: 'Open for 2026-27',
    deadline: '31 October 2026',
    portalName: 'National Scholarship Portal (NSP)',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: 'Financial support for post-secondary and higher education including full compulsory non-refundable fees reimbursement and maintenance allowance.',
    overview: 'The Post Matric Scholarship Scheme provides financial assistance to students belonging to Scheduled Castes, Scheduled Tribes, and Other Backward Classes studying at post-matriculation or post-secondary stage to enable them to complete their education.',
    eligibilityCriteria: [
      'Must belong to SC, ST, OBC, or EBC category.',
      'Must have passed Class 10 (Matriculation) from a recognized Board.',
      'Enrolled in recognized Post-Secondary course (Diploma, Degree, Masters, Professional).',
      'Annual family income must not exceed ₹2,50,000 from all sources.',
      'Must have a valid Aadhaar number and bank account seeded with Aadhaar (NPCI mapped).'
    ],
    // Structured eligibility checks for the wizard
    criteriaChecks: {
      personas: ['student'],
      categories: ['SC', 'ST', 'OBC', 'EBC'],
      maxIncome: 250000,
      minEducation: 'Class 10 Pass / College',
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card (Linked with active Mobile for OTR)',
      'Previous Academic Marksheets (Class 10/12/Last Exam)',
      'Valid Caste/Community Certificate issued by competent authority',
      'Income Certificate (Issued by Tehsildar/SDO, valid for current FY)',
      'Fee Receipt of Current Academic Year',
      'Bonafide Student Certificate signed by College Principal',
      'Aadhaar-seeded Bank Passbook / Mandate'
    ],
    stepsToApply: [
      'Register on National Scholarship Portal (NSP) via One-Time Registration (OTR) with Aadhaar Face RD verification.',
      'Login using your OTR number and fill in academic & personal details.',
      'Upload digital copies of Income, Caste, and Bonafide Certificates.',
      'Submit the application and download the submitted PDF form.',
      'Submit the hard copy along with attached documents to your Institute verification officer (INO).',
      'Track status online as it is verified by Institute (L1), District Nodal Officer (L2), and State Nodal Officer (L3).'
    ],
    faqs: [
      {
        q: 'Can I apply for this scholarship if I am already receiving another private scholarship?',
        a: 'No, a student can avail only one government-funded post-matric scholarship at a time for the same academic course.'
      },
      {
        q: 'How will I receive the scholarship amount?',
        a: 'The maintenance allowance and fee reimbursement will be transferred directly to your bank account through Direct Benefit Transfer (DBT) via Aadhaar Payment Bridge.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'pm-yasasvi-scholarship',
    name: 'PM-YASASVI Scholarship Scheme',
    hindiName: 'पीएम-यशस्वी छात्रवृत्ति योजना',
    kannadaName: 'ಪಿಎಂ-ಯಶಸ್ವಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ',
    category: 'scholarships',
    ministry: 'Ministry of Social Justice and Empowerment',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹75,000/yr (Class 9-10) & ₹1,25,000/yr (Class 11-12)',
    amountValue: 125000,
    applicationStatus: 'Open for 2026-27',
    deadline: '15 November 2026',
    portalName: 'National Scholarship Portal & NTA',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: 'Top-class school education scholarship for meritorious OBC, EBC, and DNT students studying in Top Class Schools across India.',
    overview: 'Young Achievers Scholarship Award Scheme for Vibrant India (PM-YASASVI) provides prestigious scholarships covering school tuition, hostel fees, books, and computer equipment for OBC, Economically Backward Class (EBC), and De-notified Tribes (DNT) students.',
    eligibilityCriteria: [
      'Belongs to Other Backward Classes (OBC), Economically Backward Classes (EBC), or De-notified, Nomadic Tribes (DNT).',
      'Studying in Class 9 or Class 11 in recognized Top-Class Schools empanelled by MoSJE.',
      'Annual parental income from all sources must not exceed ₹2,50,000 per annum.',
      'Must have scored at least 60% marks in previous standard.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['OBC', 'EBC', 'DNT'],
      maxIncome: 250000,
      minEducation: 'School (Class 9-12)',
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card of the Student',
      'Caste Certificate / DNT community certificate',
      'Income Certificate (Issued by revenue authority)',
      'Previous Class Report Card / Marksheet',
      'School Identity Card or Bonafide Letter from Head of School',
      'Bank Account details in student name'
    ],
    stepsToApply: [
      'Verify that your school is on the list of Empanelled Top-Class Schools on NSP.',
      'Complete One Time Registration (OTR) on scholarships.gov.in.',
      'Apply under the PM-YASASVI Scheme link.',
      'Enter marks of Class 8 or Class 10 and parent income details.',
      'Submit the application and provide acknowledgment to the school principal for online nodal verification.'
    ],
    faqs: [
      {
        q: 'Is there an entrance examination for PM YASASVI?',
        a: 'Selection is prepared on merit basis based on marks scored in Class 8 or Class 10 followed by NSP portal verification.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'pragati-scholarship-girls',
    name: 'AICTE Pragati Scholarship for Girl Students',
    hindiName: 'एआईसीटीई प्रगति छात्रवृत्ति (बालिकाओं हेतु)',
    kannadaName: 'ಎಐಸಿಟಿಇ ಪ್ರಗತಿ ಬಾಲಕಿಯರ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    category: 'scholarships',
    ministry: 'Ministry of Education / AICTE',
    level: 'Central Sector Scheme',
    targetAudience: ['student', 'women'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹50,000 per year for entire course duration',
    amountValue: 50000,
    applicationStatus: 'Open for 2026-27',
    deadline: '31 December 2026',
    portalName: 'National Scholarship Portal',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: '₹50,000 per annum scholarship for meritorious girl students admitted to first-year degree/diploma technical courses in AICTE approved institutions.',
    overview: 'Pragati is an initiative by AICTE to empower young women with technical education. It covers college fees, purchase of computers, stationery, books, and software equipment for 10,000 girl students every year across India.',
    eligibilityCriteria: [
      'Must be a female student admitted to 1st year Degree or Diploma in an AICTE approved college, or 2nd year through lateral entry.',
      'Maximum two girl children per family are eligible.',
      'Family income must not exceed ₹8,00,000 per annum.',
      'Must be admitted through centralized admission process.'
    ],
    criteriaChecks: {
      personas: ['student', 'women'],
      categories: ['All', 'General', 'OBC', 'SC', 'ST', 'EWS'],
      gender: 'female',
      maxIncome: 800000,
      minEducation: 'Technical Degree / Diploma',
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card',
      'Class 10 & 12 / ITI Marksheet',
      'Admission Allotment Letter from Centralized Admission Process',
      'Tuition Fee Receipt for current year',
      'Income Certificate (Issued by Tehsildar / competent authority under ₹8 Lakh)',
      'Family declaration certificate (stating not more than 2 girl children)',
      'Bank Account Passbook with Aadhaar linkage'
    ],
    stepsToApply: [
      'Visit National Scholarship Portal (scholarships.gov.in) and complete OTR.',
      'Select AICTE Pragati Scholarship Scheme (Degree or Diploma).',
      'Enter course admission details, entrance exam rank, and college roll number.',
      'Upload necessary documents and submit application.',
      'The Head of the AICTE Institute will verify the application online.'
    ],
    faqs: [
      {
        q: 'Can second-year lateral entry students apply?',
        a: 'Yes, lateral entry students admitted directly into 2nd year of Degree/Diploma are eligible.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'pm-research-fellowship',
    name: 'Prime Minister Research Fellowship (PMRF)',
    hindiName: 'प्रधानमंत्री शोध अध्येता योजना (PMRF)',
    kannadaName: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಸಂಶೋಧನಾ ಫೆಲೋಶಿಪ್ (PMRF)',
    category: 'scholarships',
    ministry: 'Ministry of Education',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Direct Fellowship Stipend',
    maxBenefit: '₹70,000 - ₹80,000/month + ₹2,00,000/year Research Contingency',
    amountValue: 960000,
    applicationStatus: 'Open for Cycle 14',
    deadline: '30 November 2026',
    portalName: 'PMRF Official Portal',
    officialUrl: 'https://pmrf.in',
    shortDesc: 'Prestigious fellowship for doctoral (Ph.D.) research in IITs, IISc, IISERs, and central universities with stipends up to ₹80,000/mo.',
    overview: 'The Prime Minister’s Research Fellowship (PMRF) scheme is designed for improving the quality of research in higher educational institutions in India. Selected fellows receive generous financial support and research contingency grants for cutting-edge science and technology projects.',
    eligibilityCriteria: [
      'Completed or in final year of B.Tech/Integrated M.Tech/M.Sc with minimum 8.0 CGPA / CPI from top tier institutes.',
      'Or qualified GATE with minimum score in relevant engineering/science discipline.',
      'Admitted or shortlisted into Ph.D. program in PMRF granting institutions (IITs, IISc, NITs, Central Universities).'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['All'],
      maxIncome: null,
      minEducation: 'Postgraduate / PhD / B.Tech',
      states: 'all'
    },
    documentsRequired: [
      'Official Transcript & Degree Certificates',
      'Detailed Ph.D. Research Proposal (Abstract & Methodology)',
      'Valid GATE / NET scorecard or Institute CGPA certificate',
      'Letters of Recommendation (Minimum two from professors)',
      'Institutional Admission Verification'
    ],
    stepsToApply: [
      'Get nominated through your host IIT/IISc/NIT Ph.D. department.',
      'Upload research proposal and recommendation letters on pmrf.in portal.',
      'Undergo national nodal evaluation and interview rounds.'
    ],
    faqs: [
      {
        q: 'What is the monthly stipend breakdown?',
        a: '₹70,000/month for the 1st and 2nd years, ₹75,000/month for the 3rd year, and ₹80,000/month for 4th and 5th years, plus ₹2 Lakhs annual contingency grant.'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'pm-kisan-samman-nidhi',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    hindiName: 'प्रधानमंत्री किसान सम्मान निधि योजना',
    kannadaName: 'ಪಿಎಂ-ಕಿಸಾನ್ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ)',
    category: 'agriculture',
    ministry: 'Ministry of Agriculture and Farmers Welfare',
    level: 'Central Sector Scheme',
    targetAudience: ['farmer'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹6,000 per year in 3 equal installments of ₹2,000',
    amountValue: 6000,
    applicationStatus: 'Year-round Continuous',
    deadline: 'Continuous (Next Installment Dec 2026)',
    portalName: 'PM-Kisan Official Portal',
    officialUrl: 'https://pmkisan.gov.in',
    shortDesc: '₹6,000 annual direct cash support in three equal ₹2,000 installments deposited directly into bank accounts of landholding farmer families.',
    overview: 'PM-KISAN provides income support to all landholding eligible farmer families across the country to enable them to take care of agricultural expenses as well as domestic needs. The amount is transferred 100% via DBT with zero intermediaries.',
    eligibilityCriteria: [
      'Small and marginal farmer families having cultivable landholding in their name.',
      'Land records (Khasra/Khatauni/7-12) must be in the applicant’s name.',
      'Must have Aadhaar number linked and active e-KYC completed.',
      'Bank account must be NPCI Aadhaar seeded.',
      'Exclusions: Institutional landholders, serving/retired government officers, income tax payers, doctors, engineers, lawyers, constitutional post holders.'
    ],
    criteriaChecks: {
      personas: ['farmer'],
      categories: ['All'],
      maxIncome: null,
      occupation: 'farmer',
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card (Mandatory for biometric/OTP e-KYC)',
      'Land Ownership Documents (RoR / Khasra / Khatauni / Jamabandi)',
      'Aadhaar-seeded Active Bank Account Details',
      'Mobile Number linked to Aadhaar'
    ],
    stepsToApply: [
      'Visit the PM-KISAN portal (pmkisan.gov.in) and click "New Farmer Registration".',
      'Enter your Aadhaar Number and select your State/District/Block/Village.',
      'Enter land details (Survey/Khata number, area in hectares) as per your revenue record.',
      'Submit the form; local Revenue Inspector / Patwari will verify land details.',
      'Complete mandatory Aadhaar OTP e-KYC on the portal or via PM-KISAN mobile app with Face Authentication.'
    ],
    faqs: [
      {
        q: 'Why did my PM-KISAN installment stop or fail?',
        a: 'The most common reasons are: 1) e-KYC pending, 2) Bank account not seeded with NPCI Aadhaar bridge, or 3) Land records not verified by state revenue dept.'
      },
      {
        q: 'Can tenant farmers apply?',
        a: 'PM-KISAN currently requires cultivable land ownership in the name of the farmer family.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'pm-fasal-bima-yojana',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    hindiName: 'प्रधानमंत्री फसल बीमा योजना',
    kannadaName: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (ಬೆಳೆ ವಿಮೆ)',
    category: 'agriculture',
    ministry: 'Ministry of Agriculture and Farmers Welfare',
    level: 'Centrally Sponsored',
    targetAudience: ['farmer'],
    benefitType: 'Crop Insurance & Disaster Compensation',
    maxBenefit: 'Full Claim against Non-Preventable Natural Calamities',
    amountValue: 150000,
    applicationStatus: 'Open for Rabi Season 2026',
    deadline: '31 December 2026 (Rabi)',
    portalName: 'PMFBY National Portal',
    officialUrl: 'https://pmfby.gov.in',
    shortDesc: 'Comprehensive crop insurance covering failure from sowing to post-harvest at ultra-low farmer premium (1.5% Rabi, 2% Kharif).',
    overview: 'PMFBY provides comprehensive insurance coverage against crop loss caused by drought, flood, pests, hailstorms, unseasonal rains, and post-harvest losses. Farmers pay a nominal premium, with the remainder subsidized by Central and State Governments.',
    eligibilityCriteria: [
      'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas.',
      'Both loanee farmers (with KCC loans) and non-loanee farmers are eligible.',
      'Must enroll before the cut-off date of sowing season.'
    ],
    criteriaChecks: {
      personas: ['farmer'],
      categories: ['All'],
      maxIncome: null,
      occupation: 'farmer',
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card',
      'Land Records (RoR / Land Possession Certificate / Sowing Certificate)',
      'Tenant agreement / declaration (for sharecroppers)',
      'Bank Account Passbook details',
      'Crop Sowing Certificate issued by Patwari/Village officer'
    ],
    stepsToApply: [
      'Non-loanee farmers can visit pmfby.gov.in or nearest CSC / Bank branch.',
      'Select season (Kharif/Rabi), State, District, and Notified Crop.',
      'Enter land survey numbers and area sown.',
      'Pay the nominal farmer share of premium (1.5% for foodgrains/oilseeds, 5% for commercial/horticultural crops).',
      'Receive instant insurance policy receipt with unique Application ID.'
    ],
    faqs: [
      {
        q: 'How do I claim insurance if my crop gets flooded or damaged by hail?',
        a: 'Report the loss within 72 hours via the Crop Insurance Mobile App or call toll-free helpline 14447 for localized calamity assessment.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'kisan-credit-card',
    name: 'Kisan Credit Card (KCC) Scheme',
    hindiName: 'किसान क्रेडिट कार्ड योजना',
    kannadaName: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (ಕೆಸಿಸಿ) ಯೋಜನೆ',
    category: 'agriculture',
    ministry: 'Ministry of Agriculture / RBI / NABARD',
    level: 'Central Scheme',
    targetAudience: ['farmer'],
    benefitType: 'Concessional Agricultural Credit',
    maxBenefit: 'Up to ₹3,00,000 Loan at effective 4% interest rate',
    amountValue: 300000,
    applicationStatus: 'Continuous Year-round',
    deadline: 'Always Open',
    portalName: 'JanSamarth Portal & Banks',
    officialUrl: 'https://jansamarth.in',
    shortDesc: 'Timely credit for farming inputs, cultivation expenses, animal husbandry, and fisheries at a highly subsidized 4% interest rate.',
    overview: 'Kisan Credit Card provides farmers with revolving cash credit to meet cultivation costs, harvest expenses, post-harvest expenses, farm asset maintenance, and allied activities like dairy, fisheries, and poultry with zero collateral up to ₹1.60 Lakh.',
    eligibilityCriteria: [
      'Individual farmers, joint borrowers, tenant farmers, oral lessees, and sharecroppers.',
      'Self Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers.',
      'Animal husbandry, dairy, poultry, and fish farmers are also covered.',
      'Age between 18 and 75 years.'
    ],
    criteriaChecks: {
      personas: ['farmer'],
      categories: ['All'],
      maxIncome: null,
      states: 'all'
    },
    documentsRequired: [
      'Duly filled KCC Application Form',
      'Identity Proof (Aadhaar / Voter ID / PAN)',
      'Address Proof',
      'Land revenue records / crop cultivation proof',
      'No Dues Certificate or affidavit of existing loans'
    ],
    stepsToApply: [
      'Visit your nearest Commercial Bank, RRB, or Cooperative Bank, or apply online on JanSamarth portal.',
      'Submit the one-page simple KCC application form along with land records.',
      'Bank branch sanctions credit limit based on scale of finance for crops grown.',
      'Receive RuPay KCC card to withdraw cash at any ATM or purchase fertilizers at POS terminals.'
    ],
    faqs: [
      {
        q: 'How does the 4% interest rate work?',
        a: 'Normal agricultural rate is 9%. Government provides 2% interest subvention and additional 3% prompt repayment incentive, bringing effective interest to just 4% per annum.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'ayushman-bharat-pmjay',
    name: 'Ayushman Bharat - PM-JAY',
    hindiName: 'आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना',
    kannadaName: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ - ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಆರೋಗ್ಯ ಯೋಜನೆ',
    category: 'health',
    ministry: 'Ministry of Health and Family Welfare / NHA',
    level: 'Centrally Sponsored',
    targetAudience: ['all', 'senior', 'women'],
    benefitType: 'Cashless Health Insurance Cover',
    maxBenefit: '₹5,00,000 Cashless Hospitalization per family per year',
    amountValue: 500000,
    applicationStatus: 'Continuous (Universal for Age 70+)',
    deadline: 'Year-round Open',
    portalName: 'Beneficiary NHA Portal',
    officialUrl: 'https://beneficiary.nha.gov.in',
    shortDesc: 'World’s largest healthcare assurance scheme offering ₹5 Lakh cashless treatment per family/year across 29,000+ empanelled hospitals. Now covers all seniors aged 70+.',
    overview: 'PM-JAY covers secondary and tertiary care hospitalization including surgeries, medicines, diagnostics, and ICU charges. Pre-existing conditions are covered from Day 1. Recently expanded to provide universal ₹5 Lakh free health cover to every Indian citizen aged 70 and above, regardless of income.',
    eligibilityCriteria: [
      'Families identified in SECC 2011 database or NFSA Ration Card list.',
      'Universal Coverage for ALL Senior Citizens aged 70 years and above (Ayushman Vay Vandana Card) regardless of income.',
      'No restriction on family size, age, or gender.',
      'No premium required from beneficiary.'
    ],
    criteriaChecks: {
      personas: ['all', 'senior', 'women'],
      categories: ['All'],
      maxIncome: null,
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card (Essential for biometric verification and age proof)',
      'Ration Card / Family ID (for family members)',
      'Active Mobile Number linked to Aadhaar'
    ],
    stepsToApply: [
      'Visit beneficiary.nha.gov.in or download the Ayushman App on smartphone.',
      'Login with mobile OTP and search your family name by Aadhaar, Ration Card, or PM-JAY ID.',
      'For Seniors 70+, select the Senior Citizen 70+ tab and enter Aadhaar to generate Ayushman Vay Vandana Card immediately.',
      'Complete Aadhaar Face Authentication or OTP verification.',
      'Download your PVC / Digital Ayushman Golden Card instantly and show at any empanelled hospital for cashless treatment.'
    ],
    faqs: [
      {
        q: 'Are private hospitals included in PM-JAY?',
        a: 'Yes, thousands of top private multi-specialty hospitals are empanelled nationwide alongside government hospitals.'
      },
      {
        q: 'Does it cover pre-existing diseases like heart conditions or cancer?',
        a: 'Yes, all pre-existing medical conditions are covered from day one of enrollment.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'pm-matru-vandana-yojana',
    name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
    hindiName: 'प्रधानमंत्री मातृ वंदना योजना',
    kannadaName: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಮಾತೃ ವಂದನಾ ಯೋಜನೆ',
    category: 'women_child',
    ministry: 'Ministry of Women and Child Development',
    level: 'Centrally Sponsored',
    targetAudience: ['women'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹5,000 (First Child) & ₹6,000 (Second Girl Child)',
    amountValue: 6000,
    applicationStatus: 'Continuous Year-round',
    deadline: 'Within 270 days of pregnancy / childbirth',
    portalName: 'PMMVY Official Portal',
    officialUrl: 'https://pmmvy.wcd.gov.in',
    shortDesc: 'Maternity cash benefit for pregnant women and lactating mothers for health check-ups, institutional delivery, and child vaccination.',
    overview: 'PMMVY provides cash incentive as wage compensation for women in unorganized sector to ensure adequate rest before and after delivery, improved maternal nutrition, and incentivizing the birth of the girl child.',
    eligibilityCriteria: [
      'Pregnant Women and Lactating Mothers (PW&LM) who are not regular employees of Central/State Government or PSUs.',
      'For First Child: ₹5,000 in two installments (on ANC registration & child birth + vaccination).',
      'For Second Child: ₹6,000 lump sum if the newborn child is a girl.',
      'Belongs to economically weaker section, BPL, MGNREGA job card holder, or income < ₹8 Lakh.'
    ],
    criteriaChecks: {
      personas: ['women'],
      categories: ['All'],
      gender: 'female',
      maxIncome: 800000,
      states: 'all'
    },
    documentsRequired: [
      'Mother and Father Aadhaar Cards',
      'Mother and Child Protection (MCP) Card / RCH ID',
      'Child Birth Registration Certificate',
      'Aadhaar-seeded Bank Account Passbook of the mother'
    ],
    stepsToApply: [
      'Register at your local Anganwadi Centre or ASHA worker, or register online at pmmvy.wcd.gov.in.',
      'Submit Form 1A with MCP card details within 150 days of Last Menstrual Period (LMP).',
      'Submit Form 1B following delivery and first cycle of vaccinations.',
      'DBT is transferred directly into mother’s bank account.'
    ],
    faqs: [
      {
        q: 'Is the benefit given if delivery happens in private clinic?',
        a: 'Yes, as long as the pregnancy was registered with an Anganwadi/Health centre and child receives prescribed vaccines.'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'pm-mudra-yojana',
    name: 'Pradhan Mantri MUDRA Yojana (PMMY)',
    hindiName: 'प्रधानमंत्री मुद्रा योजना',
    kannadaName: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಮುದ್ರಾ ಯೋಜನೆ',
    category: 'business',
    ministry: 'Ministry of Finance / DFS',
    level: 'Central Scheme',
    targetAudience: ['youth', 'artisan', 'women'],
    benefitType: 'Collateral-Free Business Loan',
    maxBenefit: 'Collateral-free loans up to ₹20,00,000 (Tarun Plus)',
    amountValue: 2000000,
    applicationStatus: 'Continuous Year-round',
    deadline: 'Always Open',
    portalName: 'UdyamiMitra & JanSamarth Portal',
    officialUrl: 'https://www.mudra.org.in',
    shortDesc: 'Collateral-free loans for micro, small, and medium retail and manufacturing enterprises in Shishu (up to ₹50k), Kishore (₹5L), Tarun (₹10L), and Tarun Plus (₹20L) tiers.',
    overview: 'MUDRA loans enable non-corporate, non-farm small/micro enterprises to start or expand business activities. Under Union Budget announcements, the loan limit under Tarun category has been increased up to ₹20 Lakhs for entrepreneurs with prior track record.',
    eligibilityCriteria: [
      'Any Indian citizen having a business plan for non-farm income generating activity (trading, manufacturing, services, allied agriculture).',
      'No collateral security or third-party guarantee required.',
      'Borrower should not be a defaulter to any financial institution.'
    ],
    criteriaChecks: {
      personas: ['youth', 'artisan', 'women'],
      categories: ['All'],
      maxIncome: null,
      states: 'all'
    },
    documentsRequired: [
      'Proof of Identity (Aadhaar, Voter ID, PAN card)',
      'Proof of Residence',
      'Udyam Registration Certificate (free on udyamregistration.gov.in)',
      'Business Project Report / Estimate of machinery to purchase',
      'Bank statement of past 6 months (for Kishore & Tarun loans)'
    ],
    stepsToApply: [
      'Prepare your business project idea and cost estimate.',
      'Visit udyamimitra.in or jansamarth.in to apply online, or visit any public/private commercial bank or NBFC.',
      'Select MUDRA category (Shishu: <₹50K, Kishore: ₹50K-₹5L, Tarun: ₹5L-₹10L, Tarun Plus: ₹10L-₹20L).',
      'Submit application with Udyam registration number.',
      'Bank sanctions loan and issues a MUDRA RuPay Debit Card for working capital.'
    ],
    faqs: [
      {
        q: 'Is any processing fee charged for Shishu loans?',
        a: 'No, banks do not charge any processing fee or margin money for Shishu loans up to ₹50,000.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'pm-vishwakarma-yojana',
    name: 'PM Vishwakarma Yojana',
    hindiName: 'पीएम विश्वकर्मा योजना',
    kannadaName: 'ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಯೋಜನೆ',
    category: 'business',
    ministry: 'Ministry of Micro, Small and Medium Enterprises',
    level: 'Central Sector Scheme',
    targetAudience: ['artisan', 'youth'],
    benefitType: 'Free Toolkit + Concessional 5% Loan + Stipend',
    maxBenefit: '₹15,000 Modern Toolkit + ₹3,00,000 Loan @ 5% interest',
    amountValue: 315000,
    applicationStatus: 'Continuous Enrollment',
    deadline: 'Year-round Open',
    portalName: 'PM Vishwakarma Portal',
    officialUrl: 'https://pmvishwakarma.gov.in',
    shortDesc: 'Recognition, ₹15,000 e-voucher for modern toolkits, ₹500/day skill training stipend, and collateral-free enterprise loan up to ₹3 Lakh at 5% interest for 18 traditional artisan trades.',
    overview: 'PM Vishwakarma supports traditional artisans and craftsmen who work with hands and tools (e.g. Carpenters, Blacksmiths, Potters, Cobblers, Tailors, Weavers, Barbers, Sculptors). It provides PM Vishwakarma Certificate & ID card, skill upskilling, toolkit incentive, and collateral-free credit.',
    eligibilityCriteria: [
      'Artisan or craftsperson working with hands and tools in one of the 18 traditional trades.',
      'Minimum age 18 years on date of registration.',
      'Engaged in relevant trade on self-employment basis.',
      'Registration is restricted to one member per family.',
      'Beneficiary should not have availed loans under PMEGP or PM SVANidhi within last 5 years.'
    ],
    criteriaChecks: {
      personas: ['artisan', 'youth'],
      categories: ['All'],
      maxIncome: null,
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card with active mobile linkage',
      'Active Bank Account Details (NPCI seeded)',
      'Ration Card / Family ID',
      'Trade Skill verification certificate from Gram Panchayat / ULB'
    ],
    stepsToApply: [
      'Visit nearest CSC (Common Services Centre) to complete biometric Aadhaar registration on pmvishwakarma.gov.in.',
      'Select your trade from 18 traditional crafts (e.g., Carpenter, Tailor, Potter, Mason, Barber, Blacksmith).',
      'Verification conducted in 3 stages: Gram Panchayat / ULB, District Committee, and National Screening.',
      'Undergo 5-7 days Basic Training (earning ₹500/day stipend).',
      'Receive ₹15,000 digital voucher for buying modern toolkits.',
      'Eligible to apply for ₹1 Lakh (Tranche 1) and ₹2 Lakh (Tranche 2) loan at just 5% interest.'
    ],
    faqs: [
      {
        q: 'Which trades are covered under PM Vishwakarma?',
        a: '18 trades: Carpenter, Boat Maker, Armourer, Blacksmith, Hammer & Toolkit Maker, Locksmith, Sculptor, Goldsmith, Potter, Cobbler, Mason, Basket/Mat/Broom Maker, Doll & Toy Maker, Barber, Garland Maker, Washerman (Dhobi), Tailor (Darzi), and Fishing Net Maker.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'pm-surya-ghar-muft-bijli',
    name: 'PM Surya Ghar: Muft Bijli Yojana',
    hindiName: 'पीएम सूर्य घर: मुफ्त बिजली योजना',
    kannadaName: 'ಪಿಎಂ ಸೂರ್ಯ ಘರ್: ಉಚಿತ ವಿದ್ಯುತ್ ಯೋಜನೆ',
    category: 'housing',
    ministry: 'Ministry of New and Renewable Energy',
    level: 'Central Sector Scheme',
    targetAudience: ['all'],
    benefitType: 'Rooftop Solar Subsidy & Free Power',
    maxBenefit: 'Up to ₹78,000 Direct Subsidy + 300 Units Free Electricity/mo',
    amountValue: 78000,
    applicationStatus: 'Active Application Window',
    deadline: 'Year-round Open',
    portalName: 'National Rooftop Solar Portal',
    officialUrl: 'https://pmsuryaghar.gov.in',
    shortDesc: 'Up to ₹78,000 direct capital subsidy for installing rooftop solar panels on residential homes, saving up to ₹15,000/year on electricity bills.',
    overview: 'Launched to light up 1 crore households across India with up to 300 units of free solar power every month. The scheme offers upfront direct financial subsidy credited within 30 days of net-meter installation, plus concessional 7% collateral-free bank loans.',
    eligibilityCriteria: [
      'The applicant household must possess a residential electricity connection in their name.',
      'Must have adequate roof space for installation of solar panels (approx 100 sq ft per 1 kW).',
      'Must have an existing active DISCOM electricity meter.',
      'Should not have availed central financial assistance for solar on the same roof previously.'
    ],
    criteriaChecks: {
      personas: ['all'],
      categories: ['All'],
      maxIncome: null,
      states: 'all'
    },
    documentsRequired: [
      'Electricity Bill of the residence (showing consumer account number)',
      'Aadhaar Card of the electricity bill holder',
      'Bank Account Passbook / Cancelled Cheque for subsidy credit',
      'Proof of rooftop ownership or roof rights'
    ],
    stepsToApply: [
      'Register on pmsuryaghar.gov.in with your State, Electricity Distribution Company (DISCOM), and Consumer Account Number.',
      'Apply for Rooftop Solar installation and choose registered vendor.',
      'DISCOM conducts technical feasibility approval.',
      'Vendor installs solar plant and DISCOM inspects and connects net meter.',
      'Commissioning certificate generated online; enter your bank account details.',
      'Central subsidy (₹30,000 for 1kW, ₹60,000 for 2kW, ₹78,000 for 3kW+) credited to bank account within 30 days.'
    ],
    faqs: [
      {
        q: 'How much subsidy is given for a 3kW system?',
        a: 'A 3 kW rooftop solar system gets the maximum central subsidy of ₹78,000 directly deposited into your bank account.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'pm-awas-yojana-gramin',
    name: 'Pradhan Mantri Awas Yojana - Gramin (PMAY-G)',
    hindiName: 'प्रधानमंत्री आवास योजना - ग्रामीण',
    kannadaName: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ - ಗ್ರಾಮೀಣ',
    category: 'housing',
    ministry: 'Ministry of Rural Development',
    level: 'Centrally Sponsored',
    targetAudience: ['all', 'farmer'],
    benefitType: 'Direct Financial Housing Grant',
    maxBenefit: '₹1,20,000 (Plains) / ₹1,30,000 (Hilly) + MGNREGA wages + Toilet aid',
    amountValue: 145000,
    applicationStatus: 'Awaas+ 2026 Survey Ongoing',
    deadline: 'Continuous Registration',
    portalName: 'PMAY-G Official Portal',
    officialUrl: 'https://pmayg.nic.in',
    shortDesc: 'Financial assistance for construction of a permanent pucca house with basic amenities including water, LPG gas, and electricity for homeless and kutcha house dwellers.',
    overview: 'PMAY-G aims to provide a pucca house with basic amenities to all rural families living in kutcha and dilapidated houses. In addition to the direct housing fund, beneficiaries receive 90 to 95 days of unskilled MGNREGA labor wages and ₹12,000 for toilet construction under Swachh Bharat.',
    eligibilityCriteria: [
      'Families residing in rural areas without a pucca house or living in zero/one/two room kutcha houses.',
      'Selection based on SECC 2011 housing deprivation parameters and validated Awaas+ list.',
      'Priority to SC/ST, widows, disabled persons, and primitive tribal groups.'
    ],
    criteriaChecks: {
      personas: ['all', 'farmer'],
      categories: ['All', 'SC', 'ST', 'BPL'],
      maxIncome: 180000,
      residence: 'rural',
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card of all family members',
      'Active Bank Account Details (Aadhaar-seeded)',
      'MGNREGA Job Card Number',
      'Land ownership or allotted homestead patta',
      'Affidavit affirming no other pucca house in India'
    ],
    stepsToApply: [
      'Contact your Gram Panchayat Sachiv or Village Development Officer (VDO) during Awaas+ registration drives.',
      'Village surveyor uploads geo-tagged photo of your existing kutcha house on AwaasApp.',
      'Gram Sabha approves beneficiary priority list.',
      'Sanction order issued; funds transferred directly in 3 to 4 installments linked to construction stages (Foundation, Lintel, Roof, Completion).'
    ],
    faqs: [
      {
        q: 'Do I have to pay any bribe or middleman fee?',
        a: 'Absolutely zero. Money is directly deposited into your bank account through DBT based on geo-tagged mobile photos of each construction milestone.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'sukanya-samriddhi-yojana',
    name: 'Sukanya Samriddhi Yojana (SSY)',
    hindiName: 'सुकन्या समृद्धि योजना',
    kannadaName: 'ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ',
    category: 'women_child',
    ministry: 'Ministry of Finance / India Post',
    level: 'Central Scheme',
    targetAudience: ['women'],
    benefitType: 'High Interest & Tax-Free Savings',
    maxBenefit: '8.2% Guaranteed Sovereign Interest + 100% Tax Free (EEE)',
    amountValue: 150000,
    applicationStatus: 'Open Year-round',
    deadline: 'Anytime before girl turns 10',
    portalName: 'India Post & Participating Banks',
    officialUrl: 'https://www.indiapost.gov.in',
    shortDesc: 'Flagship government small savings scheme for girl child with 8.2% interest rate, Section 80C tax deduction, and complete tax exemption on maturity for higher education and marriage.',
    overview: 'Part of the Beti Bachao Beti Padhao campaign, Sukanya Samriddhi Yojana allows parents to build a substantial corpus for the daughter’s education and marriage. The account can be opened from the birth of the girl child until she turns 10 years old with a minimum deposit of just ₹250 per year.',
    eligibilityCriteria: [
      'Girl child must be an Indian resident.',
      'Age of girl child must be 10 years or younger at the time of opening the account.',
      'Only one account per girl child, and maximum two accounts per family (three in case of twin/triplet girls).'
    ],
    criteriaChecks: {
      personas: ['women'],
      categories: ['All'],
      gender: 'female',
      maxIncome: null,
      states: 'all'
    },
    documentsRequired: [
      'Birth Certificate of the girl child',
      'Identity and Address Proof of the parent/guardian (Aadhaar, PAN card)',
      'Passport size photographs of guardian and child'
    ],
    stepsToApply: [
      'Visit any Post Office or authorized Commercial Bank (SBI, PNB, BoB, etc.).',
      'Fill up the SSY Account Opening Form (Form-1).',
      'Attach girl’s birth certificate and guardian KYC documents.',
      'Deposit initial amount (minimum ₹250, maximum ₹1.5 Lakh per year).',
      'Receive SSY Passbook to track annual deposits and compounding interest.'
    ],
    faqs: [
      {
        q: 'When does the SSY account mature?',
        a: 'The account matures after 21 years from the date of opening, or at the time of marriage of the girl child after attaining age 18.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'lakhpati-didi-scheme',
    name: 'Lakhpati Didi Initiative',
    hindiName: 'लखपति दीदी योजना',
    kannadaName: 'ಲಕ್ಷಪತಿ ದೀದಿ ಯೋಜನೆ',
    category: 'women_child',
    ministry: 'Ministry of Rural Development / DAY-NRLM',
    level: 'Central Scheme',
    targetAudience: ['women'],
    benefitType: 'Livelihood Training, Community Funds & Bank Credit',
    maxBenefit: 'Target sustainable income > ₹1,00,000/yr per woman SHG member',
    amountValue: 100000,
    applicationStatus: 'Continuous',
    deadline: 'Always Open',
    portalName: 'DAY-NRLM Official Portal',
    officialUrl: 'https://nrlm.gov.in',
    shortDesc: 'Mission to empower 3 crore rural women in Self Help Groups (SHGs) to earn at least ₹1,00,000 annually through micro-enterprises, solar clinics, drone operations, and value addition.',
    overview: 'Lakhpati Didi provides comprehensive training, community investment support funds, drone training (Namo Drone Didi), digital financial literacy, and bank linkage to enable women self-help group members to establish sustainable high-income enterprises.',
    eligibilityCriteria: [
      'Must be an active member of a registered Women Self Help Group (SHG) under Deendayal Antyodaya Yojana - NRLM.',
      'Resident of rural area.',
      'Willing to undertake skill training in agri-processing, dairy, handloom, retail, or drone piloting.'
    ],
    criteriaChecks: {
      personas: ['women'],
      categories: ['All'],
      gender: 'female',
      maxIncome: null,
      residence: 'rural',
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card',
      'SHG Membership Passbook / Unique Member ID',
      'Aadhaar-linked Bank Account Passbook',
      'Passport size photograph'
    ],
    stepsToApply: [
      'Contact your Village Organization (VO) or Cluster Level Federation (CLF) of NRLM.',
      'Prepare an Individual Livelihood Plan with the assistance of Community Resource Persons (CRPs).',
      'Enroll in specialized livelihood or entrepreneurship training modules.',
      'Access Community Investment Fund (CIF) loan or bank credit to launch enterprise.'
    ],
    faqs: [
      {
        q: 'What is the Namo Drone Didi component?',
        a: 'Selected women SHGs receive drones, training, and 15-day certification to provide agricultural rental services (fertilizer and pesticide spraying) to local farmers.'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'nsap-old-age-pension',
    name: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
    hindiName: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना',
    kannadaName: 'ಇಂದಿರಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಯೋಜನೆ',
    category: 'social_security',
    ministry: 'Ministry of Rural Development',
    level: 'Centrally Sponsored',
    targetAudience: ['senior'],
    benefitType: 'Monthly Direct Pension',
    maxBenefit: 'Monthly Pension up to ₹1,000 - ₹3,000 (Central + State Top-up)',
    amountValue: 36000,
    applicationStatus: 'Continuous Year-round',
    deadline: 'Always Open',
    portalName: 'NSAP National Portal & State Social Welfare',
    officialUrl: 'https://nsap.nic.in',
    shortDesc: 'Guaranteed monthly old-age pension for senior citizens belonging to BPL households directly deposited into Aadhaar-linked accounts.',
    overview: 'Under the National Social Assistance Programme (NSAP), elderly citizens living below the poverty line receive monthly financial assistance. While the Central Government provides base support, various state governments add significant top-up allowances (making total pensions reach ₹1,500 to ₹3,000/month in states like Delhi, Haryana, Telangana, Andhra Pradesh).',
    eligibilityCriteria: [
      'Age must be 60 years or above.',
      'Applicant must belong to a household living Below Poverty Line (BPL) as per central/state norms.',
      'Must have valid age proof and Aadhaar-seeded bank or postal account.'
    ],
    criteriaChecks: {
      personas: ['senior'],
      categories: ['BPL', 'All'],
      minAge: 60,
      maxIncome: 120000,
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card (with verified Date of Birth)',
      'BPL Card / Antyodaya Anna Yojana (AAY) Ration Card',
      'Bank Account Passbook / Post Office Savings Account',
      'Passport size photographs'
    ],
    stepsToApply: [
      'Visit nsap.nic.in online or submit physical application to Block Development Officer (BDO) in rural areas or Sub-Divisional Magistrate (SDM) / Municipality in urban areas.',
      'Gram Panchayat / Ward Committee verifies BPL status and age.',
      'Pension sanctioned and deposited on the 1st of every month via DBT.'
    ],
    faqs: [
      {
        q: 'Does pension amount increase after age 80?',
        a: 'Yes, the central government contribution jumps from ₹200 to ₹500/month upon reaching 80 years of age, plus additional state top-ups.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'saksham-scholarship-divyangjan',
    name: 'AICTE Saksham Scholarship for Divyangjan Students',
    hindiName: 'एआईसीटीई सक्षम छात्रवृत्ति (दिव्यांगजन छात्रों हेतु)',
    kannadaName: 'ಎಐಸಿಟಿಇ ಸಕ್ಷಮ ವಿದ್ಯಾರ್ಥಿವೇತನ (ದಿವ್ಯಾಂಗ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ)',
    category: 'scholarships',
    ministry: 'Ministry of Education / AICTE',
    level: 'Central Sector Scheme',
    targetAudience: ['student', 'divyangjan'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹50,000 per year for technical degree/diploma',
    amountValue: 50000,
    applicationStatus: 'Open for 2026-27',
    deadline: '31 December 2026',
    portalName: 'National Scholarship Portal',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: '₹50,000/year scholarship for specially-abled students with 40%+ disability pursuing professional degree or diploma courses in AICTE approved institutions.',
    overview: 'Saksham is an AICTE scheme designed to encourage and support specially-abled children to pursue technical education. It helps cover institutional fees, purchase of specialized assistive equipment, software, and learning aids.',
    eligibilityCriteria: [
      'Specially-abled student having disability of not less than 40% (holding valid UDID card or disability certificate).',
      'Admitted to 1st year Degree/Diploma course in an AICTE approved institution (or 2nd year through lateral entry).',
      'Family income must not exceed ₹8,00,000 per annum from all sources.'
    ],
    criteriaChecks: {
      personas: ['student', 'divyangjan'],
      categories: ['All'],
      maxIncome: 800000,
      minEducation: 'Technical Degree / Diploma',
      states: 'all'
    },
    documentsRequired: [
      'Unique Disability ID (UDID) Card or Disability Certificate (40%+)',
      'Aadhaar Card',
      'Class 10 & 12 / ITI Marksheet',
      'Admission Letter from AICTE approved institute',
      'Tuition Fee Receipt for current year',
      'Income Certificate (under ₹8 Lakh)',
      'Bank Account Passbook seeded with Aadhaar'
    ],
    stepsToApply: [
      'Register on National Scholarship Portal (scholarships.gov.in) with OTR.',
      'Select AICTE Saksham Scheme and enter disability certificate details and UDID number.',
      'Upload institute admission and fee receipts.',
      'College Principal conducts verification on NSP portal.'
    ],
    faqs: [
      {
        q: 'Is there any quota on number of scholarships under Saksham?',
        a: 'All eligible specially-abled students who satisfy the criteria are awarded this scholarship (no strict state ceiling).'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'pm-ujjwala-yojana',
    name: 'Pradhan Mantri Ujjwala Yojana 2.0 (PMUY)',
    hindiName: 'प्रधानमंत्री उज्ज्वला योजना 2.0',
    kannadaName: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಉಜ್ವಲ ಯೋಜನೆ 2.0',
    category: 'housing',
    ministry: 'Ministry of Petroleum and Natural Gas',
    level: 'Central Scheme',
    targetAudience: ['women'],
    benefitType: 'Free LPG Connection & Targeted Subsidy',
    maxBenefit: 'Free LPG Connection + First Refill + Stove + ₹300 Subsidy/cylinder',
    amountValue: 4000,
    applicationStatus: 'Continuous Enrollment',
    deadline: 'Always Open',
    portalName: 'PMUY 2.0 Portal',
    officialUrl: 'https://www.pmuy.gov.in',
    shortDesc: 'Deposit-free LPG cylinder connection, free stove, first refill, and ₹300 ongoing targeted subsidy per cylinder for adult women of underprivileged households.',
    overview: 'PMUY protects the health of women and children by providing them with clean cooking fuel (LPG). Ujjwala 2.0 provides deposit-free connection without needing ration card or address proof for migrant families (self-declaration is sufficient).',
    eligibilityCriteria: [
      'Applicant must be an adult woman (aged 18 or above).',
      'No other LPG connection must exist in the same household.',
      'Belongs to SC/ST, PMAY beneficiary, Antyodaya, Forest Dwellers, Most Backward Classes, or eligible under 14-point declaration.'
    ],
    criteriaChecks: {
      personas: ['women'],
      categories: ['All', 'SC', 'ST', 'BPL'],
      gender: 'female',
      minAge: 18,
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card of Applicant and adult family members',
      'Ration Card or Self-Declaration of family composition (for migrants)',
      'Bank Account Passbook (Aadhaar linked for subsidy deposit)'
    ],
    stepsToApply: [
      'Apply online on pmuy.gov.in or visit any nearest Indane, Bharat Gas, or HP Gas distributor.',
      'Submit Form with Aadhaar and family details.',
      'Distributor inspects and delivers LPG stove, regulator, safety hose, and filled cylinder free of cost.'
    ],
    faqs: [
      {
        q: 'Do migrant workers need a local domicile certificate?',
        a: 'No, under Ujjwala 2.0, migrants can simply provide a self-declaration of address.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'national-means-cum-merit-scholarship',
    name: 'National Means-cum-Merit Scholarship Scheme (NMMSS)',
    hindiName: 'राष्ट्रीय साधन-सह-योग्यता छात्रवृत्ति योजना',
    kannadaName: 'ರಾಷ್ಟ್ರೀಯ ಮೀನ್ಸ್-ಕಮ್-ಮೆರಿಟ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ (NMMSS)',
    category: 'scholarships',
    ministry: 'Ministry of Education / Department of School Education',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹12,000 per year (₹1,000/month) from Class 9 to 12',
    amountValue: 12000,
    applicationStatus: 'Open for 2026-27',
    deadline: '15 November 2026',
    portalName: 'National Scholarship Portal',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: '₹12,000/year to prevent dropout of meritorious students belonging to economically weaker sections at Class 8 and encourage higher secondary study.',
    overview: 'NMMSS awards 1,00,000 scholarships annually across all States and UTs. Students studying in Government, Local Body, and Government-aided schools who clear the State-level selection test receive ₹1,000 every month for 4 years (Classes 9, 10, 11, and 12).',
    eligibilityCriteria: [
      'Studying as a regular student in Class 9 in a Government, Local Body, or Govt-aided school.',
      'Cleared the Class 8 examination with minimum 55% marks (50% for SC/ST).',
      'Qualified the state-conducted NMMSS written exam (Mental Ability Test + Scholastic Aptitude Test).',
      'Parental annual income from all sources must not exceed ₹3,50,000 per annum.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['All', 'General', 'OBC', 'SC', 'ST', 'EWS'],
      maxIncome: 350000,
      minEducation: 'School (Class 8 Pass)',
      states: 'all'
    },
    documentsRequired: [
      'Class 8 Marksheet',
      'Aadhaar Card of the Student',
      'Income Certificate issued by Revenue Authority (< ₹3.5 Lakh)',
      'Caste Certificate (if applicable)',
      'Aadhaar-linked Bank Account in student name'
    ],
    stepsToApply: [
      'Appear in the state-level NMMSS selection test in Class 8.',
      'Once qualified, register on National Scholarship Portal (scholarships.gov.in).',
      'Fill application form under NMMSS section with Roll Number of exam.',
      'School Principal verifies application on NSP.'
    ],
    faqs: [
      {
        q: 'Are students of Kendriya Vidyalayas (KV) or Navodaya Vidyalayas eligible?',
        a: 'No, students studying in residential schools (Navodaya, Sainik) and central government schools (KVs) are not eligible since their boarding and tuition are already subsidized.'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'pm-employment-generation-programme',
    name: 'Prime Minister’s Employment Generation Programme (PMEGP)',
    hindiName: 'प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP)',
    kannadaName: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಉದ್ಯೋಗ ಸೃಷ್ಟಿ ಕಾರ್ಯಕ್ರಮ (PMEGP)',
    category: 'business',
    ministry: 'Ministry of MSME / KVIC',
    level: 'Central Sector Scheme',
    targetAudience: ['youth', 'artisan', 'women'],
    benefitType: 'Margin Money Capital Subsidy (15% to 35%)',
    maxBenefit: 'Up to ₹17.5 Lakh Subsidy on ₹50 Lakh Project',
    amountValue: 1750000,
    applicationStatus: 'Continuous Year-round',
    deadline: 'Always Open',
    portalName: 'PMEGP e-Portal & KVIC',
    officialUrl: 'https://www.kviconline.gov.in/pmegpeportal',
    shortDesc: 'Credit-linked subsidy scheme offering 15% to 35% government subsidy on bank loans for setting up new micro-enterprises up to ₹50 Lakh (manufacturing) and ₹20 Lakh (services).',
    overview: 'PMEGP is a flagship credit-linked subsidy programme to generate continuous self-employment opportunities in rural and urban areas through setting up new self-employment micro-enterprises and non-farm projects. Administered by KVIC at national level.',
    eligibilityCriteria: [
      'Any individual above 18 years of age.',
      'At least Class 8 pass for projects costing above ₹10 Lakh in manufacturing and ₹5 Lakh in services.',
      'Subsidy: 25% (General Urban), 35% (Special Categories: SC, ST, OBC, Women, Ex-Servicemen, Divyang, NER in Rural areas).',
      'Existing units or units that have already availed government subsidy are not eligible.'
    ],
    criteriaChecks: {
      personas: ['youth', 'artisan', 'women'],
      categories: ['All'],
      minAge: 18,
      maxIncome: null,
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card & PAN Card',
      'Detailed Project Report (DPR) / Business Plan',
      'Highest Education Qualification Certificate',
      'Special Category Certificate (Caste, Women, Ex-Serviceman, Disability if applicable)',
      'Rural Area Certificate from Sarpanch/Panchayat (for 35% rural subsidy)'
    ],
    stepsToApply: [
      'Visit kviconline.gov.in/pmegpeportal and click "Apply Online for PMEGP Individual".',
      'Fill applicant details, proposed project activity, and select financing bank branch.',
      'Upload Project Report (DPR), Aadhaar, and photos.',
      'District Task Force Committee (DTFC) reviews and forwards to bank.',
      'Bank sanctions loan; KVIC deposits Margin Money subsidy in a 3-year term deposit in your account.'
    ],
    faqs: [
      {
        q: 'What is the own contribution required from the entrepreneur?',
        a: 'Only 10% of total project cost for General category, and only 5% for Special categories (Women, SC, ST, OBC, PWD).'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'central-sector-scholarship-csss',
    name: 'Central Sector Scheme of Scholarships for College & University Students (CSSS)',
    hindiName: 'महाविद्यालय एवं विश्वविद्यालय के विद्यार्थियों हेतु केंद्रीय क्षेत्र छात्रवृत्ति योजना',
    kannadaName: 'ಕಾಲೇಜು ಮತ್ತು ವಿಶ್ವವಿದ್ಯಾಲಯ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕೇಂದ್ರ ವಲಯ ವಿದ್ಯಾರ್ಥಿವೇತನ (CSSS)',
    category: 'scholarships',
    ministry: 'Ministry of Education / Department of Higher Education',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹12,000/yr (Graduation) & ₹20,000/yr (Post-Graduation)',
    amountValue: 20000,
    applicationStatus: 'Open for 2026-27',
    deadline: '31 October 2026',
    portalName: 'National Scholarship Portal',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: 'Scholarship for meritorious students who are in the top 20th percentile of their Class 12 state board examinations pursuing regular higher education courses.',
    overview: 'The CSSS provides financial support to meritorious students from economically weaker sections to meet a part of their day-to-day expenses while pursuing graduation and post-graduation in colleges and universities. 82,000 fresh scholarships are awarded every year (50% reserved for girls).',
    eligibilityCriteria: [
      'Above 80th percentile of successful candidates in the relevant stream from a recognized Class 12 Board.',
      'Pursuing regular full-time degree course in recognized College/University.',
      'Gross family income must not exceed ₹4,50,000 per annum.',
      'Not receiving any other Central or State government scholarship.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['All', 'General', 'OBC', 'SC', 'ST', 'EWS'],
      maxIncome: 450000,
      minEducation: 'Class 12 Pass / Undergrad',
      states: 'all'
    },
    documentsRequired: [
      'Class 12 Board Examination Marksheet',
      'College Admission Fee Receipt & Bonafide Certificate',
      'Income Certificate issued by competent revenue authority (< ₹4.5L)',
      'Aadhaar Card and Aadhaar-seeded Bank Passbook'
    ],
    stepsToApply: [
      'Check your name in the Board Top 20th Percentile merit list.',
      'Register on National Scholarship Portal (scholarships.gov.in) with OTR.',
      'Select CSSS scheme and enter Class 12 Roll Number and Board name.',
      'Submit the application for College verification.'
    ],
    faqs: [
      {
        q: 'Is this scholarship renewable each year?',
        a: 'Yes, renewed every year up to post-graduation (maximum 5 years) provided the student scores at least 50% marks and maintains 75% attendance.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'swami-vivekananda-svmcm-bengal',
    name: 'Swami Vivekananda Merit-cum-Means Scholarship (SVMCM)',
    hindiName: 'स्वामी विवेकानंद मेरिट-कम-मीन्स छात्रवृत्ति (पश्चिम बंगाल)',
    kannadaName: 'ಸ್ವಾಮಿ ವಿವೇಕಾನಂದ ಮೆರಿಟ್-ಕಮ್-ಮೀನ್ಸ್ ವಿದ್ಯಾರ್ಥಿವೇತನ (SVMCM)',
    category: 'scholarships',
    ministry: 'Higher Education Department, Government of West Bengal',
    level: 'State Scheme (West Bengal)',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: 'Up to ₹60,000 per year (₹1,000 to ₹5,000/month)',
    amountValue: 60000,
    applicationStatus: 'Open for 2026-27',
    deadline: '30 November 2026',
    portalName: 'SVMCM West Bengal Portal',
    officialUrl: 'https://svmcm.wbhed.gov.in',
    shortDesc: 'State scholarship for meritorious students of West Bengal pursuing Madhyamik, Higher Secondary, UG, PG, and Professional technical courses.',
    overview: 'The Swami Vivekananda Merit-cum-Means Scholarship assists meritorious students of West Bengal belonging to economically weaker families. Eligible students in Class 11, 12, UG Arts/Commerce/Science, Engineering, Medical, and M.Phil/Ph.D. receive monthly stipends directly into bank accounts.',
    eligibilityCriteria: [
      'Must be a permanent resident of West Bengal.',
      'Passed Class 10 (Madhyamik) or Class 12 (WBCHSE/CBSE/ICSE) with at least 60% aggregate marks.',
      'Annual family income must not exceed ₹2,50,000.',
      'Enrolled in recognized institution in West Bengal.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['All'],
      maxIncome: 250000,
      minEducation: 'Class 10/12 Pass',
      states: 'West Bengal'
    },
    documentsRequired: [
      'Madhyamik / HS Marksheet (both sides)',
      'Admission Receipt of Current Course',
      'Income Certificate (Issued by SDO / BDO / Joint BDO / Executive Officer)',
      'Domicile Certificate (Aadhaar / Voter ID / Ration card)',
      'Bank Account Passbook (first page showing IFSC & Account No)'
    ],
    stepsToApply: [
      'Visit svmcm.wbhed.gov.in and click "Registration".',
      'Select your directorate (School Education / Technical / Higher Education).',
      'Enter marks and upload scanned documents in PDF format.',
      'Submit and get verified by Head of Institution.'
    ],
    faqs: [
      {
        q: 'What is the scholarship rate for Engineering students?',
        a: 'UG Engineering students receive ₹5,000 per month (₹60,000 per year).'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'inspire-scholarship-she',
    name: 'INSPIRE Scholarship for Higher Education (SHE)',
    hindiName: 'इंस्पायर उच्च शिक्षा छात्रवृत्ति योजना (SHE)',
    kannadaName: 'ಇನ್‌ಸ್ಪೈರ್ ಉನ್ನತ ಶಿಕ್ಷಣ ವಿದ್ಯಾರ್ಥಿವೇತನ (SHE)',
    category: 'scholarships',
    ministry: 'Department of Science and Technology (DST)',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Direct Fellowship & Mentorship Grant',
    maxBenefit: '₹80,000 per year (₹5,000/month + ₹20,000 research project)',
    amountValue: 80000,
    applicationStatus: 'Open for 2026-27',
    deadline: '31 December 2026',
    portalName: 'INSPIRE DST Portal',
    officialUrl: 'https://online-inspire.gov.in',
    shortDesc: '₹80,000/year scholarship for top 1% meritorious Class 12 science students (approx 85%+ marks) pursuing B.Sc, B.S., and Integrated M.Sc natural sciences.',
    overview: 'Innovation in Science Pursuit for Inspired Research (INSPIRE) - SHE component provides financial support to meritorious students entering natural and basic sciences courses. Top 1% rankers in Class 12 examinations from any State or Central Board (CBSE, ICSE) receive ₹80,000 per annum for 5 years.',
    eligibilityCriteria: [
      'Must have passed Class 12 in the current academic year within the top 1% aggregate marks cutoff (typically 85%+ depending on Board).',
      'Or ranked within top 10,000 in JEE Advanced or NEET examination.',
      'Enrolled in regular full-time B.Sc, B.S., or 5-year Integrated M.Sc program in Physics, Chemistry, Mathematics, Biology, Statistics, Geology, or Natural Sciences.',
      'Age between 17 and 22 years.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['All'],
      maxIncome: null,
      minEducation: 'Class 12 Pass (Top 1% / 85%+ Marks)',
      states: 'all'
    },
    documentsRequired: [
      'Class 12 Marksheet & Board Top 1% Eligibility Advisory Note',
      'Class 10 Certificate for Age Proof',
      'Admission Endorsement Form signed by College Principal / Dean',
      'Aadhaar Card and Bank Passbook (SBI preferred)'
    ],
    stepsToApply: [
      'Register on online-inspire.gov.in portal.',
      'Upload Class 12 Marksheet and College Endorsement Certificate.',
      'Submit the application before the national cut-off deadline.'
    ],
    faqs: [
      {
        q: 'What is the minimum marks required in Class 12?',
        a: 'The cutoff varies by Board (usually 85% to 92%) representing the top 1% meritorious science students of that state or central board.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'begum-hazrat-mahal-scholarship',
    name: 'Begum Hazrat Mahal National Scholarship',
    hindiName: 'बेगम हज़रत महल राष्ट्रीय छात्रवृत्ति',
    kannadaName: 'ಬೇಗಂ ಹಜರತ್ ಮಹಲ್ ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    category: 'scholarships',
    ministry: 'Ministry of Minority Affairs',
    level: 'Central Sector Scheme',
    targetAudience: ['student', 'women'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹12,000 per year (Class 9-12)',
    amountValue: 12000,
    applicationStatus: 'Open for 2026-27',
    deadline: '15 November 2026',
    portalName: 'National Scholarship Portal',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: 'Financial assistance for meritorious girl students belonging to national minority communities studying in Classes 9 to 12 with at least 50% marks.',
    overview: 'To promote education among girls belonging to six notified minority communities (Muslims, Christians, Sikhs, Buddhists, Jains, and Parsis), providing tuition fee and maintenance assistance.',
    eligibilityCriteria: [
      'Only girl students belonging to notified national minority communities.',
      'Studying in Class 9, 10, 11, or 12.',
      'Must have secured at least 50% marks or equivalent grade in the previous standard.',
      'Annual family income from all sources must not exceed ₹2,00,000.'
    ],
    criteriaChecks: {
      personas: ['student', 'women'],
      categories: ['Minority', 'All'],
      gender: 'female',
      maxIncome: 200000,
      minEducation: 'School (Class 9-12 with min 50% marks)',
      states: 'all'
    },
    documentsRequired: [
      'Previous Academic Marksheet (min 50% marks verified)',
      'Self-declaration of Minority Community',
      'Income Certificate issued by Revenue Authority (< ₹2 Lakh)',
      'School Bonafide Certificate signed by Principal',
      'Aadhaar Card of the Student'
    ],
    stepsToApply: [
      'Apply online on scholarships.gov.in via One-Time Registration (OTR).',
      'Select Begum Hazrat Mahal Scheme under Ministry of Minority Affairs.',
      'Upload marksheet, income proof, and submit for school verification.'
    ],
    faqs: [
      {
        q: 'Can two girls from the same family apply?',
        a: 'Yes, maximum two girl children from the same family can avail this scholarship.'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'ishan-uday-ner-scholarship',
    name: 'Ishan Uday Special Scholarship for North East Region',
    hindiName: 'ईशान उदय विशेष छात्रवृत्ति योजना (पूर्वोत्तर क्षेत्र)',
    kannadaName: 'ಈಶಾನ್ ಉದಯ ವಿಶೇಷ ವಿದ್ಯಾರ್ಥಿವೇತನ (ಈಶಾನ್ಯ ಪ್ರದೇಶ)',
    category: 'scholarships',
    ministry: 'Ministry of Education / UGC',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹7,800/month (Technical) & ₹5,400/month (General Degree)',
    amountValue: 93600,
    applicationStatus: 'Open for 2026-27',
    deadline: '31 October 2026',
    portalName: 'National Scholarship Portal',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: '10,000 annual scholarships for North Eastern Region students admitted to first-year undergraduate courses with ₹5,400 - ₹7,800 monthly stipends.',
    overview: 'Administered by University Grants Commission (UGC) to provide equal higher education opportunities to youth of North Eastern States (Assam, Arunachal, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura).',
    eligibilityCriteria: [
      'Must have permanent domicile of any North Eastern State.',
      'Passed Class 12 from a recognized Board situated in NER or recognized Central Board.',
      'Secured admission in 1st year of general degree, technical, or professional course in recognized College/University.',
      'Annual parental income from all sources must not exceed ₹4,50,000.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['All'],
      maxIncome: 450000,
      minEducation: 'Class 12 Pass (UG Courses)',
      states: 'North Eastern States (NER)'
    },
    documentsRequired: [
      'Permanent Resident / Domicile Certificate of North Eastern State',
      'Class 12 Marksheet',
      'College Admission Fee Receipt & Bonafide Certificate',
      'Income Certificate issued by Revenue Authority (< ₹4.5 Lakh)',
      'Aadhaar Card'
    ],
    stepsToApply: [
      'Register on National Scholarship Portal with OTR.',
      'Apply under UGC Ishan Uday Scholarship section with college details.',
      'College Principal conducts verification on NSP portal.'
    ],
    faqs: [
      {
        q: 'Can students pursuing MBBS or B.Tech apply?',
        a: 'Yes, professional and technical degree students receive the higher rate of ₹7,800 per month for the full course duration.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'aicte-swanath-scholarship',
    name: 'AICTE Swanath Scholarship Scheme',
    hindiName: 'एआईसीटीई स्वनाथ छात्रवृत्ति योजना (सत्र समाप्त)',
    kannadaName: 'ಎಐಸಿಟಿಇ ಸ್ವನಾಥ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ',
    category: 'scholarships',
    ministry: 'Ministry of Education / AICTE',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹50,000 per annum (Tuition & Living Support)',
    amountValue: 50000,
    applicationStatus: 'Expired / Closed for 2025-26',
    deadline: '31 August 2026',
    isExpired: true,
    expiredReason: 'Application window for 2025-26 cycle concluded on 31 August 2026. Awaiting notification for next academic cycle.',
    portalName: 'National Scholarship Portal',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: '₹50,000 annual scholarship for orphan students, wards of parents who died of Covid-19, or armed personnel martyred in action pursuing technical education.',
    overview: 'AICTE Swanath Scholarship supports meritorious children who are orphans or whose parents were lost to COVID-19 or martyred armed personnel, pursuing technical degree or diploma courses across AICTE approved institutes.',
    eligibilityCriteria: [
      'Orphan student, or ward of parents who died of COVID-19, or ward of martyred Armed Forces/CAPFs.',
      'Studying in AICTE approved institution in Degree or Diploma course.',
      'Annual family income must not exceed ₹8,00,000 per annum.',
      'Valid Aadhaar linked bank account.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['All'],
      maxIncome: 800000,
      minEducation: 'Diploma / Polytechnic / ITI',
      states: 'all'
    },
    documentsRequired: [
      'Death Certificate of Parent(s) or Armed Forces Martyr Certificate',
      'Bonafide Student Certificate issued by AICTE Institute',
      'Income Certificate issued by Tehsildar / SDO',
      'Aadhaar Card'
    ],
    stepsToApply: [
      'Current cycle has concluded. Keep academic records ready for the 2027 application window.',
      'Registrations take place via National Scholarship Portal (NSP).'
    ],
    faqs: [
      {
        q: 'When will the new academic cycle open?',
        a: 'AICTE typically announces fresh sessions between July and August each year on scholarships.gov.in.'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'pre-matric-minority-scholarship',
    name: 'Pre-Matric Scholarship Scheme for Minorities (Previous Cycle)',
    hindiName: 'अल्पसंख्यक वर्ग हेतु प्री-मैट्रिक छात्रवृत्ति (सत्र समाप्त)',
    kannadaName: 'ಅಲ್ಪಸಂಖ್ಯಾತರಿಗೆ ಮೆಟ್ರಿಕ್-ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ',
    category: 'scholarships',
    ministry: 'Ministry of Minority Affairs',
    level: 'Centrally Sponsored',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: 'Up to ₹10,700/year (Tuition + Maintenance)',
    amountValue: 10700,
    applicationStatus: 'Expired / Closed',
    deadline: '15 September 2026',
    isExpired: true,
    expiredReason: 'Cutoff date of 15 September 2026 passed. Verification and merit processing currently active.',
    portalName: 'National Scholarship Portal',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: 'Financial support for minority students (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) in Class 9 & 10 with at least 50% marks.',
    overview: 'Encourages parents from minority communities to send their school-going children to school, lightens the financial burden of school education, and sustains effort towards higher completion rates.',
    eligibilityCriteria: [
      'Belong to notified minority community (Muslim, Christian, Sikh, Buddhist, Jain, Parsi).',
      'Studying in Class 9 or 10 in recognized Government or private school.',
      'Scored at least 50% marks in previous final exam.',
      'Annual parental income not exceeding ₹1,00,000.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['Minority'],
      maxIncome: 100000,
      minEducation: 'Class 8 / Middle School',
      states: 'all'
    },
    documentsRequired: [
      'Self-declaration of minority community',
      'Previous Class Report Card / Marksheet',
      'Income Certificate (< ₹1 Lakh)',
      'Aadhaar Card of student'
    ],
    stepsToApply: [
      'Application window for this cycle has concluded.',
      'Check Institute verification status on NSP if already submitted before cutoff.'
    ],
    faqs: [
      {
        q: 'Can students in classes below Class 9 apply?',
        a: 'Under the Right to Education (RTE) Act, elementary education (Class 1-8) is covered by state governments, so pre-matric scholarships now cover Class 9 and 10.'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'national-overseas-scholarship-sc',
    name: 'National Overseas Scholarship for SC/ST Candidates (Cycle 1)',
    hindiName: 'अनुसूचित जाति हेतु राष्ट्रीय समुद्रपारीय छात्रवृत्ति (प्रथम चक्र समाप्त)',
    kannadaName: 'ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ಅಭ್ಯರ್ಥಿಗಳಿಗೆ ರಾಷ್ಟ್ರೀಯ ವಿದೇಶಿ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    category: 'scholarships',
    ministry: 'Ministry of Social Justice and Empowerment',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Full Overseas Study Grant',
    maxBenefit: 'Full Tuition + $15,400 / £9,900 Annual Allowance',
    amountValue: 1800000,
    applicationStatus: 'Expired / Cycle 1 Closed',
    deadline: '31 July 2026',
    isExpired: true,
    expiredReason: 'Cycle 1 application portal closed on 31 July 2026. Selected candidate merit lists released.',
    portalName: 'NOS Portal (nosmsje.gov.in)',
    officialUrl: 'https://nosmsje.gov.in',
    shortDesc: 'Full foreign funding for low-income SC, DNT, and landless agricultural artisan students to pursue Masters and Ph.D. degrees abroad in top 500 QS universities.',
    overview: 'Facilitates meritorious students belonging to SC, De-notified Nomadic and Semi-Nomadic Tribes, and traditional artisans to pursue Master level courses and Ph.D. abroad in prestigious global institutions.',
    eligibilityCriteria: [
      'Belong to SC, De-notified Nomadic Tribes (DNT), or traditional artisan families.',
      'Secured unconditional admission offer from Top 500 QS World Ranked foreign university.',
      'Minimum 60% marks in qualifying Bachelor / Master degree.',
      'Total family income not exceeding ₹8,00,000 per annum.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['SC', 'DNT'],
      maxIncome: 800000,
      minEducation: 'Undergraduate / College Degree / B.Tech / B.Sc',
      states: 'all'
    },
    documentsRequired: [
      'Unconditional Offer Letter from Top 500 QS Foreign University',
      'Caste Certificate issued by SDM / Tehsildar',
      'Income Certificate (< ₹8.0 Lakh)',
      'Language Proficiency Score (IELTS / TOEFL / GRE / GMAT)',
      'Valid Indian Passport'
    ],
    stepsToApply: [
      'Cycle 1 applications closed on 31 July 2026.',
      'Aspirants can prepare offer letters and documentation for upcoming 2027 Cycle 1 intake.'
    ],
    faqs: [
      {
        q: 'Which countries are supported?',
        a: 'Universities in USA, UK, Canada, Australia, Germany, France, and other countries ranked in QS Top 500.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'pm-scholarship-capf-ar',
    name: 'Prime Minister’s Scholarship Scheme for CAPFs & Assam Rifles (WARB)',
    hindiName: 'केंद्रीय सशस्त्र पुलिस बल हेतु प्रधानमंत्री छात्रवृत्ति (सत्र समाप्त)',
    kannadaName: 'ಸಿಎಪಿಎಫ್ ಮತ್ತು ಅಸ್ಸಾಂ ರೈಫಲ್ಸ್‌ಗೆ ಪ್ರಧಾನ ಮಂತ್ರಿ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    category: 'scholarships',
    ministry: 'Ministry of Home Affairs / WARB',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹36,000/year (Girls) & ₹30,000/year (Boys)',
    amountValue: 36000,
    applicationStatus: 'Expired / Window Closed',
    deadline: '15 August 2026',
    isExpired: true,
    expiredReason: 'Online application window on WARB / NSP concluded on 15 August 2026.',
    portalName: 'National Scholarship Portal',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: 'Scholarships for dependent wards and widows of Central Armed Police Forces (CRPF, BSF, CISF, ITBP, SSB) and Assam Rifles personnel pursuing technical degrees.',
    overview: 'Encourages higher technical and professional education for the dependent wards & widows of Central Armed Police Forces & Assam Rifles personnel martyred or disabled in the line of national duty.',
    eligibilityCriteria: [
      'Dependent wards and widows of deceased or disabled CAPFs / Assam Rifles personnel.',
      'Scored minimum 60% marks in Class 12 / Diploma / Graduation.',
      'Pursuing recognized technical / professional degree (Engineering, MBBS, Dental, Nursing, etc.).'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['All'],
      maxIncome: 9999999,
      minEducation: 'Class 12 / Higher Secondary (10+2)',
      states: 'all'
    },
    documentsRequired: [
      'Serving / Martyr Certificate issued by Force Head Office / WARB',
      'Class 12 or Last Exam Marksheet',
      'College Bonafide Certificate & Fee Receipt',
      'Aadhaar Card'
    ],
    stepsToApply: [
      'Portal closed on 15 August 2026. Force Nodal Officers are currently verifying candidates.'
    ],
    faqs: [
      {
        q: 'Is this scholarship renewable?',
        a: 'Yes, awarded students receive continuous benefits throughout the course upon maintaining passing marks.'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'subhadra-yojana-phase1',
    name: 'Subhadra Yojana - Phase 1 Direct Financial Aid',
    hindiName: 'सुभद्रा योजना - प्रथम चरण प्रत्यक्ष सहायता (सत्र समाप्त)',
    kannadaName: 'ಸುಭದ್ರಾ ಯೋಜನೆ - ಹಂತ 1 ನೇರ ಆರ್ಥಿಕ ನೆರವು',
    category: 'women_child',
    ministry: 'Women & Child Development Department',
    level: 'State Specific (Odisha)',
    targetAudience: ['women'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹10,000 per year (₹50,000 over 5 years)',
    amountValue: 10000,
    applicationStatus: 'Expired / Phase 1 Closed',
    deadline: '15 September 2026',
    isExpired: true,
    expiredReason: 'Phase 1 registration cutoff ended on 15 September 2026. First installment disbursed; Phase 2 enrollments will open shortly.',
    portalName: 'Subhadra Portal (subhadra.odisha.gov.in)',
    officialUrl: 'https://subhadra.odisha.gov.in',
    shortDesc: 'Empowering eligible women aged 21-60 with ₹10,000 annual direct cash transfers in two installments to foster financial autonomy and savings.',
    overview: 'Flagship women empowerment scheme providing direct financial assistance to promote digital literacy, financial independence, and entrepreneurship among women.',
    eligibilityCriteria: [
      'Resident of Odisha aged 21 to 60 years.',
      'Belong to NFSA / SFSS ration card holding family.',
      'Family income not exceeding ₹2,50,000 per annum.',
      'Bank account must be Aadhaar enabled & NPCI DBT linked.'
    ],
    criteriaChecks: {
      personas: ['women'],
      categories: ['All'],
      maxIncome: 250000,
      minEducation: 'None',
      states: 'Odisha'
    },
    documentsRequired: [
      'Aadhaar Card with active mobile link',
      'Ration Card (NFSA / SFSS)',
      'Aadhaar Seeded Bank Account',
      'Self Declaration Form'
    ],
    stepsToApply: [
      'Phase 1 registrations concluded on 15 September 2026.',
      'Keep your bank account NPCI DBT mapped for upcoming Phase 2 window.'
    ],
    faqs: [
      {
        q: 'How is the fund disbursed?',
        a: 'Credited directly via Aadhaar Payment Bridge to the beneficiary woman’s personal bank account.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'maulana-azad-fellowship',
    name: 'Maulana Azad National Fellowship (MANF - Archived Session)',
    hindiName: 'मौलाना आज़ाद राष्ट्रीय अध्येतावृत्ति (अभिलेखागार सत्र)',
    kannadaName: 'ಮೌಲಾನಾ ಆಜಾದ್ ರಾಷ್ಟ್ರೀಯ ಫೆಲೋಶಿಪ್ (MANF)',
    category: 'scholarships',
    ministry: 'Ministry of Minority Affairs / UGC',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹31,000/month JRF + Contingency Grant',
    amountValue: 372000,
    applicationStatus: 'Expired / Scheme Archived',
    deadline: '30 June 2026',
    isExpired: true,
    expiredReason: 'Application cycle concluded. Existing awardees continue receiving DBT disbursements through UGC/Canara Bank portal.',
    portalName: 'UGC Fellowship Portal',
    officialUrl: 'https://ugc.ac.in',
    shortDesc: 'Five-year fellowship for minority students pursuing full-time regular M.Phil. and Ph.D. degrees in Science, Humanities, and Social Sciences.',
    overview: 'Provides financial support to research scholars belonging to Muslim, Christian, Sikh, Buddhist, Parsi, and Jain communities pursuing doctoral studies.',
    eligibilityCriteria: [
      'Minority community research scholar admitted to regular M.Phil / Ph.D.',
      'Cleared UGC-NET or CSIR-NET examination.',
      'Total annual family income less than ₹6,00,000.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['Minority'],
      maxIncome: 600000,
      minEducation: 'Doctorate / Ph.D. / Research Fellowship',
      states: 'all'
    },
    documentsRequired: [
      'NET Score Card / Fellowship Letter',
      'Ph.D. Admission / Registration letter',
      'Minority Community Certificate',
      'Income Certificate'
    ],
    stepsToApply: [
      'Application cycle archived.',
      'Existing fellows track monthly stipend disbursals via the Canara Bank scholarship portal.'
    ],
    faqs: [
      {
        q: 'What is the monthly stipend?',
        a: '₹31,000/month for Junior Research Fellow (JRF) and ₹35,000/month for Senior Research Fellow (SRF).'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'moma-merit-cum-means',
    name: 'Merit-cum-Means Scholarship for Professional and Technical Courses (CS)',
    hindiName: 'व्यावसायिक एवं तकनीकी पाठ्यक्रमों हेतु मेरिट-कम-मीन्स छात्रवृत्ति',
    kannadaName: 'ವೃತ್ತಿಪರ ಮತ್ತು ತಾಂತ್ರಿಕ ಕೋರ್ಸ್‌ಗಳಿಗೆ ಮೆರಿಟ್-ಕಮ್-ಮೀನ್ಸ್ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    category: 'scholarships',
    ministry: 'Ministry of Minority Affairs',
    level: 'Central Sector Scheme',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT) + Full Tuition Reimbursement',
    maxBenefit: 'Up to ₹20,000/yr (or 100% full course fee in 85+ listed institutes like IIT/NIT) + ₹1,000/mo maintenance',
    amountValue: 30000,
    applicationStatus: 'Open for 2026-27',
    deadline: '31 October 2026',
    isExpired: false,
    portalName: 'National Scholarship Portal (NSP)',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: 'Financial support for minority students (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) pursuing professional and technical degree courses such as Engineering (B.Tech), Medicine (MBBS), Architecture, and Pharmacy.',
    overview: 'Central Sector Scheme by Ministry of Minority Affairs providing financial assistance to poor and meritorious students belonging to minority communities to enable them to pursue professional and technical courses in recognized institutions across India.',
    eligibilityCriteria: [
      'Must belong to one of the six nationally notified religious-minority communities: Muslim, Christian, Sikh, Buddhist, Jain, or Parsi/Zoroastrian.',
      'Secured admission in recognized undergraduate or postgraduate professional/technical course (e.g., Engineering/B.Tech, MBBS, B.Arch, MCA, MBA).',
      'Secured at least 50% marks or equivalent grade in previous qualifying examination.',
      'Annual family income from all sources must not exceed ₹2,50,000.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['Minority', 'All'],
      religion: ['Islam', 'Christianity', 'Sikhism', 'Buddhism', 'Jainism', 'Zoroastrianism'],
      maxIncome: 250000,
      minEducation: 'Class 12 / Higher Secondary (10+2)',
      states: 'all'
    },
    documentsRequired: [
      'Self-declaration of Minority Community Certificate',
      'Previous Academic Marksheet (Class 12 or Graduation)',
      'Income Certificate issued by Tehsildar / SDO (< ₹2.5 Lakh)',
      'Fee Receipt of Current Academic Year',
      'Bonafide Student Certificate signed by College Principal',
      'Aadhaar Card with active mobile link for OTR'
    ],
    stepsToApply: [
      'Register on National Scholarship Portal (scholarships.gov.in) with One-Time Registration (OTR).',
      'Apply under Ministry of Minority Affairs -> Merit-cum-Means Scholarship Scheme.',
      'Upload minority declaration, income certificate, and fee receipt.',
      'Submit hard copy to Institute Nodal Officer for verification.'
    ],
    faqs: [
      {
        q: 'Are full course fees reimbursed for IIT/NIT students?',
        a: 'Yes, for 85+ premier institutions empanelled by MoMA (including IITs, NITs, IIMs, and AIIMS), the full course fee is reimbursed without the ₹20,000 ceiling.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'moma-post-matric-minorities',
    name: 'Post-Matric Scholarship Scheme for Minorities',
    hindiName: 'अल्पसंख्यक वर्ग हेतु पोस्ट-मैट्रिक छात्रवृत्ति योजना',
    kannadaName: 'ಅಲ್ಪಸಂಖ್ಯಾತರಿಗೆ ಮೆಟ್ರಿಕ್-ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ',
    category: 'scholarships',
    ministry: 'Ministry of Minority Affairs',
    level: 'Centrally Sponsored',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: 'Admission & Tuition Fee (up to ₹10,000/yr) + Up to ₹1,200/month Maintenance Allowance',
    amountValue: 22000,
    applicationStatus: 'Open for 2026-27',
    deadline: '31 October 2026',
    isExpired: false,
    portalName: 'National Scholarship Portal (NSP)',
    officialUrl: 'https://scholarships.gov.in',
    shortDesc: 'Higher secondary, diploma, undergraduate, and postgraduate scholarship for meritorious students from the six nationally notified minority communities.',
    overview: 'Provides scholarship support to minority community students studying from Class 11 up to Ph.D. level in government and recognized private schools, colleges, and universities.',
    eligibilityCriteria: [
      'Belong to notified religious minority (Muslim, Christian, Sikh, Buddhist, Jain, Parsi).',
      'Studying in Class 11, 12, ITI, Polytechnic Diploma, General Degree, or Master course.',
      'Scored minimum 50% marks in previous final examination.',
      'Annual parental income from all sources must not exceed ₹2,00,000.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['Minority', 'All'],
      religion: ['Islam', 'Christianity', 'Sikhism', 'Buddhism', 'Jainism', 'Zoroastrianism'],
      maxIncome: 200000,
      minEducation: 'Class 10 Pass / College',
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card of the Student',
      'Self-declaration of Minority Community',
      'Income Certificate (< ₹2.0 Lakh)',
      'Previous Year Marksheet (Class 10 / 12)',
      'College Admission Fee Receipt'
    ],
    stepsToApply: [
      'Submit OTR online on National Scholarship Portal.',
      'Fill in student academic profile, bank details, and submit application before deadline.'
    ],
    faqs: [
      {
        q: 'Can students pursuing general degrees (BA, B.Sc, B.Com) apply?',
        a: 'Yes, general undergraduate and postgraduate degree courses are fully covered under the Post-Matric scheme.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'pm-vikas-scheme',
    name: 'PM VIKAS (Pradhan Mantri Virasat Ka Samvardhan)',
    hindiName: 'प्रधानमंत्री विरासत का संवर्धन (पीएम विकास)',
    kannadaName: 'ಪಿಎಂ ವಿಕಾಸ್ (ಪ್ರಧಾನ ಮಂತ್ರಿ ವಿರಾಸತ್ ಕಾ ಸಂವರ್ಧನ್)',
    category: 'business',
    ministry: 'Ministry of Minority Affairs',
    level: 'Central Sector Scheme',
    targetAudience: ['artisan', 'youth', 'women'],
    benefitType: 'Skill Grant + Monthly Stipend + Credit Linkage',
    maxBenefit: 'Free NSQF Certified Skill Training + ₹1,500/month Stipend + MUDRA / KMDC Credit Linkage',
    amountValue: 50000,
    applicationStatus: 'Continuous Enrollment',
    deadline: 'Always Open',
    isExpired: false,
    portalName: 'Skill India Digital & MoMA',
    officialUrl: 'https://minorityaffairs.gov.in',
    shortDesc: 'Umbrella scheme combining skilling, entrepreneurship, leadership (Nai Roshni), education, and credit access for minority artisans, craftspeople, and youth.',
    overview: 'PM VIKAS integrates five former schemes (Seekho Aur Kamao, USTTAD, Hamari Dharohar, Nai Roshni, and Nai Manzil) into a comprehensive socio-economic empowerment ecosystem with certified skill training, stipends, and enterprise credit support.',
    eligibilityCriteria: [
      'Belong to one of the six nationally notified minority communities (Muslim, Christian, Sikh, Buddhist, Jain, Parsi).',
      'Age between 18 and 45 years.',
      'Artisan, craftsperson, school dropout, or unemployed youth aiming for vocational self-reliance.'
    ],
    criteriaChecks: {
      personas: ['artisan', 'youth', 'women'],
      categories: ['Minority', 'All'],
      religion: ['Islam', 'Christianity', 'Sikhism', 'Buddhism', 'Jainism', 'Zoroastrianism'],
      maxIncome: 500000,
      minEducation: 'None',
      states: 'all'
    },
    documentsRequired: [
      'Aadhaar Card',
      'Minority Community Self-Declaration',
      'Bank Account Passbook / Seeded Account',
      'Passport Size Photograph'
    ],
    stepsToApply: [
      'Enroll on Skill India Digital portal or via State Minority Development Corporations.',
      'Select trade and training partner institute.'
    ],
    faqs: [
      {
        q: 'Is there any course fee for candidates?',
        a: 'No, training is 100% free with government-sponsored assessment and stipend support.'
      }
    ],
    popular: false,
    featured: false
  },
  {
    id: 'karnataka-ssp-post-matric',
    name: 'Karnataka SSP Post-Matric Scholarship (SC/ST/OBC/Minorities)',
    hindiName: 'कर्नाटक राज्य छात्रवृत्ति पोर्टल (एसएसपी) पोस्ट-मैट्रिक छात्रवृत्ति',
    kannadaName: 'ಕರ್ನಾಟಕ ಎಸ್‌ಎಸ್‌ಪಿ ಮೆಟ್ರಿಕ್-ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ (SC/ST/OBC/ಅಲ್ಪಸಂಖ್ಯಾತರು)',
    category: 'scholarships',
    ministry: 'Social Welfare, BCWD & Directorate of Minorities, Karnataka',
    level: 'State Specific (Karnataka)',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT) & Fee Waiver',
    maxBenefit: '100% Tuition Fee Concession + Maintenance Allowance (₹1,500 - ₹3,500/month)',
    amountValue: 45000,
    applicationStatus: 'Open for 2026-27 (Karnataka SSP)',
    deadline: '30 November 2026',
    isExpired: false,
    portalName: 'Karnataka State Scholarship Portal (SSP)',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in',
    shortDesc: 'Single-window Karnataka portal for PUC, ITI, Diploma, Engineering, Medical, and Degree students covering full college fees, e-attestation, and maintenance allowance.',
    overview: 'Karnataka SSP is the unified state scholarship platform combining Social Welfare (SC/ST), Backward Classes Welfare (Cat-1, 2A, 2B, 3A, 3B), and Directorate of Minorities for paperless Kutumba-linked direct fee payments to universities and stipends to student accounts.',
    eligibilityCriteria: [
      'Permanent resident of Karnataka state with valid domicile.',
      'Belong to SC, ST, Category-1, 2A, 2B (Muslims), 3A, 3B, or Religious Minority.',
      'Admitted in recognized post-matric course (PUC, B.Tech, MBBS, B.Com, B.Sc, M.Tech, etc.).',
      'Annual family income <= ₹2.5 Lakh (SC/ST/Cat-1/Minorities) or <= ₹1.0 Lakh (2A/3A/3B).'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['SC', 'ST', 'OBC', 'Minority', '2A', '2B', '3A', '3B'],
      maxIncome: 250000,
      minEducation: 'Class 10 Pass / College',
      states: 'Karnataka'
    },
    documentsRequired: [
      'Aadhaar Number of Student & Parents',
      'Kutumba State Family ID',
      'RD Number of Caste & Income Certificate',
      'College Registration / USN Number',
      'e-Attested Fee Receipt & Marksheet'
    ],
    stepsToApply: [
      'Create SSP student account at ssp.postmatric.karnataka.gov.in using Aadhaar.',
      'Enter Kutumba ID to auto-populate family income & caste certificate details.',
      'Submit college admission and hostel details for electronic verification.'
    ],
    faqs: [
      {
        q: 'Which category covers Muslim students in Karnataka SSP?',
        a: 'In Karnataka state reservation, Muslim students are categorized under Category 2B or under the Directorate of Minorities quota.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'karnataka-vidyasiri-epass',
    name: 'Vidyasiri - Food & Accommodation Scheme (Karnataka ePASS)',
    hindiName: 'विद्यासिरी - भोजन एवं आवास योजना (कर्नाटक)',
    kannadaName: 'ವಿದ್ಯಾಸಿರಿ - ಊಟ ಮತ್ತು ವಸತಿ ಯೋಜನೆ (ಕರ್ನಾಟಕ ಇ-ಪಾಸ್)',
    category: 'scholarships',
    ministry: 'Backward Classes Welfare Department, Government of Karnataka',
    level: 'State Specific (Karnataka)',
    targetAudience: ['student'],
    benefitType: 'Direct Benefit Transfer (DBT)',
    maxBenefit: '₹1,500/month for 10 months (₹15,000/year living grant)',
    amountValue: 15000,
    applicationStatus: 'Open for 2026-27 (BCWD)',
    deadline: '15 November 2026',
    isExpired: false,
    portalName: 'Karnataka SSP & ePASS',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in',
    shortDesc: '₹1,500/month living stipend for Karnataka SC, ST, OBC (Cat-1, 2A, 2B, 3A, 3B), and minority students living in rented rooms or private PGs due to non-availability of hostel seats.',
    overview: 'Flagship Karnataka welfare scheme ensuring rural students do not drop out of higher education due to lodging and meal costs in urban university centers.',
    eligibilityCriteria: [
      'Karnataka domicile student studying in recognized post-matric course.',
      'Student native place must be at least 5 km away from the college location.',
      'Must NOT be admitted in any government, university, or grant-in-aid hostel.',
      'Family income limit: ₹2.5 Lakh for SC/ST/Cat-1/Minorities, ₹1.0 Lakh for 2A/2B/3A/3B.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['SC', 'ST', 'OBC', 'Minority', '2A', '2B', '3A', '3B'],
      maxIncome: 250000,
      minEducation: 'Class 10 Pass / College',
      states: 'Karnataka'
    },
    documentsRequired: [
      'SSP Student ID & Aadhaar Card',
      'Rental Agreement or House Owner Declaration',
      'Valid Caste & Income Certificate (RD Number)',
      'Bank Account Seeded with NPCI / Aadhaar'
    ],
    stepsToApply: [
      'Apply through the Karnataka SSP Post-Matric portal under the Vidyasiri / Food & Accommodation option.',
      'College Principal conducts e-attestation and forwards to Taluk Welfare Officer.'
    ],
    faqs: [
      {
        q: 'Can engineering students staying in private PG avail Vidyasiri?',
        a: 'Yes, all post-matric professional and general degree students residing outside departmental hostels are eligible.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'karnataka-arivu-education-loan',
    name: 'Arivu Education Loan Scheme (KMDC Karnataka)',
    hindiName: 'अरिवु रियायती शिक्षा ऋण योजना (केएमडीसी कर्नाटक)',
    kannadaName: 'ಅರಿವು ರಿಯಾಯಿತಿ ಶಿಕ್ಷಣ ಸಾಲ ಯೋಜನೆ (ಕೆಎಂಡಿಸಿ ಕರ್ನಾಟಕ)',
    category: 'scholarships',
    ministry: 'Directorate of Minorities / KMDC, Karnataka',
    level: 'State Specific (Karnataka)',
    targetAudience: ['student'],
    benefitType: 'Subsidized Low-Interest Education Loan',
    maxBenefit: '₹1,00,000 to ₹3,00,000/year (Up to ₹12 Lakhs total) at only 2% nominal interest',
    amountValue: 300000,
    applicationStatus: 'Open for 2026-27 (KMDC / KEA)',
    deadline: '31 October 2026',
    isExpired: false,
    portalName: 'KMDC Portal & KEA',
    officialUrl: 'https://kmdc.karnataka.gov.in',
    shortDesc: 'Highly subsidized 2% interest education loan for Karnataka religious minorities admitted to Engineering, MBBS, Dental, Architecture, MBA via KEA / CET / NEET.',
    overview: 'Karnataka Minorities Development Corporation (KMDC) releases tuition fee demand drafts directly to colleges through the Karnataka Examination Authority (KEA) to enable minority students to pursue professional engineering and medical degrees.',
    eligibilityCriteria: [
      'Permanent resident of Karnataka belonging to notified religious minority (Muslim, Christian, Jain, Buddhist, Sikh, Parsi).',
      'Secured seat through KEA CET / NEET in Engineering, Medical, Dental, Architecture, or Ayush.',
      'Annual family income not exceeding ₹3,50,000.',
      'Loan repayable after 1 year of course completion with nominal 2% service charge.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['Minority'],
      religion: ['Islam', 'Christianity', 'Sikhism', 'Buddhism', 'Jainism', 'Zoroastrianism'],
      maxIncome: 350000,
      minEducation: 'Class 12 / Higher Secondary (10+2)',
      states: 'Karnataka'
    },
    documentsRequired: [
      'KEA CET / NEET Admission Order & College Fee Structure',
      'Minority Certificate issued by Revenue Authority',
      'Income Certificate (< ₹3.5 Lakh)',
      'Aadhaar Card of Student & Parent Guarantor',
      'Surety Bond on stamp paper'
    ],
    stepsToApply: [
      'Register on KMDC loan portal (kmdc.karnataka.gov.in) with KEA CET number.',
      'Submit verification papers at KMDC District office.',
      'Sanctioned amount is transferred directly to KEA / college.'
    ],
    faqs: [
      {
        q: 'What is the repayment tenure for Arivu loan?',
        a: 'Repayment begins one year after course completion, spread across comfortable monthly installments at 2% nominal service charge.'
      }
    ],
    popular: true,
    featured: true
  },
  {
    id: 'karnataka-minorities-overseas-scholarship',
    name: 'Karnataka Directorate of Minorities Overseas Education Fellowship',
    hindiName: 'कर्नाटक अल्पसंख्यक समुद्रपारीय उच्च शिक्षा छात्रवृत्ति',
    kannadaName: 'ಕರ್ನಾಟಕ ಅಲ್ಪಸಂಖ್ಯಾತರ ವಿದೇಶಿ ಶಿಕ್ಷಣ ಫೆಲೋಶಿಪ್',
    category: 'scholarships',
    ministry: 'Directorate of Minorities, Government of Karnataka',
    level: 'State Specific (Karnataka)',
    targetAudience: ['student'],
    benefitType: 'Direct Foreign Grant',
    maxBenefit: '₹20,00,000 (₹20 Lakhs over 2 years @ ₹10 Lakh/yr) 100% Grant',
    amountValue: 2000000,
    applicationStatus: 'Open for 2026-27 (DOM Karnataka)',
    deadline: '15 November 2026',
    isExpired: false,
    portalName: 'Directorate of Minorities Karnataka (dom.karnataka.gov.in)',
    officialUrl: 'https://dom.karnataka.gov.in',
    shortDesc: 'Up to ₹20 Lakhs non-repayable fellowship grant for minority graduates of Karnataka pursuing Masters, MS, MBA, or Ph.D. degrees in top foreign universities worldwide.',
    overview: 'Sponsored by the Government of Karnataka to enable meritorious minority graduates to pursue postgraduate and doctoral research abroad in USA, UK, Germany, Canada, Australia, and European institutions.',
    eligibilityCriteria: [
      'Karnataka domicile student belonging to Muslim, Christian, Jain, Buddhist, Sikh, or Parsi community.',
      'Unconditional admission in recognized Top World Ranked foreign university.',
      'Minimum 60% marks in qualifying Bachelor degree.',
      'Total parental income from all sources must not exceed ₹8,00,000 per annum.'
    ],
    criteriaChecks: {
      personas: ['student'],
      categories: ['Minority'],
      religion: ['Islam', 'Christianity', 'Sikhism', 'Buddhism', 'Jainism', 'Zoroastrianism'],
      maxIncome: 800000,
      minEducation: 'Undergraduate / College Degree / B.Tech / B.Sc',
      states: 'Karnataka'
    },
    documentsRequired: [
      'Unconditional Offer Letter from Foreign University',
      'Minority Certificate & Karnataka Domicile Certificate',
      'Income Certificate (< ₹8 Lakh)',
      'Valid Passport & Student Visa Copy',
      'IELTS / TOEFL / GRE Scorecard'
    ],
    stepsToApply: [
      'Apply online on Directorate of Minorities portal (dom.karnataka.gov.in).',
      'Attend state scrutiny committee document verification in Bengaluru.',
      'Direct scholarship transfer in foreign exchange.'
    ],
    faqs: [
      {
        q: 'Is this scholarship a grant or loan?',
        a: 'It is a 100% non-repayable government grant of up to ₹20 Lakhs.'
      }
    ],
    popular: true,
    featured: false
  },
  {
    id: 'karnataka-free-coaching-upsc-gate',
    name: 'Karnataka Free Residential Coaching & Stipend Scheme',
    hindiName: 'कर्नाटक निःशुल्क आवासीय कोचिंग एवं वजीफा योजना',
    kannadaName: 'ಕರ್ನಾಟಕ ಉಚಿತ ವಸತಿ ತರಬೇತಿ ಮತ್ತು ಶಿಷ್ಯವೇತನ ಯೋಜನೆ',
    category: 'scholarships',
    ministry: 'Directorate of Minorities & Social Welfare, Karnataka',
    level: 'State Specific (Karnataka)',
    targetAudience: ['youth', 'student'],
    benefitType: '100% Free Coaching + Monthly Stipend',
    maxBenefit: 'Free Premier Institute Coaching (UPSC/KPSC/GATE/Banking) + ₹5,000/month Stipend',
    amountValue: 75000,
    applicationStatus: 'Open for 2026-27 Batch',
    deadline: '31 October 2026',
    isExpired: false,
    portalName: 'dom.karnataka.gov.in & sw.karnataka.gov.in',
    officialUrl: 'https://dom.karnataka.gov.in',
    shortDesc: 'Free 9-month residential coaching in top academies in Bengaluru/Delhi for UPSC (IAS/IPS), KPSC (KAS), Banking, and GATE with ₹5,000 monthly living allowance.',
    overview: 'Empowers youth from SC, ST, OBC (Cat-1, 2A, 2B, 3A, 3B), and minority communities with intense competitive exam preparation and complete institutional sponsorship.',
    eligibilityCriteria: [
      'Domicile of Karnataka state with Bachelor degree or in final year.',
      'Belong to SC, ST, OBC, or Notified Religious Minority community.',
      'Selection based on Karnataka State Level Common Entrance Test.',
      'Family income under ₹5,00,000 per annum.'
    ],
    criteriaChecks: {
      personas: ['youth', 'student'],
      categories: ['SC', 'ST', 'OBC', 'Minority', '2A', '2B', '3A', '3B'],
      maxIncome: 500000,
      minEducation: 'Undergraduate / College Degree / B.Tech / B.Sc',
      states: 'Karnataka'
    },
    documentsRequired: [
      'Graduation Certificate / Marksheet',
      'Caste & Income Certificate',
      'Karnataka Domicile Proof',
      'Aadhaar Card'
    ],
    stepsToApply: [
      'Register for Common Entrance Exam on Directorate of Minorities or Social Welfare portal.',
      'Merit-listed candidates get admission in top empanelled coaching institutes in Bengaluru.'
    ],
    faqs: [
      {
        q: 'Are engineering graduates preparing for GATE covered?',
        a: 'Yes, specialized technical batches for GATE and PSUs are fully sponsored under this initiative.'
      }
    ],
    popular: false,
    featured: false
  }
,
  {
    "id": "pmksy-irrigation-scheme",
    "name": "Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)",
    "hindiName": "प्रधानमंत्री कृषि सिंचाई योजना (पीएमकेएसवाई)",
    "kannadaName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಕೃಷಿ ಸಿಂಚಾಯಿ ಯೋಜನೆ (PMKSY)",
    "category": "agriculture",
    "ministry": "Ministry of Agriculture & Farmers Welfare / Ministry of Jal Shakti",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "farmer"
    ],
    "benefitType": "Direct Capital Subsidy & Micro-Irrigation",
    "maxBenefit": "Up to 55% subsidy for Small & Marginal Farmers (45% for others) on Drip & Sprinkler Systems",
    "amountValue": 45000,
    "applicationStatus": "Open for 2026-27 (State Horticulture / Agri Depts)",
    "deadline": "Continuous 365 Days",
    "isExpired": false,
    "portalName": "PMKSY National Portal",
    "officialUrl": "https://pmksy.gov.in",
    "shortDesc": "\"Har Khet Ko Pani\" and \"Per Drop More Crop\" micro-irrigation subsidies providing modern drip and sprinkler systems to improve farm water efficiency.",
    "overview": "PMKSY expands cultivable area under assured irrigation, improves on-farm water use efficiency through precision drip and sprinkler systems, enhances recharge of aquifers, and promotes sustainable water conservation practices.",
    "eligibilityCriteria": [
      "All farmers cultivating agricultural land (owner-cultivators, tenant farmers, and members of water user groups).",
      "Subsidy up to 55% of benchmark cost for Small & Marginal Farmers (landholding <= 2 hectares).",
      "Subsidy up to 45% of benchmark cost for Other Farmers.",
      "Must possess verified land ownership records (Pahani / RTC / 7/12 extract)."
    ],
    "criteriaChecks": {
      "personas": [
        "farmer"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card of the Farmer",
      "Land Ownership Proof (RTC / Khatauni / Patta / 7/12 Extract)",
      "Water Source Availability Certificate / Well / Borewell NOC",
      "Bank Account Passbook (Aadhaar linked)",
      "Soil & Water Testing Report (where applicable)"
    ],
    "stepsToApply": [
      "Register on State Agriculture / Horticulture DBT portal or pmksy.gov.in.",
      "Select micro-irrigation equipment (Drip or Sprinkler) and empanelled manufacturer.",
      "Field inspection is conducted by District Horticulture / Agriculture Officer.",
      "Subsidy amount is directly credited to beneficiary bank account or manufacturer after installation."
    ],
    "faqs": [
      {
        "q": "How much water can drip irrigation save compared to flood irrigation?",
        "a": "Micro-irrigation saves 40% to 60% of irrigation water while increasing crop yield by 20% to 35%."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "soil-health-card-scheme",
    "name": "Soil Health Card Scheme",
    "hindiName": "मृदा स्वास्थ्य कार्ड योजना",
    "kannadaName": "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಯೋಜನೆ",
    "category": "agriculture",
    "ministry": "Ministry of Agriculture and Farmers Welfare",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "farmer"
    ],
    "benefitType": "100% Free Soil Nutrient Testing & Advisory",
    "maxBenefit": "Free 12-parameter soil lab testing + customized crop-wise fertilizer dosage card every 2 years",
    "amountValue": 5000,
    "applicationStatus": "Continuous 365 Days",
    "deadline": "Continuous 365 Days",
    "isExpired": false,
    "portalName": "Soil Health Management Portal",
    "officialUrl": "https://soilhealth.dac.gov.in",
    "shortDesc": "Periodic soil fertility assessment across 12 chemical & physical parameters with expert crop nutrient recommendations to reduce input costs and increase yields.",
    "overview": "Provides Soil Health Cards to every farm holding in India every 2 years, reporting the nutrient status across 12 parameters (N, P, K, S, Zn, Fe, Cu, Mn, Bo, pH, EC, OC) and advising judicious chemical fertilizer and bio-fertilizer usage.",
    "eligibilityCriteria": [
      "All farmers cultivating agricultural land in India.",
      "Soil samples are collected by agriculture extension staff or Village Level Entrepreneurs (VLEs).",
      "Completely free of cost to the farmer."
    ],
    "criteriaChecks": {
      "personas": [
        "farmer"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card",
      "Land Survey Number / Khasra details",
      "Mobile Number for SMS alerts and card download"
    ],
    "stepsToApply": [
      "Soil samples are collected from grid points across farm holdings.",
      "Samples are tested in district/sub-divisional Soil Testing Laboratories (STLs).",
      "Download Soil Health Card online at soilhealth.dac.gov.in using State, District, and Farmer Name."
    ],
    "faqs": [
      {
        "q": "How does the Soil Health Card reduce farming costs?",
        "a": "By preventing over-application of costly chemical fertilizers like urea and DAP, saving ₹2,000 - ₹5,000 per acre while improving soil biology."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "enam-national-agriculture-market",
    "name": "e-NAM (National Agriculture Market)",
    "hindiName": "राष्ट्रीय कृषि बाजार (ई-नाम)",
    "kannadaName": "ಇ-ನಾಮ್ (ರಾಷ್ಟ್ರೀಯ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ)",
    "category": "agriculture",
    "ministry": "Ministry of Agriculture and Farmers Welfare",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "farmer"
    ],
    "benefitType": "Digital Trading Platform & Transparent Price Discovery",
    "maxBenefit": "Access to 1,361+ wholesale APMC mandis across 27 States/UTs with unified national trading licence",
    "amountValue": 25000,
    "applicationStatus": "Continuous Registration",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "National Agriculture Market Portal",
    "officialUrl": "https://enam.gov.in",
    "shortDesc": "Pan-India electronic trading portal networking existing APMC mandis to create a unified national market for agricultural commodities with online bidding and direct bank settlement.",
    "overview": "e-NAM is an innovative pan-India electronic trading portal that networks physical wholesale APMC mandis into a single online trading platform, enabling competitive pan-India bidding, quality assaying, electronic warehouse receipts, and direct online bank payments.",
    "eligibilityCriteria": [
      "All farmers, Farmer Producer Organisations (FPOs), traders, and buyers operating in notified APMC mandis.",
      "Commodity must be brought to an e-NAM integrated mandi for automated assaying, weighing, and electronic auctioning."
    ],
    "criteriaChecks": {
      "personas": [
        "farmer"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card",
      "Bank Account Passbook / IFSC details (for instant sale payment)",
      "Mandi Gate Entry Slip",
      "Mobile Number linked with Aadhaar"
    ],
    "stepsToApply": [
      "Register free on enam.gov.in or e-NAM Mobile App.",
      "Bring farm produce to nearest e-NAM mandi gate and receive lot barcode.",
      "Quality assaying is conducted and lot details uploaded for online pan-India bidding.",
      "Accept highest competitive bid and receive payment directly into your bank account."
    ],
    "faqs": [
      {
        "q": "Does e-NAM eliminate commission agent exploitation?",
        "a": "Yes, transparent electronic auctions and online bidding ensure farmers get the best prevailing price without middleman cartels."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "pm-kusum-solar-scheme",
    "name": "PM-KUSUM (Kisan Urja Suraksha evam Utthaan Mahabhiyan)",
    "hindiName": "पीएम-कुसुम (किसान ऊर्जा सुरक्षा एवं उत्थान महाभियान)",
    "kannadaName": "ಪಿಎಂ-ಕುಸುಮ್ (ಕಿಸಾನ್ ಊರ್ಜಾ ಸುರಕ್ಷಾ ಏವಂ ಉತ್ಥಾನ್ ಮಹಾಭಿಯಾನ್)",
    "category": "agriculture",
    "ministry": "Ministry of New and Renewable Energy",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "farmer"
    ],
    "benefitType": "Up to 60% Solar Pump Capital Subsidy + Grid Income",
    "maxBenefit": "60% subsidy on Standalone Solar Pumps (Component B) & Feeder Solarisation + power sale revenue",
    "amountValue": 180000,
    "applicationStatus": "Open for 2026-27 (State Renewable Agencies)",
    "deadline": "31 December 2026",
    "isExpired": false,
    "portalName": "PM-KUSUM National Portal",
    "officialUrl": "https://pmkusum.mnre.gov.in",
    "shortDesc": "Solarization of farm water pumps eliminating diesel costs, providing reliable daytime irrigation, and enabling farmers to sell surplus solar power to DISCOMs.",
    "overview": "PM-KUSUM de-dieselizes the agricultural sector by replacing expensive diesel pumps with solar water pumps (Component B), solarizing existing grid-connected agriculture pumps (Component C), and setting up small decentralized solar plants on barren/fallow farmland (Component A).",
    "eligibilityCriteria": [
      "Individual farmers, groups of farmers, FPOs, and water user associations.",
      "Farmer contributes only 10% of total cost; Central Government provides 30% and State Government provides 30% subsidy (remaining 30% via bank loan).",
      "Applicable for 3 HP, 5 HP, 7.5 HP, and 10 HP solar submersible/surface pumps."
    ],
    "criteriaChecks": {
      "personas": [
        "farmer"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card",
      "Land Ownership Documents (Khatauni / RTC / Patta)",
      "Bank Account Passbook",
      "Existing electricity connection number (for Component C solarisation)",
      "Passport size photograph"
    ],
    "stepsToApply": [
      "Apply online on State Renewable Energy Development Agency portal (e.g., KREDL in Karnataka, UPNEDA in UP, MEDA in Maharashtra) or pmkusum.mnre.gov.in.",
      "Pay 10% farmer share after application scrutiny.",
      "Certified vendor installs solar panels, pump controller, and motor on farm."
    ],
    "faqs": [
      {
        "q": "Can farmers earn money by selling solar power?",
        "a": "Yes, under Component A & C, surplus solar power generated during off-irrigation days is fed into the state grid, earning farmers steady monthly income."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "agriculture-infrastructure-fund",
    "name": "Agriculture Infrastructure Fund (AIF)",
    "hindiName": "कृषि अवसंरचना कोष (एआईएफ)",
    "kannadaName": "ಕೃಷಿ ಮೂಲಸೌಕರ್ಯ ನಿಧಿ (AIF)",
    "category": "agriculture",
    "ministry": "Ministry of Agriculture and Farmers Welfare",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "farmer",
      "artisan"
    ],
    "benefitType": "3% Interest Subvention + CGTMSE Credit Guarantee",
    "maxBenefit": "Medium-to-long term debt financing up to ₹2 Crore with 3% interest subvention for up to 7 years",
    "amountValue": 500000,
    "applicationStatus": "Open for FY 2026-27",
    "deadline": "Continuous 365 Days",
    "isExpired": false,
    "portalName": "Agriculture Infrastructure Fund Portal",
    "officialUrl": "https://agriinfra.dac.gov.in",
    "shortDesc": "Financing facility for post-harvest management projects, cold stores, silos, assaying units, and e-marketing platforms for farmers, FPOs, and agri-entrepreneurs.",
    "overview": "A ₹1 Lakh Crore medium-to-long term debt financing facility providing 3% per annum interest subvention and CGTMSE credit guarantee fee coverage for setting up post-harvest infrastructure, cold chain logistics, sorting & grading units, ripening chambers, and primary processing centres.",
    "eligibilityCriteria": [
      "Primary Agricultural Credit Societies (PACS), Marketing Cooperative Societies, FPOs, SHGs, Joint Liability Groups, and Agri-entrepreneurs.",
      "Loans up to ₹2 Crore qualify for 3% per annum interest subvention for a maximum period of 7 years.",
      "Credit guarantee coverage available under CGTMSE for loans up to ₹2 Crore."
    ],
    "criteriaChecks": {
      "personas": [
        "farmer",
        "artisan"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Detailed Project Report (DPR)",
      "Land records / Lease deed for project site",
      "Entity Registration Certificate / Aadhaar / PAN",
      "Audited Financials (for existing firms) or Bank statement"
    ],
    "stepsToApply": [
      "Register and submit project proposal online at agriinfra.dac.gov.in.",
      "Ministry evaluates DPR and forwards loan request to chosen commercial/cooperative bank.",
      "Bank sanctions loan with automatic 3% interest subvention mapping."
    ],
    "faqs": [
      {
        "q": "What is the repayment moratorium period?",
        "a": "Moratorium for repayment under AIF varies from minimum 6 months up to a maximum of 2 years depending on the project type."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "rkvy-agriculture-development",
    "name": "Rashtriya Krishi Vikas Yojana (RKVY-RAFTAAR)",
    "hindiName": "राष्ट्रीय कृषि विकास योजना (रफ्तार)",
    "kannadaName": "ರಾಷ್ಟ್ರೀಯ ಕೃಷಿ ವಿಕಾಸ ಯೋಜನೆ (RKVY-ರಫ್ತಾರ್)",
    "category": "agriculture",
    "ministry": "Ministry of Agriculture and Farmers Welfare",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "farmer",
      "youth"
    ],
    "benefitType": "Grant-in-aid & Agri-Startup Incubation",
    "maxBenefit": "₹5 Lakhs (Idea Stage) & up to ₹25 Lakhs (Seed Stage) grant for agri-startups, plus farm mechanization subsidies",
    "amountValue": 250000,
    "applicationStatus": "Open for 2026-27 Cohort",
    "deadline": "30 November 2026",
    "isExpired": false,
    "portalName": "RKVY Knowledge Network",
    "officialUrl": "https://rkvy.nic.in",
    "shortDesc": "State-led holistic agricultural development scheme fostering farm mechanization, infrastructure, and financial grants for innovative agribusiness startups.",
    "overview": "RKVY-RAFTAAR empowers state governments with flexibility to invest in public agriculture infrastructure, value chain addition, custom hiring centres for farm machinery, and incubation grants for youth developing agri-tech and food processing innovations.",
    "eligibilityCriteria": [
      "Progressive farmers, youth entrepreneurs, agri-graduates, and startups in agriculture and allied domains.",
      "Agri-entrepreneurs selected through designated Knowledge Partners (IARI, MANAGE, state agricultural universities).",
      "Idea/Pre-seed stage: up to ₹5 Lakhs grant; Seed stage: up to ₹25 Lakhs grant (85% grant, 15% founder contribution)."
    ],
    "criteriaChecks": {
      "personas": [
        "farmer",
        "youth"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Agri-Startup Pitch Deck / Business Plan",
      "Aadhaar Card & PAN Card",
      "DPIIT Recognition Certificate (if incorporated)",
      "Educational / Technical Qualification proof"
    ],
    "stepsToApply": [
      "Apply online through empanelled RKVY Agribusiness Incubators (R-ABIs).",
      "Undergo 2-month intensive agri-incubation and mentoring program.",
      "Pitch before National Selection Committee for direct grant disbursement."
    ],
    "faqs": [
      {
        "q": "Do founders need to repay the RKVY startup grant?",
        "a": "No, funding under the Agri-Entrepreneurship Orientation is a 100% non-repayable grant-in-aid."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "ayushman-arogya-mandir",
    "name": "Ayushman Bharat - Ayushman Arogya Mandirs (Health & Wellness Centres)",
    "hindiName": "आयुष्मान भारत - आयुष्मान आरोग्य मंदिर (स्वास्थ्य एवं कल्याण केंद्र)",
    "kannadaName": "ಆಯುಷ್ಮಾನ್ ಭಾರತ - ಆಯುಷ್ಮಾನ್ ಆರೋಗ್ಯ ಮಂದಿರಗಳು",
    "category": "health",
    "ministry": "Ministry of Health and Family Welfare",
    "level": "National Health Mission",
    "targetAudience": [
      "all",
      "senior",
      "women",
      "farmer"
    ],
    "benefitType": "100% Free Primary Healthcare, Diagnostics & Medicine",
    "maxBenefit": "Free CPHC care, 172+ essential medicines, 63+ diagnostic tests & e-Sanjeevani tele-consultation",
    "amountValue": 15000,
    "applicationStatus": "Continuous 365 Days",
    "deadline": "Continuous 365 Days",
    "isExpired": false,
    "portalName": "Ayushman Arogya Mandir Portal",
    "officialUrl": "https://ab-hwc.nhp.gov.in",
    "shortDesc": "Upgraded primary healthcare centres providing comprehensive local care, NCD screening (diabetes, hypertension, cancer), free diagnostics, and specialist telemedicine.",
    "overview": "Ayushman Arogya Mandirs (formerly Health & Wellness Centres) transform India’s Sub-Health Centres and Primary Health Centres into 1.6+ Lakh wellness hubs providing 12 expanded healthcare packages, free essential drugs, free point-of-care diagnostics, and specialist doctor tele-consultation via e-Sanjeevani.",
    "eligibilityCriteria": [
      "Universal entitlement for every resident Indian citizen regardless of income or age.",
      "No registration fees, consultation charges, or charges for diagnostic tests and prescribed generic medicines.",
      "Comprehensive annual screening for all citizens aged 30+ for hypertension, diabetes, and oral/breast/cervical cancers."
    ],
    "criteriaChecks": {
      "personas": [
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card (or ABHA Health ID)",
      "Previous Medical Prescription / Records (if any)"
    ],
    "stepsToApply": [
      "Walk into your nearest Ayushman Arogya Mandir in your village, ward, or neighborhood.",
      "Create your 14-digit ABHA (Ayushman Bharat Health Account) card instantly.",
      "Consult Community Health Officer (CHO) or Doctor, undergo free diagnostics, and collect free medicines."
    ],
    "faqs": [
      {
        "q": "What is e-Sanjeevani tele-consultation available at these centres?",
        "a": "It connects patients at rural wellness centres directly with specialist doctors (cardiologists, pediatricians, gynecologists) at medical colleges via high-definition video conferencing."
      }
    ],
    "popular": true,
    "featured": true
  },
  {
    "id": "pm-abhim-health-infrastructure",
    "name": "PM Ayushman Bharat Health Infrastructure Mission (PM-ABHIM)",
    "hindiName": "पीएम आयुष्मान भारत स्वास्थ्य अवसंरचना मिशन",
    "kannadaName": "ಪಿಎಂ ಆಯುಷ್ಮಾನ್ ಭಾರತ ಆರೋಗ್ಯ ಮೂಲಸೌಕರ್ಯ ಮಿಷನ್",
    "category": "health",
    "ministry": "Ministry of Health and Family Welfare",
    "level": "Centrally Sponsored & Central Sector",
    "targetAudience": [
      "all"
    ],
    "benefitType": "Integrated Public Health Labs & Critical Care Hospital Blocks",
    "maxBenefit": "State-of-the-art critical care hospital beds, district surveillance units, and pandemic preparedness",
    "amountValue": 50000,
    "applicationStatus": "Continuous Implementation",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Ministry of Health & Family Welfare",
    "officialUrl": "https://pmabhim.mohfw.gov.in",
    "shortDesc": "India's largest pan-India health infrastructure initiative strengthening 730+ integrated public health labs and 600+ critical care hospital blocks across all districts.",
    "overview": "A ₹64,180 Crore national health infrastructure scheme aimed at closing critical gaps in healthcare networks, surveillance, and health research by building 24x7 Critical Care Hospital Blocks in district hospitals, setting up integrated public health labs in all 730+ districts, and 50+ biosafety units.",
    "eligibilityCriteria": [
      "All Indian citizens needing critical care, emergency trauma support, and advanced laboratory diagnosis at government healthcare facilities.",
      "Universal public infrastructure available to all patients without out-of-pocket commercial rates."
    ],
    "criteriaChecks": {
      "personas": [
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Hospital Admission Slip / Emergency Referral",
      "Aadhaar Card / ABHA ID"
    ],
    "stepsToApply": [
      "Avail critical care facilities and advanced diagnostic labs at upgraded District Government Hospitals and Medical Colleges."
    ],
    "faqs": [
      {
        "q": "How does PM-ABHIM help in disease outbreaks?",
        "a": "It establishes district-level public health laboratories capable of testing infectious diseases locally without sending samples to distant national labs."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "pm-janaushadhi-pariyojana",
    "name": "Pradhan Mantri Bhartiya Janaushadhi Pariyojana (PMBJP)",
    "hindiName": "प्रधानमंत्री भारतीय जनऔषधि परियोजना",
    "kannadaName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಭಾರತೀಯ ಜನೌಷಧಿ ಪರಿಯೋಜನೆ (PMBJP)",
    "category": "health",
    "ministry": "Ministry of Chemicals and Fertilizers",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "all",
      "senior",
      "farmer",
      "women"
    ],
    "benefitType": "50% to 90% Subsidized Generic Medicines & Surgical Items",
    "maxBenefit": "WHO-GMP quality generic medicines at 50-90% lower prices than branded equivalents across 10,000+ Kendras",
    "amountValue": 20000,
    "applicationStatus": "Continuous 365 Days",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Pharmaceuticals & Medical Devices Bureau of India (PMBI)",
    "officialUrl": "https://janaushadhi.gov.in",
    "shortDesc": "Makes quality generic medicines, nutritional supplements, and ₹1 Suvidha oxo-biodegradable sanitary pads accessible and affordable to all citizens.",
    "overview": "PMBJP operates 10,000+ Pradhan Mantri Bhartiya Janaushadhi Kendras across India, retailing 1,965+ generic medicines and 293 surgical devices adhering to WHO-GMP standards at prices 50% to 90% cheaper than branded market formulations, including ₹1 Suvidha sanitary pads.",
    "eligibilityCriteria": [
      "Open to all citizens across India without any income, caste, or category restriction.",
      "Purchase requires only a valid doctor prescription for scheduled pharmaceutical drugs."
    ],
    "criteriaChecks": {
      "personas": [
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Doctor Prescription (for scheduled medicines)",
      "Cash / UPI / Card for retail subsidized purchase"
    ],
    "stepsToApply": [
      "Locate your nearest Kendra via the \"Janaushadhi Sugam\" Mobile App or janaushadhi.gov.in.",
      "Show your prescription and purchase authentic WHO-GMP certified generic medicines at heavily subsidized rates."
    ],
    "faqs": [
      {
        "q": "Are Janaushadhi generic medicines as effective as branded medicines?",
        "a": "Yes, each batch is rigorously tested at NABL-accredited laboratories to ensure therapeutic equivalence and high bio-availability."
      }
    ],
    "popular": true,
    "featured": true
  },
  {
    "id": "national-health-mission-nhm",
    "name": "National Health Mission (NHM - NRHM & NUHM)",
    "hindiName": "राष्ट्रीय स्वास्थ्य मिशन (एनएचएम)",
    "kannadaName": "ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ಮಿಷನ್ (NHM)",
    "category": "health",
    "ministry": "Ministry of Health and Family Welfare",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "all",
      "women"
    ],
    "benefitType": "Free Maternal, Child & Emergency Health Services (JSSK & JSY)",
    "maxBenefit": "100% cashless hospital deliveries, free C-sections, 108/102 free ambulance, and newborn sick-care",
    "amountValue": 30000,
    "applicationStatus": "Continuous 365 Days",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "National Health Mission Portal",
    "officialUrl": "https://nhm.gov.in",
    "shortDesc": "Unified national health delivery ensuring zero out-of-pocket institutional child delivery, maternal health subsidies, free ambulances, and communicable disease control.",
    "overview": "NHM encompasses the National Rural Health Mission (NRHM) and National Urban Health Mission (NUHM), guaranteeing free institutional deliveries, free C-sections, free drugs and diagnostics for pregnant women and sick neonates under Janani Shishu Suraksha Karyakram (JSSK), and cash incentives under Janani Suraksha Yojana (JSY).",
    "eligibilityCriteria": [
      "All pregnant women delivering in public health institutions (PHCs, CHCs, District Hospitals).",
      "Sick infants up to 1 year of age receiving care at Special Newborn Care Units (SNCUs).",
      "All citizens requiring emergency medical transport (toll-free 108 emergency / 102 maternal ambulance)."
    ],
    "criteriaChecks": {
      "personas": [
        "all",
        "women"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card of Mother",
      "MCP (Mother and Child Protection) Card",
      "Bank Account Passbook (for JSY cash incentive)"
    ],
    "stepsToApply": [
      "Contact local ASHA or ANM worker during pregnancy.",
      "Undergo 4 antenatal check-ups (ANCs) at government health facility.",
      "Avail 100% free institutional delivery with zero expense on food, medicines, blood, or transport."
    ],
    "faqs": [
      {
        "q": "What is the cash assistance under Janani Suraksha Yojana (JSY)?",
        "a": "Rural mothers receive ₹1,400 in Low Performing States (₹700 in others) and urban mothers receive ₹1,000 for institutional hospital delivery."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "mission-indradhanush-immunisation",
    "name": "Mission Indradhanush (Intensified Mission Indradhanush / U-WIN)",
    "hindiName": "मिशन इंद्रधनुष (सघन टीकाकरण अभियान)",
    "kannadaName": "ಮಿಷನ್ ಇಂದ್ರಧನುಷ್ (ತೀವ್ರ ಲಸಿಕಾಕರಣ ಅಭಿಯಾನ)",
    "category": "health",
    "ministry": "Ministry of Health and Family Welfare",
    "level": "National Mission",
    "targetAudience": [
      "women",
      "all"
    ],
    "benefitType": "100% Free Complete Immunisation for Children & Pregnant Women",
    "maxBenefit": "Free vaccination against 12 life-threatening diseases with digital U-WIN vaccination certificate",
    "amountValue": 12000,
    "applicationStatus": "Continuous Drives",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "U-WIN Digital Immunisation Platform",
    "officialUrl": "https://uwin.mohfw.gov.in",
    "shortDesc": "Immunisation drive vaccinating all unvaccinated children under 5 and pregnant women against diphtheria, pertussis, tetanus, polio, measles, rubella, hepatitis B, and rotavirus.",
    "overview": "Mission Indradhanush targets unvaccinated and partially vaccinated children and pregnant mothers across all districts, delivering universal immunization against 12 preventable diseases (Diphtheria, Whooping Cough, Tetanus, Polio, Tuberculosis, Hepatitis B, Meningitis/Pneumonia due to Hib, Rotavirus, PCV, Measles, Rubella, and Japanese Encephalitis) tracked digitally via the U-WIN portal.",
    "eligibilityCriteria": [
      "All children from birth up to 5 years of age who have missed routine vaccine doses.",
      "All pregnant women requiring Tetanus and adult Diphtheria (Td) immunization.",
      "Available completely free at all government hospitals, PHCs, Sub-Centres, and Anganwadis."
    ],
    "criteriaChecks": {
      "personas": [
        "women",
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Mother / Child Aadhaar Card or Parent Mobile Number",
      "Child Immunization Card / MCP Card"
    ],
    "stepsToApply": [
      "Register on uwin.mohfw.gov.in or walk in at any government health centre or vaccination session.",
      "Receive age-appropriate vaccines from ANM/Nursing officer.",
      "Download digital QR-coded vaccination certificate instantly on your mobile."
    ],
    "faqs": [
      {
        "q": "Is private vaccination necessary if government vaccines are taken?",
        "a": "No, all government vaccines under Universal Immunization Programme are of the highest WHO-certified quality and stored in cold-chain monitored facilities."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "pm-national-dialysis-programme",
    "name": "Pradhan Mantri National Dialysis Programme (PMNDP)",
    "hindiName": "प्रधानमंत्री राष्ट्रीय डायलिसिस कार्यक्रम",
    "kannadaName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ರಾಷ್ಟ್ರೀಯ ಡಯಾಲಿಸಿಸ್ ಕಾರ್ಯಕ್ರಮ",
    "category": "health",
    "ministry": "Ministry of Health and Family Welfare",
    "level": "Centrally Sponsored (under NHM)",
    "targetAudience": [
      "all",
      "senior"
    ],
    "benefitType": "100% Free Haemodialysis & Peritoneal Dialysis",
    "maxBenefit": "Complete cashless dialysis sessions at District Hospitals for all BPL renal failure patients",
    "amountValue": 150000,
    "applicationStatus": "Continuous 365 Days",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "National Dialysis Portal",
    "officialUrl": "https://dialysis.nhp.gov.in",
    "shortDesc": "Provides free haemodialysis and peritoneal dialysis services at government district hospitals to all Below Poverty Line kidney failure patients, saving thousands monthly.",
    "overview": "PMNDP offers 100% free haemodialysis and automated peritoneal dialysis services to all Below Poverty Line (BPL) patients suffering from End Stage Renal Disease (ESRD) across 650+ district hospitals nationwide, saving families ₹20,000 - ₹30,000 per month in out-of-pocket medical expenditure.",
    "eligibilityCriteria": [
      "Patients diagnosed with End Stage Renal Disease (ESRD) requiring regular renal replacement therapy.",
      "100% free of cost for all Below Poverty Line (BPL) cardholders, NFSA ration cardholders, and Ayushman Bharat PM-JAY beneficiaries.",
      "Available to non-BPL patients at concessional government-fixed rates."
    ],
    "criteriaChecks": {
      "personas": [
        "all",
        "senior"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card",
      "BPL Ration Card / NFSA Card / Ayushman Card",
      "Nephrologist Prescription / Medical History Report"
    ],
    "stepsToApply": [
      "Register at the Dialysis Centre of any empanelled District Hospital.",
      "Get registered on the National Dialysis Portal (dialysis.nhp.gov.in) with your Aadhaar.",
      "Avail scheduled dialysis cycles seamlessly with zero out-of-pocket bills."
    ],
    "faqs": [
      {
        "q": "Can a patient avail dialysis in another state while traveling?",
        "a": "Yes, the National Dialysis Portal enables \"One Nation One Dialysis\" portability across participating public hospital centres."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "cgtmse-credit-guarantee",
    "name": "Credit Guarantee Scheme for Micro & Small Enterprises (CGTMSE)",
    "hindiName": "सूक्ष्म एवं लघु उद्यम क्रेडिट गारंटी योजना",
    "kannadaName": "ಸೂಕ್ಷ್ಮ ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಗಳಿಗೆ ಸಾಲ ಖಾತರಿ ಯೋಜನೆ (CGTMSE)",
    "category": "business",
    "ministry": "Ministry of Micro, Small and Medium Enterprises",
    "level": "Central Sector",
    "targetAudience": [
      "artisan",
      "youth",
      "women"
    ],
    "benefitType": "Collateral-Free Credit Guarantee",
    "maxBenefit": "100% collateral-free bank loans up to ₹5 Crore with up to 85% credit guarantee coverage",
    "amountValue": 5000000,
    "applicationStatus": "Open through all Member Lending Institutions (MLIs)",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "CGTMSE Portal",
    "officialUrl": "https://www.cgtmse.in",
    "shortDesc": "Enables first-generation entrepreneurs and MSMEs to access collateral-free institutional term loans and working capital up to ₹5 Crore through commercial banks and NBFCs.",
    "overview": "CGTMSE provides institutional lenders with credit guarantee cover up to 85% (for micro enterprises, women-owned enterprises, and SC/ST entrepreneurs) for collateral-free and third-party-guarantee-free term loans and working capital facilities up to ₹5 Crore.",
    "eligibilityCriteria": [
      "New and existing Micro and Small Enterprises engaged in manufacturing or service activities.",
      "Maximum credit facility eligible for guarantee cover is ₹500 Lakhs (₹5 Crore).",
      "No collateral security or third-party guarantee required from the borrower."
    ],
    "criteriaChecks": {
      "personas": [
        "artisan",
        "youth",
        "women"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Detailed Project Report (DPR) / Business Plan",
      "Udyam Registration Certificate",
      "PAN Card and Aadhaar of Promoters",
      "Bank statement for last 6 months (for existing enterprises)",
      "GST Registration (if applicable)"
    ],
    "stepsToApply": [
      "Prepare project plan and approach any Scheduled Commercial Bank, RRB, or NBFC.",
      "Bank appraises the proposal and sanctions credit under the CGTMSE guarantee scheme without asking for property mortgage.",
      "Bank applies directly to CGTMSE portal for guarantee cover."
    ],
    "faqs": [
      {
        "q": "Can retail trade businesses avail CGTMSE loans?",
        "a": "Yes, credit facilities up to ₹2 Crore for retail trade and wholesale trade are eligible for CGTMSE guarantee cover."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "stand-up-india-scheme",
    "name": "Stand-Up India Scheme",
    "hindiName": "स्टैंड-अप इंडिया योजना",
    "kannadaName": "ಸ್ಟ್ಯಾಂಡ್-ಅಪ್ ಇಂಡಿಯಾ ಯೋಜನೆ",
    "category": "business",
    "ministry": "Ministry of Finance",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "women",
      "youth"
    ],
    "benefitType": "Bank Loans for Greenfield Enterprises",
    "maxBenefit": "₹10 Lakhs to ₹1 Crore composite loan per bank branch for SC/ST and Women entrepreneurs",
    "amountValue": 5000000,
    "applicationStatus": "Open across all Scheduled Commercial Banks",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Stand-Up Mitra Portal (SIDBI)",
    "officialUrl": "https://www.standupmitra.in",
    "shortDesc": "Facilitates bank loans between ₹10 Lakh and ₹1 Crore to at least one SC/ST borrower and at least one woman borrower per bank branch for setting up greenfield enterprises.",
    "overview": "Stand-Up India anchors entrepreneurship among women and SC/ST communities, requiring every bank branch of all scheduled commercial banks to sanction composite loans (term loan and working capital) between ₹10 Lakh and ₹1 Crore to establish first-time greenfield ventures in manufacturing, services, agri-allied, or trading.",
    "eligibilityCriteria": [
      "Applicant must belong to Scheduled Caste (SC), Scheduled Tribe (ST), or be a Woman entrepreneur.",
      "Age must be 18 years or above.",
      "Loan is sanctioned for greenfield enterprises (first-time venture of the beneficiary in manufacturing, services, or trading).",
      "In non-individual enterprises, 51% shareholding and controlling stake must be held by SC/ST or Woman."
    ],
    "criteriaChecks": {
      "personas": [
        "women",
        "youth"
      ],
      "categories": [
        "SC",
        "ST",
        "Women",
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card & PAN Card",
      "Caste Certificate (for SC/ST applicants)",
      "Proof of Business Address and Project Report",
      "Bank account statements of last 6 months",
      "Partnership Deed / Company Incorporation (if non-individual)"
    ],
    "stepsToApply": [
      "Apply online on standupmitra.in or directly visit nearest commercial bank branch.",
      "Upload project proposal, business quotation, and margin money proof (minimum 15%).",
      "Bank verifies and disburses loan with credit guarantee support under NCGTC."
    ],
    "faqs": [
      {
        "q": "What is the repayment tenure for Stand-Up India loans?",
        "a": "The loan is repayable in 7 years with an initial moratorium period of up to 18 months."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "startup-india-initiative",
    "name": "Startup India Initiative (DPIIT Recognition)",
    "hindiName": "स्टार्टअप इंडिया पहल (डीपीआईआईटी मान्यता)",
    "kannadaName": "ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಇಂಡಿಯಾ ಉಪಕ್ರಮ (DPIIT)",
    "category": "business",
    "ministry": "Ministry of Commerce and Industry",
    "level": "Central Sector Initiative",
    "targetAudience": [
      "youth",
      "student"
    ],
    "benefitType": "Tax Holidays, Seed Grants & Regulatory Relaxations",
    "maxBenefit": "3-year complete income tax holiday (80-IAC), ₹50 Lakh seed fund, and 80% patent fee rebate",
    "amountValue": 500000,
    "applicationStatus": "Open 365 Days",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Startup India Hub",
    "officialUrl": "https://www.startupindia.gov.in",
    "shortDesc": "Comprehensive startup support ecosystem offering DPIIT recognition, 3-consecutive-year income tax exemption, Startup India Seed Fund (SISFS), and public procurement exemptions.",
    "overview": "Startup India provides official DPIIT certification to innovation-driven ventures incorporated within the past 10 years with turnover below ₹100 Crore, providing eligibility for 100% income tax exemption for 3 consecutive years (Section 80-IAC), Startup India Seed Fund Scheme (SISFS up to ₹50 Lakhs), fast-track patent processing with 80% fee discount, and exemption from prior turnover/experience in government tenders.",
    "eligibilityCriteria": [
      "Entity incorporated as Private Limited Company, Registered Partnership, or Limited Liability Partnership (LLP).",
      "Incorporated within past 10 years with annual turnover not exceeding ₹100 Crore in any financial year.",
      "Working towards innovation, development, or improvement of products/services with scalable business model."
    ],
    "criteriaChecks": {
      "personas": [
        "youth",
        "student"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Certificate of Incorporation / Registration",
      "PAN Card of Entity",
      "Pitch Deck / Brief Note describing innovation, scalability, and uniqueness of product/service",
      "Website or Mobile App link (if operational)"
    ],
    "stepsToApply": [
      "Register profile on startupindia.gov.in.",
      "Apply for DPIIT Recognition with company details and innovation description.",
      "Receive official digital DPIIT Certificate of Recognition within 48 to 72 hours.",
      "Apply for Section 80-IAC tax holiday and Startup India Seed Fund grants through portal."
    ],
    "faqs": [
      {
        "q": "What is the patent rebate for DPIIT recognized startups?",
        "a": "Startups receive an 80% rebate on patent filing fees and 50% rebate on trademark applications, with government-empanelled facilitators providing free legal assistance."
      }
    ],
    "popular": true,
    "featured": true
  },
  {
    "id": "udyam-msme-registration",
    "name": "Udyam MSME Registration Portal",
    "hindiName": "उद्यम एमएसएमई पंजीकरण पोर्टल",
    "kannadaName": "ಉದ್ಯಮ್ ಎಂಎಸ್‌ಎಂಇ ನೋಂದಣಿ ಪೋರ್ಟಲ್",
    "category": "business",
    "ministry": "Ministry of Micro, Small and Medium Enterprises",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "artisan",
      "youth",
      "women",
      "all"
    ],
    "benefitType": "Official MSME Certificate & Priority Lending Benefits",
    "maxBenefit": "Zero cost instant registration, 1% interest exemption on overdraft, and delayed payment legal protection",
    "amountValue": 100000,
    "applicationStatus": "Continuous 365 Days (Paperless)",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Udyam Registration Portal",
    "officialUrl": "https://udyamregistration.gov.in",
    "shortDesc": "Government-authorized paperless, cost-free MSME registration using Aadhaar and PAN, unlocking priority sector lending, lower interest rates, and MSME SAMADHAAN dispute redressal.",
    "overview": "Udyam is the sole official, completely free, paperless government portal for MSME registration based on composite criteria of investment and turnover (Micro: < ₹1 Cr / ₹5 Cr; Small: < ₹10 Cr / ₹50 Cr; Medium: < ₹50 Cr / ₹250 Cr), conferring instant permanent digital registration certificate with dynamic QR code.",
    "eligibilityCriteria": [
      "Any individual or enterprise operating or planning a business in manufacturing or services.",
      "Aadhaar number of proprietor, managing partner, or authorized director is mandatory.",
      "Completely free of charge — no fees are charged by Ministry of MSME."
    ],
    "criteriaChecks": {
      "personas": [
        "artisan",
        "youth",
        "women",
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card of Entrepreneur",
      "PAN Card of Business / Proprietor",
      "Bank Account Number and IFSC Code",
      "Basic business address and employment count"
    ],
    "stepsToApply": [
      "Visit official portal udyamregistration.gov.in (beware of fake charging websites).",
      "Enter Aadhaar number and validate with OTP.",
      "Fill in PAN and business activity (NIC code).",
      "Download your official Udyam Registration Certificate instantly with QR code."
    ],
    "faqs": [
      {
        "q": "How does Udyam protect businesses against delayed payments by buyers?",
        "a": "Registered MSMEs can file claims on the MSME SAMADHAAN portal. Buyers are legally mandated to pay compound interest at three times the RBI bank rate for payments delayed beyond 45 days."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "pmay-urban-housing",
    "name": "Pradhan Mantri Awas Yojana – Urban (PMAY-U 2.0)",
    "hindiName": "प्रधानमंत्री आवास योजना – शहरी 2.0",
    "kannadaName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ – ನಗರ 2.0 (PMAY-U)",
    "category": "housing",
    "ministry": "Ministry of Housing and Urban Affairs",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "all",
      "youth",
      "women"
    ],
    "benefitType": "Direct Capital Grant & Home Loan Interest Subsidy",
    "maxBenefit": "₹1.5 Lakh to ₹2.67 Lakhs central assistance (or 4% interest subsidy up to ₹1.80 Lakh) for urban pucca house",
    "amountValue": 250000,
    "applicationStatus": "Open for PMAY-U 2.0 (2026-27)",
    "deadline": "Continuous 365 Days",
    "isExpired": false,
    "portalName": "PMAY-Urban National Portal",
    "officialUrl": "https://pmay-urban.gov.in",
    "shortDesc": "Provides affordable pucca houses with tap water, toilet, and electricity connections to eligible urban poor families across EWS, LIG, and Middle Income Groups.",
    "overview": "PMAY-U 2.0 addresses the housing shortage among urban poor, slum dwellers, EWS, and LIG families across all statutory towns through four verticals: In-Situ Slum Redevelopment (ISSR), Credit Linked Subsidy Scheme (CLSS / Interest Subsidy Scheme with 4% interest subvention), Affordable Housing in Partnership (AHP), and Beneficiary-led individual house construction (BLC with ₹1.5 Lakh central assistance).",
    "eligibilityCriteria": [
      "Beneficiary family must not own a pucca house in their name anywhere in India.",
      "Economically Weaker Section (EWS): Annual family income up to ₹3,00,000.",
      "Low Income Group (LIG): Annual family income from ₹3,00,001 to ₹6,00,000.",
      "House title must include the female head of the family as owner or co-owner."
    ],
    "criteriaChecks": {
      "personas": [
        "all",
        "youth",
        "women"
      ],
      "categories": [
        "All",
        "EWS"
      ],
      "maxIncome": 600000,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Cards of all family members",
      "Income Certificate issued by competent authority",
      "Land ownership documents or Municipal town planning permission (for BLC component)",
      "Bank Account Passbook (Aadhaar-seeded)"
    ],
    "stepsToApply": [
      "Apply online on pmay-urban.gov.in or through Citizen Service Centres (CSCs).",
      "Select component (Beneficiary Led Construction or Credit Linked Subsidy Scheme).",
      "Municipal Corporation / ULB conducts geo-tagging and field verification.",
      "Funds are released in milestone installments directly to bank account via DBT."
    ],
    "faqs": [
      {
        "q": "Is female ownership mandatory in PMAY-Urban?",
        "a": "Yes, houses constructed or purchased under PMAY-U must be registered in the name of the female head or in joint ownership with her spouse."
      }
    ],
    "popular": true,
    "featured": true
  },
  {
    "id": "pm-svanidhi-scheme",
    "name": "PM SVANidhi (PM Street Vendor's AtmaNirbhar Nidhi)",
    "hindiName": "पीएम स्वनिधि (पीएम स्ट्रीट वेंडर्स आत्मनिर्भर निधि)",
    "kannadaName": "ಪಿಎಂ ಸ್ವನಿಧಿ (ಬೀದಿ ಬದಿ ವ್ಯಾಪಾರಿಗಳ ಆತ್ಮನಿರ್ಭರ ನಿಧಿ)",
    "category": "housing",
    "ministry": "Ministry of Housing and Urban Affairs",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "artisan",
      "all"
    ],
    "benefitType": "Micro Working Capital Loan + 7% Interest Subsidy",
    "maxBenefit": "Collateral-free working capital loan of ₹10,000 (1st tranche), ₹20,000 (2nd), and ₹50,000 (3rd) + ₹1,200/yr digital cashback",
    "amountValue": 50000,
    "applicationStatus": "Open for 2026-27",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "PM SVANidhi Portal",
    "officialUrl": "https://pmsvanidhi.mohua.gov.in",
    "shortDesc": "Collateral-free micro-credit facility for urban street vendors, hawkers, and thelewalas to restart and expand livelihoods with 7% interest subsidy on timely repayment.",
    "overview": "PM SVANidhi provides affordable collateral-free working capital micro-loans to urban street vendors, vegetable vendors, fruit sellers, and chai-thelewalas. Features graduated tranches: ₹10,000 (1st loan), ₹20,000 (2nd loan upon repayment), and ₹50,000 (3rd loan), along with 7% per annum interest subsidy and ₹100/month cashback on digital transactions.",
    "eligibilityCriteria": [
      "Street vendors engaged in vending in urban areas on or before the cut-off date.",
      "Possess Certificate of Vending / Identity Card issued by Urban Local Body (ULB) / Town Vending Committee (TVC), or Letter of Recommendation (LoR).",
      "No collateral or third-party guarantee needed."
    ],
    "criteriaChecks": {
      "personas": [
        "artisan",
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card",
      "Voter Card / Driving Licence",
      "Vending Certificate / TVC ID Card / Letter of Recommendation (LoR) from Municipality",
      "Bank Account details"
    ],
    "stepsToApply": [
      "Apply online on pmsvanidhi.mohua.gov.in or through Banking Correspondent (BC) / nearest CSC.",
      "Select nearest lending bank branch.",
      "Loan is sanctioned and disbursed directly to savings account within 7 to 10 days."
    ],
    "faqs": [
      {
        "q": "How does the 7% interest subsidy work?",
        "a": "On timely repayment of EMIs, 7% interest subsidy is credited directly to the vendor bank account every quarter, making effective interest near zero."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "amrut-urban-transformation",
    "name": "AMRUT 2.0 (Atal Mission for Rejuvenation and Urban Transformation)",
    "hindiName": "अमृत 2.0 (अटल नवीनीकरण और शहरी परिवर्तन मिशन)",
    "kannadaName": "ಅಮೃತ್ 2.0 (ಅಟಲ್ ನವೀಕರಣ ಮತ್ತು ನಗರ ಪರಿವರ್ತನೆ ಮಿಷನ್)",
    "category": "housing",
    "ministry": "Ministry of Housing and Urban Affairs",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "all"
    ],
    "benefitType": "Universal Functional Tap Water & Sewage Infrastructure",
    "maxBenefit": "100% piped household water connection, municipal sewerage networking, and green urban park spaces",
    "amountValue": 35000,
    "applicationStatus": "Mission Ongoing",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "AMRUT Portal",
    "officialUrl": "https://amrut.gov.in",
    "shortDesc": "Provides universal water supply coverage through functional household tap connections across all 4,800+ statutory towns along with sewage treatment and water body rejuvenation.",
    "overview": "AMRUT 2.0 aims to make Indian cities \"water secure\" by providing universal household piped drinking water connections in all 4,800+ statutory towns, achieving 100% sewage and septage management in 500 major cities, rejuvenating municipal water bodies, and developing climate-resilient green urban spaces and pedestrian walkways.",
    "eligibilityCriteria": [
      "Universal civic infrastructure initiative benefiting all urban households and city residents across statutory cities and towns."
    ],
    "criteriaChecks": {
      "personas": [
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Municipal Property Tax Receipt / Water Connection Application",
      "Aadhaar Card of Property Owner"
    ],
    "stepsToApply": [
      "Apply for piped household tap water connection or sewerage linkage through your local Municipal Corporation citizen service portal."
    ],
    "faqs": [
      {
        "q": "Does AMRUT 2.0 cover circular water economy?",
        "a": "Yes, it mandates that 20% of urban water demand in cities be met through treated used water recycling for industrial and non-potable gardening purposes."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "smart-cities-mission",
    "name": "Smart Cities Mission (SCM)",
    "hindiName": "स्मार्ट सिटी मिशन",
    "kannadaName": "ಸ್ಮಾರ್ಟ್ ಸಿಟೀಸ್ ಮಿಷನ್",
    "category": "housing",
    "ministry": "Ministry of Housing and Urban Affairs",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "all"
    ],
    "benefitType": "Urban Infrastructure & Digital Citizen Services",
    "maxBenefit": "Integrated Command and Control Centres (ICCC), smart mobility, digital municipal kiosks, and public safety",
    "amountValue": 40000,
    "applicationStatus": "Active Across 100 Smart Cities",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Smart Cities Mission Portal",
    "officialUrl": "https://smartcities.gov.in",
    "shortDesc": "Urban transformation initiative creating core infrastructure, clean and sustainable environment, smart mobility, and application of digital solutions in 100 selected cities.",
    "overview": "Smart Cities Mission has operationalized Integrated Command and Control Centres (ICCC) in all 100 selected cities as the \"nerve centres\" of municipal operations for intelligent traffic management, smart streetlighting, emergency response, municipal solid waste tracking, intelligent water supply management, and digital citizen grievance redressal.",
    "eligibilityCriteria": [
      "Citizens residing in the 100 designated Smart Cities across India."
    ],
    "criteriaChecks": {
      "personas": [
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "City Municipal Resident Identity / Aadhaar"
    ],
    "stepsToApply": [
      "Access smart municipal services, e-governance kiosks, and citizen feedback channels on your city’s Smart City app or portal."
    ],
    "faqs": [
      {
        "q": "How did Smart City ICCCs help during health emergencies?",
        "a": "ICCCs acted as integrated war rooms for hospital bed allocation, ambulance routing, and real-time citizen advisory dissemination."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "swachh-bharat-mission-urban",
    "name": "Swachh Bharat Mission – Urban 2.0 (SBM-U 2.0)",
    "hindiName": "स्वच्छ भारत मिशन – शहरी 2.0",
    "kannadaName": "ಸ್ವಚ್ಛ ಭಾರತ ಮಿಷನ್ – ನಗರ 2.0",
    "category": "housing",
    "ministry": "Ministry of Housing and Urban Affairs",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "all"
    ],
    "benefitType": "Individual Household Latrine Subsidy & Clean City Services",
    "maxBenefit": "Up to ₹12,000 subsidy for Individual Household Latrines (IHHL) + 100% scientific solid & liquid waste management",
    "amountValue": 12000,
    "applicationStatus": "Open for Citizens",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Swachh Bharat Urban Portal",
    "officialUrl": "https://sbmurban.org",
    "shortDesc": "Dedicated mission achieving 100% open-defecation-free (ODF++) urban status, individual household toilet subsidies, and complete remediation of legacy dumpsites into green parks.",
    "overview": "SBM-U 2.0 focuses on making all Indian cities \"Garbage Free\", ensuring 100% source segregation of municipal waste, door-to-door waste collection, scientific bioremediation of all legacy dumpsites, wastewater treatment, and providing ₹12,000 direct subsidy for urban households lacking sanitation toilets.",
    "eligibilityCriteria": [
      "Urban households without access to an individual sanitary toilet.",
      "Residing in unauthorized or authorized urban colonies / slums across all ULBs."
    ],
    "criteriaChecks": {
      "personas": [
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card of Applicant (preferably female head of household)",
      "Bank Account Passbook (Aadhaar linked)",
      "Photograph of applicant with existing site / kachha latrine"
    ],
    "stepsToApply": [
      "Apply online for Individual Household Latrine (IHHL) on sbmurban.org.",
      "Municipal ward inspector conducts physical verification.",
      "Subsidy of ₹12,000 is transferred directly via DBT in installments upon construction."
    ],
    "faqs": [
      {
        "q": "Can tenants apply for the SBM toilet subsidy?",
        "a": "The subsidy is targeted at house owners or permanent residents. For floating populations, community and public toilets are maintained 24x7 by municipalities."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "beti-bachao-beti-padhao",
    "name": "Beti Bachao Beti Padhao (BBBP)",
    "hindiName": "बेटी बचाओ बेटी पढ़ाओ योजना",
    "kannadaName": "ಬೇಟಿ ಬಚಾವೋ ಬೇಟಿ ಪಢಾವೋ ಯೋಜನೆ",
    "category": "women_child",
    "ministry": "Ministry of Women and Child Development",
    "level": "National Initiative",
    "targetAudience": [
      "women",
      "student"
    ],
    "benefitType": "Girl Child Welfare, Anti-Discrimination & School Retention",
    "maxBenefit": "Free school education assistance, institutional monitoring of Sex Ratio at Birth, and Sukanya Samriddhi linkage",
    "amountValue": 20000,
    "applicationStatus": "Active in all 640+ Districts",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "BBBP National Portal",
    "officialUrl": "https://wcd.nic.in/bbbp-schemes",
    "shortDesc": "National initiative combating female feticide, promoting gender equality, and ensuring 100% transition and retention of girls from secondary school into higher education.",
    "overview": "Beti Bachao Beti Padhao is a joint national initiative by the Ministries of Women & Child Development, Health & Family Welfare, and Education to eliminate gender-biased sex selection, ensure survival and protection of every girl child, and facilitate her quality education, sports participation, and career enablement.",
    "eligibilityCriteria": [
      "All girl children born in India.",
      "Covers pre-natal care, birth registration, secondary school retention, and skill training for adolescent girls."
    ],
    "criteriaChecks": {
      "personas": [
        "women",
        "student"
      ],
      "categories": [
        "All"
      ],
      "gender": "female",
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Birth Certificate of Girl Child",
      "Parents Aadhaar Cards",
      "School Enrollment Certificate (for education benefits)"
    ],
    "stepsToApply": [
      "District task forces, Anganwadis, and schools coordinate local community incentives, Kishori Melas, and Sukanya Samriddhi accounts at post offices/banks."
    ],
    "faqs": [
      {
        "q": "Does BBBP give direct cash into bank accounts?",
        "a": "No, BBBP is an institutional awareness and empowerment mission. Direct savings and high returns are availed via the linked Sukanya Samriddhi Yojana (SSY)."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "mission-shakti-scheme",
    "name": "Mission Shakti (Sambal & Samarthya)",
    "hindiName": "मिशन शक्ति (संबल एवं समर्थ्य)",
    "kannadaName": "ಮಿಷನ್ ಶಕ್ತಿ (ಸಂಬಲ್ ಮತ್ತು ಸಾಮರ್ಥ್ಯ)",
    "category": "women_child",
    "ministry": "Ministry of Women and Child Development",
    "level": "Centrally Sponsored Umbrella Scheme",
    "targetAudience": [
      "women"
    ],
    "benefitType": "Safety, Protection, Crèches & Economic Empowerment",
    "maxBenefit": "Integrated safety via 181/One Stop Centres, Sakhi Niwas working women hostels, and livelihood grants",
    "amountValue": 50000,
    "applicationStatus": "Active Nationwide",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Ministry of Women & Child Development",
    "officialUrl": "https://wcd.nic.in",
    "shortDesc": "Umbrella scheme for women's security and empowerment, uniting \"Sambal\" for safety (helplines, emergency shelters) and \"Samarthya\" for self-reliance (working women hostels, crèches).",
    "overview": "Mission Shakti unifies all women-centric schemes into two sub-schemes: \"Sambal\" for safety, security, and violence response (One Stop Centres, Women Helpline 181, Beti Bachao Beti Padhao, Nari Adalat) and \"Samarthya\" for women empowerment (Shakti Sadan, Sakhi Niwas working women hostels, Palna crèches, and PMMVY maternity benefits).",
    "eligibilityCriteria": [
      "All Indian women across urban and rural areas.",
      "Covers women facing distress, violence, single working women needing urban accommodation, and mothers needing childcare crèches."
    ],
    "criteriaChecks": {
      "personas": [
        "women"
      ],
      "categories": [
        "All"
      ],
      "gender": "female",
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card of Applicant",
      "Employment Letter / Salary Slip (for Working Women Hostels)",
      "Police / Medical report (for emergency Sambal protection)"
    ],
    "stepsToApply": [
      "Call toll-free 181 (Women Helpline) for emergency assistance, or apply for hostel/crèche admission via local District Women and Child Development office."
    ],
    "faqs": [
      {
        "q": "What are Sakhi Niwas Working Women Hostels?",
        "a": "Safe, affordable residential hostel accommodation with day-care facilities in major urban and employment hubs for single, divorced, or migrant working women."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "poshan-2-anganwadi",
    "name": "Saksham Anganwadi and Poshan 2.0",
    "hindiName": "सक्षम आंगनवाड़ी एवं पोषण 2.0",
    "kannadaName": "ಸಕ್ಷಮ ಅಂಗನವಾಡಿ ಮತ್ತು ಪೋಷಣ್ 2.0",
    "category": "women_child",
    "ministry": "Ministry of Women and Child Development",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "women",
      "all"
    ],
    "benefitType": "Supplementary Nutrition, Fortified Food & Early Child Care",
    "maxBenefit": "Free hot cooked meals, fortified Take-Home Rations (THR), micronutrients, and smart preschool stimulation",
    "amountValue": 18000,
    "applicationStatus": "Continuous 365 Days",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Poshan Tracker Portal",
    "officialUrl": "https://poshantracker.in",
    "shortDesc": "Integrated nutrition and child development framework serving children (0-6 years), pregnant women, lactating mothers, and adolescent girls with modernized smart Anganwadi centres.",
    "overview": "Poshan 2.0 combines the Supplementary Nutrition Programme and POSHAN Abhiyaan to address malnutrition, stunting, wasting, and anemia in children (0-6 years), pregnant women, lactating mothers, and adolescent girls (14-18 years in Aspirational Districts) monitored in real-time through the digital Poshan Tracker app.",
    "eligibilityCriteria": [
      "Children aged 6 months to 6 years.",
      "Pregnant women and lactating mothers.",
      "Adolescent girls aged 14 to 18 years in notified districts."
    ],
    "criteriaChecks": {
      "personas": [
        "women",
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card of Mother / Child",
      "Child Birth Certificate / MCP Card"
    ],
    "stepsToApply": [
      "Enroll at your local village/ward Anganwadi centre.",
      "Anganwadi Worker (AWW) registers beneficiary on Poshan Tracker app.",
      "Receive free fortified Take-Home Rations (THR), morning snacks, and daily hot cooked meals."
    ],
    "faqs": [
      {
        "q": "What is a Saksham Anganwadi?",
        "a": "An upgraded Anganwadi equipped with clean RO drinking water, smart LED screens for interactive early childhood education, rain-water harvesting, and Poshan Vatikas (nutrition gardens)."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "mission-vatsalya-child-welfare",
    "name": "Mission Vatsalya (Child Protection Services)",
    "hindiName": "मिशन वात्सल्य (बाल संरक्षण सेवाएँ)",
    "kannadaName": "ಮಿಷನ್ ವಾತ್ಸಲ್ಯ (ಮಕ್ಕಳ ರಕ್ಷಣಾ ಸೇವೆಗಳು)",
    "category": "women_child",
    "ministry": "Ministry of Women and Child Development",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "all",
      "student"
    ],
    "benefitType": "Child Protection, Foster Sponsorship & Rehabilitation",
    "maxBenefit": "₹4,00,000/month sponsorship per child for foster care, institutional shelter, and CARA legal adoption",
    "amountValue": 48000,
    "applicationStatus": "Open through District Child Protection Units (DCPU)",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "CARA & Mission Vatsalya Portal",
    "officialUrl": "https://cara.wcd.gov.in",
    "shortDesc": "Reaches vulnerable children in need of care and protection, orphans, and street children, providing ₹4,000/month foster family financial support and institutional safety.",
    "overview": "Mission Vatsalya secures the well-being of children in difficult circumstances, providing non-institutional family-based care, foster care sponsorship of ₹4,000 per month per child, 24x7 emergency response via Child Helpline 1098, Open Shelters, and legal adoption facilitation via Central Adoption Resource Authority (CARA).",
    "eligibilityCriteria": [
      "Orphan children, children who lost both parents, children of single or terminally ill parents, and children in conflict with law or needing urgent protection.",
      "Family income of foster parents / guardian must not exceed ₹72,000/year in rural areas and ₹96,000/year in urban areas."
    ],
    "criteriaChecks": {
      "personas": [
        "all",
        "student"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": 96000,
      "states": "all"
    },
    "documentsRequired": [
      "Child Birth Certificate or Age Proof",
      "Death Certificate of parents (if deceased)",
      "Income Certificate of Guardian / Foster Parent",
      "Child Welfare Committee (CWC) Recommendation Order"
    ],
    "stepsToApply": [
      "Report through 24x7 Child Helpline 1098 or visit District Child Protection Officer (DCPO).",
      "Child Welfare Committee (CWC) conducts social inquiry.",
      "Sponsorship funds of ₹4,000/month are transferred directly to joint bank account of child and guardian."
    ],
    "faqs": [
      {
        "q": "How long does monthly foster care sponsorship continue?",
        "a": "The sponsorship continues until the child attains 18 years of age or until the family economic situation improves."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "one-stop-centre-sakhi",
    "name": "One Stop Centre Scheme (Sakhi Centre / 181)",
    "hindiName": "वन स्टॉप सेंटर योजना (सखी केंद्र)",
    "kannadaName": "ಒನ್ ಸ್ಟಾಪ್ ಸೆಂಟರ್ ಯೋಜನೆ (ಸಖಿ ಕೇಂದ್ರ / 181)",
    "category": "women_child",
    "ministry": "Ministry of Women and Child Development",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "women"
    ],
    "benefitType": "24x7 Emergency Medical, Legal, Police & Shelter Aid",
    "maxBenefit": "100% free integrated emergency hospital care, FIR registration, video-conferencing court aid & temporary shelter",
    "amountValue": 25000,
    "applicationStatus": "24x7 Operational (733+ Centres)",
    "deadline": "Always Open (24x7 Emergency)",
    "isExpired": false,
    "portalName": "National Portal for One Stop Centres",
    "officialUrl": "https://wcd.nic.in",
    "shortDesc": "Single-window crisis centre in every district providing 24x7 immediate emergency medical care, police assistance, psycho-social counseling, legal aid, and temporary shelter to women facing violence.",
    "overview": "One Stop Centres (OSCs), popularly known as Sakhi Centres, are established in all 733+ districts to support women affected by violence (both in private and public spaces, domestic abuse, sexual assault, harassment, trafficking). Under one single roof, women receive emergency medical treatment, police assistance with FIR filing, psycho-social counseling, legal counsel, and temporary shelter for up to 5 days.",
    "eligibilityCriteria": [
      "Any woman or girl facing violence, abuse, sexual harassment, dowry harassment, or domestic distress regardless of age, caste, or religion."
    ],
    "criteriaChecks": {
      "personas": [
        "women"
      ],
      "categories": [
        "All"
      ],
      "gender": "female",
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "No documents mandatory for emergency admission and medical care",
      "Aadhaar / ID proof may be submitted subsequently for legal aid"
    ],
    "stepsToApply": [
      "Call toll-free 181 (Women Helpline) or 112, or walk into the nearest District One Stop Centre (located adjacent to District Hospitals).",
      "Receive immediate first aid, temporary residential shelter, and professional counselors."
    ],
    "faqs": [
      {
        "q": "Are minor girls eligible for support at One Stop Centres?",
        "a": "Yes, girls below 18 years of age are assisted in coordination with the authorities under the Protection of Children from Sexual Offences (POCSO) Act and Child Welfare Committees."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "palna-national-creche-scheme",
    "name": "Palna (National Crèche Scheme under Mission Shakti)",
    "hindiName": "पालना योजना (राष्ट्रीय पालना गृह योजना)",
    "kannadaName": "ಪಾಲ್ನಾ ಯೋಜನೆ (ರಾಷ್ಟ್ರೀಯ ಶಿಶುಪಾಲನಾ ಕೇಂದ್ರ)",
    "category": "women_child",
    "ministry": "Ministry of Women and Child Development",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "women",
      "all"
    ],
    "benefitType": "Safe Day-Care, Meals & Early Cognitive Development",
    "maxBenefit": "Quality day-care (7.5 hours/day, 26 days/month), supplementary nutrition, immunization monitoring, and preschool play",
    "amountValue": 24000,
    "applicationStatus": "Open across 17,000+ Standalone & Anganwadi Crèches",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Ministry of Women & Child Development",
    "officialUrl": "https://wcd.nic.in",
    "shortDesc": "Day-care and crèche service for children (6 months to 6 years) of working mothers, enabling women to participate in the formal and informal workforce without compromising child care.",
    "overview": "Palna provides quality, safe daycare facilities for children aged 6 months to 6 years belonging to working mothers. Covers nutritional meals, healthcare check-ups, growth monitoring, sleeping facilities, and early childhood stimulation for 7.5 hours a day across 17,000+ specialized standalone crèches and Anganwadi-cum-Crèches.",
    "eligibilityCriteria": [
      "Children aged 6 months to 6 years of working mothers in rural or urban areas (unorganized sector, daily wage earners, office workers).",
      "Priority given to low-income families and single working mothers."
    ],
    "criteriaChecks": {
      "personas": [
        "women",
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card of Mother and Child",
      "Mother Employment / Work Proof (Self-declaration for daily wage/domestic workers)",
      "Child Immunization Card"
    ],
    "stepsToApply": [
      "Visit nearest Anganwadi-cum-Crèche or Standalone Palna Crèche in your ward/village.",
      "Fill child admission form and submit mother’s employment declaration."
    ],
    "faqs": [
      {
        "q": "What are the operational hours of Palna crèches?",
        "a": "Crèches operate for 7.5 hours a day, 26 days a month, synchronized with normal working hours of working mothers."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "pm-jan-dhan-yojana",
    "name": "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
    "hindiName": "प्रधानमंत्री जन धन योजना",
    "kannadaName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಧನ್ ಯೋಜನೆ (PMJDY)",
    "category": "social_security",
    "ministry": "Ministry of Finance",
    "level": "National Financial Inclusion Mission",
    "targetAudience": [
      "all",
      "farmer",
      "women",
      "senior"
    ],
    "benefitType": "Zero-Balance Account + ₹2 Lakh Insurance + ₹10,000 OD",
    "maxBenefit": "Zero balance BSBD account, free RuPay debit card with ₹2 Lakh accidental insurance, and ₹10,000 overdraft",
    "amountValue": 200000,
    "applicationStatus": "Continuous Enrollment across all Bank Branches",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "PMJDY National Portal",
    "officialUrl": "https://pmjdy.gov.in",
    "shortDesc": "World's largest financial inclusion mission providing every unbanked adult with a zero-balance bank account, DBT transfer channel, ₹2 Lakh free accident cover, and overdraft credit.",
    "overview": "PMJDY ensures universal access to banking services with at least one Basic Savings Bank Deposit (BSBD) account per unbanked adult. Accounts carry zero minimum balance requirement, a free RuPay Debit Card with ₹2 Lakh in-built accidental insurance cover, and an overdraft facility of up to ₹10,000 to eligible account holders after 6 months of satisfactory operation.",
    "eligibilityCriteria": [
      "Any Indian citizen aged 10 years and above who does not have an existing bank account.",
      "No minimum balance requirement (zero balance account).",
      "Overdraft facility of up to ₹10,000 available to one member per household (preferably the female head)."
    ],
    "criteriaChecks": {
      "personas": [
        "all"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card (serves as complete KYC)",
      "Passport size photograph",
      "If address differs from Aadhaar, any Officially Valid Document (OVD) like Voter ID or Driving Licence"
    ],
    "stepsToApply": [
      "Visit any public/private commercial bank branch, Regional Rural Bank (RRB), or Bank Mitra (Business Correspondent).",
      "Fill single-page Jan Dhan account opening form.",
      "Receive instant passbook and RuPay debit card with ₹2 Lakh free accident insurance."
    ],
    "faqs": [
      {
        "q": "How to keep the ₹2 Lakh RuPay accidental insurance active?",
        "a": "The RuPay cardholder must have performed at least one successful financial or non-financial transaction at an ATM, POS, or online within the preceding 90 days before the accident."
      }
    ],
    "popular": true,
    "featured": true
  },
  {
    "id": "pm-jeevan-jyoti-bima-pmjjby",
    "name": "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)",
    "hindiName": "प्रधानमंत्री जीवन ज्योति बीमा योजना",
    "kannadaName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಜೀವನ್ ಜ್ಯೋತಿ ಬಿಮಾ ಯೋಜನೆ (PMJJBY)",
    "category": "social_security",
    "ministry": "Ministry of Finance",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "all",
      "youth",
      "farmer",
      "artisan"
    ],
    "benefitType": "₹2,00,000 Life Insurance Cover",
    "maxBenefit": "₹2,00,000 term life insurance payout on death due to any reason for an annual premium of just ₹436",
    "amountValue": 200000,
    "applicationStatus": "Open (Auto-Debit Enrollment)",
    "deadline": "Continuous 365 Days",
    "isExpired": false,
    "portalName": "Jan Suraksha Portal",
    "officialUrl": "https://jansuraksha.gov.in",
    "shortDesc": "Low-cost government life insurance offering ₹2 Lakhs financial security to the family upon death of the breadwinner due to any medical or accidental cause for only ₹436/year.",
    "overview": "PMJJBY is a one-year life insurance scheme renewable from year to year offering ₹2,00,000 life cover in case of death of the insured person due to any reason (natural illness, accident, cardiac arrest). The premium is only ₹436 per annum, automatically debited in one installment from the subscriber's bank/post office account.",
    "eligibilityCriteria": [
      "All individual bank or post office savings account holders aged between 18 and 50 years.",
      "Aadhaar-linked bank account with auto-debit consent.",
      "Cover terminates when subscriber reaches age 55."
    ],
    "criteriaChecks": {
      "personas": [
        "all",
        "youth",
        "farmer",
        "artisan"
      ],
      "categories": [
        "All"
      ],
      "minAge": 18,
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card",
      "Bank Account Passbook / Auto-debit Consent Mandate",
      "Nominee details (Name, relationship, Aadhaar)"
    ],
    "stepsToApply": [
      "Enroll through Net Banking, Mobile Banking app, or visit your bank branch/post office.",
      "Sign simple one-page auto-debit consent form authorizing ₹436 annual deduction every May.",
      "Receive instant policy confirmation SMS and download policy receipt."
    ],
    "faqs": [
      {
        "q": "How does the nominee claim the ₹2 Lakh death benefit?",
        "a": "The nominee submits a simple claim form along with death certificate, insured person’s bank passbook, and nominee bank details to the bank branch where the account was held."
      }
    ],
    "popular": true,
    "featured": true
  },
  {
    "id": "pm-suraksha-bima-pmsby",
    "name": "Pradhan Mantri Suraksha Bima Yojana (PMSBY)",
    "hindiName": "प्रधानमंत्री सुरक्षा बीमा योजना",
    "kannadaName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಸುರಕ್ಷಾ ಬಿಮಾ ಯೋಜನೆ (PMSBY)",
    "category": "social_security",
    "ministry": "Ministry of Finance",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "all",
      "youth",
      "farmer",
      "artisan",
      "senior"
    ],
    "benefitType": "₹2,00,000 Accident & Disability Insurance",
    "maxBenefit": "₹2,00,000 on accidental death or permanent total disability (₹1,00,000 on partial disability) for just ₹20/year",
    "amountValue": 200000,
    "applicationStatus": "Open (Auto-Debit Enrollment)",
    "deadline": "Continuous 365 Days",
    "isExpired": false,
    "portalName": "Jan Suraksha Portal",
    "officialUrl": "https://jansuraksha.gov.in",
    "shortDesc": "India's most affordable accident insurance scheme providing ₹2 Lakhs accidental death and permanent total disability cover for a nominal premium of just ₹20/year.",
    "overview": "PMSBY is a government-backed accident insurance scheme offering ₹2,00,000 in case of accidental death or permanent total disability (loss of both eyes or both hands/feet) and ₹1,00,000 for permanent partial disability. The annual premium is just ₹20 per year per member, auto-debited annually from the subscriber's bank account.",
    "eligibilityCriteria": [
      "All individual bank or post office account holders aged between 18 and 70 years.",
      "Aadhaar-linked bank account with auto-debit consent.",
      "Cover terminates when subscriber attains age 70."
    ],
    "criteriaChecks": {
      "personas": [
        "all",
        "youth",
        "farmer",
        "artisan",
        "senior"
      ],
      "categories": [
        "All"
      ],
      "minAge": 18,
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card",
      "Bank / Post Office Account details with auto-debit consent",
      "Nominee details"
    ],
    "stepsToApply": [
      "Enable PMSBY in your mobile banking app with a single click, or submit enrollment form at your bank branch/post office.",
      "Annual premium of ₹20 is auto-debited in the month of May every year."
    ],
    "faqs": [
      {
        "q": "Does PMSBY cover road and railway accidents?",
        "a": "Yes, it covers all types of accidents including road accidents, rail accidents, drowning, snakebites, and industrial mishaps."
      }
    ],
    "popular": true,
    "featured": true
  },
  {
    "id": "atal-pension-yojana-apy",
    "name": "Atal Pension Yojana (APY)",
    "hindiName": "अटल पेंशन योजना",
    "kannadaName": "ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ (APY)",
    "category": "social_security",
    "ministry": "Ministry of Finance (PFRDA)",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "youth",
      "artisan",
      "farmer",
      "all"
    ],
    "benefitType": "Guaranteed Monthly Pension of ₹1,00,0 to ₹5,000",
    "maxBenefit": "Guaranteed lifetime pension after age 60, continuing to spouse for life, with return of 100% corpus to nominee",
    "amountValue": 60000,
    "applicationStatus": "Open for Citizens aged 18-40",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "PFRDA / Protean APY Portal",
    "officialUrl": "https://www.npscra.nsdl.co.in",
    "shortDesc": "Government-backed social security pension ensuring guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60 for unorganized workers, auto-debited via bank account.",
    "overview": "APY is a statutory pension scheme targeted at workers in the unorganized sector, guaranteeing a fixed monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 per month upon reaching age 60. On the demise of the subscriber, the exact same pension continues to the spouse for life, and after the spouse’s demise, the entire accumulated pension wealth is returned to the nominee.",
    "eligibilityCriteria": [
      "Any Indian citizen aged between 18 and 40 years holding a savings bank or post office account.",
      "Must make monthly, quarterly, or half-yearly contributions based on entry age until age 60 (e.g., ₹210/month at age 18 for ₹5,000 pension).",
      "Citizens who are income tax payers are not eligible to open new APY accounts."
    ],
    "criteriaChecks": {
      "personas": [
        "youth",
        "artisan",
        "farmer",
        "all"
      ],
      "categories": [
        "All"
      ],
      "minAge": 18,
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card",
      "Bank / Post Office Savings Account",
      "Nominee and Spouse Aadhaar and birth date"
    ],
    "stepsToApply": [
      "Enroll through Internet Banking, mobile banking app, or submit APY registration form at any bank branch or post office.",
      "Choose desired monthly pension amount (₹1,000 to ₹5,000).",
      "Contributions are auto-debited automatically each month."
    ],
    "faqs": [
      {
        "q": "What happens to the pension wealth if both subscriber and spouse pass away?",
        "a": "The full accumulated pension corpus (approx ₹8.5 Lakhs for a ₹5,000/month pension) is returned 100% to the nominee."
      }
    ],
    "popular": true,
    "featured": true
  },
  {
    "id": "pm-shram-yogi-maandhan",
    "name": "Pradhan Mantri Shram Yogi Maandhan (PM-SYM)",
    "hindiName": "प्रधानमंत्री श्रम योगी मान-धन योजना",
    "kannadaName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಶ್ರಮ ಯೋಗಿ ಮಾನ್‌ಧನ್ ಯೋಜನೆ (PM-SYM)",
    "category": "social_security",
    "ministry": "Ministry of Labour and Employment",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "artisan",
      "all",
      "youth"
    ],
    "benefitType": "Guaranteed ₹3,000/Month Old Age Pension",
    "maxBenefit": "Assured monthly pension of ₹3,000 after age 60 with 50:50 matching contribution by Central Government",
    "amountValue": 36000,
    "applicationStatus": "Open at all CSC Centres & Online",
    "deadline": "Always Open",
    "isExpired": false,
    "portalName": "Maandhan National Portal",
    "officialUrl": "https://maandhan.in",
    "shortDesc": "Voluntary old-age pension for unorganized workers (street vendors, drivers, agricultural workers, construction laborers) earning <= ₹15,000/month with matching government contribution.",
    "overview": "PM-SYM is a voluntary and contributory pension scheme for unorganized sector workers (home-based workers, street vendors, mid-day meal workers, head loaders, brick kiln workers, cobblers, domestic workers, rickshaw pullers, landless agricultural laborers) with monthly income up to ₹15,000. Subscriber contributes ₹55 to ₹200 per month (based on entry age), and the Central Government deposits an equal matching 50% contribution.",
    "eligibilityCriteria": [
      "Unorganized workers aged between 18 and 40 years.",
      "Monthly income must not exceed ₹15,000 per month.",
      "Must NOT be engaged in organized sector or covered under EPFO / ESIC / NPS.",
      "Must not be an income tax payer."
    ],
    "criteriaChecks": {
      "personas": [
        "artisan",
        "all",
        "youth"
      ],
      "categories": [
        "All"
      ],
      "minAge": 18,
      "maxIncome": 180000,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card",
      "Savings Bank Account Passbook / Jan Dhan Account with IFSC",
      "Initial contribution amount in cash for first month"
    ],
    "stepsToApply": [
      "Visit nearest Common Services Centre (CSC) or register self online at maandhan.in.",
      "CSC VLE enters Aadhaar and bank details for instant biometric e-KYC.",
      "Make first month contribution in cash; subsequent monthly installments auto-debited.",
      "Receive laminated Shram Yogi Pension Card with unique Pension Account Number."
    ],
    "faqs": [
      {
        "q": "What is the government contribution in PM-SYM?",
        "a": "The Central Government matches 100% of your contribution on a 50:50 basis (e.g. if you deposit ₹100, the government deposits another ₹100 every month into your pension account)."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "national-family-benefit-scheme",
    "name": "National Family Benefit Scheme (NFBS under NSAP)",
    "hindiName": "राष्ट्रीय पारिवारिक लाभ योजना",
    "kannadaName": "ರಾಷ್ಟ್ರೀಯ ಕುಟುಂಬ ಕಲ್ಯಾಣ ಯೋಜನೆ (NFBS)",
    "category": "social_security",
    "ministry": "Ministry of Rural Development",
    "level": "Centrally Sponsored (under NSAP)",
    "targetAudience": [
      "all",
      "women"
    ],
    "benefitType": "One-Time Immediate Bereavement Financial Grant",
    "maxBenefit": "Lump-sum cash assistance of ₹20,000 transferred via DBT to bereaved BPL family upon death of primary breadwinner",
    "amountValue": 20000,
    "applicationStatus": "Open for Bereaved BPL Families",
    "deadline": "Within 6 months of death",
    "isExpired": false,
    "portalName": "National Social Assistance Programme (NSAP)",
    "officialUrl": "https://nsap.nic.in",
    "shortDesc": "Lump-sum financial relief of ₹20,000 given to Below Poverty Line (BPL) families upon the death of the primary breadwinner (aged 18-59) to prevent sudden destitution.",
    "overview": "Under the National Social Assistance Programme (NSAP), the National Family Benefit Scheme provides immediate one-time financial relief of ₹20,000 directly to the surviving head of a Below Poverty Line (BPL) household upon the unfortunate death (accidental or natural) of the primary breadwinner (male or female) aged between 18 and 59 years.",
    "eligibilityCriteria": [
      "The deceased person must have been the primary breadwinner of the family (whose earnings contributed the largest proportion to household income).",
      "Age of the deceased primary breadwinner must have been between 18 and 59 years at the time of death.",
      "The bereaved household must belong to the Below Poverty Line (BPL) category or satisfy state BPL income ceiling.",
      "Application should be submitted within 6 months of the death."
    ],
    "criteriaChecks": {
      "personas": [
        "all",
        "women"
      ],
      "categories": [
        "All",
        "BPL"
      ],
      "minAge": 18,
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Official Death Certificate of the primary breadwinner",
      "Age proof of the deceased (Aadhaar / Voter ID / School certificate)",
      "BPL Ration Card / BPL Survey Certificate",
      "Aadhaar and Bank Account details of the surviving head / widow / nominee"
    ],
    "stepsToApply": [
      "Apply online on nsap.nic.in or submit physical application to Block Development Officer (BDO) or Municipality Office.",
      "Attach Death Certificate and BPL proof.",
      "Upon field verification by Revenue Inspector, ₹20,000 is transferred via Direct Benefit Transfer (DBT) to the survivor's bank account."
    ],
    "faqs": [
      {
        "q": "Does NFBS apply if the primary breadwinner was female?",
        "a": "Yes, if the deceased female was the primary breadwinner of the family, the surviving household is fully entitled to the ₹20,000 benefit."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "mahadbt-post-matric-maharashtra",
    "name": "MahaDBT Post-Matric Scholarship & Rajarshi Chhatrapati Shahu Maharaj Fee Reimbursement (Maharashtra)",
    "hindiName": "महाडीबीटी पोस्ट-मैट्रिक छात्रवृत्ति एवं राजर्षि शाहू महाराज शुल्क प्रतिपूर्ति (महाराष्ट्र)",
    "kannadaName": "ಮಹಾಡಿಬಿಟಿ ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ (ಮಹಾರಾಷ್ಟ್ರ)",
    "category": "scholarships",
    "ministry": "Government of Maharashtra (Social Justice, Tribal, OBC & Higher Education Depts)",
    "level": "State Scheme (Maharashtra)",
    "targetAudience": ["student"],
    "benefitType": "100% Tuition & Exam Fee Reimbursement + Maintenance Allowance",
    "maxBenefit": "Up to ₹1,00,000 / Year (50% to 100% Tuition Fee Waiver + Hostel Maintenance)",
    "amountValue": 100000,
    "applicationStatus": "Open for 2026-27 on MahaDBT",
    "deadline": "31 March 2027",
    "isExpired": false,
    "portalName": "Aaple Sarkar MahaDBT Portal",
    "officialUrl": "https://mahadbt.maharashtra.gov.in",
    "shortDesc": "Flagship Maharashtra state portal offering 45+ post-matric scholarships and EBC/SEBC/OBC/SC/ST/VJNT tuition fee waivers for diploma, degree, engineering, medical, and postgraduate students.",
    "overview": "Aaple Sarkar MahaDBT is the unified Direct Benefit Transfer portal of the Government of Maharashtra. Under the Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Yojna (EBC) and Social Justice/Tribal/OBC Post-Matric schemes, Maharashtra domicile students receive 50% to 100% tuition and exam fee reimbursement along with Dr. Panjabrao Deshmukh Hostel Maintenance Allowance.",
    "eligibilityCriteria": [
      "Must be a permanent domicile resident of Maharashtra.",
      "Enrolled in Class 11, 12, Diploma, UG, PG, Engineering, Pharmacy, Medical, or Professional courses.",
      "Family annual income up to ₹8,00,000 for EBC/OBC/SEBC/VJNT and ₹2,50,000 for 100% Free-ship/Scholarship.",
      "Must possess Aadhaar-linked NPCI seeded bank account."
    ],
    "criteriaChecks": {
      "personas": ["student"],
      "categories": ["SC", "ST", "OBC", "EWS", "General"],
      "maxIncome": 800000,
      "states": ["Maharashtra"]
    },
    "documentsRequired": [
      "Maharashtra Domicile Certificate",
      "Income Certificate issued by Tehsildar",
      "Caste Certificate & Caste Validity (for SC/ST/OBC/VJNT/SBC)",
      "CAP Allotment Letter & College Bonafide / Fee Receipt",
      "Class 10 & 12 Marksheets"
    ],
    "stepsToApply": [
      "Register on mahadbt.maharashtra.gov.in using Aadhaar OTP authentication.",
      "Complete 100% Profile including personal, address, income, caste, and current course details.",
      "Click 'All Schemes', select your department scheme, and submit online.",
      "Redeem the payment voucher link once sanctioned to credit DBT funds."
    ],
    "faqs": [
      {
        "q": "Why is voucher redemption mandatory on MahaDBT?",
        "a": "After your application is approved by the department, you must log in to MahaDBT and click the 'Redeem' button so the second installment is released to your bank account."
      }
    ],
    "popular": true,
    "featured": true
  },
  {
    "id": "majhi-ladki-bahin-maharashtra",
    "name": "Mukhyamantri Majhi Ladki Bahin Yojana (Maharashtra)",
    "hindiName": "मुख्यमंत्री माझी लाड़की बहिन योजना (महाराष्ट्र)",
    "kannadaName": "ಮುಖ್ಯಮಂತ್ರಿ ಮಾಝಿ ಲಡ್ಕಿ ಬಹೀನ್ ಯೋಜನೆ (ಮಹಾರಾಷ್ಟ್ರ)",
    "category": "women_child",
    "ministry": "Women and Child Development Department, Government of Maharashtra",
    "level": "State Scheme (Maharashtra)",
    "targetAudience": ["women"],
    "benefitType": "Monthly Direct Cash Transfer (DBT)",
    "maxBenefit": "₹18,000 / Year (₹1,500 per month direct bank transfer)",
    "amountValue": 18000,
    "applicationStatus": "Active Enrollment",
    "deadline": "Continuous",
    "isExpired": false,
    "portalName": "Ladki Bahin Maharashtra Portal / Nari Shakti Doot",
    "officialUrl": "https://ladkibahin.maharashtra.gov.in",
    "shortDesc": "Provides ₹1,500 every month (₹18,000 annually) directly to the Aadhaar-seeded bank accounts of eligible women in Maharashtra aged 21 to 65 years for financial independence and nutrition.",
    "overview": "Mukhyamantri Majhi Ladki Bahin Yojana empowers women across Maharashtra with assured monthly financial assistance of ₹1,500 via Direct Benefit Transfer (DBT), promoting economic self-reliance, health, and nutrition for married, widowed, divorced, abandoned, and one unmarried woman per family.",
    "eligibilityCriteria": [
      "Woman must be a permanent resident of Maharashtra aged between 21 and 65 years.",
      "Annual family income must not exceed ₹2,50,000 (or holder of Yellow/Orange Ration Card).",
      "Applicable to married, widowed, divorced, abandoned women, and 1 unmarried woman in the family.",
      "Must have an Aadhaar-seeded bank account."
    ],
    "criteriaChecks": {
      "personas": ["women"],
      "categories": ["All", "BPL", "SC", "ST", "OBC", "EWS", "General"],
      "minAge": 21,
      "maxAge": 65,
      "maxIncome": 250000,
      "states": ["Maharashtra"]
    },
    "documentsRequired": [
      "Aadhaar Card linked with mobile number",
      "Maharashtra Domicile / 15-Year Old Ration Card / Voter ID / School Leaving Certificate",
      "Yellow/Orange Ration Card or Income Certificate (<= ₹2.5 Lakh)",
      "Bank Passbook with NPCI DBT seeding",
      "Beneficiary Hamipatra (Self-Declaration) & Live Photo"
    ],
    "stepsToApply": [
      "Apply online at ladkibahin.maharashtra.gov.in or via nearest Anganwadi / Setu Suvidha Kendra.",
      "Complete Aadhaar e-KYC and upload required documents.",
      "Monthly ₹1,500 is transferred directly via PFMS/DBT."
    ],
    "faqs": [
      {
        "q": "Is an Income Certificate needed if I have a Yellow or Orange Ration Card?",
        "a": "No, holders of Yellow or Orange Ration Cards are exempted from submitting a separate income certificate."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "tn-pudhumai-penn-tamizh-pudhalvan",
    "name": "Pudhumai Penn & Tamizh Pudhalvan Higher Education Scheme (Tamil Nadu)",
    "hindiName": "पुधुमई पेन एवं तमिल पुधलवन उच्च शिक्षा योजना (तमिलनाडु)",
    "kannadaName": "ಪುದುಮೈ ಪೆಣ್ ಮತ್ತು ತಮಿಳ್ ಪುದಲ್ವನ್ ಉನ್ನತ ಶಿಕ್ಷಣ ಯೋಜನೆ (ತಮಿಳುನಾಡು)",
    "category": "scholarships",
    "ministry": "Social Welfare & Special Programme Implementation Dept, Govt of Tamil Nadu",
    "level": "State Scheme (Tamil Nadu)",
    "targetAudience": ["student", "women", "youth"],
    "benefitType": "Monthly Higher Education Stipend (DBT)",
    "maxBenefit": "₹12,000 / Year (₹1,000 per month till completion of UG Degree / Diploma / ITI)",
    "amountValue": 12000,
    "applicationStatus": "Open for 2026-27 Academic Year",
    "deadline": "31 December 2026",
    "isExpired": false,
    "portalName": "UMS Tamil Nadu / Pudhumai Penn Portal",
    "officialUrl": "https://pudhumaipenn.tn.gov.in",
    "shortDesc": "Provides ₹1,000 every month directly into the bank accounts of girl students (Pudhumai Penn) and boy students (Tamizh Pudhalvan) who studied Class 6 to 12 in Tamil Nadu Government/Govt-aided schools and pursue higher education.",
    "overview": "To boost Gross Enrollment Ratio (GER) in higher education, the Government of Tamil Nadu provides ₹1,000 per month to all girl students (under Moovalur Ramamirtham Ammaiyar Pudhumai Penn Scheme) and boy students (under Tamizh Pudhalvan Scheme) who completed Classes 6 to 12 in Government or Tamil-medium Government-aided schools and enroll in any Undergraduate Degree, Diploma, ITI, or Professional course.",
    "eligibilityCriteria": [
      "Student must have studied from Class 6 to Class 12 in a Government School or Tamil-medium Government-Aided School in Tamil Nadu.",
      "Must be enrolled in a recognized Undergraduate Degree, Engineering, Medical, Law, Polytechnic Diploma, or ITI course.",
      "No family income ceiling — all eligible government school students qualify regardless of income or caste.",
      "Can be availed alongside other merit/community scholarships."
    ],
    "criteriaChecks": {
      "personas": ["student", "women", "youth"],
      "categories": ["All", "SC", "ST", "OBC", "EWS", "General"],
      "maxIncome": null,
      "states": ["Tamil Nadu"]
    },
    "documentsRequired": [
      "EMIS Number (Educational Management Information System ID from school)",
      "UMIS ID (University Management Information System registration in college)",
      "Aadhaar Card & Active Mobile Number",
      "College Bonafide / Admission Proof",
      "Debit Card / Passbook of Student Bank Account"
    ],
    "stepsToApply": [
      "Register on umis.tn.gov.in or pudhumaipenn.tn.gov.in through your college nodal officer.",
      "Enter your school EMIS ID for automatic verification of Class 6–12 government school education.",
      "Once verified by the institution, ₹1,000/month is credited directly every month."
    ],
    "faqs": [
      {
        "q": "Is there any income limit for Pudhumai Penn or Tamizh Pudhalvan?",
        "a": "No, there is zero family income limit. Every student who studied Class 6 to 12 in a TN Govt school is eligible."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "up-post-matric-scholarship",
    "name": "UP Scholarship & Fee Reimbursement Online System (Uttar Pradesh)",
    "hindiName": "उत्तर प्रदेश दशमोत्तर छात्रवृत्ति एवं शुल्क प्रतिपूर्ति योजना (UP Scholarship)",
    "kannadaName": "ಉತ್ತರ ಪ್ರದೇಶ ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶುಲ್ಕ ಮರುಪಾವತಿ",
    "category": "scholarships",
    "ministry": "Social Welfare, OBC, Minority & Tribal Welfare Departments, Govt of Uttar Pradesh",
    "level": "State Scheme (Uttar Pradesh)",
    "targetAudience": ["student"],
    "benefitType": "Annual Tuition Fee Reimbursement + Academic Allowance",
    "maxBenefit": "Up to ₹55,000 / Year (Full Non-Refundable Fee Reimbursement + Maintenance Allowance)",
    "amountValue": 55000,
    "applicationStatus": "Open for 2026-27 (SAKSHAM Portal)",
    "deadline": "31 December 2026",
    "isExpired": false,
    "portalName": "UP Scholarship SAKSHAM Portal",
    "officialUrl": "https://scholarship.up.gov.in",
    "shortDesc": "Uttar Pradesh's unified state scholarship system providing Pre-Matric and Post-Matric tuition fee reimbursement and maintenance grants to SC, ST, OBC, Minority, and General category students.",
    "overview": "The Uttar Pradesh Scholarship and Fee Reimbursement Online System (SAKSHAM) provides financial assistance to over 50 lakh students annually across Class 9–10 (Pre-Matric), Class 11–12 (Post-Matric Intermediate), and UG/PG/Diploma/Engineering/Medical courses (Post-Matric Other Than Intermediate) for all categories including General, OBC, SC, ST, and Minorities.",
    "eligibilityCriteria": [
      "Must be a domicile resident of Uttar Pradesh studying in a recognized school, college, or university.",
      "Family annual income must not exceed ₹2,50,000 for SC/ST students and ₹2,00,000 for General, OBC, and Minority students.",
      "Must complete OTR / Aadhaar demographic & biometric authentication on scholarship.up.gov.in."
    ],
    "criteriaChecks": {
      "personas": ["student"],
      "categories": ["SC", "ST", "OBC", "General", "EWS", "Minority"],
      "maxIncome": 250000,
      "states": ["Uttar Pradesh"]
    },
    "documentsRequired": [
      "UP e-District Online Verifiable Income Certificate, Caste Certificate & Domicile Certificate",
      "Aadhaar Card seeded with NPCI Bank Account",
      "Current Year Fee Receipt & Enrollment / University Roll Number",
      "Previous Year Marksheet"
    ],
    "stepsToApply": [
      "Visit scholarship.up.gov.in, click 'Student' -> 'Registration', and select your category and course level.",
      "Complete Aadhaar OTP verification, DigiLocker fetch, and NPCI bank status check.",
      "Lock the final print and submit the hard copy with enclosures to your institution within 7 days."
    ],
    "faqs": [
      {
        "q": "Can General category students apply for UP Scholarship?",
        "a": "Yes! Uttar Pradesh is one of the few states that provides full Post-Matric Scholarship and Fee Reimbursement to General category students whose family income is up to ₹2,00,000/year."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "up-kanya-sumangala-yojana",
    "name": "Mukhyamantri Kanya Sumangala Yojana (Uttar Pradesh)",
    "hindiName": "मुख्यमंत्री कन्या सुमंगला योजना (उत्तर प्रदेश)",
    "kannadaName": "ಮುಖ್ಯಮಂತ್ರಿ ಕನ್ಯಾ ಸುಮಂಗಲಾ ಯೋಜನೆ (ಉತ್ತರ ಪ್ರದೇಶ)",
    "category": "women_child",
    "ministry": "Department of Women and Child Development, Government of Uttar Pradesh",
    "level": "State Scheme (Uttar Pradesh)",
    "targetAudience": ["women", "student"],
    "benefitType": "6-Stage Milestone Financial Grant (DBT)",
    "maxBenefit": "₹25,000 Total Grant (From Birth, Immunization, Class 1, 6, 9 up to Degree/Diploma Admission)",
    "amountValue": 25000,
    "applicationStatus": "Open Online on MKSY Portal",
    "deadline": "Continuous 365 Days",
    "isExpired": false,
    "portalName": "MKSY UP Official Portal",
    "officialUrl": "https://mksy.up.gov.in",
    "shortDesc": "Provides ₹25,000 in 6 educational and health milestones to girl children in Uttar Pradesh from birth through graduation/diploma to promote girl child education and health.",
    "overview": "Mukhyamantri Kanya Sumangala Yojana provides ₹25,000 in six phased installments for up to two girls per family in Uttar Pradesh: ₹5,000 at birth, ₹2,000 on 1-year immunization, ₹3,000 on Class 1 admission, ₹3,000 on Class 6 admission, ₹5,000 on Class 9 admission, and ₹7,000 on admission to a Graduation Degree or 2-year Diploma after Class 10/12.",
    "eligibilityCriteria": [
      "Family must be a permanent resident of Uttar Pradesh.",
      "Annual family income must not exceed ₹3,00,000.",
      "Maximum of 2 girls per family are eligible (3 girls if twin girls are born in the second delivery)."
    ],
    "criteriaChecks": {
      "personas": ["women", "student"],
      "categories": ["All", "SC", "ST", "OBC", "EWS", "General"],
      "maxIncome": 300000,
      "states": ["Uttar Pradesh"]
    },
    "documentsRequired": [
      "Birth Certificate / Immunization Card / School or College Admission Certificate",
      "Parents' and Girl Child's Aadhaar Card",
      "Bank Account Passbook (Mother/Father or Girl Child)",
      "Self-Declaration & Residence Proof (Ration Card / Voter ID)"
    ],
    "stepsToApply": [
      "Register on mksy.up.gov.in under Citizen Service Portal.",
      "Select the applicable stage (Category 1 to Category 6) and upload the milestone certificate.",
      "Grant amount is transferred via PFMS directly to the bank account."
    ],
    "faqs": [
      {
        "q": "Can a college girl apply directly for the 6th stage (₹7,000)?",
        "a": "Yes! Even if earlier stages were not claimed, a girl taking admission in UG Degree or Diploma can apply directly for Stage 6 to receive ₹7,000."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "telangana-ap-epass-scholarship",
    "name": "ePASS Post-Matric Scholarship (RTF & MTF) & Jnanabhumi (Telangana & Andhra Pradesh)",
    "hindiName": "ई-पास पोस्ट-मैट्रिक छात्रवृत्ति एवं शुल्क प्रतिपूर्ति (तेलंगाना एवं आंध्र प्रदेश)",
    "kannadaName": "ಇ-ಪಾಸ್ ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ (ತೆಲಂಗಾಣ ಮತ್ತು ಆಂಧ್ರ ಪ್ರದೇಶ)",
    "category": "scholarships",
    "ministry": "Social, Tribal, BC & Minority Welfare Departments (Telangana & Andhra Pradesh)",
    "level": "State Scheme (Telangana & AP)",
    "targetAudience": ["student"],
    "benefitType": "100% Reimbursement of Tuition Fee (RTF) + Maintenance Fee (MTF)",
    "maxBenefit": "Up to ₹65,000 / Year (Full College Tuition Fee Waiver + Monthly Mess/Hostel Charges)",
    "amountValue": 65000,
    "applicationStatus": "Open for 2026-27 Academic Session",
    "deadline": "31 March 2027",
    "isExpired": false,
    "portalName": "Telangana ePASS / AP Jnanabhumi",
    "officialUrl": "https://telanganaepass.cgg.gov.in",
    "shortDesc": "Flagship welfare scholarship covering Reimbursement of Tuition Fee (RTF) and Maintenance Fee (MTF) for SC, ST, BC, EBC, Minority, and PwD students in Telangana and Andhra Pradesh.",
    "overview": "Electronic Payment and Application System of Scholarships (ePASS in Telangana and Jnanabhumi in Andhra Pradesh) provides complete Reimbursement of Tuition Fees (RTF) and monthly Hostel/Mess Maintenance Fees (MTF) for Intermediate, Degree, Engineering (EAMCET/EAPCET), Pharmacy, Medical, MBA, MCA, and PG students.",
    "eligibilityCriteria": [
      "Domicile student of Telangana or Andhra Pradesh admitted through convener quota or recognized institution.",
      "Family annual income <= ₹2,00,000 for SC/ST and <= ₹1,50,000 (Rural) / ₹2,00,000 (Urban) for BC/EBC/Minorities.",
      "Minimum 75% college attendance required in each semester/quarter."
    ],
    "criteriaChecks": {
      "personas": ["student"],
      "categories": ["SC", "ST", "OBC", "EWS", "Minority"],
      "maxIncome": 200000,
      "states": ["Telangana", "Andhra Pradesh"]
    },
    "documentsRequired": [
      "MeeSeva / Village Secretariat Caste & Income Certificate",
      "SSC (Class 10) Hall Ticket Number",
      "CET (EAMCET / ICET / PGECET) Allotment Order & Joining Report",
      "College Bonafide Certificate (Study Certificate for last 7 years)",
      "Aadhaar Card & Bank Passbook"
    ],
    "stepsToApply": [
      "Visit telanganaepass.cgg.gov.in (or jnanabhumi.ap.gov.in for AP) and click 'Post Matric Scholarship Services'.",
      "Enter SSC Hall Ticket details and MeeSeva Income/Caste certificate numbers for auto-fetch.",
      "Complete biometric Aadhaar authentication at nearest MeeSeva or college."
    ],
    "faqs": [
      {
        "q": "What is the difference between RTF and MTF?",
        "a": "RTF (Reimbursement of Tuition Fee) pays your college tuition fee, while MTF (Maintenance Fee) is credited to the student's account for hostel, mess, and books."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "bihar-kanya-utthan-student-credit",
    "name": "Mukhyamantri Kanya Utthan Yojana & Bihar PMS / Student Credit Card (Bihar)",
    "hindiName": "मुख्यमंत्री कन्या उत्थान योजना एवं बिहार पोस्ट-मैट्रिक छात्रवृत्ति (बिहार)",
    "kannadaName": "ಮುಖ್ಯಮಂತ್ರಿ ಕನ್ಯಾ ಉತ್ಥಾನ್ ಮತ್ತು ಬಿಹಾರ ವಿದ್ಯಾರ್ಥಿ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್",
    "category": "scholarships",
    "ministry": "Education Department, Government of Bihar",
    "level": "State Scheme (Bihar)",
    "targetAudience": ["student", "women"],
    "benefitType": "₹50,000 Graduation Grant + Up to ₹4 Lakh Education Support",
    "maxBenefit": "₹50,000 One-Time Grant on Graduation ( ₹25,000 on Class 12) + PMS Tuition Grant",
    "amountValue": 50000,
    "applicationStatus": "Open on MedhaSoft & PMS Online",
    "deadline": "31 March 2027",
    "isExpired": false,
    "portalName": "MedhaSoft Bihar & PMS Portal",
    "officialUrl": "https://medhasoft.bih.nic.in",
    "shortDesc": "Awards ₹25,000 to unmarried girls passing Class 12 and ₹50,000 to all female graduates in Bihar regardless of caste or income, alongside Bihar Post-Matric Scholarship for SC/ST/BC/EBC.",
    "overview": "Under Mukhyamantri Kanya Utthan Yojana on the MedhaSoft portal, the Government of Bihar provides ₹25,000 to unmarried girls passing Intermediate (12th) and ₹50,000 to every girl graduating from a recognized university in Bihar (irrespective of caste, religion, or family income). Additionally, the Bihar Post-Matric Scholarship (pmsonline.bih.nic.in) supports SC, ST, BC, and EBC students.",
    "eligibilityCriteria": [
      "Permanent resident of Bihar.",
      "For Kanya Utthan ₹50,000 Grant: Any girl student who has passed Graduation (BA/B.Sc/B.Com/B.Tech/Vocational) from a recognized university in Bihar (no income or caste limit).",
      "For Bihar PMS: SC, ST, BC (OBC), and EBC students with family income up to ₹3,00,000."
    ],
    "criteriaChecks": {
      "personas": ["student", "women"],
      "categories": ["All", "SC", "ST", "OBC", "EWS", "General"],
      "maxIncome": null,
      "states": ["Bihar"]
    },
    "documentsRequired": [
      "Graduation / Intermediate Final Marksheet & Certificate",
      "Aadhaar Card seeded with Bank Account (Account must be in Bihar)",
      "Bihar Residential (Domicile) Certificate (RTPS)",
      "Active Mobile Number & Email ID"
    ],
    "stepsToApply": [
      "Visit medhasoft.bih.nic.in (or pmsonline.bih.nic.in for Post-Matric Scholarship).",
      "Verify your name in the university uploaded list and register using University Registration Number.",
      "After department verification, log in with the User ID/Password sent via SMS to finalize payment."
    ],
    "faqs": [
      {
        "q": "Are married women graduates eligible for the ₹50,000 Graduation Grant in Bihar?",
        "a": "Yes! While the Class 12 grant (₹25,000) requires the student to be unmarried, the Graduation grant (₹50,000) is given to both married and unmarried women graduates of Bihar."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "mp-medhavi-vidyarthi-yojana",
    "name": "Mukhyamantri Medhavi Vidyarthi Yojana (MMVY) & MPTAAS (Madhya Pradesh)",
    "hindiName": "मुख्यमंत्री मेधावी विद्यार्थी योजना एवं एमपीटास छात्रवृत्ति (मध्य प्रदेश)",
    "kannadaName": "ಮುಖ್ಯಮಂತ್ರಿ ಮೇಧಾವಿ ವಿದ್ಯಾರ್ಥಿ ಯೋಜನೆ (ಮಧ್ಯಪ್ರದೇಶ)",
    "category": "scholarships",
    "ministry": "Department of Technical Education, Skill Development & Tribal/SC Welfare, Govt of MP",
    "level": "State Scheme (Madhya Pradesh)",
    "targetAudience": ["student"],
    "benefitType": "100% Full College Tuition Fee Payment by State Government",
    "maxBenefit": "Up to ₹1,50,000 / Year (100% Fee Waiver for Engineering, Medical, Law & UG Courses)",
    "amountValue": 150000,
    "applicationStatus": "Open for 2026-27 on MP Scholarship Portal 2.0",
    "deadline": "28 February 2027",
    "isExpired": false,
    "portalName": "MP Scholarship Portal 2.0 & MPTAAS",
    "officialUrl": "https://scholarshipportal.mp.nic.in",
    "shortDesc": "Covers 100% of annual tuition fees for meritorious students of Madhya Pradesh (70%+ in MP Board or 85%+ in CBSE Class 12) pursuing B.Tech, MBBS, Law, Management, and UG degrees.",
    "overview": "Mukhyamantri Medhavi Vidyarthi Yojana (MMVY) pays the entire college tuition fee for students domiciled in Madhya Pradesh who score 70% or above in MPBSE Class 12 (or 85%+ in CBSE/ICSE) and secure admission in Engineering (JEE Mains rank up to 1,50,000), Medical (NEET), Law (CLAT), or any Government UG/Polytechnic college.",
    "eligibilityCriteria": [
      "Permanent domicile of Madhya Pradesh.",
      "Scored at least 70% marks in Class 12 (MP Board) or 85% marks in Class 12 (CBSE/ICSE Board).",
      "Annual family income must be below ₹6,00,000 (recently enhanced up to ₹8,00,000).",
      "Applicable to ALL categories (General, OBC, SC, ST, EWS)."
    ],
    "criteriaChecks": {
      "personas": ["student"],
      "categories": ["All", "General", "OBC", "SC", "ST", "EWS"],
      "maxIncome": 800000,
      "states": ["Madhya Pradesh"]
    },
    "documentsRequired": [
      "Samagra ID & Aadhaar Card",
      "Class 10 & Class 12 Marksheet",
      "MP Domicile Certificate & Income Certificate",
      "JEE / NEET / CLAT Rank Card & College Admission Fee Receipt"
    ],
    "stepsToApply": [
      "Register on scholarshipportal.mp.nic.in (MMVY Portal) using Samagra ID and Aadhaar e-KYC.",
      "Enter Class 12 roll number and current college admission details.",
      "Institute verifies the application and 100% fee is paid directly."
    ],
    "faqs": [
      {
        "q": "Can General category students apply for MMVY in Madhya Pradesh?",
        "a": "Yes, MMVY is open to students of all castes and categories (including General) who meet the Class 12 percentage and income criteria."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "gujarat-mysy-scholarship",
    "name": "Mukhyamantri Yuva Swavalamban Yojana (MYSY) & Digital Gujarat Scholarship",
    "hindiName": "मुख्यमंत्री युवा स्वावलंबन योजना (MYSY) एवं डिजिटल गुजरात छात्रवृत्ति",
    "kannadaName": "ಮುಖ್ಯಮಂತ್ರಿ ಯುವ ಸ್ವಾವಲಂಬನ ಯೋಜನೆ (MYSY - ಗುಜರಾತ್)",
    "category": "scholarships",
    "ministry": "Education Department, Government of Gujarat",
    "level": "State Scheme (Gujarat)",
    "targetAudience": ["student"],
    "benefitType": "Tuition Grant + Hostel Assistance + Book/Instrument Grant",
    "maxBenefit": "Up to ₹2,00,000 / Year (Medical/Dental) or ₹50,000 / Year (Engineering) + ₹12,000 Hostel Grant",
    "amountValue": 62000,
    "applicationStatus": "Open for 2026-27 Cycle",
    "deadline": "31 January 2027",
    "isExpired": false,
    "portalName": "MYSY & Digital Gujarat Portal",
    "officialUrl": "https://mysy.guj.nic.in",
    "shortDesc": "Supports Gujarat students across all categories (scoring 80+ percentile in Class 10/12) with up to 50% tuition fee grant, ₹1,200/month hostel grant, and book/equipment allowance.",
    "overview": "Mukhyamantri Yuva Swavalamban Yojana (MYSY) and the Digital Gujarat Scholarship portal provide comprehensive financial aid to students in Gujarat. Students securing 80 or higher percentile in Class 10 (for Diploma) or Class 12 (for Engineering, Medical, Pharmacy, B.Sc, B.Com, BA) with family income up to ₹6,00,000 receive 50% tuition fee assistance (up to ₹2 Lakh for MBBS, ₹50,000 for B.Tech), ₹12,000/year hostel grant, and up to ₹10,000 for books/instruments.",
    "eligibilityCriteria": [
      "Student must have passed Class 10 or Class 12 from a recognized board in Gujarat with at least 80 percentile.",
      "Annual family income must not exceed ₹6,00,000.",
      "Open to students of all categories (General, EWS, SEBC/OBC, SC, ST)."
    ],
    "criteriaChecks": {
      "personas": ["student"],
      "categories": ["All", "General", "EWS", "OBC", "SC", "ST"],
      "maxIncome": 600000,
      "states": ["Gujarat"]
    },
    "documentsRequired": [
      "Class 10 / 12 Marksheet showing Percentile Rank",
      "ACPC / ACPDC / NEET Admission Allotment Letter & Fee Receipt",
      "Income Certificate (<= ₹6 Lakh)",
      "Aadhaar Card & Bank Passbook",
      "College Certificate in MYSY Prescribed Format"
    ],
    "stepsToApply": [
      "Visit mysy.guj.nic.in (or digitalgujarat.gov.in for SC/ST/SEBC Post-Matric schemes).",
      "Register using Board Seat Number, Passing Year, and Mobile Number.",
      "Upload documents and get verification completed at the nearest MYSY Help Center."
    ],
    "faqs": [
      {
        "q": "Is MYSY calculated on percentage or percentile?",
        "a": "MYSY eligibility is based on securing 80 or above Percentile Rank in the Class 10 or Class 12 board examination."
      }
    ],
    "popular": false,
    "featured": false
  },
  {
    "id": "rajasthan-uchcha-shiksha-scholarship",
    "name": "Rajasthan Chief Minister Higher Education & Uttar Matric Scholarship (SSO Portal)",
    "hindiName": "मुख्यमंत्री उच्च शिक्षा छात्रवृत्ति एवं उत्तर मैट्रिक छात्रवृत्ति योजना (राजस्थान)",
    "kannadaName": "ಮುಖ್ಯಮಂತ್ರಿ ಉನ್ನತ ಶಿಕ್ಷಣ ಮತ್ತು ಉತ್ತರ ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ (ರಾಜಸ್ಥಾನ)",
    "category": "scholarships",
    "ministry": "College Education & Social Justice and Empowerment Dept, Govt of Rajasthan",
    "level": "State Scheme (Rajasthan)",
    "targetAudience": ["student", "women"],
    "benefitType": "Full Tuition Fee Reimbursement + Annual Merit Stipend",
    "maxBenefit": "Up to ₹50,000 / Year (Uttar Matric Fee Reimbursement) + Kali Bai Bheel Scooty & Stipend",
    "amountValue": 50000,
    "applicationStatus": "Open on Rajasthan SSO / SJE Portal",
    "deadline": "31 March 2027",
    "isExpired": false,
    "portalName": "Rajasthan SSO / Jan Aadhaar Portal",
    "officialUrl": "https://sso.rajasthan.gov.in",
    "shortDesc": "Unified Rajasthan scholarship ecosystem offering CM Higher Education Scholarship, Uttar Matric Fee Reimbursement for SC/ST/OBC/EBC/MBC, and Kali Bai Bheel Medhavi Chhatra Scooty Yojana.",
    "overview": "Through the Rajasthan Single Sign-On (SSO) and Jan Aadhaar platform, the Government of Rajasthan provides the Chief Minister Higher Education Scholarship (₹5,000–₹10,000/yr), Social Justice Uttar Matric full fee reimbursement (up to ₹50,000/yr for SC, ST, OBC, EBC, DNT, MBC), and the Kali Bai Bheel / Devnarayan Scooty & Incentive Scheme for meritorious girl students.",
    "eligibilityCriteria": [
      "Permanent resident of Rajasthan possessing an updated Jan Aadhaar Card.",
      "Family annual income up to ₹2,50,000 (for CM Higher Education & Uttar Matric scholarships).",
      "Minimum 60% marks in Class 12 (RBSE) for CM Higher Education Scholarship."
    ],
    "criteriaChecks": {
      "personas": ["student", "women"],
      "categories": ["SC", "ST", "OBC", "EWS", "General"],
      "maxIncome": 250000,
      "states": ["Rajasthan"]
    },
    "documentsRequired": [
      "Rajasthan Jan Aadhaar Card (with student's Aadhaar, Caste, Income & Bank linked)",
      "SSO ID (sso.rajasthan.gov.in)",
      "Class 10 & 12 Marksheets",
      "Current Year College Fee Receipt & Bonafide Certificate"
    ],
    "stepsToApply": [
      "Update your income, caste, and bank account details inside your family Jan Aadhaar profile.",
      "Log in to sso.rajasthan.gov.in and open the 'SCHOLARSHIP (SJE / CE)' app.",
      "Select your student profile from Jan Aadhaar, choose the scheme, and submit online."
    ],
    "faqs": [
      {
        "q": "Why is Jan Aadhaar mandatory for Rajasthan scholarships?",
        "a": "Rajasthan's scholarship portal automatically fetches domicile, caste, income, and bank account details directly from Jan Aadhaar to eliminate manual document forgery."
      }
    ],
    "popular": false,
    "featured": false
  }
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
