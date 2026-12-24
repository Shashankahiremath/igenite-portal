import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  X,
  ArrowRight,
  GraduationCap,
  Sprout,
  HeartPulse,
  Briefcase,
  Users,
  UserCheck,
  Zap,
  Layers,
  MessageSquare,
  Mic,
  MicOff,
  History,
  BadgeCheck,
  Coins,
  Languages,
  ShieldCheck
} from 'lucide-react';
import { t } from '../i18n/translations';
import { getSpeechLocale } from '../utils/userFriendlyHelpers';
import { Odometer } from './MotionPrimitives';
import { CIVIC_EASE, CIVIC_SPRING, TAP_SPRING } from '../utils/motionConstants';

const QUICK_SEARCH_TAGS = [
  'Post Matric SC/ST',
  'PM-KISAN',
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

export function HeroBanner({
  searchQuery,
  setSearchQuery,
  selectedPersona,
  setSelectedPersona,
  onOpenEligibility,
  onOpenAssistant,
  onOpenCurrencyLanguages,
  onOpenBankFinder: _onOpenBankFinder,
  totalSchemesCount = 88,
  language = 'en'
}) {
  const searchInputRef = useRef(null);
  const recognitionRef = useRef(null);
  const debounceTimerRef = useRef(null);
  const [localInput, setLocalInput] = useState(searchQuery || '');
  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
  if (searchQuery !== prevSearchQuery) {
    setPrevSearchQuery(searchQuery);
    setLocalInput(searchQuery || '');
  }
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  const handleInputChange = (val) => {
    setLocalInput(val);
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    if (!val.trim()) {
      setSearchQuery('');
      return;
    }
    debounceTimerRef.current = setTimeout(() => {
      setSearchQuery(val);
    }, 140);
  };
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
      const updated = [clean, ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
      try {
        localStorage.setItem('shrie_recent_searches', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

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
          setLocalInput(transcript.trim());
          setSearchQuery(transcript.trim());
          recordRecentSearch(transcript.trim());
          window.scrollTo({ top: 520, behavior: 'smooth' });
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
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceNotice('Unable to start voice search right now.');
      setTimeout(() => setVoiceNotice(''), 3500);
    }
  };

  const handleSubmitSearch = (e) => {
    e.preventDefault();
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    setSearchQuery(localInput);
    if (localInput.trim()) {
      recordRecentSearch(localInput);
      window.scrollTo({ top: 520, behavior: 'smooth' });
    }
  };

  return (
    <section
      className="hero-banner-section"
      style={{
        borderBottom: '1px solid var(--border-color)',
        padding: '3.25rem 0 2.25rem',
        width: '100%'
      }}
    >
      <div className="container" style={{ textAlign: 'center' }}>
        {/* Restrained Static Civic Tricolor Accent */}
        <div className="hero-civic-mark" aria-hidden="true">
          <span style={{ backgroundColor: '#ea580c' }} />
          <span style={{ backgroundColor: 'var(--border-hover)' }} />
          <span style={{ backgroundColor: '#15803d' }} />
        </div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.05, ease: CIVIC_EASE }}
          style={{
            fontSize: 'clamp(2.1rem, 4.4vw, 3.35rem)',
            fontWeight: 800,
            color: 'var(--text-main)',
            letterSpacing: '-0.035em',
            lineHeight: 1.08,
            maxWidth: '19ch',
            margin: '0 auto 1.1rem'
          }}
        >
          {language === 'hi'
            ? 'भारत की सरकारी योजनाएं और छात्रवृत्तियां खोजें'
            : language === 'kn'
            ? 'ಭಾರತ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಹುಡುಕಿ'
            : 'Find Indian government schemes and scholarships'}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.1, ease: CIVIC_EASE }}
          style={{
            fontSize: 'clamp(1rem, 1.3vw, 1.12rem)',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            maxWidth: '58ch',
            margin: '0 auto 2rem'
          }}
        >
          Check your eligibility in minutes and apply directly on verified .gov.in portals.
          Covers Central &amp; State DBT programs, NSP scholarships, healthcare, farming, and MSME loans.
        </motion.p>

        {/* Single Wide Search Bar */}
        <motion.form
          role="search"
          onSubmit={handleSubmitSearch}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.15, ease: CIVIC_EASE }}
          className="hero-search-shell"
        >
          <Search size={19} style={{ color: 'var(--text-light)', flexShrink: 0 }} aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="search"
            value={localInput}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Search schemes, states, or marks (e.g. PM-KISAN)"
            aria-label="Search schemes and scholarships"
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              boxShadow: 'none',
              background: 'transparent',
              color: 'var(--text-main)',
              fontSize: '0.98rem',
              fontFamily: 'inherit',
              fontWeight: 400,
              minWidth: 0,
              padding: '0.55rem 0',
              transition: 'color 0.15s ease'
            }}
          />
          {localInput && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.14 }}
              onClick={() => {
                if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
                setLocalInput('');
                setSearchQuery('');
                searchInputRef.current?.focus();
              }}
              aria-label="Clear search"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '0.35rem',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <X size={17} />
            </motion.button>
          )}
          <button
            type="button"
            onClick={handleToggleVoiceSearch}
            title={isListening ? 'Stop voice search' : 'Search by voice'}
            aria-label={isListening ? 'Stop voice search' : 'Start voice search'}
            style={{
              background: isListening ? 'rgba(239, 68, 68, 0.12)' : 'transparent',
              border: '1px solid transparent',
              color: isListening ? '#dc2626' : 'var(--text-muted)',
              borderRadius: 'var(--radius-sm)',
              width: 38,
              height: 38,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            {isListening ? <MicOff size={17} /> : <Mic size={17} />}
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            style={{
              padding: '0.68rem 1.35rem',
              borderRadius: 'calc(var(--radius-md) - 3px)',
              fontWeight: 600,
              fontSize: '0.92rem',
              whiteSpace: 'nowrap',
              boxShadow: 'none'
            }}
          >
            {t('search', language)}
          </button>
        </motion.form>

        {(isListening || voiceNotice) && (
          <p
            role="status"
            style={{
              fontSize: '0.82rem',
              fontWeight: 500,
              color: isListening ? '#dc2626' : 'var(--saffron)',
              marginTop: '0.6rem'
            }}
          >
            {isListening
              ? 'Listening... speak a scheme name, state, or marks.'
              : voiceNotice}
          </p>
        )}

        {/* Primary Action Pair */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, delay: 0.2, ease: CIVIC_EASE }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginTop: '1.25rem'
          }}
        >
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
            transition={TAP_SPRING}
            onClick={onOpenEligibility}
            className="btn btn-primary"
            style={{
              padding: '0.65rem 1.25rem',
              fontSize: '0.9rem',
              fontWeight: 600,
              boxShadow: 'none'
            }}
          >
            <span>{t('checkEligibility', language)}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
            transition={TAP_SPRING}
            onClick={onOpenAssistant}
            className="btn btn-outline"
            style={{
              backgroundColor: 'var(--bg-card)',
              padding: '0.65rem 1.2rem',
              fontSize: '0.9rem',
              fontWeight: 600
            }}
          >
            <MessageSquare size={15} aria-hidden="true" />
            <span>Ask Scheme Assistant</span>
          </motion.button>
        </motion.div>

        {/* Trending & Recent Searches */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.24 }}
          style={{
            marginTop: '1.35rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.4rem',
            fontSize: '0.8rem'
          }}
        >
          <span style={{ color: 'var(--text-light)', fontWeight: 500, marginRight: '0.15rem' }}>
            Popular:
          </span>
          {QUICK_SEARCH_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setSearchQuery(tag);
                recordRecentSearch(tag);
                window.scrollTo({ top: 520, behavior: 'smooth' });
              }}
              className="hero-popular-tag"
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {recentSearches.length > 0 && (
          <div
            style={{
              marginTop: '0.65rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              fontSize: '0.76rem'
            }}
          >
            <span style={{ color: 'var(--text-light)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <History size={12} aria-hidden="true" /> Recent:
            </span>
            {recentSearches.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSearchQuery(item)}
                style={{
                  background: 'transparent',
                  border: '1px dashed var(--border-color)',
                  color: 'var(--text-muted)',
                  borderRadius: 'var(--radius-full)',
                  padding: '0.15rem 0.55rem',
                  fontSize: '0.74rem',
                  cursor: 'pointer'
                }}
              >
                {item}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setRecentSearches([]);
                try {
                  localStorage.removeItem('shrie_recent_searches');
                } catch {}
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-light)',
                fontSize: '0.73rem',
                cursor: 'pointer',
                textDecoration: 'underline',
                marginLeft: '0.2rem'
              }}
            >
              Clear
            </button>
          </div>
        )}

        {/* Audience Filter Pills with Shared-Element layoutId */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.28, ease: CIVIC_EASE }}
          style={{ marginTop: '2.25rem' }}
        >
          <div className="hero-audience-row" role="tablist" aria-label="Filter schemes by citizen group">
            {PERSONA_PILLS.map((persona) => {
              const Icon = persona.icon;
              const isActive = selectedPersona === persona.id;
              const label = t('persona_' + persona.id, language) || persona.label;

              return (
                <button
                  key={persona.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedPersona(persona.id)}
                  className={`hero-audience-pill ${isActive ? 'active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePersonaPill"
                      transition={CIVIC_SPRING}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--primary)',
                        zIndex: 0
                      }}
                    />
                  )}
                  <Icon size={14} style={{ position: 'relative', zIndex: 1 }} aria-hidden="true" />
                  <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Subtle 4-Card Odometer Metrics Strip (Theme-Aware, No Watermark) */}
        <div className="hero-metrics-strip">
          <div className="hero-metric-card hero-metric-card--green">
            <span className="hero-metric-icon" style={{ color: 'var(--india-green)' }} aria-hidden="true">
              <BadgeCheck size={19} strokeWidth={1.85} />
            </span>
            <svg className="hero-metric-decor" width="44" height="22" viewBox="0 0 44 22" fill="none" aria-hidden="true">
              <line x1="2" y1="5" x2="36" y2="5" stroke="var(--india-green)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="2" y1="11" x2="26" y2="11" stroke="var(--india-green)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="2" y1="17" x2="40" y2="17" stroke="var(--india-green)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="hero-metric-value">
              <Odometer value={`${totalSchemesCount}+`} baseDelay={0.08} />
            </div>
            <div className="hero-metric-label">
              {t('verifiedSchemes', language)}
            </div>
          </div>

          <div className="hero-metric-card hero-metric-card--amber">
            <span className="hero-metric-icon" style={{ color: 'var(--saffron)' }} aria-hidden="true">
              <Coins size={19} strokeWidth={1.85} />
            </span>
            <svg className="hero-metric-decor" width="46" height="24" viewBox="0 0 46 24" fill="none" aria-hidden="true">
              <polyline points="2,20 14,15 22,17 34,8 43,4" stroke="var(--saffron)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="43" cy="4" r="2" fill="var(--saffron)" />
            </svg>
            <div className="hero-metric-value">
              <Odometer value="₹4.2L Cr+" baseDelay={0.18} />
            </div>
            <div className="hero-metric-label">
              {t('directBenefitTransfer', language)}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCurrencyLanguages}
            className="hero-metric-card hero-metric-card--slate"
            style={{ cursor: 'pointer', font: 'inherit', width: '100%' }}
            title="Explore all 22 Constitutional Languages"
          >
            <span className="hero-metric-icon" style={{ color: 'var(--text-muted)' }} aria-hidden="true">
              <Languages size={19} strokeWidth={1.85} />
            </span>
            <span className="hero-metric-decor" style={{ fontSize: '0.62rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.02em', lineHeight: 1.2, textAlign: 'left' }} aria-hidden="true">
              अ • ಕ • த<br />বাংলা • م
            </span>
            <div className="hero-metric-value">
              <Odometer value={22} baseDelay={0.28} />
            </div>
            <div className="hero-metric-label" style={{ color: 'var(--text-main)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              {t('officialLanguages', language)}
            </div>
          </button>

          <div className="hero-metric-card hero-metric-card--teal">
            <span className="hero-metric-icon" style={{ color: 'var(--text-muted)' }} aria-hidden="true">
              <ShieldCheck size={19} strokeWidth={1.85} />
            </span>
            <svg className="hero-metric-decor" width="44" height="18" viewBox="0 0 44 18" fill="none" aria-hidden="true">
              <line x1="2" y1="5" x2="32" y2="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="hero-metric-value">
              <Odometer value="100%" baseDelay={0.36} />
            </div>
            <div className="hero-metric-label">
              {t('directToBank', language)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
