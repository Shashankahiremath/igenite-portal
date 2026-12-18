import React, { useMemo, useState, useEffect } from 'react';
import { HeroBanner } from '../HeroBanner';
import { SchemeCard } from '../SchemeCard';
import { SCHEMES_DATA } from '../../data/schemesData';
import { t } from '../../i18n/translations';
import { sanitizeExternalUrl } from '../../utils/security';
import { 
  Sparkles, 
  Search,
  X, 
  GraduationCap, 
  Sprout, 
  HeartPulse, 
  Briefcase, 
  Home, 
  Users, 
  ShieldCheck, 
  Landmark, 
  ArrowRight,
  ArrowUp,
  Layers,
  FileCheck2,
  HelpCircle,
  PhoneCall,
  Bookmark,
  CheckCircle2,
  Zap,
  BookOpen,
  Sun,
  Bot,
  Globe,
  MapPin,
  ExternalLink,
  Clock,
  Infinity as InfinityIcon,
  Lock
} from 'lucide-react';

const INDIA_STATES_UTS = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi (NCT)', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

const QUICK_STATE_CHIPS = [
  'Karnataka', 'Maharashtra', 'Uttar Pradesh', 'Tamil Nadu',
  'Telangana', 'Bihar', 'Madhya Pradesh', 'West Bengal', 'Gujarat', 'Rajasthan', 'Odisha'
];

const SECTOR_CARDS_DATA = [
  {
    id: 'scholarships',
    title: 'Scholarships & Education',
    hindi: 'छात्रवृत्ति एवं उच्च शिक्षा',
    kannada: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶಿಕ್ಷಣ',
    icon: GraduationCap,
    color: '#3b82f6',
    border: 'rgba(59, 130, 246, 0.3)',
    benefit: 'Grants up to ₹1.25 Lakh / Year',
    scope: 'School, College, Ph.D, AICTE & NSP OTR',
    staggerClass: 'stagger-1'
  },
  {
    id: 'agriculture',
    title: 'Agriculture & Farmers',
    hindi: 'कृषि एवं किसान कल्याण',
    kannada: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ',
    icon: Sprout,
    color: '#10b981',
    border: 'rgba(16, 185, 129, 0.3)',
    benefit: '₹6,000/yr DBT + 4% KCC Loans',
    scope: 'PM-KISAN, PMFBY, Solar Pumps',
    staggerClass: 'stagger-2'
  },
  {
    id: 'health',
    title: 'Health & Insurance',
    hindi: 'स्वास्थ्य एवं सार्वभौमिक बीमा',
    kannada: 'ಆರೋಗ್ಯ ಮತ್ತು ವಿಮೆ',
    icon: HeartPulse,
    color: '#ec4899',
    border: 'rgba(236, 72, 153, 0.3)',
    benefit: '₹5 Lakhs Cashless Hospitalization',
    scope: 'Ayushman PM-JAY, Seniors 70+, PMMVY',
    staggerClass: 'stagger-3'
  },
  {
    id: 'business',
    title: 'Business & MSME',
    hindi: 'सूक्ष्म, लघु एवं मध्यम उद्यम',
    kannada: 'ವ್ಯವಹಾರ ಮತ್ತು ಎಂಎಸ್‌ಎಂಇ',
    icon: Briefcase,
    color: '#f59e0b',
    border: 'rgba(245, 158, 11, 0.3)',
    benefit: 'Mudra Loans Up to ₹20 Lakhs',
    scope: 'PM Vishwakarma, PMEGP, Stand-Up India',
    staggerClass: 'stagger-4'
  },
  {
    id: 'housing',
    title: 'Housing & Clean Energy',
    hindi: 'आवास, स्वच्छ ऊर्जा एवं शहर',
    kannada: 'ವಸತಿ ಮತ್ತು ಶುದ್ಧ ಇಂಧನ',
    icon: Home,
    color: '#06b6d4',
    border: 'rgba(6, 182, 212, 0.3)',
    benefit: '₹78,000 Solar Subsidy + Pucca Home',
    scope: 'PM Surya Ghar, PMAY-G, PMAY-U, Ujjwala',
    staggerClass: 'stagger-5'
  },
  {
    id: 'women_child',
    title: 'Women & Child',
    hindi: 'महिला, बालिका एवं मातृ कल्याण',
    kannada: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಕಲ್ಯಾಣ',
    icon: Users,
    color: '#8b5cf6',
    border: 'rgba(139, 92, 246, 0.3)',
    benefit: '8.2% Sukanya Savings + SHG Loans',
    scope: 'Sukanya Samriddhi, Lakhpati Didi',
    staggerClass: 'stagger-6'
  },
  {
    id: 'social_security',
    title: 'Social Security',
    hindi: 'सामाजिक सुरक्षा एवं पेंशन',
    kannada: 'ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಮತ್ತು ಪಿಂಚಣಿ',
    icon: ShieldCheck,
    color: '#6366f1',
    border: 'rgba(99, 102, 241, 0.3)',
    benefit: 'Guaranteed Pension + UDID Card',
    scope: 'Atal Pension APY, IGNOAPS, ADIP aids',
    staggerClass: 'stagger-7'
  },
  {
    id: 'religions',
    title: '8 Religions & Heritage',
    hindi: 'भारत के ८ धर्म, आस्था एवं सांस्कृतिक विरासत',
    kannada: 'ಭಾರತದ ಧರ್ಮಗಳು, ನಂಬಿಕೆ ಮತ್ತು ಪರಂಪರೆ',
    icon: Globe,
    color: '#ea580c',
    border: 'rgba(234, 88, 12, 0.35)',
    benefit: 'Vasudhaiva Kutumbakam, Unity in Diversity',
    scope: '8 Sacred Faiths, Minorities & Maratha Heritage',
    staggerClass: 'stagger-8'
  },
  {
    id: 'banks',
    title: 'Bank Loans & Location',
    hindi: 'राष्ट्रीय बैंक ऋण व शाखा खोज',
    kannada: 'ಬ್ಯಾಂಕ್ ಸಾಲಗಳು ಮತ್ತು ಶಾಖಾ ಶೋಧನೆ',
    icon: Landmark,
    color: '#10b981',
    border: 'rgba(16, 185, 129, 0.3)',
    benefit: 'Rates from 6.85% + Live GPS Map',
    scope: '12+ Banks, Branch Location & EMI Calculator',
    staggerClass: 'stagger-8'
  }
];

const FLAGSHIP_SPOTLIGHT_SCHEMES = [
  {
    id: 'pm-kisan-samman-nidhi',
    title: 'PM-KISAN Samman Nidhi',
    subtitle: 'Direct Income Support for 11+ Crore Farmers',
    category: 'Agriculture',
    icon: Sprout,
    themeColor: '#10b981',
    benefit: '₹6,000 / Year',
    benefitDesc: '3 equal tranches of ₹2,000 sent directly to Aadhaar-seeded bank account',
    eligibility: 'All landholding farmer families across India',
    ministry: 'Ministry of Agriculture',
    tag: '100% Direct DBT'
  },
  {
    id: 'ayushman-bharat-pmjay',
    title: 'Ayushman Bharat PM-JAY',
    subtitle: 'Universal Health Protection & Free Hospitalization',
    category: 'Health',
    icon: HeartPulse,
    themeColor: '#ec4899',
    benefit: '₹5,00,000 / Family / Year',
    benefitDesc: 'Cashless treatment across 29,000+ empaneled hospitals + Seniors 70+ Universal',
    eligibility: 'SECC vulnerable families + ALL Senior Citizens 70+',
    ministry: 'National Health Authority',
    tag: 'Universal Health Cover'
  },
  {
    id: 'post-matric-sc-st-obc',
    title: 'Post-Matric Scholarship (SC / ST / OBC)',
    subtitle: 'Complete Tuition Fee Waiver & Student Allowance',
    category: 'Scholarships',
    icon: GraduationCap,
    themeColor: '#3b82f6',
    benefit: 'Up to ₹1,25,000 / Year',
    benefitDesc: '100% non-refundable fees reimbursed + monthly maintenance grant',
    eligibility: 'Students from Class 11 to Ph.D in recognized institutes',
    ministry: 'Ministry of Social Justice',
    tag: 'National Scholarship Portal'
  },
  {
    id: 'pm-surya-ghar-muft-bijli',
    title: 'PM Surya Ghar: Muft Bijli Yojana',
    subtitle: 'Rooftop Solar Subsidy & 300 Free Electricity Units',
    category: 'Clean Energy',
    icon: Sun,
    themeColor: '#06b6d4',
    benefit: '₹78,000 Direct Subsidy',
    benefitDesc: 'Free monthly electricity up to 300 units + net-metering solar income',
    eligibility: 'Residential households with suitable rooftop & DISCOM meter',
    ministry: 'Ministry of New & Renewable Energy',
    tag: 'Solar Subsidy'
  }
];

export function AllSchemesPage({
  allSchemes = SCHEMES_DATA,
  searchQuery,
  setSearchQuery,
  selectedPersona,
  setSelectedPersona,
  selectedState = 'all',
  setSelectedState,
  selectedLevel = 'all',
  setSelectedLevel,
  onOpenEligibility,
  onOpenAssistant,
  onOpenCurrencyLanguages,
  onOpenBankFinder,
  totalSchemesCount,
  language,
  matchedSchemeIds,
  setMatchedSchemeIds,
  categoryCounts,
  onNavigatePage,
  setIsClassificationOpen,
  onOpenDocTool,
  onOpenDbtGuide,
  onOpenHelpline,
  parsedAcademic,
  activeSchemes = [],
  expiredSchemes = [],
  statusFilter = 'all',
  setStatusFilter,
  statusCounts = {},
  sortBy = 'popular',
  setSortBy,
  onViewDetails,
  savedSchemeIds,
  handleToggleSave,
  comparedSchemeIds,
  handleToggleCompare
}) {
  const [showAllCatalog, setShowAllCatalog] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(12);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isSearchActive = searchQuery.trim() !== '' || selectedPersona !== 'all' || selectedState !== 'all' || selectedLevel !== 'all' || statusFilter !== 'all' || showAllCatalog;
  const liveTotalCount = totalSchemesCount || (allSchemes ? allSchemes.length : SCHEMES_DATA.length);

  // Compute live Central vs State counts
  const levelCounts = useMemo(() => {
    let central = 0;
    let state = 0;
    const schemesList = allSchemes && allSchemes.length > 0 ? allSchemes : SCHEMES_DATA;
    schemesList.forEach(s => {
      const isCentral = s.level && (
        s.level.toLowerCase().includes('central') || 
        s.level.toLowerCase().includes('national')
      );
      const isState = s.level && s.level.toLowerCase().includes('state');
      if (isCentral) central++;
      if (isState) state++;
    });
    return { all: schemesList.length, central, state };
  }, [allSchemes]);

  const handleFlagshipClick = (schemeId) => {
    const schemesList = allSchemes && allSchemes.length > 0 ? allSchemes : SCHEMES_DATA;
    const found = schemesList.find(s => s.id === schemeId) || SCHEMES_DATA.find(s => s.id === schemeId);
    if (found && onViewDetails) {
      onViewDetails(found);
    }
  };

  return (
    <div className="all-schemes-page animate-fade-in-up">
      {/* 1. Cool Animated Hero Banner with live stats, aurora orbs, and quick search */}
      <HeroBanner 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedPersona={selectedPersona}
        setSelectedPersona={setSelectedPersona}
        onOpenEligibility={onOpenEligibility}
        onOpenAssistant={onOpenAssistant}
        onOpenCurrencyLanguages={onOpenCurrencyLanguages}
        onOpenBankFinder={onOpenBankFinder}
        totalSchemesCount={totalSchemesCount}
        language={language}
      />

      <main id="main-content" className="container" style={{ padding: '2.5rem 1.25rem', flex: 1 }}>
        {/* Pan-India State / UT Explorer Filter Bar */}
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '1rem 1.35rem',
            marginBottom: '2rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem'
          }}
        >
          {/* Dedicated All Schemes Search Bar */}
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder={language === 'hi' ? `सभी ${liveTotalCount} सरकारी योजनाओं, छात्रवृत्तियों व सब्सिडी में खोजें (उदा. PM-KISAN, NSP, Mudra, Post Matric)...` : language === 'kn' ? `ಎಲ್ಲಾ ${liveTotalCount} ಯೋಜನೆಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಮತ್ತು ಸಾಲಗಳನ್ನು ಹುಡುಕಿ...` : `Search all ${liveTotalCount} government schemes, scholarships, loans & welfare programs (e.g. PM-KISAN, NSP, Mudra, Post Matric)...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery && setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.65rem 2.6rem 0.65rem 2.75rem',
                borderRadius: 'var(--radius-md)',
                border: searchQuery ? '1.5px solid var(--primary)' : '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-muted)',
                color: 'var(--text-main)',
                fontSize: '0.9rem',
                fontWeight: 500,
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery && setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center'
                }}
                title="Clear search query"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <div style={{
                width: 34,
                height: 34,
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(249, 115, 22, 0.14)',
                color: '#f97316',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <MapPin size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  Filter by Your State / Union Territory (All 28 States & 8 UTs)
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Displays dedicated State Government schemes at the top + All-India Central schemes valid in your State
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState && setSelectedState(e.target.value)}
                style={{
                  padding: '0.48rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: selectedState !== 'all' ? '1.5px solid var(--primary)' : '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-main)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  outline: 'none'
                }}
                aria-label="Filter schemes by State or Union Territory"
              >
                <option value="all">All India (28 States & 8 UTs)</option>
                {INDIA_STATES_UTS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              {setSelectedLevel && (
                <div style={{ display: 'inline-flex', backgroundColor: 'var(--bg-muted)', padding: '0.2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', gap: '0.15rem' }}>
                  {[
                    { id: 'all', label: `Central + State (${levelCounts.all})` },
                    { id: 'central', label: `Central Only (${levelCounts.central})` },
                    { id: 'state', label: `State Only (${levelCounts.state})` }
                  ].map((lvl) => (
                    <button
                      key={lvl.id}
                      onClick={() => setSelectedLevel(lvl.id)}
                      style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        border: 'none',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        backgroundColor: selectedLevel === lvl.id ? 'var(--primary)' : 'transparent',
                        color: selectedLevel === lvl.id ? '#ffffff' : 'var(--text-muted)',
                        boxShadow: selectedLevel === lvl.id ? '0 1px 3px rgba(0,0,0,0.18)' : 'none',
                        transition: 'all 0.15s ease'
                      }}
                      title={`Filter schemes to ${lvl.label}`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              )}

              {(selectedState !== 'all' || selectedLevel !== 'all') && (
                <button
                  onClick={() => {
                    if (setSelectedState) setSelectedState('all');
                    if (setSelectedLevel) setSelectedLevel('all');
                  }}
                  className="btn btn-sm btn-outline"
                  style={{ padding: '0.4rem 0.65rem', fontSize: '0.75rem', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.35)' }}
                >
                  <X size={13} /> Reset
                </button>
              )}
            </div>
          </div>

          {/* Quick State Pills & Browse All Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.65rem', flexWrap: 'wrap', fontSize: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>Quick States:</span>
              {QUICK_STATE_CHIPS.map((st) => {
                const active = selectedState === st;
                return (
                  <button
                    key={st}
                    onClick={() => setSelectedState && setSelectedState(active ? 'all' : st)}
                    style={{
                      padding: '0.22rem 0.6rem',
                      borderRadius: 'var(--radius-full)',
                      border: active ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                      backgroundColor: active ? 'var(--primary)' : 'var(--bg-muted)',
                      color: active ? '#ffffff' : 'var(--text-main)',
                      fontWeight: active ? 700 : 500,
                      fontSize: '0.73rem',
                      cursor: 'pointer',
                      transition: 'all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                  >
                    {st}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              {(statusCounts.urgent ?? 0) > 0 && (
                <button
                  onClick={() => setStatusFilter && setStatusFilter(statusFilter === 'urgent' ? 'all' : 'urgent')}
                  className="btn btn-sm btn-outline"
                  style={{
                    padding: '0.28rem 0.7rem',
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    color: statusFilter === 'urgent' ? '#ffffff' : '#ea580c',
                    backgroundColor: statusFilter === 'urgent' ? '#ea580c' : 'rgba(234, 88, 12, 0.1)',
                    borderColor: 'rgba(234, 88, 12, 0.4)',
                    gap: '0.3rem'
                  }}
                >
                  <Clock size={12} />
                  <span>Closing Soon ({statusCounts.urgent})</span>
                </button>
              )}

              <button
                onClick={() => {
                  setShowAllCatalog(prev => !prev);
                  setVisibleLimit(12);
                }}
                className={`btn btn-sm ${showAllCatalog ? 'btn-primary' : 'btn-outline'}`}
                style={{
                  padding: '0.28rem 0.75rem',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  gap: '0.35rem'
                }}
              >
                <Layers size={13} />
                <span>{showAllCatalog ? 'Hide Full Catalog' : `Browse All (${liveTotalCount})`}</span>
              </button>
            </div>
          </div>
        </div>
        {/* Personalized Eligibility Matches Banner (if user checked eligibility) */}
        {Array.isArray(matchedSchemeIds) && matchedSchemeIds.length > 0 && (
          <div
            className="animate-fade-in-up"
            style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.14) 0%, rgba(37, 99, 235, 0.14) 100%)',
              border: '1px solid rgba(34, 197, 94, 0.45)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.15rem 1.5rem',
              marginBottom: '2.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{
                width: 42,
                height: 42,
                borderRadius: '50%',
                backgroundColor: '#16a34a',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 4px 12px rgba(22, 163, 74, 0.35)'
              }}>
                <CheckCircle2 size={22} />
              </div>
              <div>
                <div style={{ fontSize: '1.08rem', fontWeight: 900, color: 'var(--text-main)' }}>
                  You are eligible for {matchedSchemeIds.length} Government Schemes & Scholarships!
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                  View your personalized scholarships and welfare schemes matched to your eligibility profile.
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => onNavigatePage('matched')}
                className="btn btn-green btn-sm"
                style={{ fontWeight: 800, padding: '0.55rem 1.15rem', fontSize: '0.86rem' }}
              >
                <span>Open My Eligible Schemes & Scholarships</span>
                <ArrowRight size={15} />
              </button>
              <button
                onClick={() => setMatchedSchemeIds(null)}
                className="btn btn-outline btn-sm"
                style={{ padding: '0.5rem 0.75rem', fontSize: '0.8rem' }}
                title="Clear saved eligibility filter"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}

        {/* 2. IF SEARCH OR JURISDICTION FILTER IS ACTIVE: Show Matching Schemes Front & Center */}
        {isSearchActive && (
          <section className="animate-fade-in-up" style={{ marginBottom: '3rem' }}>
            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem 1.4rem',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                  <span className="badge badge-green">{t('searchActiveBadge', language)}</span>
                  {selectedState !== 'all' && (
                    <span className="badge badge-amber">
                      State: {selectedState}
                    </span>
                  )}
                  {selectedLevel !== 'all' && (
                    <span className="badge badge-blue">
                      Level: {selectedLevel === 'central' ? `Central Only (${activeSchemes.length})` : `State Only (${activeSchemes.length})`}
                    </span>
                  )}
                  {selectedPersona !== 'all' && (
                    <span className="badge badge-blue">
                      {t('targetLabel', language)}: {(t('persona_' + selectedPersona, language) || selectedPersona).toUpperCase()}
                    </span>
                  )}
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {t('verifiedProgramsNote', language)}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--text-main)', margin: 0 }}>
                  {statusFilter === 'expired' ? expiredSchemes.length : activeSchemes.length + expiredSchemes.length} {t('matchingSchemesFound', language)}
                  {selectedState !== 'all' && <span> in <span style={{ color: '#f97316' }}>{selectedState}</span></span>}
                  {searchQuery && <span> for "<span style={{ color: 'var(--primary)' }}>{searchQuery}</span>"</span>}
                </h3>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                {setSortBy && (
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                      padding: '0.4rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--text-main)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                    aria-label="Sort matching schemes"
                  >
                    <option value="popular">{t('sortPopular', language)}</option>
                    <option value="deadline">{t('closingSoon', language)}</option>
                    <option value="benefit_high">{t('sortBenefit', language)}</option>
                  </select>
                )}

                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedPersona('all');
                    if (setSelectedState) setSelectedState('all');
                    if (setSelectedLevel) setSelectedLevel('all');
                    if (setStatusFilter) setStatusFilter('all');
                    if (setSortBy) setSortBy('popular');
                    setShowAllCatalog(false);
                    setMatchedSchemeIds(null);
                  }}
                  className="btn btn-sm btn-outline"
                  style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.4)', gap: '0.35rem' }}
                  title="Reset all search queries and persona filters"
                >
                  <X size={15} />
                  <span>{t('resetAllFilters', language)}</span>
                </button>
              </div>
            </div>

            {/* Application Status Filter Bar */}
            {setStatusFilter && (
              <div style={{
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                flexWrap: 'wrap',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '0.6rem 1rem',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginRight: '0.2rem' }}>
                  {t('cycleStatus', language)}:
                </span>
                <button
                  onClick={() => setStatusFilter('all')}
                  className={`status-pill-btn ${statusFilter === 'all' ? 'active' : ''}`}
                >
                  <Sparkles size={13} />
                  <span>All ({statusCounts.all ?? (activeSchemes.length + expiredSchemes.length)})</span>
                </button>
                <button
                  onClick={() => setStatusFilter('active')}
                  className={`status-pill-btn ${statusFilter === 'active' ? 'active' : ''}`}
                  style={statusFilter !== 'active' ? { color: '#22c55e', borderColor: 'rgba(34, 197, 94, 0.4)' } : {}}
                >
                  <span className="pulse-indicator" style={{ width: 6, height: 6 }} />
                  <span>{t('statusActive', language)} ({statusCounts.active ?? activeSchemes.length})</span>
                </button>
                <button
                  onClick={() => setStatusFilter('urgent')}
                  className={`status-pill-btn ${statusFilter === 'urgent' ? 'active' : ''}`}
                  style={statusFilter !== 'urgent' ? { color: '#ea580c', borderColor: 'rgba(234, 88, 12, 0.4)' } : {}}
                >
                  <Clock size={13} />
                  <span>{t('closingSoon', language)} ({statusCounts.urgent ?? 0})</span>
                </button>
                <button
                  onClick={() => setStatusFilter('continuous')}
                  className={`status-pill-btn ${statusFilter === 'continuous' ? 'active' : ''}`}
                  style={statusFilter !== 'continuous' ? { color: '#60a5fa', borderColor: 'rgba(59, 130, 246, 0.4)' } : {}}
                >
                  <InfinityIcon size={13} />
                  <span>{t('continuousOpen', language)} ({statusCounts.continuous ?? 0})</span>
                </button>
                {(statusCounts.expired ?? expiredSchemes.length) > 0 && (
                  <button
                    onClick={() => setStatusFilter('expired')}
                    className={`status-pill-btn ${statusFilter === 'expired' ? 'active' : ''}`}
                    style={statusFilter !== 'expired' ? { color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.4)' } : {}}
                  >
                    <Lock size={13} />
                    <span>{t('statusExpired', language)} ({statusCounts.expired ?? expiredSchemes.length})</span>
                  </button>
                )}
              </div>
            )}

            {/* Academic profile pill if parsed */}
            {parsedAcademic.isAcademicQuery && (
              <div style={{
                backgroundColor: 'rgba(34, 197, 94, 0.08)',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                borderRadius: 'var(--radius-md)',
                padding: '0.75rem 1.15rem',
                marginBottom: '1.5rem',
                fontSize: '0.86rem',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem'
              }}>
                <Sparkles size={18} style={{ color: 'var(--primary)' }} />
                <span>
                  Filtering for academic qualification: <strong>{parsedAcademic.qualification?.label}</strong> ({parsedAcademic.rawScore})
                </span>
              </div>
            )}

            {/* Matching Schemes Grid */}
            {activeSchemes.length > 0 && statusFilter !== 'expired' ? (
              <>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                  gap: '1.5rem',
                  width: '100%'
                }}>
                  {(showAllCatalog && searchQuery.trim() === '' && selectedPersona === 'all' && selectedState === 'all' && selectedLevel === 'all' && statusFilter === 'all'
                    ? activeSchemes.slice(0, visibleLimit)
                    : activeSchemes
                  ).map((scheme, index) => (
                    <div key={scheme.id} className="scheme-card-animated" style={{ animationDelay: `${(index % 6) * 60}ms` }}>
                      <SchemeCard 
                        scheme={scheme}
                        academicProfile={parsedAcademic}
                        onViewDetails={onViewDetails}
                        isSaved={savedSchemeIds.includes(scheme.id)}
                        onToggleSave={handleToggleSave}
                        isCompared={comparedSchemeIds.includes(scheme.id)}
                        onToggleCompare={handleToggleCompare}
                        language={language}
                      />
                    </div>
                  ))}
                </div>
                {showAllCatalog && searchQuery.trim() === '' && selectedPersona === 'all' && selectedState === 'all' && selectedLevel === 'all' && statusFilter === 'all' && activeSchemes.length > visibleLimit && (
                  <div style={{ textAlign: 'center', marginTop: '1.75rem' }}>
                    <button
                      onClick={() => setVisibleLimit(prev => prev + 12)}
                      className="btn btn-outline"
                      style={{ fontWeight: 800, padding: '0.65rem 1.75rem', gap: '0.45rem' }}
                    >
                      <span>Show More Schemes ({activeSchemes.length - visibleLimit} remaining)</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                )}
              </>
            ) : (statusFilter !== 'expired' || expiredSchemes.length === 0) ? (
              <div style={{
                textAlign: 'center',
                padding: '3rem 1.5rem',
                backgroundColor: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-color)'
              }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  {t('noSchemesFound', language)}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.25rem' }}>
                  {t('noSchemesDesc', language)}
                </p>
                <div style={{ display: 'flex', gap: '0.65rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedPersona('all');
                      if (setSelectedState) setSelectedState('all');
                      if (setSelectedLevel) setSelectedLevel('all');
                      if (setStatusFilter) setStatusFilter('all');
                      setMatchedSchemeIds(null);
                    }}
                    className="btn btn-outline btn-sm"
                  >
                    {t('resetSearch', language)}
                  </button>
                  {onOpenAssistant && (
                    <button
                      onClick={onOpenAssistant}
                      className="btn btn-saffron btn-sm"
                      style={{ gap: '0.4rem', fontWeight: 700 }}
                    >
                      <Bot size={15} />
                      <span>{t('askAiAssistant', language)}</span>
                    </button>
                  )}
                </div>
              </div>
            ) : null}

            {/* Expired / Concluded Matching Schemes */}
            {expiredSchemes.length > 0 && statusFilter !== 'active' && (
              <div style={{
                marginTop: activeSchemes.length > 0 && statusFilter !== 'expired' ? '2.5rem' : '0.5rem',
                borderTop: activeSchemes.length > 0 && statusFilter !== 'expired' ? '2px dashed var(--border-color)' : 'none',
                paddingTop: activeSchemes.length > 0 && statusFilter !== 'expired' ? '2rem' : '0'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  flexWrap: 'wrap',
                  marginBottom: '1.25rem'
                }}>
                  <span style={{
                    backgroundColor: 'rgba(239, 68, 68, 0.15)',
                    color: '#ef4444',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    padding: '0.2rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}>
                    <Lock size={12} />
                    <span>Concluded Application Cycles</span>
                  </span>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                    Expired / Closed Schemes ({expiredSchemes.length})
                  </h4>
                </div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                  gap: '1.5rem',
                  width: '100%'
                }}>
                  {expiredSchemes.map((scheme, index) => (
                    <div key={scheme.id} className="scheme-card-animated" style={{ animationDelay: `${(index % 6) * 60}ms` }}>
                      <SchemeCard 
                        scheme={scheme}
                        academicProfile={parsedAcademic}
                        onViewDetails={onViewDetails}
                        isSaved={savedSchemeIds.includes(scheme.id)}
                        onToggleSave={handleToggleSave}
                        isCompared={comparedSchemeIds.includes(scheme.id)}
                        onToggleCompare={handleToggleCompare}
                        language={language}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
        
        {/* 3. Interactive Dedicated Sector Hubs (8 Clean, Animated Sector Cards) */}
        <section style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                <Sparkles size={18} style={{ color: 'var(--primary)' }} />
                <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-main)', margin: 0, letterSpacing: '-0.02em' }}>
                  {t('exploreSectors', language)}
                </h2>
              </div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {t('officialPortalsSubtitle', language)}
              </p>
            </div>

            <button
              onClick={() => setIsClassificationOpen(true)}
              className="btn btn-sm btn-outline shimmer-pill"
              style={{ fontSize: '0.78rem', gap: '0.4rem', borderColor: 'var(--border-color)', color: 'var(--text-main)' }}
              title="View Central & State Scheme Reservation Hierarchy"
            >
              <BookOpen size={14} style={{ color: 'var(--primary)' }} />
              <span>{t('minorityQuotaTaxonomy', language)}</span>
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.15rem'
          }}>
            {SECTOR_CARDS_DATA.map((sector) => {
              const SectorIcon = sector.icon;
              const count = categoryCounts[sector.id] || (sector.id === 'banks' ? '12+ Banks' : sector.id === 'religions' ? '8 Faiths' : 0);
              const primaryTitle = (language === 'hi' && sector.hindi)
                ? sector.hindi
                : (language === 'kn' && sector.kannada)
                ? sector.kannada
                : sector.title;
              const secondaryTitle = (language === 'hi' && sector.hindi) || (language === 'kn' && sector.kannada)
                ? sector.title
                : null;

              return (
                <div
                  key={sector.id}
                  onClick={() => onNavigatePage(sector.id)}
                  className={`cool-sector-card card-interactive animate-fade-in-up ${sector.staggerClass}`}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: `1px solid ${sector.border}`,
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.35rem',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-sm)',
                    position: 'relative',
                    overflow: 'hidden',
                    '--sector-glow': `${sector.color}35`
                  }}
                >
                  {/* Top Glowing Color Accent Bar */}
                  <div style={{ 
                    position: 'absolute', 
                    top: 0, 
                    left: 0, 
                    right: 0, 
                    height: '3.5px', 
                    background: `linear-gradient(90deg, ${sector.color} 0%, ${sector.color}88 100%)` 
                  }} />

                  <div>
                    {/* Top Row: Icon + Scheme Count Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                      <div 
                        className="sector-icon-box"
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: `${sector.color}18`,
                          color: sector.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: `0 4px 12px ${sector.color}25`
                        }}
                      >
                        <SectorIcon size={22} />
                      </div>

                      <span style={{
                        backgroundColor: `${sector.color}14`,
                        border: `1px solid ${sector.color}35`,
                        color: sector.color,
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        padding: '0.22rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: sector.color }} />
                        <span>{typeof count === 'number' ? `${count} ${t('schemesCountLabel', language)}` : count}</span>
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.15rem 0' }}>
                      {primaryTitle}
                    </h3>

                    {secondaryTitle && (
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.55rem' }}>
                        {secondaryTitle}
                      </div>
                    )}

                    <div style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: sector.color,
                      backgroundColor: `${sector.color}12`,
                      padding: '0.38rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      marginBottom: '0.55rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}>
                      <Zap size={13} />
                      <span>{sector.benefit}</span>
                    </div>

                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                      {sector.scope}
                    </p>
                  </div>

                  <div style={{
                    marginTop: '1.15rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    color: sector.color
                  }}>
                    <span>{t('explorePortal', language)}</span>
                    <ArrowRight size={14} className="sector-arrow" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. DEFAULT CLEAN MODE: National Flagship Schemes Spotlight + Quick Citizen Tools (shown when not searching) */}
        {!isSearchActive && (
          <>
            {/* Spotlight: 4 Flagship National Schemes */}
            <section style={{ marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.2rem' }}>
                    <span style={{ fontSize: '1.1rem' }}>⭐</span>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-main)', margin: 0, letterSpacing: '-0.02em' }}>
                      {t('flagshipSchemes', language)}
                    </h2>
                    <span className="badge badge-saffron" style={{ fontSize: '0.72rem' }}>{t('topCentralDbt', language)}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {t('flagshipSubtitle', language)}
                  </p>
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.25rem'
              }}>
                {FLAGSHIP_SPOTLIGHT_SCHEMES.map((scheme) => {
                  const SchemeIcon = scheme.icon;
                  const isSaved = savedSchemeIds.includes(scheme.id);

                  return (
                    <div
                      key={scheme.id}
                      className="featured-spotlight-card card-interactive animate-fade-in-up"
                      style={{
                        padding: '1.4rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        borderLeft: `4px solid ${scheme.themeColor}`
                      }}
                    >
                      <div>
                        {/* Top Category Badge & Save Button */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                          <span style={{
                            backgroundColor: `${scheme.themeColor}15`,
                            color: scheme.themeColor,
                            border: `1px solid ${scheme.themeColor}35`,
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            padding: '0.2rem 0.6rem',
                            borderRadius: 'var(--radius-full)'
                          }}>
                            {scheme.tag}
                          </span>

                          <button
                            onClick={() => handleToggleSave(scheme.id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              color: isSaved ? '#10b981' : 'var(--text-muted)',
                              padding: '0.25rem',
                              display: 'flex',
                              alignItems: 'center'
                            }}
                            title={isSaved ? "Saved in My Schemes" : "Save Scheme"}
                          >
                            <Bookmark size={18} fill={isSaved ? "#10b981" : "none"} />
                          </button>
                        </div>

                        {/* Title & Ministry */}
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', marginBottom: '0.65rem' }}>
                          <div style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: 'var(--radius-md)',
                            backgroundColor: `${scheme.themeColor}15`,
                            color: scheme.themeColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}>
                            <SchemeIcon size={20} />
                          </div>
                          <div>
                            <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.15rem 0', lineHeight: 1.25 }}>
                              {scheme.title}
                            </h3>
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                              {scheme.ministry}
                            </div>
                          </div>
                        </div>

                        {/* Benefit Box */}
                        <div style={{
                          backgroundColor: `${scheme.themeColor}0f`,
                          border: `1px solid ${scheme.themeColor}28`,
                          borderRadius: 'var(--radius-md)',
                          padding: '0.65rem 0.85rem',
                          marginBottom: '0.75rem'
                        }}>
                          <div style={{ fontSize: '1.05rem', fontWeight: 900, color: scheme.themeColor, lineHeight: 1.2 }}>
                            {scheme.benefit}
                          </div>
                          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.35, marginTop: '0.2rem' }}>
                            {scheme.benefitDesc}
                          </div>
                        </div>

                        {/* Eligibility line */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '1.15rem' }}>
                          <CheckCircle2 size={13} style={{ color: '#10b981', flexShrink: 0 }} />
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {scheme.eligibility}
                          </span>
                        </div>
                      </div>

                      {/* Bottom Action Buttons */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => handleFlagshipClick(scheme.id)}
                          className="btn btn-sm btn-outline"
                          style={{ flex: 1, fontWeight: 700, fontSize: '0.8rem', padding: '0.5rem 0.65rem', minWidth: '100px' }}
                        >
                          <span>{t('viewDetails', language)}</span>
                          <ArrowRight size={13} className="spotlight-cta-arrow" />
                        </button>

                        {(() => {
                          const targetScheme = allSchemes.find(s => s.id === scheme.id);
                          const applyUrl = sanitizeExternalUrl(
                            targetScheme?.officialUrl || (
                              scheme.id.includes('kisan') ? 'https://pmkisan.gov.in' :
                              scheme.id.includes('ayushman') ? 'https://beneficiary.nha.gov.in' :
                              scheme.id.includes('matric') ? 'https://scholarships.gov.in' :
                              scheme.id.includes('surya') ? 'https://pmsuryaghar.gov.in' :
                              'https://myscheme.gov.in'
                            )
                          );
                          return (
                            <a
                              href={applyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-saffron"
                              style={{
                                flex: 1,
                                fontWeight: 800,
                                fontSize: '0.8rem',
                                padding: '0.5rem 0.65rem',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.35rem',
                                minWidth: '100px',
                                boxShadow: '0 2px 8px rgba(249, 115, 22, 0.35)'
                              }}
                              title={`Apply for ${scheme.title} on official portal`}
                            >
                              <span>Apply Now</span>
                              <ExternalLink size={13} />
                            </a>
                          );
                        })()}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Quick Citizen Tools & Portals */}
            <section style={{ marginBottom: '2.5rem' }}>
              <div style={{ marginBottom: '1.25rem' }}>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-main)', margin: '0 0 0.2rem 0', letterSpacing: '-0.02em' }}>
                  {t('citizenToolsTitle', language)}
                </h2>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {t('citizenToolsSubtitle', language)}
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.15rem'
              }}>
                {/* 1. NSP Hub */}
                <div 
                  onClick={() => onNavigatePage('nsp')}
                  className="card-interactive cool-sector-card"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.35rem',
                    cursor: 'pointer'
                  }}
                >
                  <div 
                    className="sector-icon-box"
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'rgba(59, 130, 246, 0.12)',
                      color: '#3b82f6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.85rem'
                    }}
                  >
                    <GraduationCap size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                    {t('nspHub', language)}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: '0.85rem' }}>
                    Complete NSP OTR registration walkthrough, 8-step application lifecycle, and document checklists.
                  </p>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span>{t('openNspGuide', language)}</span>
                    <ArrowRight size={13} className="sector-arrow" />
                  </div>
                </div>

                {/* 2. Doc Readiness */}
                <div 
                  onClick={onOpenDocTool}
                  className="card-interactive cool-sector-card"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.35rem',
                    cursor: 'pointer'
                  }}
                >
                  <div 
                    className="sector-icon-box"
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'rgba(16, 185, 129, 0.12)',
                      color: '#10b981',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.85rem'
                    }}
                  >
                    <FileCheck2 size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                    {t('docReadiness', language)}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: '0.85rem' }}>
                    Verify DigiLocker, Aadhaar mobile link, and certificates score before submitting applications.
                  </p>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span>{t('checkScore', language)}</span>
                    <ArrowRight size={13} className="sector-arrow" />
                  </div>
                </div>

                {/* 3. DBT Guide */}
                <div 
                  onClick={onOpenDbtGuide}
                  className="card-interactive cool-sector-card"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.35rem',
                    cursor: 'pointer'
                  }}
                >
                  <div 
                    className="sector-icon-box"
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'rgba(249, 115, 22, 0.12)',
                      color: '#f97316',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.85rem'
                    }}
                  >
                    <HelpCircle size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                    {t('dbtGuide', language)}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: '0.85rem' }}>
                    Learn how bank account Aadhaar seeding works to avoid PFMS payment failures and delays.
                  </p>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#f97316', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span>{t('viewDbtGuide', language)}</span>
                    <ArrowRight size={13} className="sector-arrow" />
                  </div>
                </div>

                {/* 4. Helpline Directory */}
                <div 
                  onClick={onOpenHelpline}
                  className="card-interactive cool-sector-card"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.35rem',
                    cursor: 'pointer'
                  }}
                >
                  <div 
                    className="sector-icon-box"
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'rgba(239, 68, 68, 0.12)',
                      color: '#ef4444',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.85rem'
                    }}
                  >
                    <PhoneCall size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                    {t('helplines', language)}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: '0.85rem' }}>
                    Ayushman (14555), Cyber Fraud (1930), PM-KISAN (155261), Senior Elder Line (14567).
                  </p>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span>{t('allHelplines', language)}</span>
                    <ArrowRight size={13} className="sector-arrow" />
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

      </main>

      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="no-print animate-fade-in-up"
          aria-label="Back to top"
          title="Scroll back to top"
          style={{
            position: 'fixed',
            bottom: '5.25rem',
            left: '1.5rem',
            zIndex: 98,
            width: 42,
            height: 42,
            borderRadius: '50%',
            backgroundColor: 'var(--bg-card)',
            color: 'var(--primary)',
            border: '1.5px solid var(--primary)',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}

export default AllSchemesPage;
