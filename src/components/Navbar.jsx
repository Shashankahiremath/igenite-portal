import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Landmark, 
  HelpCircle, 
  Bookmark, 
  Scale, 
  Sun, 
  Moon,
  Monitor,
  Globe, 
  Check,
  Search,
  CheckCircle2, 
  Menu, 
  X,
  PhoneCall,
  FileCheck2,
  SlidersHorizontal,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Wrench,
  GraduationCap,
  RefreshCw
} from 'lucide-react';
import { CURRENCY_LANGUAGES, t } from '../i18n/translations';
import { PAGE_NAV_ITEMS } from '../data/categoryPageConfigs';
import { CIVIC_EASE, CIVIC_SPRING } from '../utils/motionConstants';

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
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [langSearch, setLangSearch] = useState('');
  const activeLang = CURRENCY_LANGUAGES.find((l) => l.code === language) || CURRENCY_LANGUAGES[0];
  const filteredLanguages = CURRENCY_LANGUAGES.filter((l) => {
    const q = langSearch.trim().toLowerCase();
    if (!q) return true;
    return l.name.toLowerCase().includes(q) || l.nativeName.toLowerCase().includes(q) || l.code.toLowerCase().includes(q);
  });
  const subnavRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateSubnavScroll = () => {
    const el = subnavRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateSubnavScroll();
    window.addEventListener('resize', updateSubnavScroll);
    return () => window.removeEventListener('resize', updateSubnavScroll);
  }, []);

  const scrollSubnav = (direction) => {
    const el = subnavRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 260, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme(prev => {
      if (prev === 'light') return 'galaxy';
      if (prev === 'galaxy') return 'cyber';
      return 'light';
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

      {/* Top Accessibility & National Bar (clear vertical gap beneath tricolor stripe) */}
      <div style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-color)', width: '100%', marginTop: '0.2rem' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 44,
            gap: '0.75rem',
            flexWrap: 'wrap',
            paddingTop: '0.45rem',
            paddingBottom: '0.45rem'
          }}
        >
          <span className="dbt-subtitle-desktop" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.01em' }}>
            {t('dbtSubtitle', language)}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', marginLeft: 'auto' }}>
            {/* Daily Portal Sync */}
            {onTriggerSync && (
              <button
                type="button"
                onClick={onTriggerSync}
                className="header-util-btn"
                title={`Daily sync active. Last sync: ${syncStatus || 'today'}. Click to update now.`}
                aria-label="Synchronize live schemes with national portals daily"
              >
                <span
                  aria-hidden="true"
                  style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--india-green)', flexShrink: 0 }}
                />
                <span>
                  {isSyncing ? (
                    'Updating...'
                  ) : (
                    <>
                      <span className="sync-text-full" style={{ fontVariantNumeric: 'tabular-nums' }}>
                        Sync ({totalSchemesCount || categoryCounts.all || 88}) · {syncStatus || 'Updated'}
                      </span>
                      <span className="sync-text-mobile">{syncStatus || 'OK'}</span>
                    </>
                  )}
                </span>
                <RefreshCw size={12} strokeWidth={1.75} className={isSyncing ? 'animate-spin' : ''} aria-hidden="true" />
              </button>
            )}

            {/* Font Size Picker: Small (A−) / Normal (A) / Big (A+) */}
            <div
              className="header-font-group"
              role="group"
              aria-label="Text size"
            >
              {[
                { id: 'sm', label: 'A−', title: 'Small text size' },
                { id: 'normal', label: 'A', title: 'Normal text size' },
                { id: 'lg', label: 'A+', title: 'Large text size' }
              ].map((opt) => {
                const isSelected = fontSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFontSize(opt.id)}
                    className={`header-font-opt ${isSelected ? 'active' : ''}`}
                    aria-pressed={isSelected}
                    title={opt.title}
                    aria-label={opt.title}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeFontSizePill"
                        transition={CIVIC_SPRING}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 'calc(var(--radius-sm) - 2px)',
                          backgroundColor: 'var(--primary)',
                          zIndex: 0
                        }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Theme Toggle (Light / Obsidian / Carbon — fixed width prevents shift) */}
            <button
              type="button"
              onClick={toggleTheme}
              className="header-util-btn"
              style={{ width: 96, justifyContent: 'center' }}
              aria-label={
                theme === 'galaxy'
                  ? 'Theme: Obsidian. Click to switch to Carbon.'
                  : theme === 'cyber'
                  ? 'Theme: Carbon. Click to switch to Light.'
                  : 'Theme: Light. Click to switch to Obsidian.'
              }
              title={
                theme === 'galaxy'
                  ? 'Obsidian Black Theme (Click for Carbon)'
                  : theme === 'cyber'
                  ? 'Carbon Black Theme (Click for Light)'
                  : 'Light Theme (Click for Obsidian Black)'
              }
            >
              {theme === 'galaxy' ? (
                <>
                  <Moon size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Obsidian</span>
                </>
              ) : theme === 'cyber' ? (
                <>
                  <Monitor size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Carbon</span>
                </>
              ) : (
                <>
                  <Sun size={13} strokeWidth={1.75} style={{ color: 'var(--saffron)' }} aria-hidden="true" />
                  <span>{t('themeLight', language)}</span>
                </>
              )}
            </button>

            {/* Custom 22-Language Dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => {
                  setLangMenuOpen((prev) => !prev);
                  setLangSearch('');
                }}
                onKeyDown={(e) => { if (e.key === 'Escape') setLangMenuOpen(false); }}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label="Language selector"
                className="header-util-btn"
                style={{ minWidth: 118, justifyContent: 'space-between', padding: '0 0.6rem', gap: '0.4rem' }}
                title="Select from all 22 Official Indian Languages"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', minWidth: 0 }}>
                  <Globe size={13} strokeWidth={1.75} style={{ color: 'var(--saffron)', flexShrink: 0 }} aria-hidden="true" />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 82 }}>
                    {activeLang?.nativeName || 'English'}
                  </span>
                </span>
                <ChevronDown
                  size={12}
                  strokeWidth={1.75}
                  style={{
                    flexShrink: 0,
                    opacity: 0.7,
                    transform: langMenuOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.16s ease'
                  }}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <>
                    <motion.div
                      key="lang-backdrop"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.12 }}
                      onClick={() => setLangMenuOpen(false)}
                      style={{ position: 'fixed', inset: 0, zIndex: 150 }}
                    />
                    <motion.div
                      key="lang-menu"
                      role="listbox"
                      aria-label="22 Official Languages"
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: CIVIC_EASE }}
                      className="lang-dropdown-menu"
                      onKeyDown={(e) => { if (e.key === 'Escape') setLangMenuOpen(false); }}
                    >
                      <div style={{ padding: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', padding: '0.35rem 0.55rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-color)' }}>
                          <Search size={13} style={{ color: 'var(--text-light)', flexShrink: 0 }} aria-hidden="true" />
                          <input
                            type="text"
                            value={langSearch}
                            onChange={(e) => setLangSearch(e.target.value)}
                            placeholder="Search language..."
                            aria-label="Search languages"
                            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', color: 'var(--text-main)', fontSize: '0.78rem', minWidth: 0 }}
                          />
                        </div>
                      </div>
                      <div className="lang-dropdown-list">
                        {filteredLanguages.map((lang) => {
                          const isSelected = language === lang.code;
                          return (
                            <button
                              key={lang.code}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              className={`lang-dropdown-item ${isSelected ? 'active' : ''}`}
                              onClick={() => {
                                setLanguage(lang.code);
                                setLangMenuOpen(false);
                              }}
                            >
                              <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
                                <span>{lang.nativeName}</span>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-light)', fontWeight: 400 }}>{lang.name}</span>
                              </span>
                              {isSelected && <Check size={14} strokeWidth={2.2} style={{ color: 'var(--primary)', flexShrink: 0 }} aria-hidden="true" />}
                            </button>
                          );
                        })}
                        {filteredLanguages.length === 0 && (
                          <div style={{ padding: '0.75rem', fontSize: '0.78rem', color: 'var(--text-light)', textAlign: 'center' }}>
                            No matching languages
                          </div>
                        )}
                      </div>
                      <div style={{ padding: '0.4rem', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-muted)' }}>
                        <button
                          type="button"
                          onClick={() => {
                            setLangMenuOpen(false);
                            onOpenCurrencyLanguages();
                          }}
                          className="lang-dropdown-item"
                          style={{ fontWeight: 600, fontSize: '0.76rem', color: 'var(--saffron)', justifyContent: 'center' }}
                        >
                          {t('currencyLanguagesBadge', language)}
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Main Brand and Actions Bar (generous vertical clearance) */}
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: 68,
          paddingTop: '0.7rem',
          paddingBottom: '0.7rem',
          gap: '1rem'
        }}
      >
        {/* Brand Logo & Emblem */}
        <button
          type="button"
          onClick={() => handleNavClick('all')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            padding: 0,
            textAlign: 'left'
          }}
          title="Return to Home / All Schemes Overview"
          aria-label="IGENITE Home — Return to All Schemes Overview"
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--brand-mark-bg)',
              color: 'var(--brand-mark-fg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Landmark size={18} strokeWidth={1.8} aria-hidden="true" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', lineHeight: 1 }}>
              <span style={{ fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text-main)' }}>
                IGENITE<span style={{ color: 'var(--saffron)' }}>.</span>
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  fontSize: '0.67rem',
                  fontWeight: 600,
                  padding: '0.16rem 0.48rem',
                  borderRadius: 'var(--radius-full)',
                  color: 'var(--india-green)',
                  backgroundColor: 'var(--india-green-light)',
                  border: '1px solid rgba(34, 197, 94, 0.25)',
                  lineHeight: 1
                }}
              >
                <CheckCircle2 size={10} strokeWidth={2} aria-hidden="true" />
                <span>{t('officialBadge', language)}</span>
              </span>
            </div>
            <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)', fontWeight: 400, lineHeight: 1.2 }}>
              {t('portalTagline', language)}
            </span>
          </div>
        </button>

        {/* Global Action Tools (Uniform Height & Icon Alignment) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setToolsMenuOpen((prev) => !prev)}
              onKeyDown={(e) => { if (e.key === 'Escape') setToolsMenuOpen(false); }}
              aria-haspopup="true"
              aria-expanded={toolsMenuOpen}
              className="header-action-btn"
              style={{
                borderColor: toolsMenuOpen ? 'var(--border-hover)' : 'var(--border-color)',
                backgroundColor: toolsMenuOpen ? 'var(--bg-muted)' : 'var(--bg-card)'
              }}
              title="Open Citizen Readiness & Verification Tools"
            >
              <Wrench size={15} strokeWidth={1.75} aria-hidden="true" />
              <span className="btn-label-desktop">Citizen Tools</span>
              <ChevronDown
                size={13}
                strokeWidth={1.75}
                style={{ transform: toolsMenuOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.18s ease', opacity: 0.7 }}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
            {toolsMenuOpen && (
              <>
                <motion.div
                  key="tools-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  onClick={() => setToolsMenuOpen(false)}
                  style={{ position: 'fixed', inset: 0, zIndex: 110 }}
                />
                <motion.div
                  key="tools-menu"
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: CIVIC_EASE }}
                  onKeyDown={(e) => { if (e.key === 'Escape') setToolsMenuOpen(false); }}
                  className="dropdown-menu-panel"
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 0.45rem)',
                    right: 0,
                    width: '268px',
                    zIndex: 120,
                    transformOrigin: 'top right'
                  }}
                >
                  <div style={{ fontSize: '0.67rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-light)', padding: '0.35rem 0.7rem 0.25rem' }}>
                    Readiness &amp; Portals
                  </div>
                  <button
                    type="button"
                    onClick={() => { onOpenDocTool(); setToolsMenuOpen(false); }}
                    className="dropdown-menu-item"
                  >
                    <FileCheck2 size={15} style={{ color: '#10b981' }} aria-hidden="true" />
                    <span>{t('docReadiness', language)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { onOpenDbtGuide(); setToolsMenuOpen(false); }}
                    className="dropdown-menu-item"
                  >
                    <HelpCircle size={15} style={{ color: '#f97316' }} aria-hidden="true" />
                    <span>{t('dbtGuide', language)}</span>
                  </button>
                  {onOpenNspHub && (
                    <button
                      type="button"
                      onClick={() => { onOpenNspHub(); setToolsMenuOpen(false); }}
                      className="dropdown-menu-item"
                    >
                      <GraduationCap size={15} style={{ color: '#3b82f6' }} aria-hidden="true" />
                      <span>NSP 2.0 &amp; OTR Guide</span>
                    </button>
                  )}
                  {onOpenBankFinder && (
                    <button
                      type="button"
                      onClick={() => { onOpenBankFinder(); setToolsMenuOpen(false); }}
                      className="dropdown-menu-item"
                    >
                      <Landmark size={15} style={{ color: '#0d9488' }} aria-hidden="true" />
                      <span>Bank &amp; CSC Centre Location</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => { onOpenClassification(); setToolsMenuOpen(false); }}
                    className="dropdown-menu-item"
                  >
                    <BookOpen size={15} style={{ color: '#8b5cf6' }} aria-hidden="true" />
                    <span>Minority &amp; Quota Taxonomy</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { onOpenCurrencyLanguages(); setToolsMenuOpen(false); }}
                    className="dropdown-menu-item"
                  >
                    <Globe size={15} style={{ color: '#eab308' }} aria-hidden="true" />
                    <span>22 RBI Currency Languages</span>
                  </button>
                  <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '0.25rem 0.35rem' }} />
                  <button
                    type="button"
                    onClick={() => { onOpenHelpline(); setToolsMenuOpen(false); }}
                    className="dropdown-menu-item"
                    style={{ color: 'var(--semantic-danger-fg)', fontWeight: 600 }}
                  >
                    <PhoneCall size={15} style={{ color: 'var(--semantic-danger-fg)' }} aria-hidden="true" />
                    <span>24x7 National Helplines</span>
                  </button>
                </motion.div>
              </>
            )}
            </AnimatePresence>
          </div>

          {/* Compare Schemes Button */}
          <button
            type="button"
            onClick={onOpenCompare}
            className="header-action-btn"
            title="Compare Selected Schemes"
          >
            <Scale size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="btn-label-desktop">{t('compare', language)}</span>
            {compareCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -5,
                right: -5,
                backgroundColor: 'var(--saffron)',
                color: '#fff',
                borderRadius: '50%',
                fontSize: '0.68rem',
                fontWeight: 700,
                width: 18,
                height: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {compareCount}
              </span>
            )}
          </button>

          {/* Bookmarks / Saved Button */}
          <button
            type="button"
            onClick={onOpenSaved}
            className="header-action-btn"
            title="View Saved Schemes & Application Planner"
          >
            <Bookmark size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="btn-label-desktop">{t('mySaved', language)}</span>
            {savedCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -5,
                right: -5,
                backgroundColor: 'var(--india-green)',
                color: '#fff',
                borderRadius: '50%',
                fontSize: '0.68rem',
                fontWeight: 700,
                width: 18,
                height: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {savedCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="header-action-btn mobile-hamburger-btn"
            style={{ width: 36, padding: 0 }}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Dedicated Pages Sub-Navigation Bar with Scroll Controls */}
      <div
        className="pages-subnav-bar"
        style={{
          backgroundColor: 'var(--bg-muted)',
          borderTop: '1px solid var(--border-color)',
          borderBottom: '1px solid var(--border-color)',
          padding: '0.42rem 0'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scrollSubnav(-1)}
              className="subnav-scroll-btn"
              aria-label="Scroll navigation tabs left"
            >
              <ChevronLeft size={14} strokeWidth={2} aria-hidden="true" />
            </button>
          )}
          <div
            ref={subnavRef}
            onScroll={updateSubnavScroll}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              overflowX: 'auto',
              scrollbarWidth: 'none',
              flex: 1,
              minWidth: 0,
              whiteSpace: 'nowrap'
            }}
          >
          {(matchedCount > 0 || currentPage === 'matched') && (
            <button
              onClick={() => handleNavClick('matched')}
              className={`page-nav-pill ${currentPage === 'matched' ? 'active' : ''}`}
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.42rem',
                height: 36,
                padding: '0 0.88rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.88rem',
                fontWeight: currentPage === 'matched' ? 700 : 600,
                backgroundColor: currentPage === 'matched' ? 'transparent' : 'var(--primary-light)',
                color: currentPage === 'matched' ? 'var(--on-primary)' : 'var(--primary)',
                border: '1px solid transparent',
                cursor: 'pointer',
                transition: 'color 0.15s ease',
                flexShrink: 0
              }}
              title="Open Your Eligible Schemes & Scholarships Page"
            >
              {currentPage === 'matched' && (
                <motion.span
                  layoutId="activeSubnavPill"
                  transition={CIVIC_SPRING}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--primary)',
                    zIndex: 0
                  }}
                />
              )}
              <SlidersHorizontal size={15} style={{ position: 'relative', zIndex: 1, color: currentPage === 'matched' ? 'inherit' : 'var(--primary)' }} aria-hidden="true" />
              <span style={{ position: 'relative', zIndex: 1 }}>Eligible Matches</span>
              {matchedCount > 0 && (
                <span style={{
                  position: 'relative',
                  zIndex: 1,
                  fontSize: '0.7rem',
                  padding: '0.1rem 0.45rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: currentPage === 'matched' ? 'rgba(255, 255, 255, 0.22)' : 'var(--primary)',
                  color: '#ffffff',
                  fontWeight: 700,
                  marginLeft: '0.1rem',
                  fontVariantNumeric: 'tabular-nums'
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
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.42rem',
                  height: 36,
                  padding: '0 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 600 : 500,
                  backgroundColor: 'transparent',
                  color: isActive ? 'var(--on-primary)' : 'var(--text-muted)',
                  border: '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'color 0.15s ease',
                  flexShrink: 0,
                  lineHeight: 1
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSubnavPill"
                    transition={CIVIC_SPRING}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--primary)',
                      zIndex: 0
                    }}
                  />
                )}
                <ItemIcon size={15} strokeWidth={1.75} style={{ position: 'relative', zIndex: 1, flexShrink: 0 }} aria-hidden="true" />
                <span style={{ position: 'relative', zIndex: 1 }}>
                  {item.id === 'nsp'
                    ? t('nspHub', language)
                    : item.id === 'religions'
                    ? item.label
                    : t('cat_' + item.id, language)}
                </span>
                {typeof count === 'number' && (
                  <span style={{
                    position: 'relative',
                    zIndex: 1,
                    fontSize: '0.68rem',
                    padding: '0.1rem 0.36rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: isActive ? 'rgba(128, 128, 128, 0.2)' : 'var(--bg-card)',
                    color: isActive ? 'var(--on-primary)' : 'var(--text-light)',
                    fontWeight: 600,
                    marginLeft: '0.1rem',
                    fontVariantNumeric: 'tabular-nums'
                  }}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
          </div>
          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollSubnav(1)}
              className="subnav-scroll-btn"
              aria-label="Scroll navigation tabs right"
            >
              <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
      {mobileMenuOpen && (
        <motion.div
          key="mobile-drawer"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22, ease: CIVIC_EASE }}
          style={{ backgroundColor: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', overflow: 'hidden' }}
        >
        <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '75vh', overflowY: 'auto' }}>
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
                  color: isActive ? 'var(--on-primary)' : undefined,
                  borderColor: isActive ? 'var(--primary)' : undefined,
                  fontWeight: isActive ? 700 : 500
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ItemIcon size={16} />
                  <span>
                    {item.id === 'nsp'
                      ? t('nspHub', language)
                      : item.id === 'religions'
                      ? item.label
                      : t('cat_' + item.id, language)}
                  </span>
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
            className="btn btn-outline" style={{ justifyContent: 'flex-start', color: 'var(--saffron)', fontWeight: 600 }}
          >
            {t('askAiAssistant', language)}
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
              type="button"
              onClick={() => { onOpenNspHub(); setMobileMenuOpen(false); }} 
              className="btn btn-outline" style={{ justifyContent: 'flex-start', color: 'var(--semantic-info-fg)' }}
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
        </motion.div>
      )}
      </AnimatePresence>
    </header>
    </>
  );
}
