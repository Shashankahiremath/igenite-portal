// Agriculture & Farmers Welfare Schemes
export const AGRICULTURE_SCHEMES = [
  {
    "id": "pm-kisan-samman-nidhi",
    "name": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    "hindiName": "प्रधानमंत्री किसान सम्मान निधि योजना",
    "kannadaName": "ಪಿಎಂ-ಕಿಸಾನ್ (ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ)",
    "category": "agriculture",
    "ministry": "Ministry of Agriculture and Farmers Welfare",
    "level": "Central Sector Scheme",
    "targetAudience": [
      "farmer"
    ],
    "benefitType": "Direct Benefit Transfer (DBT)",
    "maxBenefit": "₹6,000 per year in 3 equal installments of ₹2,000",
    "amountValue": 6000,
    "applicationStatus": "Year-round Continuous",
    "deadline": "Continuous (Next Installment Dec 2026)",
    "portalName": "PM-Kisan Official Portal",
    "officialUrl": "https://pmkisan.gov.in",
    "shortDesc": "₹6,000 annual direct cash support in three equal ₹2,000 installments deposited directly into bank accounts of landholding farmer families.",
    "overview": "PM-KISAN provides income support to all landholding eligible farmer families across the country to enable them to take care of agricultural expenses as well as domestic needs. The amount is transferred 100% via DBT with zero intermediaries.",
    "eligibilityCriteria": [
      "Small and marginal farmer families having cultivable landholding in their name.",
      "Land records (Khasra/Khatauni/7-12) must be in the applicant’s name.",
      "Must have Aadhaar number linked and active e-KYC completed.",
      "Bank account must be NPCI Aadhaar seeded.",
      "Exclusions: Institutional landholders, serving/retired government officers, income tax payers, doctors, engineers, lawyers, constitutional post holders."
    ],
    "criteriaChecks": {
      "personas": [
        "farmer"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "occupation": "farmer",
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card (Mandatory for biometric/OTP e-KYC)",
      "Land Ownership Documents (RoR / Khasra / Khatauni / Jamabandi)",
      "Aadhaar-seeded Active Bank Account Details",
      "Mobile Number linked to Aadhaar"
    ],
    "stepsToApply": [
      "Visit the PM-KISAN portal (pmkisan.gov.in) and click \"New Farmer Registration\".",
      "Enter your Aadhaar Number and select your State/District/Block/Village.",
      "Enter land details (Survey/Khata number, area in hectares) as per your revenue record.",
      "Submit the form; local Revenue Inspector / Patwari will verify land details.",
      "Complete mandatory Aadhaar OTP e-KYC on the portal or via PM-KISAN mobile app with Face Authentication."
    ],
    "faqs": [
      {
        "q": "Why did my PM-KISAN installment stop or fail?",
        "a": "The most common reasons are: 1) e-KYC pending, 2) Bank account not seeded with NPCI Aadhaar bridge, or 3) Land records not verified by state revenue dept."
      },
      {
        "q": "Can tenant farmers apply?",
        "a": "PM-KISAN currently requires cultivable land ownership in the name of the farmer family."
      }
    ],
    "popular": true,
    "featured": true
  },
  {
    "id": "pm-fasal-bima-yojana",
    "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    "hindiName": "प्रधानमंत्री फसल बीमा योजना",
    "kannadaName": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (ಬೆಳೆ ವಿಮೆ)",
    "category": "agriculture",
    "ministry": "Ministry of Agriculture and Farmers Welfare",
    "level": "Centrally Sponsored",
    "targetAudience": [
      "farmer"
    ],
    "benefitType": "Crop Insurance & Disaster Compensation",
    "maxBenefit": "Full Claim against Non-Preventable Natural Calamities",
    "amountValue": 150000,
    "applicationStatus": "Open for Rabi Season 2026",
    "deadline": "31 December 2026 (Rabi)",
    "portalName": "PMFBY National Portal",
    "officialUrl": "https://pmfby.gov.in",
    "shortDesc": "Comprehensive crop insurance covering failure from sowing to post-harvest at ultra-low farmer premium (1.5% Rabi, 2% Kharif).",
    "overview": "PMFBY provides comprehensive insurance coverage against crop loss caused by drought, flood, pests, hailstorms, unseasonal rains, and post-harvest losses. Farmers pay a nominal premium, with the remainder subsidized by Central and State Governments.",
    "eligibilityCriteria": [
      "All farmers including sharecroppers and tenant farmers growing notified crops in notified areas.",
      "Both loanee farmers (with KCC loans) and non-loanee farmers are eligible.",
      "Must enroll before the cut-off date of sowing season."
    ],
    "criteriaChecks": {
      "personas": [
        "farmer"
      ],
      "categories": [
        "All"
      ],
      "maxIncome": null,
      "occupation": "farmer",
      "states": "all"
    },
    "documentsRequired": [
      "Aadhaar Card",
      "Land Records (RoR / Land Possession Certificate / Sowing Certificate)",
      "Tenant agreement / declaration (for sharecroppers)",
      "Bank Account Passbook details",
      "Crop Sowing Certificate issued by Patwari/Village officer"
    ],
    "stepsToApply": [
      "Non-loanee farmers can visit pmfby.gov.in or nearest CSC / Bank branch.",
      "Select season (Kharif/Rabi), State, District, and Notified Crop.",
      "Enter land survey numbers and area sown.",
      "Pay the nominal farmer share of premium (1.5% for foodgrains/oilseeds, 5% for commercial/horticultural crops).",
      "Receive instant insurance policy receipt with unique Application ID."
    ],
    "faqs": [
      {
        "q": "How do I claim insurance if my crop gets flooded or damaged by hail?",
        "a": "Report the loss within 72 hours via the Crop Insurance Mobile App or call toll-free helpline 14447 for localized calamity assessment."
      }
    ],
    "popular": true,
    "featured": false
  },
  {
    "id": "kisan-credit-card",
    "name": "Kisan Credit Card (KCC) Scheme",
    "hindiName": "किसान क्रेडिट कार्ड योजना",
    "kannadaName": "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (ಕೆಸಿಸಿ) ಯೋಜನೆ",
    "category": "agriculture",
    "ministry": "Ministry of Agriculture / RBI / NABARD",
    "level": "Central Scheme",
    "targetAudience": [
      "farmer"
    ],
    "benefitType": "Concessional Agricultural Credit",
    "maxBenefit": "Up to ₹3,00,000 Loan at effective 4% interest rate",
    "amountValue": 300000,
    "applicationStatus": "Continuous Year-round",
    "deadline": "Always Open",
    "portalName": "JanSamarth Portal & Banks",
    "officialUrl": "https://jansamarth.in",
    "shortDesc": "Timely credit for farming inputs, cultivation expenses, animal husbandry, and fisheries at a highly subsidized 4% interest rate.",
    "overview": "Kisan Credit Card provides farmers with revolving cash credit to meet cultivation costs, harvest expenses, post-harvest expenses, farm asset maintenance, and allied activities like dairy, fisheries, and poultry with zero collateral up to ₹1.60 Lakh.",
    "eligibilityCriteria": [
      "Individual farmers, joint borrowers, tenant farmers, oral lessees, and sharecroppers.",
      "Self Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers.",
      "Animal husbandry, dairy, poultry, and fish farmers are also covered.",
      "Age between 18 and 75 years."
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
      "Duly filled KCC Application Form",
      "Identity Proof (Aadhaar / Voter ID / PAN)",
      "Address Proof",
      "Land revenue records / crop cultivation proof",
      "No Dues Certificate or affidavit of existing loans"
    ],
    "stepsToApply": [
      "Visit your nearest Commercial Bank, RRB, or Cooperative Bank, or apply online on JanSamarth portal.",
      "Submit the one-page simple KCC application form along with land records.",
      "Bank branch sanctions credit limit based on scale of finance for crops grown.",
      "Receive RuPay KCC card to withdraw cash at any ATM or purchase fertilizers at POS terminals."
    ],
    "faqs": [
      {
        "q": "How does the 4% interest rate work?",
        "a": "Normal agricultural rate is 9%. Government provides 2% interest subvention and additional 3% prompt repayment incentive, bringing effective interest to just 4% per annum."
      }
    ],
    "popular": true,
    "featured": false
  },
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
  }
];
