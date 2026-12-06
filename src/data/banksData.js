// Comprehensive Database of Indian Banks, Regional Rural Banks (Gramin Banks), and Qualification-Based Education/MSME Loan Schemes
// Includes Public Sector Banks (PSBs), Regional Rural Banks (RRBs), and Small Finance Banks

export const BANK_CATEGORIES = [
  { id: 'all', label: 'All Banks' },
  { id: 'psb', label: 'Public Sector Banks' },
  { id: 'rrb_gramin', label: 'Regional Rural / Gramin Banks' },
  { id: 'private', label: 'Private Banks' },
  { id: 'small_finance', label: 'Small Finance Banks' }
];

export const BANKS_DATA = [
  {
    id: 'sbi',
    name: 'State Bank of India (SBI)',
    shortName: 'SBI',
    type: 'psb',
    typeLabel: 'Public Sector Bank (Largest Nodal Bank)',
    tagline: 'The Banker to Every Indian • Official Nodal Partner for Vidya Lakshmi & CSIS',
    logoColor: '#1e40af',
    headquarters: 'Mumbai, Maharashtra',
    tollFree: '1800-1234 / 1800-2100',
    ifscPrefix: 'SBIN',
    officialWebsite: 'https://sbi.co.in',
    vidyaLakshmiCode: 'SBI001',
    portalUrl: 'https://www.vidyalakshmi.co.in',
    branches: [
      {
        id: 'sbi-delhi-main',
        branchName: 'SBI Parliament Street Main Branch',
        district: 'New Delhi',
        state: 'Delhi (UT)',
        address: '11, Parliament Street, Connaught Place, New Delhi - 110001',
        lat: 28.6270,
        lng: 77.2155,
        pincode: '110001',
        phone: '011-23374112',
        specialLoanDesk: 'Vidya Lakshmi Nodal Hub'
      },
      {
        id: 'sbi-mumbai-fort',
        branchName: 'SBI Mumbai Samachar Marg Branch',
        district: 'Mumbai',
        state: 'Maharashtra',
        address: 'Madame Cama Road, Fort, Mumbai - 400001',
        lat: 18.9280,
        lng: 72.8330,
        pincode: '400001',
        phone: '022-22821234',
        specialLoanDesk: 'Higher Education Loan Centre (HELC)'
      },
      {
        id: 'sbi-blr-mg',
        branchName: 'SBI Bengaluru City Branch',
        district: 'Bengaluru',
        state: 'Karnataka',
        address: 'St. Marks Road, Bengaluru - 560001',
        lat: 12.9716,
        lng: 77.5946,
        pincode: '560001',
        phone: '080-25943200',
        specialLoanDesk: 'Tech & Engineering Scholar Desk'
      },
      {
        id: 'sbi-lko-main',
        branchName: 'SBI Lucknow Main Branch (Hazratganj)',
        district: 'Lucknow',
        state: 'Uttar Pradesh',
        address: 'M.G. Marg, Hazratganj, Lucknow - 226001',
        lat: 26.8500,
        lng: 80.9499,
        pincode: '226001',
        phone: '0522-2200341',
        specialLoanDesk: 'Vidya Lakshmi State Nodal Cell'
      },
      {
        id: 'sbi-kolkata-dalhousie',
        branchName: 'SBI Kolkata Strand Road Main Branch',
        district: 'Kolkata',
        state: 'West Bengal',
        address: '1, Strand Road, Samriddhi Bhavan, Kolkata - 700001',
        lat: 22.5726,
        lng: 88.3639,
        pincode: '700001',
        phone: '033-22485500',
        specialLoanDesk: 'Education Loan Specialized Hub'
      },
      {
        id: 'sbi-patna-gandhi',
        branchName: 'SBI Patna Main Branch (Gandhi Maidan)',
        district: 'Patna',
        state: 'Bihar',
        address: 'West Gandhi Maidan, Patna - 800001',
        lat: 25.6120,
        lng: 85.1415,
        pincode: '800001',
        phone: '0612-2223401',
        specialLoanDesk: 'Student Credit Card & CSIS Nodal Hub'
      },
      {
        id: 'sbi-jaipur-mi',
        branchName: 'SBI Jaipur Main Branch',
        district: 'Jaipur',
        state: 'Rajasthan',
        address: 'Tilak Marg, C-Scheme, Jaipur - 302005',
        lat: 26.9124,
        lng: 75.7873,
        pincode: '302005',
        phone: '0141-2385100',
        specialLoanDesk: 'Vidya Lakshmi Desk'
      },
      {
        id: 'sbi-hyd-koti',
        branchName: 'SBI Hyderabad Main Branch (Bank Street)',
        district: 'Hyderabad',
        state: 'Telangana',
        address: 'Bank Street, Koti, Hyderabad - 500095',
        lat: 17.3850,
        lng: 78.4867,
        pincode: '500095',
        phone: '040-23466100',
        specialLoanDesk: 'PMRF & Scholar Loan Hub'
      },
      {
        id: 'sbi-belagavi-camp',
        branchName: 'SBI Belagavi Main Branch (Camp)',
        district: 'Belagavi',
        state: 'Karnataka',
        address: 'Club Road, Camp, Belagavi - 590001',
        lat: 15.8523,
        lng: 74.5065,
        pincode: '590001',
        phone: '0831-2420114',
        specialLoanDesk: 'Vidya Lakshmi Specialized Education Loan Hub'
      }
    ],
    loanSchemes: [
      {
        id: 'sbi-student-loan',
        name: 'SBI Student Loan Scheme (CSIS Eligible)',
        forQualifications: ['class_12', 'graduate', 'postgraduate'],
        minQualificationLabel: 'Class 12 Pass (Admission in Recognized UG/PG Course)',
        maxAmount: 'Up to ₹7.50 Lakhs (Zero Collateral) / Up to ₹1.50 Crore (With Collateral)',
        maxAmountNum: 750000,
        interestRate: '8.15% - 8.55% p.a. (0.50% concession for girl students)',
        interestRateNum: 8.15,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'No Collateral up to ₹7.50 Lakhs (Guaranteed by CGFSEL)',
        subsidyAvailable: '100% Full Interest Subsidy (CSIS) during moratorium if annual family income ≤ ₹4.50 Lakhs',
        features: [
          'Direct disbursement through Vidya Lakshmi Portal',
          'Covers Tuition fees, hostel charges, books, equipment, and study laptop',
          'Repayment tenure up to 15 years after moratorium',
          'Tax deduction under Section 80E on full interest paid'
        ]
      },
      {
        id: 'sbi-scholar-loan',
        name: 'SBI Scholar Loan (Premier Institutes: IIT, IIM, NIT, AIIMS, BITS)',
        forQualifications: ['class_12', 'graduate', 'postgraduate', 'phd'],
        minQualificationLabel: 'Class 12 Pass / Graduate entering List A/B Premier Institute',
        maxAmount: 'Up to ₹40.00 Lakhs (100% Collateral-Free)',
        maxAmountNum: 4000000,
        interestRate: '7.85% - 8.15% p.a. (Premier campus special rate)',
        interestRateNum: 7.85,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'Zero Collateral, Zero Third-Party Guarantee required',
        subsidyAvailable: 'Central Sector Interest Subsidy (CSIS) eligible',
        features: [
          'Pre-approved sanction for students clearing JEE Advanced / NEET / CAT / GATE',
          'Zero processing charges for premier institutions',
          'Instant sanction letter for fee counseling'
        ]
      },
      {
        id: 'sbi-skill-loan',
        name: 'SBI Skill Loan Scheme (Vocational, ITI, Polytechnic)',
        forQualifications: ['class_8', 'class_10', 'diploma'],
        minQualificationLabel: 'Class 8 or 10 Pass entering ITI / NSQF Aligned Skill Training',
        maxAmount: '₹5,000 to ₹1,50,000',
        maxAmountNum: 150000,
        interestRate: '8.65% p.a.',
        interestRateNum: 8.65,
        moratoriumPeriod: 'Course Duration + 6 Months',
        collateralRequirement: 'Zero Collateral, Zero Margin money',
        subsidyAvailable: 'Skill Ministry Credit Guarantee coverage',
        features: [
          'Designed specifically for ITI, Polytechnic, and NSDC skill certificate courses',
          'Direct payment to training institute',
          'Simple Aadhaar & Marks verification'
        ]
      }
    ]
  },
  {
    id: 'pnb',
    name: 'Punjab National Bank (PNB)',
    shortName: 'PNB',
    type: 'psb',
    typeLabel: 'Public Sector Bank',
    tagline: 'The Name You Can Bank Upon',
    logoColor: '#8b0000',
    headquarters: 'New Delhi, Delhi',
    tollFree: '1800-180-2222',
    ifscPrefix: 'PUNB',
    officialWebsite: 'https://pnbindia.in',
    portalUrl: 'https://www.vidyalakshmi.co.in',
    branches: [
      {
        id: 'pnb-delhi-cp',
        branchName: 'PNB Connaught Circus Branch',
        district: 'New Delhi',
        state: 'Delhi (UT)',
        address: 'Antriksh Bhawan, 22 K.G. Marg, New Delhi - 110001',
        lat: 28.6295,
        lng: 77.2225,
        pincode: '110001',
        phone: '011-23737521',
        specialLoanDesk: 'Vidya Lakshmi Processing Cell'
      },
      {
        id: 'pnb-chandigarh-17',
        branchName: 'PNB Sector 17 Main Branch',
        district: 'Chandigarh',
        state: 'Punjab',
        address: 'Bank Square, Sector 17-B, Chandigarh - 160017',
        lat: 30.7398,
        lng: 76.7827,
        pincode: '160017',
        phone: '0172-2703411',
        specialLoanDesk: 'PNB Saraswati Desk'
      },
      {
        id: 'pnb-lko-ashok',
        branchName: 'PNB Ashok Marg Branch',
        district: 'Lucknow',
        state: 'Uttar Pradesh',
        address: '4, Ashok Marg, Hazratganj, Lucknow - 226001',
        lat: 26.8520,
        lng: 80.9460,
        pincode: '226001',
        phone: '0522-2287401',
        specialLoanDesk: 'Education Loan Hub'
      }
    ],
    loanSchemes: [
      {
        id: 'pnb-saraswati',
        name: 'PNB Saraswati Education Loan (CSIS Linked)',
        forQualifications: ['class_12', 'graduate', 'postgraduate'],
        minQualificationLabel: 'Class 12 Pass (Admission in AICTE/UGC Recognized Degree)',
        maxAmount: 'Up to ₹7.50 Lakhs (Collateral-Free) / Up to ₹1.00 Crore (Higher Studies)',
        maxAmountNum: 750000,
        interestRate: '8.20% - 8.60% p.a. (0.50% concession for girls)',
        interestRateNum: 8.20,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'No Collateral up to ₹7.5 Lakhs (CGFSEL Backed)',
        subsidyAvailable: '100% MoE CSIS Interest Subsidy for family income ≤ ₹4.5L',
        features: [
          'No processing fee for studies in India',
          'Fast-track digital sanction via JanSamarth & Vidya Lakshmi'
        ]
      },
      {
        id: 'pnb-pratibha',
        name: 'PNB Pratibha (Collateral-Free for Top 200 NIRF Colleges)',
        forQualifications: ['class_12', 'graduate'],
        minQualificationLabel: 'Class 12 Pass (Ranked Engineering/Medical/Management College)',
        maxAmount: 'Up to ₹30.00 Lakhs (Zero Collateral)',
        maxAmountNum: 3000000,
        interestRate: '7.90% - 8.10% p.a.',
        interestRateNum: 7.90,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'Nil Collateral / Nil Third-Party Guarantee',
        subsidyAvailable: 'CSIS eligible',
        features: [
          'Lowest interest rate tier for merit students',
          'Quick 48-hour in-principle sanction'
        ]
      }
    ]
  },
  {
    id: 'bob',
    name: 'Bank of Baroda (BOB)',
    shortName: 'Bank of Baroda',
    type: 'psb',
    typeLabel: 'Public Sector Bank',
    tagline: 'India’s International Bank',
    logoColor: '#f97316',
    headquarters: 'Vadodara, Gujarat',
    tollFree: '1800-5700',
    ifscPrefix: 'BARB',
    officialWebsite: 'https://bankofbaroda.in',
    portalUrl: 'https://www.vidyalakshmi.co.in',
    branches: [
      {
        id: 'bob-ahmedabad-ashram',
        branchName: 'BOB Ashram Road Main Branch',
        district: 'Ahmedabad',
        state: 'Gujarat',
        address: 'Opp. Old High Court, Ashram Road, Ahmedabad - 380009',
        lat: 23.0300,
        lng: 72.5700,
        pincode: '380009',
        phone: '079-26588200',
        specialLoanDesk: 'Baroda Scholar Desk'
      },
      {
        id: 'bob-delhi-parliament',
        branchName: 'BOB Bank of Baroda Bhawan',
        district: 'New Delhi',
        state: 'Delhi (UT)',
        address: '16, Sansad Marg, New Delhi - 110001',
        lat: 28.6255,
        lng: 77.2140,
        pincode: '110001',
        phone: '011-23441200',
        specialLoanDesk: 'Vidya Lakshmi Central Hub'
      },
      {
        id: 'bob-kanpur-mall',
        branchName: 'BOB The Mall Branch',
        district: 'Kanpur',
        state: 'Uttar Pradesh',
        address: 'M.G. Road, The Mall, Kanpur - 208001',
        lat: 26.4720,
        lng: 80.3450,
        pincode: '208001',
        phone: '0512-2304111',
        specialLoanDesk: 'IIT Kanpur Scholar Loan Desk'
      },
      {
        id: 'bob-belagavi-tilakwadi',
        branchName: 'Bank of Baroda Belagavi Tilakwadi Branch',
        district: 'Belagavi',
        state: 'Karnataka',
        address: 'Khanapur Road, Tilakwadi, Belagavi - 590006',
        lat: 15.8360,
        lng: 74.5010,
        pincode: '590006',
        phone: '0831-2481022',
        specialLoanDesk: 'Baroda Scholar & Vidya Desk'
      }
    ],
    loanSchemes: [
      {
        id: 'bob-vidya',
        name: 'Baroda Vidya (School & Higher Secondary Vocational)',
        forQualifications: ['class_8', 'class_10'],
        minQualificationLabel: 'Class 8 or 10 Pass',
        maxAmount: 'Up to ₹4.00 Lakhs',
        maxAmountNum: 400000,
        interestRate: '8.40% p.a.',
        interestRateNum: 8.40,
        moratoriumPeriod: 'Course Duration + 6 Months',
        collateralRequirement: 'Zero Collateral, Parent co-obligation only',
        subsidyAvailable: 'State skill subsidies applicable',
        features: [
          'No processing charges',
          'Covers books, school fees, uniform, and lab kits'
        ]
      },
      {
        id: 'bob-scholar',
        name: 'Baroda Scholar (Domestic & Global Higher Education)',
        forQualifications: ['class_12', 'graduate', 'postgraduate'],
        minQualificationLabel: 'Class 12 Pass / Graduate',
        maxAmount: 'Up to ₹7.50 Lakhs (Collateral-Free) / Up to ₹1.50 Crore (Abroad/Premier)',
        maxAmountNum: 750000,
        interestRate: '8.10% - 8.50% p.a.',
        interestRateNum: 8.10,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'Nil up to ₹7.5 Lakhs under CGFSEL',
        subsidyAvailable: '100% CSIS Interest Subsidy eligible',
        features: [
          'Comprehensive cover for tuition, living, and airfare',
          'Full Section 80E tax deduction'
        ]
      }
    ]
  },
  {
    id: 'canara',
    name: 'Canara Bank',
    shortName: 'Canara Bank',
    type: 'psb',
    typeLabel: 'Public Sector Bank',
    tagline: 'Together We Can • Nodal Bank for National Education Loan Subsidies',
    logoColor: '#0284c7',
    headquarters: 'Bengaluru, Karnataka',
    tollFree: '1800-425-0018',
    ifscPrefix: 'CNRB',
    officialWebsite: 'https://canarabank.com',
    portalUrl: 'https://www.vidyalakshmi.co.in',
    branches: [
      {
        id: 'canara-blr-head',
        branchName: 'Canara Bank Head Office Circle Branch',
        district: 'Bengaluru',
        state: 'Karnataka',
        address: '112, J.C. Road, Town Hall, Bengaluru - 560002',
        lat: 12.9640,
        lng: 77.5850,
        pincode: '560002',
        phone: '080-22221581',
        specialLoanDesk: 'National CSIS Subsidy Processing Node'
      },
      {
        id: 'canara-delhi-nehru',
        branchName: 'Canara Bank Nehru Place Branch',
        district: 'New Delhi',
        state: 'Delhi (UT)',
        address: 'Hemkunt Tower, 98 Nehru Place, New Delhi - 110019',
        lat: 28.5490,
        lng: 77.2510,
        pincode: '110019',
        phone: '011-26418820',
        specialLoanDesk: 'Vidya Turan Student Desk'
      },
      {
        id: 'canara-belagavi-khade',
        branchName: 'Canara Bank Belagavi Khade Bazar Branch',
        district: 'Belagavi',
        state: 'Karnataka',
        address: 'Khade Bazar, Raviwar Peth, Belagavi - 590002',
        lat: 15.8610,
        lng: 74.5125,
        pincode: '590002',
        phone: '0831-2422550',
        specialLoanDesk: 'National CSIS Subsidy Processing Node'
      }
    ],
    loanSchemes: [
      {
        id: 'canara-vidya-turan',
        name: 'Canara Vidya Turan (Higher Technical Degrees)',
        forQualifications: ['class_12', 'graduate', 'postgraduate'],
        minQualificationLabel: 'Class 12 Pass (Admission in B.Tech, MBBS, MBA, Law)',
        maxAmount: 'Up to ₹7.50 Lakhs (Zero Collateral) / Up to ₹40.00 Lakhs (Premier)',
        maxAmountNum: 750000,
        interestRate: '8.15% p.a. (Special 0.50% concession for girl students)',
        interestRateNum: 8.15,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'Nil up to ₹7.5 Lakhs',
        subsidyAvailable: '100% CSIS Subsidy administered directly by Canara Bank for MoE',
        features: [
          'Canara Bank is the designated Nodal Bank by the Ministry of Education for CSIS Subsidy credit',
          'Fastest subsidy claim processing across India'
        ]
      }
    ]
  },
  {
    id: 'aryavart-bank',
    name: 'Aryavart Bank (Regional Rural / Gramin Bank)',
    shortName: 'Aryavart Gramin Bank',
    type: 'rrb_gramin',
    typeLabel: 'Regional Rural Bank (Gramin Bank - UP)',
    tagline: 'Serving Rural & Semi-Urban Uttar Pradesh • Sponsored by Bank of India',
    logoColor: '#059669',
    headquarters: 'Lucknow, Uttar Pradesh',
    tollFree: '1800-102-0304',
    ifscPrefix: 'ARYA',
    officialWebsite: 'https://aryavart-rrb.com',
    portalUrl: 'https://www.jansamarth.in',
    branches: [
      {
        id: 'arya-lko-gomti',
        branchName: 'Aryavart Bank Gomti Nagar Head Branch',
        district: 'Lucknow',
        state: 'Uttar Pradesh',
        address: 'A-2/46, Vijay Khand, Gomti Nagar, Lucknow - 226010',
        lat: 26.8528,
        lng: 80.9984,
        pincode: '226010',
        phone: '0522-2398873',
        specialLoanDesk: 'Gramin Student & Kisan Loan Hub'
      },
      {
        id: 'arya-ayodhya-main',
        branchName: 'Aryavart Bank Ayodhya Civil Lines',
        district: 'Ayodhya',
        state: 'Uttar Pradesh',
        address: 'Station Road, Civil Lines, Ayodhya/Faizabad - 224001',
        lat: 26.7730,
        lng: 82.1460,
        pincode: '224001',
        phone: '05278-223450',
        specialLoanDesk: 'Vidya Lakshmi Local Desk'
      },
      {
        id: 'arya-varanasi-rohania',
        branchName: 'Aryavart Bank Varanasi Branch',
        district: 'Varanasi',
        state: 'Uttar Pradesh',
        address: 'G.T. Road, Rohania, Varanasi - 221108',
        lat: 25.2950,
        lng: 82.9420,
        pincode: '221108',
        phone: '0542-2255100',
        specialLoanDesk: 'Gramin Yuva Loan Desk'
      }
    ],
    loanSchemes: [
      {
        id: 'arya-vidya-gramin',
        name: 'Aryavart Gramin Vidya Loan (Higher Education)',
        forQualifications: ['class_10', 'class_12', 'diploma', 'graduate'],
        minQualificationLabel: 'Class 10 or 12 Pass (Admission in Degree / Polytechnic / ITI)',
        maxAmount: 'Up to ₹7.50 Lakhs (Zero Collateral)',
        maxAmountNum: 750000,
        interestRate: '8.35% p.a. (0.50% concession for girl students in UP)',
        interestRateNum: 8.35,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'Nil up to ₹7.5 Lakhs (Backed by CGFSEL)',
        subsidyAvailable: '100% CSIS Central Interest Subsidy + UP State Scholar Linkage',
        features: [
          'Tailored specifically for rural students from agriculture & artisan families',
          'Fast local verification without excessive urban documentation',
          'Aadhaar-seeded direct DBT disbursement'
        ]
      },
      {
        id: 'arya-mudra-skill',
        name: 'Aryavart Mudra Shishu & Tarun (Vocational / Trade)',
        forQualifications: ['class_8', 'class_10', 'diploma'],
        minQualificationLabel: 'Class 8 or 10 Pass (Skilled Youth / MSME)',
        maxAmount: '₹50,000 to ₹10,000,00 (Mudra)',
        maxAmountNum: 1000000,
        interestRate: '8.50% - 9.10% p.a.',
        interestRateNum: 8.50,
        moratoriumPeriod: '6 Months',
        collateralRequirement: 'Nil Collateral (MUDRA guarantee)',
        subsidyAvailable: 'JanSamarth Portal 2% interest subvention for eligible trades',
        features: [
          'Funds local repair workshops, dairy setups, tech kiosks, digital service centers'
        ]
      }
    ]
  },
  {
    id: 'baroda-up-bank',
    name: 'Baroda UP Bank (Regional Rural / Gramin Bank)',
    shortName: 'Baroda UP Gramin Bank',
    type: 'rrb_gramin',
    typeLabel: 'Regional Rural Bank (Gramin Bank - Eastern UP)',
    tagline: 'Leading Rural Bank in Eastern Uttar Pradesh • Sponsored by Bank of Baroda',
    logoColor: '#ea580c',
    headquarters: 'Gorakhpur, Uttar Pradesh',
    tollFree: '1800-180-0222',
    ifscPrefix: 'BARB',
    officialWebsite: 'https://barodaupbank.in',
    portalUrl: 'https://www.jansamarth.in',
    branches: [
      {
        id: 'bup-gorakhpur-head',
        branchName: 'Baroda UP Bank Head Office Branch (Buddh Vihar)',
        district: 'Gorakhpur',
        state: 'Uttar Pradesh',
        address: 'Taramandal, Buddh Vihar Commercial Complex, Gorakhpur - 273016',
        lat: 26.7450,
        lng: 83.3950,
        pincode: '273016',
        phone: '0551-2230011',
        specialLoanDesk: 'Vidya Lakshmi Gramin Desk'
      },
      {
        id: 'bup-prayagraj-civil',
        branchName: 'Baroda UP Bank Prayagraj Main Branch',
        district: 'Prayagraj (Allahabad)',
        state: 'Uttar Pradesh',
        address: 'Civil Lines, Sardar Patel Marg, Prayagraj - 211001',
        lat: 25.4520,
        lng: 81.8350,
        pincode: '211001',
        phone: '0532-2420044',
        specialLoanDesk: 'University Student Loan Desk'
      },
      {
        id: 'bup-bareilly-main',
        branchName: 'Baroda UP Bank Bareilly Branch',
        district: 'Bareilly',
        state: 'Uttar Pradesh',
        address: 'Station Road, Civil Lines, Bareilly - 243001',
        lat: 28.3670,
        lng: 79.4300,
        pincode: '243001',
        phone: '0581-2510022',
        specialLoanDesk: 'Gramin Skill Loan Desk'
      }
    ],
    loanSchemes: [
      {
        id: 'bup-vidya-loan',
        name: 'Baroda UP Gramin Vidya Jyoti Scheme',
        forQualifications: ['class_12', 'diploma', 'graduate'],
        minQualificationLabel: 'Class 12 Pass (Admission in Professional Course)',
        maxAmount: 'Up to ₹7.50 Lakhs (Zero Collateral)',
        maxAmountNum: 750000,
        interestRate: '8.25% p.a. (Concessional for girl students)',
        interestRateNum: 8.25,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'Nil up to ₹7.5 Lakhs (CGFSEL Backed)',
        subsidyAvailable: '100% CSIS Full Interest Subsidy eligible',
        features: [
          'Immediate local sanction for students from rural backgrounds',
          'Zero processing and documentation charges'
        ]
      }
    ]
  },
  {
    id: 'kerala-gramin-bank',
    name: 'Kerala Gramin Bank (KGB)',
    shortName: 'Kerala Gramin Bank',
    type: 'rrb_gramin',
    typeLabel: 'Regional Rural Bank (Gramin Bank - Kerala)',
    tagline: 'Kerala’s Own Bank • Sponsored by Canara Bank',
    logoColor: '#047857',
    headquarters: 'Malappuram, Kerala',
    tollFree: '1800-425-1122',
    ifscPrefix: 'KLGB',
    officialWebsite: 'https://keralagbank.com',
    portalUrl: 'https://www.vidyalakshmi.co.in',
    branches: [
      {
        id: 'kgb-kochi-edappally',
        branchName: 'Kerala Gramin Bank Kochi Main Branch',
        district: 'Ernakulam (Kochi)',
        state: 'Kerala',
        address: 'Metro Pillar 412, Edappally, Kochi - 682024',
        lat: 10.0240,
        lng: 76.3080,
        pincode: '682024',
        phone: '0484-2554100',
        specialLoanDesk: 'Higher Studies & Overseas Guidance Cell'
      },
      {
        id: 'kgb-tvm-statue',
        branchName: 'Kerala Gramin Bank Thiruvananthapuram Branch',
        district: 'Thiruvananthapuram',
        state: 'Kerala',
        address: 'M.G. Road, Statue Junction, Thiruvananthapuram - 695001',
        lat: 8.4900,
        lng: 76.9500,
        pincode: '695001',
        phone: '0471-2470033',
        specialLoanDesk: 'Vidya Lakshmi State Cell'
      }
    ],
    loanSchemes: [
      {
        id: 'kgb-vidyanidhi',
        name: 'KGB Vidyanidhi Education Loan (CSIS Eligible)',
        forQualifications: ['class_12', 'graduate', 'postgraduate'],
        minQualificationLabel: 'Class 12 Pass / Graduate (Nursing, Engineering, Medicine, IT)',
        maxAmount: 'Up to ₹7.50 Lakhs (No Collateral) / Up to ₹30.00 Lakhs (Domestic)',
        maxAmountNum: 750000,
        interestRate: '8.20% p.a.',
        interestRateNum: 8.20,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'Nil up to ₹7.5 Lakhs (CGFSEL)',
        subsidyAvailable: '100% MoE CSIS Interest Subsidy + Kerala State Interest Subvention',
        features: [
          'High approval rate for Nursing, Allied Healthcare, and B.Tech courses',
          'Fast online tracking on Vidya Lakshmi'
        ]
      }
    ]
  },
  {
    id: 'karnataka-vikas-bank',
    name: 'Karnataka Vikas Grameena Bank (KVGB)',
    shortName: 'KVG Bank',
    type: 'rrb_gramin',
    typeLabel: 'Regional Rural Bank (Gramin Bank - Karnataka)',
    tagline: 'Empowering Rural Karnataka • Sponsored by Canara Bank',
    logoColor: '#0d9488',
    headquarters: 'Dharwad, Karnataka',
    tollFree: '1800-425-1666',
    ifscPrefix: 'KVGB',
    officialWebsite: 'https://kvgbank.com',
    portalUrl: 'https://www.vidyalakshmi.co.in',
    branches: [
      {
        id: 'kvg-dharwad-head',
        branchName: 'KVGB Head Office Branch (Belgaum Road)',
        district: 'Dharwad',
        state: 'Karnataka',
        address: 'Belgaum Road, Dharwad - 580008',
        lat: 15.4589,
        lng: 75.0078,
        pincode: '580008',
        phone: '0836-2448328',
        specialLoanDesk: 'Vidya Vikas Nodal Cell'
      },
      {
        id: 'kvg-blr-rajajinagar',
        branchName: 'KVGB Bengaluru Regional Branch',
        district: 'Bengaluru',
        state: 'Karnataka',
        address: 'Dr. Rajkumar Road, Rajajinagar, Bengaluru - 560010',
        lat: 12.9980,
        lng: 77.5530,
        pincode: '560010',
        phone: '080-23321155',
        specialLoanDesk: 'Scholar Loan Desk'
      },
      {
        id: 'kvg-belagavi-kirloskar',
        branchName: 'KVGB Belagavi City Branch',
        district: 'Belagavi',
        state: 'Karnataka',
        address: 'Kirloskar Road, Near Bogarves, Belagavi - 590001',
        lat: 15.8505,
        lng: 74.5082,
        pincode: '590001',
        phone: '0831-2467210',
        specialLoanDesk: 'Vidya Chetana Karnataka Loan Desk'
      }
    ],
    loanSchemes: [
      {
        id: 'kvgb-vidya-chetana',
        name: 'KVGB Vidya Chetana (Collateral-Free for Karnataka Students)',
        forQualifications: ['class_12', 'graduate'],
        minQualificationLabel: 'Class 12 Pass (Admission in Engineering / Medical / Agriculture)',
        maxAmount: 'Up to ₹7.50 Lakhs (Zero Collateral)',
        maxAmountNum: 750000,
        interestRate: '8.25% p.a.',
        interestRateNum: 8.25,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'Nil up to ₹7.5 Lakhs (CGFSEL Backed)',
        subsidyAvailable: 'CSIS 100% Interest Subsidy + Arivu Education Loan Scheme synergy',
        features: [
          'Pre-approved for Karnataka CET & COMEDK qualified students',
          'Fast sanction in 3 business days'
        ]
      }
    ]
  },
  {
    id: 'paschim-banga-gramin',
    name: 'Paschim Banga Gramin Bank (PBGB)',
    shortName: 'Paschim Banga Gramin Bank',
    type: 'rrb_gramin',
    typeLabel: 'Regional Rural Bank (Gramin Bank - West Bengal)',
    tagline: 'Empowering Bengal Villages • Sponsored by UCO Bank',
    logoColor: '#15803d',
    headquarters: 'Howrah, West Bengal',
    tollFree: '1800-345-0222',
    ifscPrefix: 'UCBA',
    officialWebsite: 'https://pbgbank.com',
    portalUrl: 'https://www.vidyalakshmi.co.in',
    branches: [
      {
        id: 'pbgb-howrah-head',
        branchName: 'PBGB Head Office Branch',
        district: 'Howrah',
        state: 'West Bengal',
        address: 'Nataraj Bhaban, 3, N.S. Road, Howrah - 711101',
        lat: 22.5958,
        lng: 88.2636,
        pincode: '711101',
        phone: '033-26679478',
        specialLoanDesk: 'WBSCC & Vidya Lakshmi Desk'
      },
      {
        id: 'pbgb-kolkata-bidhan',
        branchName: 'PBGB Bidhannagar Branch',
        district: 'Kolkata',
        state: 'West Bengal',
        address: 'Salt Lake Sector 1, Bidhannagar, Kolkata - 700064',
        lat: 22.5867,
        lng: 88.4178,
        pincode: '700064',
        phone: '033-23371199',
        specialLoanDesk: 'Higher Studies Loan Desk'
      }
    ],
    loanSchemes: [
      {
        id: 'pbgb-student-credit',
        name: 'PBGB Student Credit Card Scheme (WBSCC Linked)',
        forQualifications: ['class_10', 'class_12', 'graduate'],
        minQualificationLabel: 'Class 10 or 12 Pass (Bengal Resident)',
        maxAmount: 'Up to ₹10.00 Lakhs (Zero Collateral, State Guaranteed)',
        maxAmountNum: 1000000,
        interestRate: '4.00% simple interest (Subsidized by WB State Government)',
        interestRateNum: 4.00,
        moratoriumPeriod: 'Course Duration + 1 Year',
        collateralRequirement: 'Nil Collateral (100% State Government Guarantee)',
        subsidyAvailable: 'West Bengal Government Interest Subvention',
        features: [
          'Ultra-low 4% simple interest rate',
          'Covers Class 10/12 coaching for competitive exams, laptops, and college fees'
        ]
      }
    ]
  },
  {
    id: 'hdfc-credila',
    name: 'HDFC Bank (HDFC Credila)',
    shortName: 'HDFC Credila',
    type: 'private',
    typeLabel: 'Private Bank (Specialized Education Financier)',
    tagline: 'Customized Education Loans for Indian & Global Universities',
    logoColor: '#004c8f',
    headquarters: 'Mumbai, Maharashtra',
    tollFree: '1800-209-3636',
    ifscPrefix: 'HDFC',
    officialWebsite: 'https://hdfcbank.com',
    portalUrl: 'https://www.hdfccredila.com',
    branches: [
      {
        id: 'hdfc-delhi-connaught',
        branchName: 'HDFC Bank Barakhamba Branch',
        district: 'New Delhi',
        state: 'Delhi (UT)',
        address: 'Kanchenjunga Building, 18 Barakhamba Road, New Delhi - 110001',
        lat: 28.6310,
        lng: 77.2280,
        pincode: '110001',
        phone: '011-41512300',
        specialLoanDesk: 'HDFC Credila Global Education Center'
      },
      {
        id: 'hdfc-blr-koramangala',
        branchName: 'HDFC Bank Koramangala Branch',
        district: 'Bengaluru',
        state: 'Karnataka',
        address: '100 Feet Road, 4th Block, Koramangala, Bengaluru - 560034',
        lat: 12.9340,
        lng: 77.6250,
        pincode: '560034',
        phone: '080-41238900',
        specialLoanDesk: 'Tech Degree Education Desk'
      },
      {
        id: 'hdfc-belagavi-civil',
        branchName: 'HDFC Bank Belagavi Branch',
        district: 'Belagavi',
        state: 'Karnataka',
        address: 'Dr. B.R. Ambedkar Road, Civil Hospital Circle, Belagavi - 590001',
        lat: 15.8550,
        lng: 74.5150,
        pincode: '590001',
        phone: '0831-4209500',
        specialLoanDesk: 'HDFC Credila Higher Education Desk'
      }
    ],
    loanSchemes: [
      {
        id: 'hdfc-domestic-loan',
        name: 'HDFC Bank Custom Education Loan',
        forQualifications: ['class_12', 'graduate', 'postgraduate'],
        minQualificationLabel: 'Class 12 Pass (Admission in UG Degree or Overseas University)',
        maxAmount: 'Up to ₹20.00 Lakhs (Unsecured / No Collateral) / Up to ₹1.50 Crore (Secured)',
        maxAmountNum: 2000000,
        interestRate: '9.25% - 10.50% p.a.',
        interestRateNum: 9.25,
        moratoriumPeriod: 'Course Duration + 6 Months (Partial simple interest service option)',
        collateralRequirement: 'Nil up to ₹20 Lakhs for top 150 accredited institutes',
        subsidyAvailable: 'Section 80E tax deduction benefits',
        features: [
          'Pre-admission sanction letter before getting university I-20 / offer letter',
          'Fast 3-day digital approval',
          'Flexible repayment up to 14 years'
        ]
      }
    ]
  },
  {
    id: 'au-small-finance',
    name: 'AU Small Finance Bank',
    shortName: 'AU Small Finance Bank',
    type: 'small_finance',
    typeLabel: 'Small Finance Bank (RBI Scheduled)',
    tagline: 'Badlaav Humse Hai • Priority Education & MSME Lending',
    logoColor: '#6b21a8',
    headquarters: 'Jaipur, Rajasthan',
    tollFree: '1800-1200-1300',
    ifscPrefix: 'AUBL',
    officialWebsite: 'https://aubank.in',
    portalUrl: 'https://www.jansamarth.in',
    branches: [
      {
        id: 'au-jaipur-head',
        branchName: 'AU Bank Bank House Branch (Ashok Marg)',
        district: 'Jaipur',
        state: 'Rajasthan',
        address: '19-A, Dhuleshwar Garden, Ajmer Road, Jaipur - 302001',
        lat: 26.9150,
        lng: 75.7920,
        pincode: '302001',
        phone: '0141-6660666',
        specialLoanDesk: 'Skill & Higher Education Loan Cell'
      },
      {
        id: 'au-delhi-lajpat',
        branchName: 'AU Bank Lajpat Nagar Branch',
        district: 'South Delhi',
        state: 'Delhi (UT)',
        address: 'Ring Road, Lajpat Nagar IV, New Delhi - 110024',
        lat: 28.5680,
        lng: 77.2430,
        pincode: '110024',
        phone: '011-49503300',
        specialLoanDesk: 'Priority Sector Loan Desk'
      }
    ],
    loanSchemes: [
      {
        id: 'au-pragati-skill',
        name: 'AU Pragati Skill & Higher Education Loan',
        forQualifications: ['class_10', 'class_12', 'diploma'],
        minQualificationLabel: 'Class 10 or 12 Pass (Technical, ITI or Degree Admission)',
        maxAmount: 'Up to ₹5.00 Lakhs (Zero Collateral)',
        maxAmountNum: 500000,
        interestRate: '8.75% - 9.50% p.a.',
        interestRateNum: 8.75,
        moratoriumPeriod: 'Course Duration + 6 Months',
        collateralRequirement: 'Nil Collateral up to ₹5.00 Lakhs',
        subsidyAvailable: 'JanSamarth linked interest subvention',
        features: [
          'Minimal documentation for semi-urban & rural tier-2/3 students',
          'Fast approval with doorstep assistance'
        ]
      }
    ]
  }
];

// Helper to get all branches across all banks with bank metadata
export function getAllBankBranches() {
  const list = [];
  BANKS_DATA.forEach(bank => {
    bank.branches.forEach(branch => {
      list.push({
        ...branch,
        bankId: bank.id,
        bankName: bank.name,
        bankShortName: bank.shortName,
        bankType: bank.type,
        bankTypeLabel: bank.typeLabel,
        logoColor: bank.logoColor,
        tollFree: bank.tollFree,
        ifscPrefix: bank.ifscPrefix,
        portalUrl: bank.portalUrl,
        officialWebsite: bank.officialWebsite,
        loanSchemes: bank.loanSchemes
      });
    });
  });
  return list;
}
