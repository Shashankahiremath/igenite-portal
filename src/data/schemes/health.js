// Health & Wellness Schemes
export const HEALTH_SCHEMES = [
  {
    "id": "ayushman-bharat-pmjay",
    "name": "Ayushman Bharat - PM-JAY",
    "hindiName": "आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना",
    "kannadaName": "ಆಯುಷ್ಮಾನ್ ಭಾರತ - ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಆರೋಗ್ಯ ಯೋಜನೆ",
    "category": "health",
    "ministry": "Ministry of Health and Family Welfare / NHA",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "all",
      "senior",
      "women"
    ],
    "benefitType": "Cashless Health Insurance Cover",
    "maxBenefit": "₹5,00,000 Cashless Hospitalization per family per year",
    "amountValue": 500000,
    "applicationStatus": "Continuous (Universal for Age 70+)",
    "deadline": "Year-round Open",
    "portalName": "Beneficiary NHA Portal",
    "officialUrl": "https://beneficiary.nha.gov.in",
    "shortDesc": "World’s largest healthcare assurance scheme offering ₹5 Lakh cashless treatment per family/year across 29,000+ empanelled hospitals. Now covers all seniors aged 70+.",
    "overview": "PM-JAY covers secondary and tertiary care hospitalization including surgeries, medicines, diagnostics, and ICU charges. Pre-existing conditions are covered from Day 1. Recently expanded to provide universal ₹5 Lakh free health cover to every Indian citizen aged 70 and above, regardless of income.",
    "eligibilityCriteria": [
      "Families identified in SECC 2011 database or NFSA Ration Card list.",
      "Universal Coverage for ALL Senior Citizens aged 70 years and above (Ayushman Vay Vandana Card) regardless of income.",
      "No restriction on family size, age, or gender.",
      "No premium required from beneficiary."
    ],
    "criteriaChecks": {
      "personas": [
        "all",
        "senior",
        "women"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card (Essential for biometric verification and age proof)",
      "Ration Card / Family ID (for family members)",
      "Active Mobile Number linked to Aadhaar"
    ],
    "stepsToApply": [
      "Visit beneficiary.nha.gov.in or download the Ayushman App on smartphone.",
      "Login with mobile OTP and search your family name by Aadhaar, Ration Card, or PM-JAY ID.",
      "For Seniors 70+, select the Senior Citizen 70+ tab and enter Aadhaar to generate Ayushman Vay Vandana Card immediately.",
      "Complete Aadhaar Face Authentication or OTP verification.",
      "Download your PVC / Digital Ayushman Golden Card instantly and show at any empanelled hospital for cashless treatment."
    ],
    "faqs": [
      {
        "q": "Are private hospitals included in PM-JAY?",
        "a": "Yes, thousands of top private multi-specialty hospitals are empanelled nationwide alongside government hospitals."
      },
      {
        "q": "Does it cover pre-existing diseases like heart conditions or cancer?",
        "a": "Yes, all pre-existing medical conditions are covered from day one of enrollment."
      }
    ],
    "popular": true,
    "featured": true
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
  }
];
