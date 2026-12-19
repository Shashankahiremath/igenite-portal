import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Sparkles, 
  X, 
  ShieldCheck, 
  CheckCircle2, 
  GraduationCap,
  Sprout,
  HeartPulse,
  Briefcase,
  Users,
  UserCheck,
  Globe,
  Zap,
  Layers,
  Bot,
  Mic,
  MicOff,
  History
} from 'lucide-react';
import { t } from '../i18n/translations';
import { getSpeechLocale } from '../utils/userFriendlyHelpers';

// Smooth number counter hook
function useCountUp(end, duration = 1200) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    let animationFrame;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return count;
}

export function HeroBanner({ 
  searchQuery, 
  setSearchQuery, 
  selectedPersona, 
  setSelectedPersona,
  onOpenEligibility,
  onOpenAssistant,
  onOpenCurrencyLanguages,
  onOpenBankFinder: _onOpenBankFinder,
  totalSchemesCount = 72,
  language = 'en'
}) {
  const animatedSchemes = useCountUp(totalSchemesCount, 1000);
  const animatedLanguages = useCountUp(22, 1200);
  const animatedDirect = useCountUp(100, 1400);

  const searchInputRef = useRef(null);
  const recognitionRef = useRef(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState('');
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_recent_searches');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
    } catch {
      return [];
    }
  });

  const recordRecentSearch = (term) => {
    const clean = (term || '').trim();
    if (clean.length < 2) return;
    setRecentSearches((prev) => {
      const updated = [clean, ...prev.filter(item => item.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
      try {
        localStorage.setItem('shrie_recent_searches', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  // Global keyboard shortcut: '/' or 'Ctrl+K' / 'Cmd+K' focuses main search input
  useEffect(() => {
    const handleGlobalKey = (e) => {
      const tag = document.activeElement?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (!isTyping && e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  // Cleanup active voice recognition on unmount
  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {}
    };
  }, []);

  const handleToggleVoiceSearch = () => {
    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {}
      setIsListening(false);
      return;
    }

    const SpeechRecognition = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRecognition) {
      setVoiceNotice('Voice search is not supported in this browser. Try Chrome or Edge.');
      setTimeout(() => setVoiceNotice(''), 4000);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = getSpeechLocale(language);
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognitionRef.current = recognition;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceNotice('');
      };
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript.trim()) {
          setSearchQuery(transcript.trim());
          recordRecentSearch(transcript.trim());
          window.scrollTo({ top: 480, behavior: 'smooth' });
        }
      };
      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setVoiceNotice('Microphone access blocked. Allow mic permission in browser settings.');
        } else if (event.error !== 'aborted') {
          setVoiceNotice('Could not hear clearly. Please try speaking again.');
        }
        setTimeout(() => setVoiceNotice(''), 4000);
      };
      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceNotice('Unable to start voice search right now.');
      setTimeout(() => setVoiceNotice(''), 3500);
    }
  };

  const quickSearchTags = [
    'Post Matric SC/ST',
    'PM-KISAN ₹6,000',
    'Ayushman PM-JAY',
    'Mudra Loan',
    'PM Surya Ghar',
    'Sukanya Samriddhi'
  ];

  const PERSONA_PILLS = [
    { id: 'all', label: 'All Citizens', icon: Layers },
    { id: 'student', label: 'Students', icon: GraduationCap },
    { id: 'farmer', label: 'Farmers', icon: Sprout },
    { id: 'women', label: 'Women & Girls', icon: Users },
    { id: 'youth', label: 'Youth & Jobs', icon: Zap },
    { id: 'health', label: 'Healthcare', icon: HeartPulse },
    { id: 'business', label: 'MSME & Business', icon: Briefcase },
    { id: 'senior', label: 'Senior Citizens', icon: UserCheck }
  ];

  return (
    <section 
      className="hero-banner-section"
      style={{
        background: 'var(--hero-gradient)',
        borderBottom: '1px solid var(--border-color)',
        padding: '2.5rem 1.25rem 2.25rem 1.25rem',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background 0.3s ease',
        width: '100%',
        textAlign: 'left'
      }}
    >
      {/* Dynamic Cosmic Starlight Sky Overlay (Zero circular banding, pure twinkling stars) */}
      <div className="hero-starfield-overlay" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-grid" style={{ alignItems: 'center' }}>
          
          {/* Left Column: Official Heading, Subtitle & National Trust Stats */}
          <div>
            {/* Top Live National Status Badge */}
            <div style={{ marginBottom: '1.25rem' }}>
              <div 
                className="hero-live-badge animate-fade-in-up"
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '0.6rem', 
                  backgroundColor: 'var(--bg-card)', 
                  border: '1px solid var(--border-color)', 
                  color: 'var(--text-main)', 
                  padding: '0.35rem 1.05rem', 
                  borderRadius: '9999px', 
                  fontSize: '0.82rem', 
                  fontWeight: 700,
                  boxShadow: 'var(--shadow-sm)',
                  backdropFilter: 'blur(12px)'
                }}
              >
                <span>{t('dbtSubtitle', language)}</span>
                <span style={{ color: 'var(--primary)', fontWeight: 800 }}>{totalSchemesCount} {t('verifiedSchemes', language)}</span>
              </div>
            </div>

            {/* Main Headline with Animated Gradient Shimmer */}
            <h1 
              className="animate-fade-in-up stagger-1"
              style={{ 
                fontSize: 'clamp(1.75rem, 3.8vw, 3.5rem)', 
                fontWeight: 900, 
                color: 'var(--text-main)', 
                letterSpacing: '-0.03em', 
                lineHeight: 1.18,
                margin: '0 0 1rem 0',
                overflowWrap: 'break-word',
                maxWidth: '100%'
              }}
            >
              {t('heroTitle1', language)} <br />
              <span className="gradient-text-shimmer">{t('heroTitle2', language)}</span>
            </h1>

            {/* Subtitle */}
            <p 
              className="animate-fade-in-up stagger-2"
              style={{ 
                fontSize: '1.05rem', 
                color: 'var(--text-muted)', 
                lineHeight: 1.6, 
                maxWidth: '100%',
                margin: '0 0 1.75rem 0'
              }}
            >
              {t('heroSubtitle', language)}
            </p>

            {/* 4 Animated Live Stat Counters (Expansive Grid) */}
            <div 
              className="animate-fade-in-up stagger-3"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.85rem',
                width: '100%'
              }}
            >
              {/* Stat 1: Verified Schemes */}
              <div 
                className="stat-card-wow card-interactive"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.95rem 1.1rem',
                  textAlign: 'left',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.3rem' }}>
                  <div 
                    className="hero-stat-icon-1"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(59, 130, 246, 0.12)',
                      color: '#3b82f6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <ShieldCheck size={18} />
                  </div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>
                    {animatedSchemes}+
                  </div>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {t('verifiedSchemes', language)}
                </div>
              </div>

              {/* Stat 2: Annual DBT */}
              <div 
                className="stat-card-wow card-interactive"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.95rem 1.1rem',
                  textAlign: 'left',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.3rem' }}>
                  <div 
                    className="hero-stat-icon-2"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(249, 115, 22, 0.12)',
                      color: '#f97316',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Zap size={18} />
                  </div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>
                    ₹4.2L Cr+
                  </div>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {t('directBenefitTransfer', language)}
                </div>
              </div>

              {/* Stat 3: 22 Languages */}
              <div 
                onClick={onOpenCurrencyLanguages}
                className="stat-card-wow card-interactive"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.95rem 1.1rem',
                  textAlign: 'left',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)'
                }}
                title="Click to explore all 22 Indian Currency Note Languages"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.3rem' }}>
                  <div 
                    className="hero-stat-icon-3"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(16, 185, 129, 0.12)',
                      color: '#10b981',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Globe size={18} />
                  </div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>
                    {animatedLanguages}
                  </div>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  <span>{t('officialLanguages', language)}</span>
                </div>
              </div>

              {/* Stat 4: Direct to Bank */}
              <div 
                className="stat-card-wow card-interactive"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.95rem 1.1rem',
                  textAlign: 'left',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.3rem' }}>
                  <div 
                    className="hero-stat-icon-4"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(139, 92, 246, 0.12)',
                      color: '#8b5cf6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <CheckCircle2 size={18} />
                  </div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1 }}>
                    {animatedDirect}%
                  </div>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {t('directToBank', language)}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Unified Hero Discovery Console */}
          <div>
            <div 
              className="hero-discovery-console animate-fade-in-up stagger-2"
            >
              {/* First-time Browser User 3-Step Quick Onboarding */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  fontSize: '0.73rem',
                  color: 'var(--text-muted)',
                  marginBottom: '0.65rem',
                  fontWeight: 600
                }}
              >
                <span style={{ color: 'var(--primary)', fontWeight: 800 }}>Quick Start:</span>
                <span>1. Type marks or pick who you are</span>
                <span aria-hidden="true">→</span>
                <span>2. Check Eligibility</span>
                <span aria-hidden="true">→</span>
                <span>3. Apply free on official .gov.in</span>
              </div>

              {/* 1. Main Search Bar */}
              <div 
                className="search-bar-interactive-wow"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: 'var(--bg-elevated)',
                  border: '2px solid var(--primary)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.45rem 0.55rem 0.45rem 1.15rem',
                  gap: '0.65rem',
                  boxShadow: '0 8px 24px -4px rgba(37, 99, 235, 0.18)',
                  marginBottom: '1rem'
                }}
              >
                <Search size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <input 
                  ref={searchInputRef}
                  type="text"
                  placeholder={t('searchPlaceholder', language)}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      recordRecentSearch(searchQuery);
                      window.scrollTo({ top: 480, behavior: 'smooth' });
                    }
                  }}
                  aria-label="Search schemes and scholarships"
                  style={{
                    flex: 1,
                    border: 'none',
                    outline: 'none',
                    fontSize: '0.96rem',
                    backgroundColor: 'transparent',
                    color: 'var(--text-main)',
                    fontFamily: 'inherit',
                    fontWeight: 500,
                    minWidth: 0
                  }}
                />
                {!searchQuery && (
                  <span
                    className="btn-label-desktop"
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: 'var(--text-muted)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '4px',
                      padding: '0.12rem 0.4rem',
                      flexShrink: 0,
                      opacity: 0.8
                    }}
                    title="Press / or Ctrl+K anytime to focus search"
                  >
                    Ctrl+K
                  </span>
                )}
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: 'var(--text-muted)', 
                      cursor: 'pointer', 
                      padding: '0.35rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    title={t('resetSearch', language)}
                    aria-label="Clear search"
                  >
                    <X size={18} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleToggleVoiceSearch}
                  title={isListening ? 'Stop listening' : 'Search by voice (regional languages supported)'}
                  aria-label={isListening ? 'Stop voice search' : 'Start voice search'}
                  style={{
                    background: isListening ? 'rgba(239, 68, 68, 0.16)' : 'var(--bg-muted)',
                    border: isListening ? '1px solid #ef4444' : '1px solid var(--border-color)',
                    color: isListening ? '#ef4444' : 'var(--text-main)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.45rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {isListening ? <MicOff size={16} className="animate-pulse" /> : <Mic size={16} />}
                </button>
                <button 
                  onClick={() => {
                    if (searchQuery.trim()) {
                      recordRecentSearch(searchQuery);
                      window.scrollTo({ top: 480, behavior: 'smooth' });
                    }
                  }}
                  className="btn btn-primary"
                  style={{ 
                    padding: '0.65rem 1.35rem', 
                    borderRadius: 'calc(var(--radius-lg) - 4px)', 
                    whiteSpace: 'nowrap', 
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <Search size={16} />
                  <span>{t('search', language)}</span>
                </button>
              </div>

              {(isListening || voiceNotice) && (
                <div style={{
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  color: isListening ? '#ef4444' : '#f59e0b',
                  marginTop: '-0.6rem',
                  marginBottom: '0.75rem',
                  paddingLeft: '0.35rem'
                }}>
                  {isListening ? 'Listening... speak scheme name, state, or marks (e.g. "PM Kisan" or "85% B.Tech")' : voiceNotice}
                </div>
              )}

              {/* 2. Symmetrical Dual Action Cards (Flagship Discovery Tools) */}
              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '0.75rem',
                  marginBottom: '1.15rem'
                }}
              >
                {/* Card 1: Smart Eligibility Wizard */}
                <div 
                  onClick={onOpenEligibility}
                  className="hero-action-card-eligibility card-interactive"
                  style={{
                    background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                    color: '#ffffff',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.85rem 1.1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    boxShadow: '0 6px 18px rgba(249, 115, 22, 0.28)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    textAlign: 'left'
                  }}
                  title="Start Interactive 4-Step Eligibility Wizard"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Sparkles size={18} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.9rem', lineHeight: 1.2 }}>
                        {t('checkEligibility', language)}
                      </div>
                      <div style={{ fontSize: '0.7rem', opacity: 0.9, marginTop: '2px' }}>
                        {t('calculatorSubtitle', language)}
                      </div>
                    </div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', padding: '0.22rem 0.5rem', borderRadius: 'var(--radius-full)', fontSize: '0.68rem', fontWeight: 800 }}>
                    {t('startWizard', language)}
                  </div>
                </div>

                {/* Card 2: 24/7 AI Scheme Assistant */}
                <div 
                  onClick={onOpenAssistant}
                  className="hero-action-card-assistant card-interactive"
                  style={{
                    background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
                    color: '#ffffff',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.85rem 1.1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    boxShadow: '0 6px 18px rgba(30, 58, 138, 0.35)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    textAlign: 'left'
                  }}
                  title="Open 24/7 AI Scholarship & Scheme Assistant"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Bot size={18} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.9rem', lineHeight: 1.2 }}>
                        {t('askAiAssistant', language)}
                      </div>
                      <div style={{ fontSize: '0.7rem', opacity: 0.9, marginTop: '2px' }}>
                        {t('aiLanguagesSubtitle', language)}
                      </div>
                    </div>
                  </div>
                  <div className="hero-action-badge-assistant" style={{ padding: '0.22rem 0.5rem', borderRadius: 'var(--radius-full)', fontSize: '0.68rem', fontWeight: 800 }}>
                    {t('liveAiBadge', language)}
                  </div>
                </div>
              </div>

              {/* 3. Beneficiary Audience (Symmetrical Balanced Grid - No Orphans) */}
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  marginBottom: '0.45rem', 
                  fontSize: '0.72rem', 
                  fontWeight: 700, 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.05em', 
                  color: 'var(--text-muted)' 
                }}>
                  <span>{t('filterByAudience', language)}</span>
                  {selectedPersona !== 'all' && (
                    <button
                      onClick={() => setSelectedPersona('all')}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary)',
                        cursor: 'pointer',
                        fontSize: '0.72rem',
                        fontWeight: 700
                      }}
                    >
                      {t('resetToAll', language)}
                    </button>
                  )}
                </div>

                <div className="persona-grid-8">
                  {PERSONA_PILLS.map((persona) => {
                    const Icon = persona.icon;
                    const isActive = selectedPersona === persona.id;
                    const translatedLabel = t('persona_' + persona.id, language) || persona.label;

                    return (
                      <button
                        key={persona.id}
                        onClick={() => setSelectedPersona(persona.id)}
                        className={`persona-tile-card ${isActive ? 'active' : ''}`}
                        title={`Filter schemes for ${translatedLabel}`}
                      >
                        <Icon size={15} style={{ color: isActive ? '#ffffff' : 'var(--primary)', flexShrink: 0 }} />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{translatedLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Trending Searches (Organized Footer with Clean Divider) */}
              <div 
                style={{ 
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '0.85rem',
                  display: 'flex', 
                  alignItems: 'center', 
                  flexWrap: 'wrap', 
                  gap: '0.45rem', 
                  fontSize: '0.8rem'
                }}
              >
                <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>
                  {t('trending', language)}:
                </span>
                {quickSearchTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchQuery(tag);
                      recordRecentSearch(tag);
                    }}
                    style={{
                      backgroundColor: 'var(--chip-bg)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-main)',
                      borderRadius: '9999px',
                      padding: '0.2rem 0.65rem',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      fontWeight: 600,
                      transition: 'all 0.2s ease'
                    }}
                    className="hero-trending-tag card-interactive"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {recentSearches.length > 0 && (
                <div
                  style={{
                    marginTop: '0.6rem',
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.4rem',
                    fontSize: '0.76rem'
                  }}
                >
                  <span style={{ color: 'var(--text-muted)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <History size={12} /> Recent:
                  </span>
                  {recentSearches.map((item) => (
                    <button
                      key={item}
                      onClick={() => setSearchQuery(item)}
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        border: '1px dashed var(--border-color)',
                        color: 'var(--text-main)',
                        borderRadius: '9999px',
                        padding: '0.16rem 0.55rem',
                        fontSize: '0.72rem',
                        cursor: 'pointer',
                        fontWeight: 600
                      }}
                    >
                      {item}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setRecentSearches([]);
                      try {
                        localStorage.removeItem('shrie_recent_searches');
                      } catch {}
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      fontSize: '0.7rem',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      marginLeft: '0.2rem'
                    }}
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
