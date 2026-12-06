import { 
  GraduationCap, 
  Sprout, 
  HeartPulse, 
  Briefcase, 
  Home, 
  Users, 
  ShieldCheck, 
  ExternalLink, 
  Landmark, 
  BookOpen,
  Grid,
  Globe
} from 'lucide-react';

export const PAGE_NAV_ITEMS = [
  { id: 'all', label: 'All Schemes', icon: Grid, badgeKey: 'all' },
  { id: 'scholarships', label: 'Scholarships', icon: GraduationCap, badgeKey: 'scholarships' },
  { id: 'agriculture', label: 'Agriculture & Farmers', icon: Sprout, badgeKey: 'agriculture' },
  { id: 'health', label: 'Health & Insurance', icon: HeartPulse, badgeKey: 'health' },
  { id: 'business', label: 'Business & MSME', icon: Briefcase, badgeKey: 'business' },
  { id: 'housing', label: 'Housing & Urban', icon: Home, badgeKey: 'housing' },
  { id: 'women_child', label: 'Women & Child', icon: Users, badgeKey: 'women_child' },
  { id: 'social_security', label: 'Social Security', icon: ShieldCheck, badgeKey: 'social_security' },
  { id: 'religions', label: '8 Religions & Faiths', icon: Globe, badgeKey: 'religions' },
  { id: 'banks', label: 'Bank Loans & Location', icon: Landmark, badgeKey: 'banks' },
  { id: 'nsp', label: 'NSP Hub', icon: GraduationCap, badgeKey: 'nsp' }
];

export const CATEGORY_PAGE_CONFIGS = {
  scholarships: {
    id: 'scholarships',
    title: 'Scholarships & Higher Education Portal',
    hindiTitle: 'राष्ट्रीय छात्रवृत्ति एवं उच्च शिक्षा पोर्टल',
    kannadaTitle: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಉನ್ನತ ಶಿಕ್ಷಣ ಪೋರ್ಟಲ್',
    icon: GraduationCap,
    themeColor: '#3b82f6',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
    bgTint: 'rgba(59, 130, 246, 0.08)',
    borderTint: 'rgba(59, 130, 246, 0.25)',
    tagline: 'National Scholarship Portal (NSP) — Government of India’s single platform for scholarship applications, multi-tier institutional verification, and Direct Benefit Transfer (DBT) payments.',
    portalUrl: 'https://scholarships.gov.in/',
    metrics: [
      { label: 'Portal Mandate', value: 'National Portal', sub: 'scholarships.gov.in (MoE, MoSJE, AICTE)' },
      { label: 'Payment Mode', value: '100% Direct DBT', sub: 'Via PFMS into Aadhaar-seeded account' },
      { label: 'Verification', value: 'Multi-Tier', sub: 'Institute (INO) & Govt Level (DNO/SNO)' },
      { label: 'Target Students', value: 'School to Ph.D', sub: 'Income, marks, category & domicile criteria' }
    ],
    quickFilters: ['All', 'Class 9-10', 'Class 11-12', 'Undergraduate', 'Postgraduate / Ph.D', 'Engineering & Tech', 'Single Girl Child'],
    relatedActions: [
      { id: 'nsp', label: 'National Scholarship Portal (NSP Hub)', icon: GraduationCap },
      { id: 'taxonomy', label: 'Government Minorities & Quotas Guide', icon: BookOpen },
      { id: 'banks', label: 'Nearest Student Education Loans', icon: Landmark }
    ]
  },
  agriculture: {
    id: 'agriculture',
    title: 'Agriculture & Farmers Welfare Portal',
    hindiTitle: 'कृषि एवं किसान कल्याण पोर्टल (पीएम-किसान व फसल बीमा)',
    kannadaTitle: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಪೋರ್ಟಲ್ (ಪಿಎಂ-ಕಿಸಾನ್ ಮತ್ತು ಬೆಳೆ ವಿಮೆ)',
    icon: Sprout,
    themeColor: '#10b981',
    gradient: 'linear-gradient(135deg, #065f46 0%, #059669 100%)',
    bgTint: 'rgba(16, 185, 129, 0.08)',
    borderTint: 'rgba(16, 185, 129, 0.25)',
    tagline: 'Direct income support, 4% concessional credit, comprehensive crop risk coverage, and green solar energy for 14 crore Kisans.',
    metrics: [
      { label: 'PM-KISAN DBT', value: '₹6,000 / Year', sub: '3 equal tranches of ₹2,000' },
      { label: 'KCC Loan Rate', value: '4% Effective Rate', sub: 'Subsidized concessional agri credit' },
      { label: 'Solar Pump Subsidy', value: 'Up to 60%', sub: 'Under PM-KUSUM Component-B' },
      { label: 'Crop Shield', value: '100% Sum Insured', sub: 'PM Fasal Bima Yojana (PMFBY)' }
    ],
    quickFilters: ['All', 'PM-KISAN', 'KCC Credit', 'Crop Insurance', 'Solar Irrigation', 'Small & Marginal'],
    relatedActions: [
      { id: 'banks', label: 'Apply for KCC at Nearest Bank Branch', icon: Landmark },
      { id: 'dbt', label: 'NPCI Bank Seeding Guide (DBT Bharat)', icon: ExternalLink }
    ]
  },
  health: {
    id: 'health',
    title: 'Health, Wellness & Universal Insurance Portal',
    hindiTitle: 'स्वास्थ्य, कल्याण एवं सार्वभौमिक आयुष्मान बीमा',
    kannadaTitle: 'ಆರೋಗ್ಯ, ಸೌಖ್ಯ ಮತ್ತು ಸಾರ್ವತ್ರಿಕ ಆಯುಷ್ಮಾನ್ ವಿಮಾ ಪೋರ್ಟಲ್',
    icon: HeartPulse,
    themeColor: '#ec4899',
    gradient: 'linear-gradient(135deg, #9d174d 0%, #db2777 100%)',
    bgTint: 'rgba(236, 72, 153, 0.08)',
    borderTint: 'rgba(236, 72, 153, 0.25)',
    tagline: 'Cashless secondary and tertiary hospitalization, universal senior citizen healthcare, and maternal direct benefit transfers.',
    metrics: [
      { label: 'PM-JAY Cover', value: '₹5,00,000 / Year', sub: 'Cashless per eligible family' },
      { label: 'Senior Citizens 70+', value: 'Universal Cover', sub: 'Ayushman Vay Vandana card' },
      { label: 'Maternity DBT', value: '₹5,000 DBT', sub: 'PM Matru Vandana Yojana (PMMVY)' },
      { label: 'Hospital Network', value: '29,000+ Hospitals', sub: 'Empaneled public & private hospitals' }
    ],
    quickFilters: ['All', 'Ayushman Card (PM-JAY)', 'Seniors 70+ Universal', 'Maternity Welfare (PMMVY)', 'Cashless Network'],
    relatedActions: [
      { id: 'helpline', label: 'National Health Helpline 14555 / 108', icon: ExternalLink },
      { id: 'dbt', label: 'Verify DBT Bank Seeding for PMMVY', icon: ExternalLink }
    ]
  },
  business: {
    id: 'business',
    title: 'Business, MSME & Entrepreneurship Portal',
    hindiTitle: 'सूक्ष्म, लघु एवं मध्यम उद्यम व स्वरोजगार पोर्टल',
    kannadaTitle: 'ವ್ಯವಹಾರ, ಎಂಎಸ್‌ಎಂಇ ಮತ್ತು ಉದ್ಯಮಶೀಲತೆ ಪೋರ್ಟಲ್',
    icon: Briefcase,
    themeColor: '#f59e0b',
    gradient: 'linear-gradient(135deg, #92400e 0%, #d97706 100%)',
    bgTint: 'rgba(245, 158, 11, 0.08)',
    borderTint: 'rgba(245, 158, 11, 0.25)',
    tagline: 'Collateral-free loans, modern toolkits, capital subsidies, and credit guarantees to turn citizens into enterprise creators.',
    metrics: [
      { label: 'PM Mudra Loan', value: 'Up to ₹20 Lakhs', sub: 'Shishu, Kishore & Tarun categories' },
      { label: 'PM Vishwakarma', value: '₹15,000 + ₹3L @ 5%', sub: 'Modern toolkits + low-interest loan' },
      { label: 'PMEGP Subsidy', value: '15% to 35%', sub: 'Government capital margin subsidy' },
      { label: 'Collateral Security', value: 'Zero Collateral', sub: 'Covered under CGTMSE guarantee' }
    ],
    quickFilters: ['All', 'Shishu (Up to ₹50K)', 'Kishore (₹50K-₹5L)', 'Tarun (₹5L-₹20L)', 'Vishwakarma Artisans', 'PMEGP Subsidy'],
    relatedActions: [
      { id: 'banks', label: 'Find Nearest Bank Branch for MSME Loans', icon: Landmark },
      { id: 'dbt', label: 'PMEGP & CGTMSE Documentation Guide', icon: ExternalLink }
    ]
  },
  housing: {
    id: 'housing',
    title: 'Housing, Clean Energy & Urban Development Portal',
    hindiTitle: 'आवास, स्वच्छ ऊर्जा एवं शहरी विकास पोर्टल',
    kannadaTitle: 'ವಸತಿ, ಶುದ್ಧ ಇಂಧನ ಮತ್ತು ನಗರಾಭಿವೃದ್ಧಿ ಪೋರ್ಟಲ್',
    icon: Home,
    themeColor: '#06b6d4',
    gradient: 'linear-gradient(135deg, #0e7490 0%, #0891b2 100%)',
    bgTint: 'rgba(6, 182, 212, 0.08)',
    borderTint: 'rgba(6, 182, 212, 0.25)',
    tagline: 'Pucca houses for homeless rural and urban families, rooftop solar subsidies, and clean cooking energy connections.',
    metrics: [
      { label: 'PM Surya Ghar Solar', value: 'Up to ₹78,000', sub: 'Direct bank subsidy for rooftop solar' },
      { label: 'Free Electricity', value: '300 Units / Month', sub: 'Zero electricity bill benefit' },
      { label: 'PMAY-G Housing', value: '₹1.20 - ₹1.30 Lakh', sub: 'Direct assistance for rural pucca house' },
      { label: 'Clean Cooking LPG', value: 'Deposit-Free LPG', sub: 'PM Ujjwala 2.0 connection + refill' }
    ],
    quickFilters: ['All', 'PM Surya Ghar (Solar)', 'PMAY Gramin (Rural)', 'PMAY Urban', 'PM Ujjwala 2.0'],
    relatedActions: [
      { id: 'banks', label: 'Concessional Solar Rooftop Loans @ 7%', icon: Landmark },
      { id: 'dbt', label: 'DBT Bank Seeding for Housing Subsidies', icon: ExternalLink }
    ]
  },
  women_child: {
    id: 'women_child',
    title: 'Women, Girl Child & Maternal Welfare Portal',
    hindiTitle: 'महिला, बालिका एवं मातृ कल्याण पोर्टल (सुकन्या व लखपति दीदी)',
    kannadaTitle: 'ಮಹಿಳಾ, ಹೆಣ್ಣು ಮಕ್ಕಳ ಮತ್ತು ಮಾತೃ ಕಲ್ಯಾಣ ಪೋರ್ಟಲ್ (ಸುಕನ್ಯಾ ಮತ್ತು ಲಕ್ಷಪತಿ ದೀದಿ)',
    icon: Users,
    themeColor: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #5b21b6 0%, #7c3aed 100%)',
    bgTint: 'rgba(139, 92, 246, 0.08)',
    borderTint: 'rgba(139, 92, 246, 0.25)',
    tagline: 'Long-term girl child financial security, self-help group livelihood revolutions, and nutritious mother-child healthcare.',
    metrics: [
      { label: 'Sukanya Samriddhi', value: '8.2% Sovereign Rate', sub: 'Tax-free compound interest for girls' },
      { label: 'Lakhpati Didi Mission', value: '₹1 Lakh+/yr Income', sub: 'For 3 crore women self-help groups' },
      { label: 'Subhadra Yojana', value: '₹50,000 Cash Support', sub: 'Direct financial security voucher' },
      { label: 'Maternity DBT', value: '₹5,000 in Account', sub: 'Nutritional DBT under PMMVY' }
    ],
    quickFilters: ['All', 'Girl Child Savings', 'Lakhpati Didi SHG', 'Maternal Health', 'Single Girl Child'],
    relatedActions: [
      { id: 'helpline', label: 'Women National Helpline 1091', icon: ExternalLink },
      { id: 'banks', label: 'Open Sukanya Samriddhi at Nearest Bank', icon: Landmark }
    ]
  },
  social_security: {
    id: 'social_security',
    title: 'Social Security, Pensions & Divyangjan Welfare',
    hindiTitle: 'सामाजिक सुरक्षा, सार्वभौमिक पेंशन एवं दिव्यांगजन कल्याण पोर्टल',
    kannadaTitle: 'ಸಾಮಾಜಿಕ ಭದ್ರತೆ, ಪಿಂಚಣಿ ಮತ್ತು ದಿವ್ಯಾಂಗಜನ ಕಲ್ಯಾಣ ಪೋರ್ಟಲ್',
    icon: ShieldCheck,
    themeColor: '#6366f1',
    gradient: 'linear-gradient(135deg, #3730a3 0%, #4f46e5 100%)',
    bgTint: 'rgba(99, 102, 241, 0.08)',
    borderTint: 'rgba(99, 102, 241, 0.25)',
    tagline: 'Dignified old-age security, universal disability rights with UDID cards, and guaranteed monthly pensions for all citizens.',
    metrics: [
      { label: 'Atal Pension Yojana', value: '₹1,000 - ₹5,000/mo', sub: 'Guaranteed lifetime monthly pension' },
      { label: 'UDID Disability Card', value: 'National Validity', sub: 'Universal benefits across all states' },
      { label: 'Assistive Devices', value: 'Free of Cost', sub: 'Under ADIP motorized trikes & aids' },
      { label: 'Old Age IGNOAPS', value: 'Monthly DBT', sub: 'Direct social security pension' }
    ],
    quickFilters: ['All', 'Senior Citizens 60+', 'Divyangjan (PWD 40%+)', 'Monthly Pensions', 'Assistive Devices (ADIP)'],
    relatedActions: [
      { id: 'helpline', label: 'National Elder Line 14567', icon: ExternalLink },
      { id: 'banks', label: 'Enroll in Atal Pension (APY) at Bank', icon: Landmark }
    ]
  }
};
