import React, { useState, useMemo } from 'react';
import { SchemeCard } from '../SchemeCard';
import { getDeadlineInfo, sortSchemes } from '../../utils/deadlineUtils';
import { matchesSchemeQuery } from '../../utils/qualificationSearch';
import { RELIGIONS_LIST } from '../../data/schemesData';
import { t } from '../../i18n/translations';
import {
  Sparkles,
  CheckCircle2,
  GraduationCap,
  Landmark,
  ArrowLeft,
  SlidersHorizontal,
  RotateCcw,
  FileCheck2,
  HelpCircle,
  Banknote,
  Clock,
  Infinity as InfinityIcon,
  Lock,
  UserCheck,
  MapPin,
  ShieldCheck,
  Sprout,
  HeartPulse,
  Briefcase,
  Home,
  Users,
  ChevronRight,
  Search,
  X
} from 'lucide-react';

const PERSONA_LABELS = {
  student: 'Student / Scholar',
  farmer: 'Farmer / Kisan',
  women: 'Women & Girls',
  youth: 'Youth / Jobseeker',
  senior: 'Senior Citizen (60+)',
  artisan: 'Artisan / Small Business',
  divyangjan: 'Divyangjan (PWD)',
  all: 'General Citizen'
};

const SECTOR_META = {
  scholarships: { label: 'Scholarships & Education', icon: GraduationCap, color: '#3b82f6' },
  agriculture: { label: 'Agriculture & Farmers', icon: Sprout, color: '#10b981' },
  health: { label: 'Health & Insurance', icon: HeartPulse, color: '#ec4899' },
  business: { label: 'Business & MSME', icon: Briefcase, color: '#f59e0b' },
  housing: { label: 'Housing & Clean Energy', icon: Home, color: '#06b6d4' },
  women_child: { label: 'Women & Child Welfare', icon: Users, color: '#8b5cf6' },
  social_security: { label: 'Social Security & Pension', icon: ShieldCheck, color: '#6366f1' }
};

export function MatchedSchemesPage({
  matchedSchemes = [],
  wizardProfile = null,
  onNavigatePage,
  onOpenEligibility,
  onResetMatches,
  onViewDetails,
  savedSchemeIds = [],
  onToggleSave,
  comparedSchemeIds = [],
  onToggleCompare,
  onOpenDocTool,
  onOpenDbtGuide,
  onOpenNspHub,
  language = 'en',
  parsedAcademic = {},
  theme = 'galaxy'
}) {
  const isGalaxy = theme === 'galaxy';
  const isCyber = theme === 'cyber';
  // View mode: 'all' (shows both Scholarships & Schemes sections), 'scholarships', or 'schemes'
  const [activeTab, setActiveTab] = useState('all');
  const [selectedSector, setSelectedSector] = useState('all');
  const [localSearch, setLocalSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('all'); // all, central, state
  const [statusFilter, setStatusFilter] = useState('all'); // all, active, urgent, continuous, expired
  const [sortBy, setSortBy] = useState('popular');

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  // Filter matched schemes by search, level, status, and sort
  const {
    filteredScholarships,
    filteredWelfareSchemes,
    rawScholarshipsCount,
    rawWelfareCount,
    totalScholarshipBenefit,
    totalWelfareBenefit,
    totalPotentialBenefit,
    statusCounts,
    sectorBreakdown
  } = useMemo(() => {
    const rawScholarships = matchedSchemes.filter(s => s.category === 'scholarships');
    const rawWelfare = matchedSchemes.filter(s => s.category !== 'scholarships');

    const schBenefit = rawScholarships.reduce((acc, s) => acc + (s.amountValue || 0), 0);
    const welBenefit = rawWelfare.reduce((acc, s) => acc + (s.amountValue || 0), 0);

    // Count welfare schemes by sector
    const secMap = {};
    for (const s of rawWelfare) {
      secMap[s.category] = (secMap[s.category] || 0) + 1;
    }

    // Apply local search & jurisdiction filter
    const baseFiltered = matchedSchemes.filter(scheme => {
      if (localSearch.trim() !== '') {
        if (!matchesSchemeQuery(scheme, localSearch)) return false;
      }

      if (levelFilter === 'central') {
        const isCentral = scheme.level && (
          scheme.level.toLowerCase().includes('central') ||
          scheme.level.toLowerCase().includes('national')
        );
        if (!isCentral) return false;
      }

      if (levelFilter === 'state') {
        const isState = scheme.level && scheme.level.toLowerCase().includes('state');
        if (!isState) return false;
      }

      return true;
    });

    // Status counts across baseFiltered
    let activeTotal = 0;
    let urgentTotal = 0;
    let continuousTotal = 0;
    let expiredTotal = 0;

    for (const s of baseFiltered) {
      const info = getDeadlineInfo(s);
      if (info.isExpired) {
        expiredTotal++;
      } else {
        activeTotal++;
        if (info.statusType === 'closing_soon') urgentTotal++;
        else if (info.statusType === 'continuous') continuousTotal++;
      }
    }

    const counts = {
      all: baseFiltered.length,
      active: activeTotal,
      urgent: urgentTotal,
      continuous: continuousTotal,
      expired: expiredTotal
    };

    // Apply status filter
    const statusFiltered = baseFiltered.filter(s => {
      if (statusFilter === 'all') return true;
      const info = getDeadlineInfo(s);
      if (statusFilter === 'active') return !info.isExpired;
      if (statusFilter === 'urgent') return !info.isExpired && info.statusType === 'closing_soon';
      if (statusFilter === 'continuous') return !info.isExpired && info.statusType === 'continuous';
      if (statusFilter === 'expired') return info.isExpired;
      return true;
    });

    const sorted = sortSchemes(statusFiltered, sortBy, false, localSearch);

    const scholarshipsList = sorted.filter(s => s.category === 'scholarships');
    const welfareList = sorted.filter(s => {
      if (s.category === 'scholarships') return false;
      if (selectedSector !== 'all' && s.category !== selectedSector) return false;
      return true;
    });

    return {
      filteredAll: sorted,
      filteredScholarships: scholarshipsList,
      filteredWelfareSchemes: welfareList,
      rawScholarshipsCount: rawScholarships.length,
      rawWelfareCount: rawWelfare.length,
      totalScholarshipBenefit: schBenefit,
      totalWelfareBenefit: welBenefit,
      totalPotentialBenefit: schBenefit + welBenefit,
      statusCounts: counts,
      sectorBreakdown: secMap
    };
  }, [matchedSchemes, localSearch, levelFilter, statusFilter, sortBy, selectedSector]);

  const religionObj = useMemo(() => {
    if (!wizardProfile?.religion) return null;
    return RELIGIONS_LIST.find(r => r.id === wizardProfile.religion) || null;
  }, [wizardProfile]);

  return (
    <div className="matched-schemes-page animate-fade-in-up" style={{ minHeight: '82vh', paddingBottom: '4rem' }}>
      {/* 1. Top Breadcrumb & Navigation Bar */}
      <div style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-color)', padding: '0.65rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
            <button
              onClick={() => onNavigatePage('all')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary)',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: 0
              }}
            >
              <ArrowLeft size={14} />
              <span>All Schemes Portal</span>
            </button>
            <span style={{ color: 'var(--text-muted)' }}>/</span>
            <span style={{ color: 'var(--text-main)', fontWeight: 700 }}>
              Eligible Schemes & Scholarships
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="badge badge-blue" style={{ fontSize: '0.74rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <CheckCircle2 size={12} />
              <span>{matchedSchemes.length} Verified Profile Matches</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Hero Banner with Citizen Profile Summary & Entitlement Metrics (Theme-Matched) */}
      <section
        className="category-page-hero matched-page-hero"
        style={{
          background: isGalaxy
            ? 'linear-gradient(135deg, #1e0b38 0%, #351361 50%, #110524 100%)'
            : isCyber
            ? 'linear-gradient(135deg, #05142b 0%, #0a264a 50%, #030e1f 100%)'
            : 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #2563eb 100%)',
          color: '#ffffff',
          padding: '2.25rem 0',
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-color)',
          boxShadow: 'var(--card-glow)'
        }}
      >
        {/* Cosmic Starlight Overlay for Galaxy Theme */}
        <div className="hero-starfield-overlay" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ maxWidth: '760px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <span style={{
                  backgroundColor: isGalaxy ? 'rgba(168, 85, 247, 0.24)' : isCyber ? 'rgba(0, 242, 254, 0.18)' : 'rgba(255, 255, 255, 0.18)',
                  backdropFilter: 'blur(8px)',
                  padding: '0.3rem 0.8rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  border: isGalaxy ? '1px solid rgba(192, 132, 252, 0.5)' : isCyber ? '1px solid rgba(0, 242, 254, 0.5)' : '1px solid rgba(255, 255, 255, 0.35)',
                  color: isGalaxy ? '#f3e8ff' : isCyber ? '#00f2fe' : '#ffffff'
                }}>
                  <Sparkles size={14} />
                  <span>Smart Eligibility Report</span>
                </span>

                <span style={{
                  background: isGalaxy
                    ? 'linear-gradient(135deg, #ec4899 0%, #a855f7 100%)'
                    : isCyber
                    ? 'linear-gradient(135deg, #0284c7 0%, #00f2fe 100%)'
                    : 'rgba(249, 115, 22, 0.9)',
                  color: isCyber ? '#030712' : '#ffffff',
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)'
                }}>
                  <CheckCircle2 size={12} />
                  <span>{rawScholarshipsCount} Scholarships &bull; {rawWelfareCount} Govt Schemes</span>
                </span>
              </div>

              <h1 style={{ fontSize: '2.05rem', fontWeight: 900, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em', lineHeight: 1.18, color: '#ffffff' }}>
                {language === 'hi'
                  ? 'आपकी पात्र सरकारी योजनाएं और छात्रवृत्तियां'
                  : language === 'kn'
                  ? 'ನಿಮ್ಮ ಅರ್ಹ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು'
                  : 'Your Eligible Schemes & Scholarships'}
              </h1>

              <p style={{ margin: '0 0 1.15rem 0', fontSize: '0.95rem', lineHeight: 1.55, opacity: 0.92, maxWidth: '700px', color: '#e2e8f0' }}>
                Based on your eligibility check, you qualify for <strong>{rawScholarshipsCount} Scholarships</strong> and <strong>{rawWelfareCount} Government Welfare Schemes</strong> with a combined potential benefit of <strong>{formatCurrency(totalPotentialBenefit)}</strong>.
              </p>

              {/* Citizen Eligibility Profile Chips */}
              {wizardProfile && (
                <div style={{
                  backgroundColor: isGalaxy ? 'rgba(12, 11, 36, 0.65)' : isCyber ? 'rgba(8, 17, 32, 0.7)' : 'rgba(15, 23, 42, 0.45)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)'
                }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--primary)', marginRight: '0.25rem' }}>
                    Your Profile:
                  </span>

                  <span style={{ backgroundColor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)', padding: '0.2rem 0.65rem', borderRadius: 'var(--radius-full)', fontSize: '0.76rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#ffffff' }}>
                    <UserCheck size={12} style={{ color: 'var(--primary)' }} />
                    <span>{PERSONA_LABELS[wizardProfile.persona] || wizardProfile.persona} ({wizardProfile.age} yrs)</span>
                  </span>

                  <span style={{ backgroundColor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)', padding: '0.2rem 0.65rem', borderRadius: 'var(--radius-full)', fontSize: '0.76rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#ffffff' }}>
                    <MapPin size={12} style={{ color: 'var(--primary)' }} />
                    <span>{wizardProfile.state}{wizardProfile.residence && wizardProfile.residence !== 'all' ? ` (${wizardProfile.residence.toUpperCase()})` : ''}</span>
                  </span>

                  {religionObj && (
                    <span style={{ backgroundColor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)', padding: '0.2rem 0.65rem', borderRadius: 'var(--radius-full)', fontSize: '0.76rem', fontWeight: 700, color: '#ffffff' }}>
                      {religionObj.label}
                    </span>
                  )}

                  <span style={{ backgroundColor: 'var(--saffron-light)', border: '1px solid var(--saffron)', color: '#ffffff', padding: '0.2rem 0.65rem', borderRadius: 'var(--radius-full)', fontSize: '0.76rem', fontWeight: 800 }}>
                    Quota: {wizardProfile.caste}
                  </span>

                  <span style={{ backgroundColor: 'var(--primary-light)', border: '1px solid var(--primary)', color: '#ffffff', padding: '0.2rem 0.65rem', borderRadius: 'var(--radius-full)', fontSize: '0.76rem', fontWeight: 800 }}>
                    Income: {formatCurrency(wizardProfile.income)}/yr
                  </span>

                  {wizardProfile.isSingleGirlChild && (
                    <span style={{ backgroundColor: 'rgba(236, 72, 153, 0.35)', border: '1px solid rgba(244, 114, 182, 0.5)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700 }}>
                      Single Girl Child / Female
                    </span>
                  )}

                  {wizardProfile.isDivyangjan && (
                    <span style={{ backgroundColor: 'rgba(59, 130, 246, 0.35)', border: '1px solid rgba(96, 165, 250, 0.5)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700 }}>
                      Divyangjan (PWD 40%+)
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Right Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', alignSelf: 'center', minWidth: '225px' }}>
              <button
                onClick={onOpenEligibility}
                className="btn btn-sm btn-primary"
                style={{
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  padding: '0.65rem 1.15rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.45rem',
                  cursor: 'pointer'
                }}
              >
                <SlidersHorizontal size={15} />
                <span>Modify Eligibility Criteria</span>
              </button>

              <button
                onClick={onOpenDocTool}
                className="btn btn-sm"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                  backdropFilter: 'blur(8px)',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  padding: '0.52rem 1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.45rem',
                  cursor: 'pointer'
                }}
              >
                <FileCheck2 size={14} />
                <span>Check Document Readiness</span>
              </button>

              <button
                onClick={() => {
                  if (onResetMatches) onResetMatches();
                  onNavigatePage('all');
                }}
                className="btn btn-sm"
                style={{
                  backgroundColor: 'rgba(15, 23, 42, 0.45)',
                  color: '#e2e8f0',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  padding: '0.48rem 0.9rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  cursor: 'pointer'
                }}
              >
                <RotateCcw size={13} />
                <span>Reset & Browse All Schemes</span>
              </button>
            </div>
          </div>

          {/* 4 Key Match Summary Cards (Theme-Harmonized) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))',
            gap: '1rem',
            marginTop: '1.75rem'
          }}>
            <div
              onClick={() => setActiveTab('all')}
              className="card-interactive"
              style={{
                backgroundColor: activeTab === 'all'
                  ? (isGalaxy ? 'rgba(168, 85, 247, 0.28)' : isCyber ? 'rgba(0, 242, 254, 0.2)' : 'rgba(255, 255, 255, 0.2)')
                  : (isGalaxy ? 'rgba(12, 11, 36, 0.65)' : isCyber ? 'rgba(8, 17, 32, 0.65)' : 'rgba(15, 23, 42, 0.38)'),
                backdropFilter: 'blur(10px)',
                border: activeTab === 'all' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.15rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: activeTab === 'all' ? 'var(--card-glow)' : 'none'
              }}
            >
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em', opacity: 0.9, fontWeight: 700, marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Sparkles size={14} style={{ color: 'var(--primary)' }} />
                <span>Total Eligible Programs</span>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#ffffff' }}>
                {matchedSchemes.length} Matched
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.88 }}>
                {statusCounts.active} Currently Open for Application
              </div>
            </div>

            <div
              onClick={() => setActiveTab('scholarships')}
              className="card-interactive"
              style={{
                backgroundColor: activeTab === 'scholarships'
                  ? (isGalaxy ? 'rgba(168, 85, 247, 0.28)' : isCyber ? 'rgba(0, 242, 254, 0.2)' : 'rgba(59, 130, 246, 0.28)')
                  : (isGalaxy ? 'rgba(12, 11, 36, 0.65)' : isCyber ? 'rgba(8, 17, 32, 0.65)' : 'rgba(15, 23, 42, 0.38)'),
                backdropFilter: 'blur(10px)',
                border: activeTab === 'scholarships' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.15rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: activeTab === 'scholarships' ? 'var(--card-glow)' : 'none'
              }}
            >
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em', opacity: 0.9, fontWeight: 700, marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <GraduationCap size={14} style={{ color: 'var(--primary)' }} />
                <span>Eligible Scholarships</span>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: isGalaxy ? '#d8b4fe' : isCyber ? '#00f2fe' : '#93c5fd' }}>
                {rawScholarshipsCount} Scholarships
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.88 }}>
                Worth up to {formatCurrency(totalScholarshipBenefit)}
              </div>
            </div>

            <div
              onClick={() => setActiveTab('schemes')}
              className="card-interactive"
              style={{
                backgroundColor: activeTab === 'schemes'
                  ? (isGalaxy ? 'rgba(244, 114, 182, 0.25)' : isCyber ? 'rgba(0, 255, 135, 0.18)' : 'rgba(59, 130, 246, 0.28)')
                  : (isGalaxy ? 'rgba(12, 11, 36, 0.65)' : isCyber ? 'rgba(8, 17, 32, 0.65)' : 'rgba(15, 23, 42, 0.38)'),
                backdropFilter: 'blur(10px)',
                border: activeTab === 'schemes' ? '2px solid var(--saffron)' : '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.15rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: activeTab === 'schemes' ? 'var(--card-glow)' : 'none'
              }}
            >
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em', opacity: 0.9, fontWeight: 700, marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Landmark size={14} style={{ color: 'var(--saffron)' }} />
                <span>Eligible Welfare Schemes</span>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: isGalaxy ? '#f472b6' : isCyber ? '#00ff87' : '#fdba74' }}>
                {rawWelfareCount} Schemes
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.88 }}>
                Worth up to {formatCurrency(totalWelfareBenefit)}
              </div>
            </div>

            <div
              style={{
                backgroundColor: isGalaxy ? 'rgba(12, 11, 36, 0.65)' : isCyber ? 'rgba(8, 17, 32, 0.65)' : 'rgba(15, 23, 42, 0.38)',
                backdropFilter: 'blur(10px)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.15rem'
              }}
            >
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em', opacity: 0.9, fontWeight: 700, marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Banknote size={14} style={{ color: '#fde047' }} />
                <span>Total Potential Benefit</span>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fde047' }}>
                {formatCurrency(totalPotentialBenefit)}
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.88 }}>
                Direct DBT into Aadhaar-seeded bank
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Content Container */}
      <main id="main-content" className="container" style={{ marginTop: '2rem' }}>
        {/* Primary Category Switcher Tabs (All vs Scholarships vs Schemes) */}
        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.15rem 1.35rem',
            marginBottom: '1.5rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          {/* Top Row: Segmented View Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => setActiveTab('all')}
                className={`btn btn-sm ${activeTab === 'all' ? 'btn-primary' : 'btn-outline'}`}
                style={{
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  padding: '0.55rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem'
                }}
              >
                <Sparkles size={15} />
                <span>All Eligible ({filteredScholarships.length + filteredWelfareSchemes.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('scholarships')}
                className={`btn btn-sm ${activeTab === 'scholarships' ? 'btn-primary' : 'btn-outline'}`}
                style={{
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  padding: '0.55rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem'
                }}
              >
                <GraduationCap size={16} />
                <span>Eligible Scholarships ({filteredScholarships.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('schemes')}
                className={`btn btn-sm ${activeTab === 'schemes' ? 'btn-primary' : 'btn-outline'}`}
                style={{
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  padding: '0.55rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem'
                }}
              >
                <Landmark size={15} />
                <span>Eligible Govt Schemes ({filteredWelfareSchemes.length})</span>
              </button>
            </div>

            {/* Quick Portal Guides */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              {onOpenNspHub && (
                <button
                  onClick={onOpenNspHub}
                  className="btn btn-sm btn-outline"
                  style={{ fontSize: '0.78rem', fontWeight: 700, gap: '0.35rem' }}
                >
                  <GraduationCap size={14} style={{ color: '#3b82f6' }} />
                  <span>NSP Application Guide</span>
                </button>
              )}
              {onOpenDbtGuide && (
                <button
                  onClick={onOpenDbtGuide}
                  className="btn btn-sm btn-outline"
                  style={{ fontSize: '0.78rem', fontWeight: 700, gap: '0.35rem' }}
                >
                  <HelpCircle size={14} style={{ color: '#f97316' }} />
                  <span>DBT Bank Seeding Guide</span>
                </button>
              )}
            </div>
          </div>

          {/* Second Row: Search + Jurisdiction + Sort */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', flex: 1, minWidth: '240px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.86rem', fontWeight: 600 }}>
                <SlidersHorizontal size={15} style={{ color: 'var(--primary)' }} />
                <span>
                  {language === 'hi' ? 'पात्र योजनाएं फ़िल्टर व क्रमबद्ध करें:' : language === 'kn' ? 'ಅರ್ಹ ಯೋಜನೆಗಳನ್ನು ವಿಂಗಡಿಸಿ:' : 'Filter & Sort:'}
                </span>
              </div>

              <div style={{ position: 'relative', flex: 1, minWidth: '200px', maxWidth: '380px' }}>
                <Search size={15} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Search within your eligible schemes..."
                  aria-label="Search within eligible schemes"
                  style={{
                    width: '100%',
                    padding: '0.48rem 2.1rem 0.48rem 2.25rem',
                    borderRadius: 'var(--radius-sm)',
                    border: localSearch ? '1.5px solid var(--primary)' : '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-muted)',
                    color: 'var(--text-main)',
                    fontSize: '0.83rem',
                    fontWeight: 500,
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
                {localSearch && (
                  <button
                    onClick={() => setLocalSearch('')}
                    aria-label="Clear search"
                    title="Clear search"
                    style={{
                      position: 'absolute',
                      right: '0.5rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0.15rem'
                    }}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                style={{
                  padding: '0.5rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-main)',
                  fontSize: '0.83rem',
                  fontWeight: 600,
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="all">{t('allJurisdictions', language)}</option>
                <option value="central">{t('centralGovtOnly', language)}</option>
                <option value="state">{t('stateGovtOnly', language)}</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '0.5rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-main)',
                  fontSize: '0.83rem',
                  fontWeight: 600,
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="popular">{t('sortPopular', language)}</option>
                <option value="benefit_high">{t('sortBenefit', language)}</option>
                <option value="deadline">{t('closingSoon', language)}</option>
              </select>
            </div>
          </div>

          {/* Application Status Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.9rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginRight: '0.2rem' }}>
              Application Status:
            </span>

            <button
              onClick={() => setStatusFilter('all')}
              className={`status-pill-btn ${statusFilter === 'all' ? 'active' : ''}`}
            >
              <Sparkles size={12} />
              <span>All ({statusCounts.all})</span>
            </button>

            <button
              onClick={() => setStatusFilter('active')}
              className={`status-pill-btn ${statusFilter === 'active' ? 'active' : ''}`}
              style={statusFilter !== 'active' ? { color: '#22c55e', borderColor: 'rgba(34, 197, 94, 0.4)' } : {}}
            >
              <span className="pulse-indicator" style={{ width: 6, height: 6 }} />
              <span>Open Now ({statusCounts.active})</span>
            </button>

            <button
              onClick={() => setStatusFilter('urgent')}
              className={`status-pill-btn ${statusFilter === 'urgent' ? 'active' : ''}`}
              style={statusFilter !== 'urgent' ? { color: '#ea580c', borderColor: 'rgba(234, 88, 12, 0.4)' } : {}}
            >
              <Clock size={12} />
              <span>Closing Soon ({statusCounts.urgent})</span>
            </button>

            <button
              onClick={() => setStatusFilter('continuous')}
              className={`status-pill-btn ${statusFilter === 'continuous' ? 'active' : ''}`}
              style={statusFilter !== 'continuous' ? { color: '#60a5fa', borderColor: 'rgba(59, 130, 246, 0.4)' } : {}}
            >
              <InfinityIcon size={12} />
              <span>Always Open ({statusCounts.continuous})</span>
            </button>

            {statusCounts.expired > 0 && (
              <button
                onClick={() => setStatusFilter('expired')}
                className={`status-pill-btn ${statusFilter === 'expired' ? 'active' : ''}`}
                style={statusFilter !== 'expired' ? { color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.4)' } : {}}
              >
                <Lock size={12} />
                <span>Closed ({statusCounts.expired})</span>
              </button>
            )}
          </div>
        </div>

        {/* SECTION 1: ELIGIBLE SCHOLARSHIPS */}
        {(activeTab === 'all' || activeTab === 'scholarships') && (
          <section style={{ marginBottom: '3rem' }}>
            <div
              style={{
                background: 'linear-gradient(90deg, var(--primary-light) 0%, transparent 100%)',
                border: '1px solid var(--border-color)',
                borderLeft: '5px solid var(--primary)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.15rem 1.4rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--primary)',
                  color: isCyber ? '#030712' : '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <GraduationCap size={24} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-main)', margin: 0 }}>
                      Eligible Scholarships & Education Grants
                    </h2>
                    <span className="badge badge-blue" style={{ fontSize: '0.76rem', fontWeight: 800 }}>
                      {filteredScholarships.length} Matched
                    </span>
                  </div>
                  <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    National Scholarship Portal (NSP), AICTE, State SSP, and Merit-cum-Means scholarships matching your profile
                  </p>
                </div>
              </div>

              {onOpenNspHub && (
                <button
                  onClick={onOpenNspHub}
                  className="btn btn-sm btn-primary"
                  style={{ fontWeight: 700, gap: '0.35rem' }}
                >
                  <span>NSP OTR & Application Process</span>
                  <ChevronRight size={14} />
                </button>
              )}
            </div>

            {filteredScholarships.length > 0 ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                gap: '1.5rem',
                width: '100%'
              }}>
                {filteredScholarships.map((scheme, idx) => (
                  <div key={scheme.id} className="scheme-card-animated" style={{ animationDelay: `${Math.min(idx * 0.04, 0.35)}s` }}>
                    <SchemeCard
                      scheme={scheme}
                      academicProfile={parsedAcademic}
                      onViewDetails={onViewDetails}
                      isSaved={savedSchemeIds.includes(scheme.id)}
                      onToggleSave={onToggleSave}
                      isCompared={comparedSchemeIds.includes(scheme.id)}
                      onToggleCompare={onToggleCompare}
                      language={language}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px dashed var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.25rem 1.5rem',
                textAlign: 'center'
              }}>
                <GraduationCap size={32} style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }} />
                <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.35rem 0' }}>
                  No Matching Scholarships Under Current Filter
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: '0 0 1rem 0' }}>
                  Try adjusting your eligibility profile (e.g., selecting Student persona or age under 35) or clearing search filters.
                </p>
                <button onClick={onOpenEligibility} className="btn btn-sm btn-primary">
                  <SlidersHorizontal size={14} />
                  <span>Update Eligibility Profile</span>
                </button>
              </div>
            )}
          </section>
        )}

        {/* SECTION 2: ELIGIBLE GOVERNMENT WELFARE SCHEMES */}
        {(activeTab === 'all' || activeTab === 'schemes') && (
          <section style={{ marginBottom: '2.5rem' }}>
            <div
              style={{
                background: 'linear-gradient(90deg, var(--saffron-light) 0%, transparent 100%)',
                border: '1px solid var(--border-color)',
                borderLeft: '5px solid var(--saffron)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.15rem 1.4rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--saffron)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <Landmark size={24} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-main)', margin: 0 }}>
                      Eligible Government Welfare Schemes
                    </h2>
                    <span className="badge badge-saffron" style={{ fontSize: '0.76rem', fontWeight: 800 }}>
                      {filteredWelfareSchemes.length} Matched
                    </span>
                  </div>
                  <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Direct Benefit Transfer (DBT), Healthcare, Agriculture, Housing, Business Loans, and Social Security programs for you
                  </p>
                </div>
              </div>
            </div>

            {/* Sector Sub-Filter Pills for Welfare Schemes */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '1.4rem' }}>
              <button
                onClick={() => setSelectedSector('all')}
                className={selectedSector === 'all' ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-outline'}
                style={{
                  borderRadius: 'var(--radius-full)',
                  padding: '0.35rem 0.85rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                All Sectors ({rawWelfareCount})
              </button>

              {Object.entries(sectorBreakdown).map(([secId, count]) => {
                const meta = SECTOR_META[secId] || { label: secId, icon: Sparkles, color: '#10b981' };
                const SecIcon = meta.icon;
                const isSelected = selectedSector === secId;
                return (
                  <button
                    key={secId}
                    onClick={() => setSelectedSector(secId)}
                    style={{
                      backgroundColor: isSelected ? meta.color : 'var(--bg-card)',
                      color: isSelected ? '#ffffff' : 'var(--text-main)',
                      border: `1px solid ${isSelected ? meta.color : 'var(--border-color)'}`,
                      borderRadius: 'var(--radius-full)',
                      padding: '0.35rem 0.85rem',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <SecIcon size={13} style={{ color: isSelected ? '#ffffff' : meta.color }} />
                    <span>{meta.label} ({count})</span>
                  </button>
                );
              })}
            </div>

            {filteredWelfareSchemes.length > 0 ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                gap: '1.5rem',
                width: '100%'
              }}>
                {filteredWelfareSchemes.map((scheme, idx) => (
                  <div key={scheme.id} className="scheme-card-animated" style={{ animationDelay: `${Math.min(idx * 0.04, 0.35)}s` }}>
                    <SchemeCard
                      scheme={scheme}
                      academicProfile={parsedAcademic}
                      onViewDetails={onViewDetails}
                      isSaved={savedSchemeIds.includes(scheme.id)}
                      onToggleSave={onToggleSave}
                      isCompared={comparedSchemeIds.includes(scheme.id)}
                      onToggleCompare={onToggleCompare}
                      language={language}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px dashed var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.25rem 1.5rem',
                textAlign: 'center'
              }}>
                <Landmark size={32} style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }} />
                <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.35rem 0' }}>
                  No Matching Welfare Schemes Under Current Filter
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: '0 0 1rem 0' }}>
                  Try selecting "All Sectors" or adjusting your eligibility criteria.
                </p>
                <button onClick={() => setSelectedSector('all')} className="btn btn-sm btn-outline">
                  Show All Matched Sectors
                </button>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default MatchedSchemesPage;
