import React, { useState, useMemo } from 'react';
import { SchemeCard } from '../SchemeCard';
import { getDeadlineInfo, sortSchemes } from '../../utils/deadlineUtils';
import { CATEGORY_PAGE_CONFIGS } from '../../data/categoryPageConfigs';
import { matchesSchemeQuery, matchesCategoryQuickFilter } from '../../utils/qualificationSearch';
import { t } from '../../i18n/translations';
import { 
  Sparkles, 
  Search, 
  X, 
  Clock, 
  Infinity as InfinityIcon, 
  Lock, 
  ArrowLeft, 
  ExternalLink, 
  CheckCircle2, 
  ChevronRight,
  GraduationCap
} from 'lucide-react';

export function CategoryDedicatedPage({
  categoryId,
  allSchemes,
  searchQuery = '',
  setSearchQuery,
  onNavigatePage,
  onViewDetails,
  onToggleSave,
  savedSchemeIds = [],
  onToggleCompare,
  comparedSchemeIds = [],
  language = 'en',
  parsedAcademic = {},
  onOpenBankFinder,
  onOpenNspHub,
  onOpenClassification,
  onOpenDbtGuide,
  onOpenHelpline,
  theme = 'galaxy'
}) {
  const isGalaxy = theme === 'galaxy';
  const config = CATEGORY_PAGE_CONFIGS[categoryId] || CATEGORY_PAGE_CONFIGS.scholarships;
  const CategoryIcon = config.icon || Sparkles;

  const isSchemeSaved = (id) => Array.isArray(savedSchemeIds) && savedSchemeIds.includes(id);
  const isSchemeCompared = (id) => Array.isArray(comparedSchemeIds) && comparedSchemeIds.includes(id);

  // Local state for this dedicated page (synchronized with top-level search)
  const [localSearch, setLocalSearch] = useState(() => searchQuery || '');
  const [selectedQuickFilter, setSelectedQuickFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all'); // all, active, urgent, continuous, expired
  const [levelFilter, setLevelFilter] = useState('all'); // all, central, state
  const [sortBy, setSortBy] = useState('popular');

  // Synchronize with external searchQuery changes during render
  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
  if (searchQuery !== prevSearchQuery) {
    setPrevSearchQuery(searchQuery);
    if (searchQuery !== undefined) {
      setLocalSearch(searchQuery);
    }
  }

  const handleSearchChange = (val) => {
    setLocalSearch(val);
    if (setSearchQuery) {
      setSearchQuery(val);
    }
  };

  const handleClearSearch = () => {
    setLocalSearch('');
    if (setSearchQuery) {
      setSearchQuery('');
    }
  };

  // Filter schemes strictly for this category
  const categorySchemes = useMemo(() => {
    return allSchemes.filter(s => s.category === categoryId);
  }, [allSchemes, categoryId]);

  // Pre-calculate jurisdiction counts for this sector
  const categoryLevelCounts = useMemo(() => {
    let central = 0;
    let state = 0;
    categorySchemes.forEach(s => {
      const isCentral = s.level && (
        s.level.toLowerCase().includes('central') || 
        s.level.toLowerCase().includes('national')
      );
      const isState = s.level && s.level.toLowerCase().includes('state');
      if (isCentral) central++;
      if (isState) state++;
    });
    return { all: categorySchemes.length, central, state };
  }, [categorySchemes]);

  // Apply search, filters & sort for current category
  const { activeSchemes, expiredSchemes, statusCounts } = useMemo(() => {
    const matches = categorySchemes.filter(scheme => {
      // 1. Text Search
      if (localSearch.trim()) {
        const textMatch = matchesSchemeQuery(scheme, localSearch);
        if (!textMatch) return false;
      }

      // 2. Level filter (Central vs State)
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

      // 3. Quick Tag Filter
      if (selectedQuickFilter !== 'All') {
        if (!matchesCategoryQuickFilter(scheme, selectedQuickFilter)) return false;
      }

      return true;
    });

    // Compute status counts
    let activeTotal = 0;
    let urgentTotal = 0;
    let continuousTotal = 0;
    let expiredTotal = 0;

    for (const s of matches) {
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
      all: matches.length,
      active: activeTotal,
      urgent: urgentTotal,
      continuous: continuousTotal,
      expired: expiredTotal
    };

    // Apply status filter
    const statusFiltered = matches.filter(s => {
      if (statusFilter === 'all') return true;
      const info = getDeadlineInfo(s);
      if (statusFilter === 'active') return !info.isExpired;
      if (statusFilter === 'urgent') return !info.isExpired && info.statusType === 'closing_soon';
      if (statusFilter === 'continuous') return !info.isExpired && info.statusType === 'continuous';
      if (statusFilter === 'expired') return info.isExpired;
      return true;
    });

    // Universal Sort (Active first, expired at bottom, search relevance prioritized)
    const sorted = sortSchemes(statusFiltered, sortBy, false, localSearch);

    const activeList = [];
    const expiredList = [];
    for (const s of sorted) {
      const info = getDeadlineInfo(s);
      if (info.isExpired) {
        expiredList.push(s);
      } else {
        activeList.push(s);
      }
    }

    return {
      activeSchemes: activeList,
      expiredSchemes: expiredList,
      statusCounts: counts
    };
  }, [categorySchemes, localSearch, levelFilter, selectedQuickFilter, statusFilter, sortBy]);

  // Compute matches across OTHER sectors to provide instant cross-category answers
  const otherCategoryMatches = useMemo(() => {
    if (!localSearch || !localSearch.trim()) return [];
    const rawMatches = allSchemes.filter(s => s.category !== categoryId && matchesSchemeQuery(s, localSearch));
    return sortSchemes(rawMatches, 'popular', false, localSearch);
  }, [allSchemes, categoryId, localSearch]);

  // Group other sector matches by category for quick navigation pills
  const otherCategoryGroups = useMemo(() => {
    if (!otherCategoryMatches || otherCategoryMatches.length === 0) return [];
    const map = {};
    for (const s of otherCategoryMatches) {
      if (!map[s.category]) {
        const catCfg = CATEGORY_PAGE_CONFIGS[s.category];
        map[s.category] = {
          id: s.category,
          title: catCfg?.title || s.category,
          hindiTitle: catCfg?.hindiTitle,
          kannadaTitle: catCfg?.kannadaTitle,
          icon: catCfg?.icon || Sparkles,
          themeColor: catCfg?.themeColor || '#3b82f6',
          schemes: []
        };
      }
      map[s.category].schemes.push(s);
    }
    return Object.values(map);
  }, [otherCategoryMatches]);

  const handleActionClick = (actionId) => {
    if (actionId === 'nsp' && onOpenNspHub) onOpenNspHub();
    else if (actionId === 'taxonomy' && onOpenClassification) onOpenClassification();
    else if (actionId === 'banks' && onOpenBankFinder) onOpenBankFinder();
    else if (actionId === 'dbt' && onOpenDbtGuide) onOpenDbtGuide();
    else if (actionId === 'helpline' && onOpenHelpline) onOpenHelpline();
  };

  return (
    <div className="category-dedicated-page animate-fade-in-up" style={{ minHeight: '80vh', paddingBottom: '3.5rem' }}>
      
      {/* 1. Breadcrumbs & Quick Back Header */}
      <div style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-color)', padding: '0.65rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
            <button 
              onClick={() => onNavigatePage('all')}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: 0 }}
            >
              <ArrowLeft size={14} />
              <span>All Schemes Portal</span>
            </button>
            <span style={{ color: 'var(--text-muted)' }}>/</span>
            <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{config.title}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="badge badge-blue" style={{ fontSize: '0.74rem' }}>
              {categorySchemes.length} Verified National & State Schemes
            </span>
          </div>
        </div>
      </div>

      {/* 2. Page Hero Banner with Theme Colors & National Emblem Accent */}
      <section 
        className="category-page-hero"
        style={{ 
          background: config.gradient,
          color: '#ffffff',
          padding: '2.5rem 0',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ maxWidth: '780px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <span style={{
                  backgroundColor: isGalaxy ? 'rgba(168, 85, 247, 0.22)' : 'rgba(255, 255, 255, 0.18)',
                  backdropFilter: 'blur(8px)',
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  border: isGalaxy ? '1px solid rgba(192, 132, 252, 0.5)' : '1px solid rgba(255,255,255,0.3)',
                  color: isGalaxy ? '#e9d5ff' : '#ffffff',
                  boxShadow: isGalaxy ? '0 0 12px rgba(168, 85, 247, 0.35)' : undefined
                }}>
                  <CategoryIcon size={14} style={isGalaxy ? { color: '#c084fc' } : undefined} />
                  <span>Dedicated Sector Page</span>
                </span>

                <span style={{
                  background: isGalaxy ? 'linear-gradient(135deg, #ec4899 0%, #a855f7 100%)' : undefined,
                  backgroundColor: isGalaxy ? undefined : 'rgba(249, 115, 22, 0.85)',
                  border: isGalaxy ? '1px solid rgba(244, 114, 182, 0.5)' : 'none',
                  color: '#ffffff',
                  padding: '0.25rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.74rem',
                  fontWeight: isGalaxy ? 800 : 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  boxShadow: isGalaxy ? '0 0 14px rgba(236, 72, 153, 0.35)' : undefined
                }}>
                  <CheckCircle2 size={12} />
                  <span>Direct Govt Disbursal (DBT)</span>
                </span>
              </div>

              <h1 style={{ fontSize: '2.1rem', fontWeight: 900, margin: '0 0 0.4rem 0', letterSpacing: '-0.02em', lineHeight: 1.15, color: isGalaxy ? '#fdf4ff' : undefined }}>
                {language === 'hi' && config.hindiTitle 
                  ? config.hindiTitle 
                  : (language === 'kn' && config.kannadaTitle ? config.kannadaTitle : config.title)}
              </h1>

              {((language === 'hi' && config.hindiTitle) || (language === 'kn' && config.kannadaTitle)) && (
                <div style={{ fontSize: '1.05rem', opacity: 0.92, fontWeight: 600, marginBottom: '0.85rem', color: isGalaxy ? '#f472b6' : '#ffedd5' }}>
                  {config.title}
                </div>
              )}

              <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.55, opacity: 0.92, color: isGalaxy ? '#cbd5e1' : undefined, maxWidth: '720px' }}>
                {config.tagline}
              </p>
            </div>

            {/* Quick Actions Shortcuts */}
            {config.relatedActions && config.relatedActions.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', alignSelf: 'center' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 800, opacity: isGalaxy ? 0.95 : 0.85, color: isGalaxy ? '#d8b4fe' : undefined }}>
                  Sector Fast Track:
                </span>
                {config.relatedActions.map((act) => {
                  const ActIcon = act.icon || ExternalLink;
                  return (
                    <button
                      key={act.id}
                      onClick={() => handleActionClick(act.id)}
                      className={`btn btn-sm ${isGalaxy ? 'card-interactive' : ''}`}
                      style={{
                        backgroundColor: isGalaxy ? 'rgba(18, 16, 48, 0.82)' : 'rgba(255, 255, 255, 0.18)',
                        backdropFilter: 'blur(8px)',
                        color: isGalaxy ? '#fdf4ff' : '#ffffff',
                        border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.45)' : '1px solid rgba(255, 255, 255, 0.35)',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        padding: '0.45rem 0.95rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        boxShadow: isGalaxy ? '0 4px 16px rgba(168, 85, 247, 0.25)' : '0 2px 8px rgba(0,0,0,0.15)',
                        textAlign: 'left'
                      }}
                    >
                      <ActIcon size={14} style={isGalaxy ? { color: '#c084fc' } : undefined} />
                      <span>{act.label}</span>
                      <ChevronRight size={13} style={{ marginLeft: 'auto', opacity: 0.8, color: isGalaxy ? '#c084fc' : undefined }} />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 4 Key Domain Metrics */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
            marginTop: '2rem'
          }}>
            {config.metrics.map((m, idx) => (
              <div 
                key={idx}
                style={{
                  backgroundColor: isGalaxy ? 'rgba(12, 11, 36, 0.72)' : 'rgba(0, 0, 0, 0.22)',
                  backdropFilter: 'blur(10px)',
                  border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.38)' : '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem 1.15rem',
                  boxShadow: isGalaxy ? '0 8px 24px rgba(0, 0, 0, 0.45), 0 0 16px rgba(168, 85, 247, 0.18)' : undefined
                }}
              >
                <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.04em', opacity: isGalaxy ? 0.95 : 0.85, fontWeight: 700, marginBottom: '0.25rem', color: isGalaxy ? '#c084fc' : undefined }}>
                  {m.label}
                </div>
                <div style={{ fontSize: '1.45rem', fontWeight: 900, letterSpacing: '-0.01em', marginBottom: '0.2rem', color: isGalaxy ? '#fdf4ff' : undefined }}>
                  {m.value}
                </div>
                <div style={{ fontSize: '0.78rem', opacity: isGalaxy ? 0.9 : 0.85, color: isGalaxy ? '#cbd5e1' : undefined }}>
                  {m.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Main Page Content */}
      <main id="main-content" className="container" style={{ marginTop: '2rem' }}>
        
        {/* Scholarships NSP 7 Types Spotlight */}
        {categoryId === 'scholarships' && (
          <div style={{
            backgroundColor: 'rgba(59, 130, 246, 0.08)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem 1.5rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(59, 130, 246, 0.15)',
                color: '#3b82f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <GraduationCap size={22} />
              </div>
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                  7 Main Types of Scholarships on NSP
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  1. Pre-Matric, 2. Post-Matric, 3. Merit-based, 4. Means/income-based, 5. Minority, 6. Central Sector, 7. Special-category
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenNspHub && onOpenNspHub()}
              className="btn btn-sm btn-primary"
              style={{ fontWeight: 700 }}
            >
              <span>Open NSP Guide & 8-Step Process</span>
              <ChevronRight size={14} />
            </button>
          </div>
        )}

        {/* Search & Quick Category Filters */}
        <div 
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem 1.5rem',
            marginBottom: '1.5rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
            {/* Jurisdiction & Sort Label (Search bar removed per user specification) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 600 }}>
              <CategoryIcon size={16} style={{ color: config.themeColor || 'var(--primary)' }} />
              <span>
                {language === 'hi' ? 'योजनाएं फ़िल्टर व क्रमबद्ध करें:' : language === 'kn' ? 'ಯೋಜನೆಗಳನ್ನು ವಿಂಗಡಿಸಿ ಮತ್ತು ಫಿಲ್ಟರ್ ಮಾಡಿ:' : 'Filter & Sort Schemes:'}
              </span>
            </div>

            {/* Level and Sort Filters */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                style={{
                  padding: '0.5rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-main)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="all">{t('allJurisdictions', language)} ({categoryLevelCounts.all})</option>
                <option value="central">{t('centralGovtOnly', language)} ({categoryLevelCounts.central})</option>
                <option value="state">{t('stateGovtOnly', language)} ({categoryLevelCounts.state})</option>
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
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="popular">{t('sortPopular', language)}</option>
                <option value="deadline">{t('closingSoon', language)}</option>
                <option value="benefit_high">{t('sortBenefit', language)}</option>
              </select>

              {(localSearch || levelFilter !== 'all' || selectedQuickFilter !== 'All' || statusFilter !== 'all') && (
                <button
                  onClick={() => {
                    handleClearSearch();
                    setLevelFilter('all');
                    setSelectedQuickFilter('All');
                    setStatusFilter('all');
                  }}
                  className="btn btn-sm btn-outline"
                  style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.4)', padding: '0.5rem 0.8rem' }}
                >
                  <X size={13} />
                  <span>{t('resetSearch', language)}</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Tag Pills */}
          {config.quickFilters && config.quickFilters.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginRight: '0.25rem' }}>
                {t('quickFilter', language)}
              </span>
              {config.quickFilters.map((qf) => {
                const isActive = selectedQuickFilter === qf;
                return (
                  <button
                    key={qf}
                    onClick={() => setSelectedQuickFilter(qf)}
                    style={{
                      background: isActive ? config.themeColor : 'var(--bg-muted)',
                      color: isActive ? '#ffffff' : 'var(--text-main)',
                      border: `1px solid ${isActive ? config.themeColor : 'var(--border-color)'}`,
                      borderRadius: 'var(--radius-full)',
                      padding: '0.25rem 0.75rem',
                      fontSize: '0.78rem',
                      fontWeight: isActive ? 700 : 500,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {qf}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Application Status Navigation Bar */}
        <div 
          style={{ 
            marginBottom: '1.5rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            flexWrap: 'wrap', 
            gap: '0.75rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '0.65rem 1rem',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginRight: '0.25rem' }}>
              {t('cycleStatus', language)}
            </span>

            <button
              onClick={() => setStatusFilter('all')}
              className={`status-pill-btn ${statusFilter === 'all' ? 'active' : ''}`}
            >
              <Sparkles size={13} />
              <span>{t('allInSector', language)} ({statusCounts.all})</span>
            </button>

            <button
              onClick={() => setStatusFilter('active')}
              className={`status-pill-btn ${statusFilter === 'active' ? 'active' : ''}`}
              style={statusFilter !== 'active' ? { color: '#22c55e', borderColor: 'rgba(34, 197, 94, 0.4)' } : {}}
            >
              <span className="pulse-indicator" style={{ width: 6, height: 6 }} />
              <span>{t('statusActive', language)} ({statusCounts.active})</span>
            </button>

            <button
              onClick={() => setStatusFilter('urgent')}
              className={`status-pill-btn ${statusFilter === 'urgent' ? 'active' : ''}`}
              style={statusFilter !== 'urgent' ? { color: '#ea580c', borderColor: 'rgba(234, 88, 12, 0.4)' } : {}}
            >
              <Clock size={13} />
              <span>{t('closingSoon', language)} ({statusCounts.urgent})</span>
            </button>

            <button
              onClick={() => setStatusFilter('continuous')}
              className={`status-pill-btn ${statusFilter === 'continuous' ? 'active' : ''}`}
              style={statusFilter !== 'continuous' ? { color: '#60a5fa', borderColor: 'rgba(59, 130, 246, 0.4)' } : {}}
            >
              <InfinityIcon size={13} />
              <span>{t('continuousOpen', language)} ({statusCounts.continuous})</span>
            </button>

            {statusCounts.expired > 0 && (
              <button
                onClick={() => setStatusFilter('expired')}
                className={`status-pill-btn ${statusFilter === 'expired' ? 'active' : ''}`}
                style={statusFilter !== 'expired' ? { color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.4)' } : {}}
              >
                <Lock size={13} />
                <span>{t('statusExpired', language)} ({statusCounts.expired})</span>
              </button>
            )}
          </div>

          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            {t('showingCount', language)} <strong>{activeSchemes.length}</strong> {t('schemesCountLabel', language)}
          </div>
        </div>

        {/* Cross-Sector Insight Banner when current category also has matching schemes */}
        {localSearch.trim() && activeSchemes.length > 0 && otherCategoryMatches.length > 0 && (
          <div 
            className="cross-sector-alert animate-fade-in-up"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderLeft: `4px solid ${config.themeColor}`,
              borderRadius: 'var(--radius-lg)',
              padding: '0.85rem 1.25rem',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem' }}>
              <Sparkles size={16} style={{ color: config.themeColor, flexShrink: 0 }} />
              <span>
                <strong>{activeSchemes.length}</strong> {t('schemesCountLabel', language)} in {config.title} &bull; {t('alsoFoundInOtherSectors', language, { count: otherCategoryMatches.length })}:
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              {otherCategoryGroups.map(grp => {
                const GrpIcon = grp.icon || Sparkles;
                const grpLabel = language === 'hi' && grp.hindiTitle ? grp.hindiTitle.split(' ')[0] : (language === 'kn' && grp.kannadaTitle ? grp.kannadaTitle.split(' ')[0] : grp.title.split('&')[0].trim());
                return (
                  <button
                    key={grp.id}
                    onClick={() => {
                      if (setSearchQuery) setSearchQuery(localSearch);
                      onNavigatePage(grp.id);
                    }}
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      border: `1px solid ${grp.themeColor}`,
                      color: 'var(--text-main)',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.25rem 0.65rem',
                      cursor: 'pointer'
                    }}
                    title={`Switch to ${grp.title}`}
                  >
                    <GrpIcon size={12} style={{ color: grp.themeColor }} />
                    <span>{grpLabel} ({grp.schemes.length})</span>
                    <ChevronRight size={11} />
                  </button>
                );
              })}
              <button
                onClick={() => {
                  if (setSearchQuery) setSearchQuery(localSearch);
                  onNavigatePage('all');
                }}
                className="btn btn-sm btn-outline"
                style={{ fontSize: '0.74rem', padding: '0.25rem 0.6rem' }}
              >
                <span>{t('viewAllInPortal', language)}</span>
                <ChevronRight size={11} />
              </button>
            </div>
          </div>
        )}

        {/* Active Schemes Showcase */}
        {activeSchemes.length > 0 && statusFilter !== 'expired' ? (
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
              gap: '1.75rem',
              width: '100%'
            }}>
              {activeSchemes.map((scheme, idx) => (
                <div 
                  key={scheme.id}
                  className="scheme-card-animated"
                  style={{ animationDelay: `${Math.min(idx * 0.04, 0.4)}s` }}
                >
                  <SchemeCard 
                    scheme={scheme}
                    academicProfile={parsedAcademic}
                    onViewDetails={onViewDetails}
                    isSaved={isSchemeSaved(scheme.id)}
                    onToggleSave={onToggleSave}
                    isCompared={isSchemeCompared(scheme.id)}
                    onToggleCompare={onToggleCompare}
                    language={language}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : statusFilter !== 'expired' && otherCategoryMatches.length > 0 ? (
          /* Smart Cross-Sector Results Panel: Answers provided even if current sector has 0 */
          <div 
            className="cross-sector-smart-results animate-fade-in-up"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              marginBottom: '2.5rem',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'rgba(59, 130, 246, 0.12)',
                color: '#3b82f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Search size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    {t('crossSectorMatchesFound', language, { count: otherCategoryMatches.length })} "{localSearch}"
                  </h3>
                  <span className="badge badge-blue" style={{ fontSize: '0.74rem' }}>
                    Cross-Sector Intelligence
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {t('crossSectorSubtitle', language)}
                </p>
              </div>
            </div>

            {/* Quick Sector Switch Pills */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap',
              margin: '0.75rem 0 1.5rem 0',
              padding: '0.75rem 1rem',
              backgroundColor: 'var(--bg-muted)',
              borderRadius: 'var(--radius-md)'
            }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                {t('switchSector', language)}:
              </span>
              {otherCategoryGroups.map(grp => {
                const GrpIcon = grp.icon || Sparkles;
                return (
                  <button
                    key={grp.id}
                    onClick={() => {
                      if (setSearchQuery) setSearchQuery(localSearch);
                      onNavigatePage(grp.id);
                    }}
                    className="btn btn-sm"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: `1px solid ${grp.themeColor}`,
                      color: 'var(--text-main)',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.35rem 0.8rem',
                      cursor: 'pointer'
                    }}
                  >
                    <GrpIcon size={14} style={{ color: grp.themeColor }} />
                    <span>{language === 'hi' && grp.hindiTitle ? grp.hindiTitle : (language === 'kn' && grp.kannadaTitle ? grp.kannadaTitle : grp.title)} ({grp.schemes.length})</span>
                    <ChevronRight size={13} />
                  </button>
                );
              })}
              <button
                onClick={() => {
                  if (setSearchQuery) setSearchQuery(localSearch);
                  onNavigatePage('all');
                }}
                className="btn btn-sm btn-primary"
                style={{ fontSize: '0.82rem', padding: '0.35rem 0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <span>{t('viewAllInPortal', language)} ({otherCategoryMatches.length})</span>
                <ExternalLink size={13} />
              </button>
            </div>

            {/* Render Matching Schemes directly below */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
              gap: '1.75rem',
              width: '100%'
            }}>
              {otherCategoryMatches.map((scheme) => {
                const catConfig = CATEGORY_PAGE_CONFIGS[scheme.category];
                return (
                  <div key={scheme.id} style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{
                      marginBottom: '0.45rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.78rem',
                      fontWeight: 700
                    }}>
                      <span style={{
                        backgroundColor: catConfig?.themeColor ? `${catConfig.themeColor}1a` : 'rgba(59, 130, 246, 0.15)',
                        color: catConfig?.themeColor || 'var(--primary)',
                        padding: '0.2rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        border: `1px solid ${catConfig?.themeColor || 'var(--primary)'}`
                      }}>
                        {catConfig?.title || scheme.category}
                      </span>
                      <button
                        onClick={() => {
                          if (setSearchQuery) setSearchQuery(localSearch);
                          onNavigatePage(scheme.category);
                        }}
                        style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: 0, fontWeight: 700, fontSize: '0.76rem' }}
                      >
                        <span>{t('goToSector', language)}</span>
                        <ChevronRight size={13} />
                      </button>
                    </div>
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
                );
              })}
            </div>
          </div>
        ) : statusFilter !== 'expired' && (
          <div style={{
            textAlign: 'center',
            padding: '3rem 1.5rem',
            backgroundColor: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            marginBottom: '2rem'
          }}>
            <CategoryIcon size={44} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              {t('noSchemesFound', language)}
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '480px', margin: '0 auto 1.25rem auto' }}>
              {t('noSchemesDesc', language)}
            </p>

            {/* Helpful Suggested Search Pills */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {t('suggestedSearches', language)}:
              </span>
              {[
                { label: 'PM-KISAN', q: 'PM-KISAN' },
                { label: 'Ayushman Health', q: 'Ayushman' },
                { label: 'Post Matric Scholarship', q: 'Post Matric' },
                { label: 'Mudra Loan', q: 'Mudra' },
                { label: 'PM Surya Ghar', q: 'Surya Ghar' },
                { label: 'Sukanya Samriddhi', q: 'Sukanya' }
              ].map(item => (
                <button
                  key={item.label}
                  onClick={() => handleSearchChange(item.q)}
                  className="btn btn-sm"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.78rem',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-full)'
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                handleClearSearch();
                setSelectedQuickFilter('All');
                setLevelFilter('all');
                setStatusFilter('all');
              }}
              className="btn btn-primary"
            >
              {t('resetAllFilters', language)}
            </button>
          </div>
        )}

        {/* Expired Schemes Section for this Page */}
        {expiredSchemes.length > 0 && statusFilter !== 'active' && (
          <section 
            id="category-expired-section"
            style={{
              marginTop: activeSchemes.length > 0 && statusFilter !== 'expired' ? '3rem' : '1rem',
              borderTop: activeSchemes.length > 0 && statusFilter !== 'expired' ? '2px dashed var(--border-color)' : 'none',
              paddingTop: activeSchemes.length > 0 && statusFilter !== 'expired' ? '2.5rem' : '0',
              width: '100%'
            }}
          >
            <div style={{
              backgroundColor: 'var(--bg-muted)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem 1.5rem',
              marginBottom: '1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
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
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                    Expired Schemes in {config.title} ({expiredSchemes.length})
                  </h3>
                </div>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Kept for official records, document preparation, and historical eligibility verification.
                </p>
              </div>

              {activeSchemes.length > 0 && (
                <button
                  onClick={() => window.scrollTo({ top: 380, behavior: 'smooth' })}
                  className="btn btn-sm btn-outline"
                  style={{ fontSize: '0.8rem' }}
                >
                  <span>Back to Active Schemes ↑</span>
                </button>
              )}
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
              gap: '1.75rem',
              width: '100%'
            }}>
              {expiredSchemes.map((scheme, idx) => (
                <div 
                  key={scheme.id}
                  className="scheme-card-animated"
                  style={{ animationDelay: `${Math.min(idx * 0.05, 0.35)}s` }}
                >
                  <SchemeCard 
                    scheme={scheme}
                    academicProfile={parsedAcademic}
                    onViewDetails={onViewDetails}
                    isSaved={isSchemeSaved(scheme.id)}
                    onToggleSave={onToggleSave}
                    isCompared={isSchemeCompared(scheme.id)}
                    onToggleCompare={onToggleCompare}
                    language={language}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

      </main>

    </div>
  );
}
