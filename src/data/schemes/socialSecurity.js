// Social Security & Pension Schemes
export const SOCIAL_SECURITY_SCHEMES = [
  {
    "id": "nsap-old-age-pension",
    "name": "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
    "hindiName": "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना",
    "kannadaName": "ಇಂದಿರಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಯೋಜನೆ",
    "category": "social_security",
    "ministry": "Ministry of Rural Development",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "senior"
    ],
    "benefitType": "Monthly Direct Pension",
    "maxBenefit": "Monthly Pension up to ₹1,000 - ₹3,000 (Central + State Top-up)",
    "amountValue": 36000,
    "applicationStatus": "Continuous Year-round",
    "deadline": "Always Open",
    "portalName": "NSAP National Portal & State Social Welfare",
    "officialUrl": "https://nsap.nic.in",
    "shortDesc": "Guaranteed monthly old-age pension for senior citizens belonging to BPL households directly deposited into Aadhaar-linked accounts.",
    "overview": "Under the National Social Assistance Programme (NSAP), elderly citizens living below the poverty line receive monthly financial assistance. While the Central Government provides base support, various state governments add significant top-up allowances (making total pensions reach ₹1,500 to ₹3,000/month in states like Delhi, Haryana, Telangana, Andhra Pradesh).",
    "eligibilityCriteria": [
      "Age must be 60 years or above.",
      "Applicant must belong to a household living Below Poverty Line (BPL) as per central/state norms.",
      "Must have valid age proof and Aadhaar-seeded bank or postal account."
    ],
    "criteriaChecks": {
      "personas": [
        "senior"
      ],
      "categories": [
        "BPL",
        "All"
      ],
      "minAge": 60,
      "maxIncome": 120000,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card (with verified Date of Birth)",
      "BPL Card / Antyodaya Anna Yojana (AAY) Ration Card",
      "Bank Account Passbook / Post Office Savings Account",
      "Passport size photographs"
    ],
    "stepsToApply": [
      "Visit nsap.nic.in online or submit physical application to Block Development Officer (BDO) in rural areas or Sub-Divisional Magistrate (SDM) / Municipality in urban areas.",
      "Gram Panchayat / Ward Committee verifies BPL status and age.",
      "Pension sanctioned and deposited on the 1st of every month via DBT."
    ],
    "faqs": [
      {
        "q": "Does pension amount increase after age 80?",
        "a": "Yes, the central government contribution jumps from ₹200 to ₹500/month upon reaching 80 years of age, plus additional state top-ups."
      }
    ],
    "popular": true,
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
  }
];
