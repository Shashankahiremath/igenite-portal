import React, { useState } from 'react';
import { 
  Landmark, 
  HelpCircle, 
  Bookmark, 
  Scale, 
  Sun, 
  Zap,
  Globe, 
  CheckCircle2, 
  Menu, 
  X,
  PhoneCall,
  FileCheck2,
  Sparkles,
  BookOpen,
  ChevronDown,
  Wrench,
  GraduationCap,
  RefreshCw
} from 'lucide-react';
import { CURRENCY_LANGUAGES, t } from '../i18n/translations';
import { PAGE_NAV_ITEMS } from '../data/categoryPageConfigs';

export function Navbar({ 
  fontSize, 
  setFontSize, 
  theme, 
  setTheme, 
  language, 
  setLanguage, 
  savedCount, 
  compareCount, 
  matchedCount = 0,
  onOpenSaved, 
  onOpenCompare, 
  onOpenEligibility, 
  onOpenAssistant, 
  onOpenNspHub, 
  onOpenDocTool, 
  onOpenDbtGuide, 
  onOpenHelpline, 
  onOpenCurrencyLanguages, 
  onOpenBankFinder, 
  onOpenClassification, 
  currentPage = 'all', 
  onNavigatePage, 
  categoryCounts = {},
  onTriggerSync,
  isSyncing = false,
  syncStatus,
  totalSchemesCount
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(prev => {
      if (prev === 'galaxy') return 'cyber';
      if (prev === 'cyber') return 'light';
      return 'galaxy';
    });
  };

  const toggleFontSize = () => {
    setFontSize(prev => {
      if (prev === 'normal') return 'lg';
      if (prev === 'lg') return 'sm';
      return 'normal';
    });
  };

  const handleNavClick = (pageId) => {
    if (onNavigatePage) {
      onNavigatePage(pageId);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <a href="#main-content" className="skip-to-content-link">Skip to main content</a>
      <header className="no-print" style={{ position: 'sticky', top: 0, zIndex: 100, backgroundColor: 'var(--bg-card)', borderBottom: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
      {/* Top National Tricolor Stripe with Animation */}
      <div className="tricolor-stripe" />

      {/* Top Accessibility & National Bar */}
      <div style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-color)', fontSize: '0.8rem', padding: '0.35rem 0', width: '100%' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', fontWeight: 600, color: 'var(--text-main)' }}>
              {t('govOfIndia', language)}
            </span>
            <span className="dbt-subtitle-desktop" style={{ color: 'var(--text-muted)' }}>
              {t('dbtSubtitle', language)}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            {/* Live Auto-Update & Online Sync Indicator */}
            {onTriggerSync && (
              <button
                onClick={onTriggerSync}
                className="btn btn-sm btn-outline"
                style={{
                  padding: '0.2rem 0.65rem',
                  fontSize: '0.74rem',
                  gap: '0.35rem',
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'rgba(34, 197, 94, 0.45)',
                  color: 'var(--india-green)',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
                title={`Daily Internet Sync active. Automatically updates daily from scholarships.gov.in, myscheme.gov.in, and dbtbharat.gov.in. Last sync: ${syncStatus || 'today'}. Click to update now.`}
                aria-label="Synchronize live schemes with national portals daily"
              >
                <span className="live-radar-dot" style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#22c55e', display: 'inline-block' }} />
                <span>
                  {isSyncing ? (
                    'Updating...'
                  ) : (
                    <>
                      <span className="sync-text-full">Daily Sync ({totalSchemesCount || categoryCounts.all || 85}): {syncStatus || 'Updated'}</span>
                      <span className="sync-text-mobile">Sync: {syncStatus || 'OK'}</span>
                    </>
                  )}
                </span>
                <RefreshCw size={11} className={isSyncing ? 'animate-spin' : ''} />
              </button>
            )}

            {/* Unified Single Font Size Toggle Button (Cycles: A -> A+ -> A-) */}
            <button
              onClick={toggleFontSize}
              className="btn btn-sm btn-outline"
              style={{
                padding: '0.2rem 0.6rem',
                fontSize: '0.76rem',
                gap: '0.3rem',
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-main)',
                fontWeight: 800
              }}
              title={
                fontSize === 'normal'
                  ? 'Font Size: Normal (A) — Click to switch to Large (A+)'
                  : fontSize === 'lg'
                  ? 'Font Size: Large (A+) — Click to switch to Small (A-)'
                  : 'Font Size: Small (A-) — Click to switch to Normal (A)'
              }
              aria-label={
                fontSize === 'normal'
                  ? 'Font Size: Normal (A). Click to increase text size (A+).'
                  : fontSize === 'lg'
                  ? 'Font Size: Large (A+). Click to switch to Small (A-).'
                  : 'Font Size: Small (A-). Click to return to Normal (A).'
              }
            >
              <span style={{ color: 'var(--primary)', fontWeight: 900 }}>
                {fontSize === 'sm' ? 'A-' : fontSize === 'lg' ? 'A+' : 'A'}
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {t('fontSize', language)}
              </span>
            </button>

            {/* Theme Toggle Button (1: Galaxy / 2: Cyber / 3: Light) */}
            <button 
              type="button"
              onClick={toggleTheme} 
              className="btn btn-sm btn-outline"
              aria-label={
                theme === 'galaxy'
                  ? 'Theme: Galaxy. Click to switch to Cyber theme.'
                  : theme === 'cyber'
                  ? 'Theme: Cyber. Click to switch to Light theme.'
                  : 'Theme: Light. Click to switch to Galaxy theme.'
              }
              style={{ 
                padding: '0.2rem 0.65rem', 
                fontSize: '0.76rem', 
                gap: '0.35rem',
                borderColor: theme === 'galaxy' ? '#a855f7' : theme === 'cyber' ? '#00f2fe' : '#f59e0b',
                color: theme === 'galaxy' ? '#c084fc' : theme === 'cyber' ? '#00f2fe' : '#d97706',
                boxShadow: theme === 'galaxy' ? '0 0 12px rgba(168, 85, 247, 0.45)' : theme === 'cyber' ? '0 0 10px rgba(0, 242, 254, 0.35)' : undefined
              }}
              title={
                theme === 'galaxy' 
                  ? "Galaxy Cosmic Theme Active (Click to switch to Cyber Theme)" 
                  : theme === 'cyber' 
                  ? "Cyber Theme Active (Click to switch to Light Theme)" 
                  : "Light Theme Active (Click to switch to Galaxy Cosmic Theme)"
              }
            >
              {theme === 'galaxy' ? (
                <>
                  <Sparkles size={13} style={{ color: '#c084fc' }} />
                  <span style={{ fontWeight: 800 }}>Galaxy</span>
                </>
              ) : theme === 'cyber' ? (
                <>
                  <Zap size={13} style={{ color: '#00f2fe' }} />
                  <span style={{ fontWeight: 800 }}>Cyber</span>
                </>
              ) : (
                <>
                  <Sun size={13} style={{ color: '#f59e0b' }} />
                  <span style={{ fontWeight: 700 }}>{t('themeLight', language)}</span>
                </>
              )}
            </button>

            {/* Unified Single 22-Language Selector (Merges separate currency & language buttons) */}
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.3rem', 
                color: 'var(--text-main)', 
                backgroundColor: 'var(--bg-card)', 
                padding: '0.18rem 0.55rem', 
                borderRadius: 'var(--radius-sm)', 
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <Globe size={13} style={{ color: '#f97316', flexShrink: 0 }} />
              <select 
                value={language} 
                onChange={(e) => {
                  if (e.target.value === '__open_modal__') {
                    onOpenCurrencyLanguages();
                  } else {
                    setLanguage(e.target.value);
                  }
                }}
                style={{ 
                  background: 'transparent', 
                  border: 'none', 
                  fontSize: '0.78rem', 
                  color: 'var(--text-main)', 
                  fontWeight: 600, 
                  cursor: 'pointer', 
                  outline: 'none', 
                  maxWidth: '175px' 
                }}
                title="Select from all 22 Official Indian Currency Languages or open Banknote Panel"
                aria-label="Language Selector"
              >
                <optgroup label="22 Official Constitutional Languages">
                  {CURRENCY_LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code} style={{ background: 'var(--bg-card)', color: 'var(--text-main)' }}>
                      {lang.nativeName} ({lang.name})
                    </option>
                  ))}
                </optgroup>
                <option value="__open_modal__" style={{ background: 'var(--bg-card)', color: '#f97316', fontWeight: 800 }}>
                  {t('currencyLanguagesBadge', language)} (RBI Note Panel)...
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Brand and Actions Bar */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1.25rem' }}>
        {/* Brand Logo & Emblem */}
        <div 
          role="button"
          tabIndex={0}
          onClick={() => handleNavClick('all')} 
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleNavClick('all');
            }
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', cursor: 'pointer' }}
          title="Return to Home / All Schemes Overview"
          aria-label="IGENITE Home — Return to All Schemes Overview"
        >
          {/* Ashoka Wheel Emblem Badge */}
          <div style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 3px 12px rgba(30, 58, 138, 0.4)',
            border: '2px solid #ff9933',
            transition: 'transform 0.2s ease'
          }}
          className="card-interactive"
          >
            <Landmark size={24} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.55rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ashoka-navy)' }}>
                IGENITE<span style={{ color: '#f97316' }}>.</span>
              </span>
              <span className="badge badge-green" style={{ fontSize: '0.68rem', padding: '0.15rem 0.45rem' }}>
                <CheckCircle2 size={10} /> {t('officialBadge', language)}
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500, lineHeight: 1.1 }}>
              {t('portalTagline', language)}
            </div>
          </div>
        </div>

        {/* Global Action Tools (Citizen Tools, Compare, Saved) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          {/* Consolidated Citizen Tools Dropdown Menu */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setToolsMenuOpen((prev) => !prev)}
              onKeyDown={(e) => { if (e.key === 'Escape') setToolsMenuOpen(false); }}
              aria-haspopup="true"
              aria-expanded={toolsMenuOpen}
              className="btn btn-sm btn-outline"
              style={{
                fontWeight: 700,
                gap: '0.35rem',
                borderColor: toolsMenuOpen ? 'var(--primary)' : 'var(--border-color)',
                backgroundColor: toolsMenuOpen ? 'var(--primary-light)' : 'var(--bg-card)',
                color: 'var(--text-main)'
              }}
              title="Open Citizen Readiness & Verification Tools"
            >
              <Wrench size={14} style={{ color: 'var(--primary)' }} />
              <span className="btn-label-desktop">Citizen Tools</span>
              <ChevronDown size={13} style={{ transform: toolsMenuOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
            </button>

            {toolsMenuOpen && (
              <>
                <div
                  onClick={() => setToolsMenuOpen(false)}
                  style={{ position: 'fixed', inset: 0, zIndex: 110 }}
                />
                <div
                  className="animate-fade-in-up"
                  onKeyDown={(e) => { if (e.key === 'Escape') setToolsMenuOpen(false); }}
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 0.5rem)',
                    right: 0,
                    width: '265px',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-xl)',
                    padding: '0.5rem',
                    zIndex: 120,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem'
                  }}
                >
                  <div style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', padding: '0.3rem 0.6rem' }}>
                    Readiness & Portals
                  </div>
                  <button
                    onClick={() => { onOpenDocTool(); setToolsMenuOpen(false); }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: 'none', background: 'transparent', color: 'var(--text-main)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left', width: '100%' }}
                    className="card-interactive"
                  >
                    <FileCheck2 size={15} style={{ color: '#10b981', flexShrink: 0 }} />
                    <span>{t('docReadiness', language)}</span>
                  </button>
                  <button
                    onClick={() => { onOpenDbtGuide(); setToolsMenuOpen(false); }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: 'none', background: 'transparent', color: 'var(--text-main)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left', width: '100%' }}
                    className="card-interactive"
                  >
                    <HelpCircle size={15} style={{ color: '#f97316', flexShrink: 0 }} />
                    <span>{t('dbtGuide', language)}</span>
                  </button>
                  {onOpenNspHub && (
                    <button
                      onClick={() => { onOpenNspHub(); setToolsMenuOpen(false); }}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: 'none', background: 'transparent', color: 'var(--text-main)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left', width: '100%' }}
                      className="card-interactive"
                    >
                      <GraduationCap size={15} style={{ color: '#3b82f6', flexShrink: 0 }} />
                      <span>NSP 2.0 & OTR Guide</span>
                    </button>
                  )}
                  {onOpenBankFinder && (
                    <button
                      onClick={() => { onOpenBankFinder(); setToolsMenuOpen(false); }}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: 'none', background: 'transparent', color: 'var(--text-main)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left', width: '100%' }}
                      className="card-interactive"
                    >
                      <Landmark size={15} style={{ color: '#0d9488', flexShrink: 0 }} />
                      <span>Bank & CSC Centre Location</span>
                    </button>
                  )}
                  <button
                    onClick={() => { onOpenClassification(); setToolsMenuOpen(false); }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: 'none', background: 'transparent', color: 'var(--text-main)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left', width: '100%' }}
                    className="card-interactive"
                  >
                    <BookOpen size={15} style={{ color: '#8b5cf6', flexShrink: 0 }} />
                    <span>Minority & Quota Taxonomy</span>
                  </button>
                  <button
                    onClick={() => { onOpenCurrencyLanguages(); setToolsMenuOpen(false); }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: 'none', background: 'transparent', color: 'var(--text-main)', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left', width: '100%' }}
                    className="card-interactive"
                  >
                    <Globe size={15} style={{ color: '#eab308', flexShrink: 0 }} />
                    <span>22 RBI Currency Languages</span>
                  </button>
                  <button
                    onClick={() => { onOpenHelpline(); setToolsMenuOpen(false); }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: 'none', background: 'transparent', color: '#ef4444', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', textAlign: 'left', width: '100%' }}
                    className="card-interactive"
                  >
                    <PhoneCall size={15} style={{ color: '#ef4444', flexShrink: 0 }} />
                    <span>24x7 National Helplines</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Compare Schemes Button */}
          <button 
            onClick={onOpenCompare}
            className="btn btn-sm btn-outline"
            style={{ position: 'relative' }}
            title="Compare Selected Schemes"
          >
            <Scale size={16} />
            <span className="btn-label-desktop">{t('compare', language)}</span>
            {compareCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -5,
                right: -5,
                backgroundColor: '#f97316',
                color: '#fff',
                borderRadius: '50%',
                fontSize: '0.7rem',
                fontWeight: 700,
                width: 18,
                height: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 6px rgba(249, 115, 22, 0.6)'
              }}>
                {compareCount}
              </span>
            )}
          </button>

          {/* Bookmarks / Saved Button */}
          <button 
            onClick={onOpenSaved}
            className="btn btn-sm btn-outline"
            style={{ position: 'relative' }}
            title="View Saved Schemes & Application Planner"
          >
            <Bookmark size={16} />
            <span className="btn-label-desktop">{t('mySaved', language)}</span>
            {savedCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -5,
                right: -5,
                backgroundColor: '#15803d',
                color: '#fff',
                borderRadius: '50%',
                fontSize: '0.7rem',
                fontWeight: 700,
                width: 18,
                height: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 6px rgba(21, 128, 61, 0.6)'
              }}>
                {savedCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button 
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn btn-sm btn-outline mobile-hamburger-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Dedicated Pages Sub-Navigation Bar */}
      <div 
        className="pages-subnav-bar"
        style={{
          backgroundColor: 'var(--bg-muted)',
          borderTop: '1px solid var(--border-color)',
          borderBottom: '1px solid var(--border-color)',
          padding: '0.35rem 0',
          overflowX: 'auto',
          whiteSpace: 'nowrap'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {(matchedCount > 0 || currentPage === 'matched') && (
            <button
              onClick={() => handleNavClick('matched')}
              className={`page-nav-pill ${currentPage === 'matched' ? 'active' : ''}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.825rem',
                fontWeight: 800,
                backgroundColor: currentPage === 'matched' ? 'var(--primary)' : 'var(--primary-light)',
                color: currentPage === 'matched' ? '#ffffff' : 'var(--primary)',
                border: currentPage === 'matched' ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                flexShrink: 0
              }}
              title="Open Your Eligible Schemes & Scholarships Page"
            >
              <Sparkles size={14} style={{ color: currentPage === 'matched' ? 'inherit' : 'var(--primary)' }} />
              <span>Eligible Matches</span>
              {matchedCount > 0 && (
                <span style={{
                  fontSize: '0.7rem',
                  padding: '0.1rem 0.45rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: currentPage === 'matched' ? 'rgba(255, 255, 255, 0.25)' : 'var(--primary)',
                  color: theme === 'cyber' && currentPage !== 'matched' ? '#030712' : '#ffffff',
                  fontWeight: 800,
                  marginLeft: '0.15rem'
                }}>
                  {matchedCount}
                </span>
              )}
            </button>
          )}
          {PAGE_NAV_ITEMS.map((item) => {
            const ItemIcon = item.icon;
            const isActive = currentPage === item.id;
            const count = categoryCounts[item.badgeKey];

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`page-nav-pill ${isActive ? 'active' : ''}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.4rem 0.8rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.825rem',
                  fontWeight: isActive ? 800 : 600,
                  backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--text-main)',
                  border: isActive ? '1px solid var(--primary)' : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  flexShrink: 0
                }}
              >
                <ItemIcon size={14} style={{ color: isActive ? '#ffffff' : 'var(--text-muted)' }} />
                <span>{item.label}</span>
                {typeof count === 'number' && (
                  <span style={{
                    fontSize: '0.7rem',
                    padding: '0.1rem 0.4rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.25)' : 'var(--bg-card)',
                    color: isActive ? '#ffffff' : 'var(--text-muted)',
                    fontWeight: 700,
                    marginLeft: '0.2rem'
                  }}>
                    {count}
                  </span>
                )}
                {item.id === 'banks' && (
                  <span 
                    className="pulse-indicator" 
                    style={{ width: 6, height: 6, backgroundColor: isActive ? '#ffffff' : '#10b981', flexShrink: 0 }} 
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div style={{ backgroundColor: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '75vh', overflowY: 'auto' }} className="animate-fade-in-up">
          <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
            Dedicated Sector Pages:
          </div>

          {PAGE_NAV_ITEMS.map((item) => {
            const ItemIcon = item.icon;
            const isActive = currentPage === item.id;
            const count = categoryCounts[item.badgeKey];

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="btn btn-outline"
                style={{
                  justifyContent: 'space-between',
                  backgroundColor: isActive ? 'var(--primary)' : undefined,
                  color: isActive ? '#ffffff' : undefined,
                  borderColor: isActive ? 'var(--primary)' : undefined,
                  fontWeight: isActive ? 700 : 500
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ItemIcon size={16} />
                  <span>{item.label}</span>
                </span>
                {typeof count === 'number' && (
                  <span style={{ fontSize: '0.75rem', opacity: 0.85 }}>({count})</span>
                )}
              </button>
            );
          })}

          <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '0.4rem 0' }} />

          <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)' }}>
            Citizen Tools:
          </div>

          <button 
            onClick={() => { onOpenEligibility(); setMobileMenuOpen(false); }} 
            className="btn btn-saffron" style={{ justifyContent: 'flex-start' }}
          >
            {t('checkEligibility', language)}
          </button>
          <button 
            onClick={() => { if (onOpenAssistant) onOpenAssistant(); setMobileMenuOpen(false); }} 
            className="btn btn-outline" style={{ justifyContent: 'flex-start', color: '#f97316', fontWeight: 700 }}
          >
            {language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಹಾಯಕ (Chatbot)' : language === 'hi' ? 'छात्रवृत्ति सहायक (Chatbot)' : 'AI Scheme Assistant (Chatbot)'}
          </button>
          <button 
            onClick={() => { onOpenDocTool(); setMobileMenuOpen(false); }} 
            className="btn btn-outline" style={{ justifyContent: 'flex-start' }}
          >
            {t('docReadiness', language)}
          </button>
          <button 
            onClick={() => { onOpenDbtGuide(); setMobileMenuOpen(false); }} 
            className="btn btn-outline" style={{ justifyContent: 'flex-start' }}
          >
            {t('dbtGuide', language)}
          </button>
          {onOpenNspHub && (
            <button 
              onClick={() => { onOpenNspHub(); setMobileMenuOpen(false); }} 
              className="btn btn-outline" style={{ justifyContent: 'flex-start', color: '#1e3a8a' }}
            >
              NSP Scholarship Portal
            </button>
          )}
          {onOpenBankFinder && (
            <button 
              onClick={() => { onOpenBankFinder(); setMobileMenuOpen(false); }} 
              className="btn btn-outline" style={{ justifyContent: 'flex-start', color: '#0d9488' }}
            >
              Bank Loan & Branch Finder
            </button>
          )}
          <button 
            onClick={() => { onOpenClassification(); setMobileMenuOpen(false); }} 
            className="btn btn-outline" style={{ justifyContent: 'flex-start', color: '#60a5fa' }}
          >
            Government Taxonomy & Minority Guide
          </button>
          <button 
            onClick={() => { onOpenCurrencyLanguages(); setMobileMenuOpen(false); }} 
            className="btn btn-outline" style={{ justifyContent: 'flex-start', color: '#f97316' }}
          >
            {t('currencyLanguagesBadge', language)} (22)
          </button>
          <button 
            onClick={() => { onOpenHelpline(); setMobileMenuOpen(false); }} 
            className="btn btn-outline" style={{ justifyContent: 'flex-start', color: '#ef4444' }}
          >
            {t('helplines', language)}
          </button>
        </div>
      )}
    </header>
    </>
  );
}
