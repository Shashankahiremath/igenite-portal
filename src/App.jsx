import React, { useState, useEffect, useMemo } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { CIVIC_EASE, CIVIC_SPRING } from './utils/motionConstants';
import { 
  getLiveSchemes, 
  syncLiveSchemesNow, 
  getLastSyncTime, 
  checkAndTriggerAutoSync 
} from './utils/schemesSyncService';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NspHub } from './components/NspHub';
import { SchemeDetailModal } from './components/SchemeDetailModal';
import { EligibilityWizard } from './components/EligibilityWizard';
import { calculateEligibleSchemes, DEFAULT_WIZARD_FORM_DATA } from './utils/eligibilityEngine';
import { DocReadinessTool } from './components/DocReadinessTool';
import { DbtGuideModal } from './components/DbtGuideModal';
import { SchemeCompareModal } from './components/SchemeCompareModal';
import { SavedSchemesModal } from './components/SavedSchemesModal';
import { HelplineDirectoryModal } from './components/HelplineDirectoryModal';
import { CurrencyLanguageModal } from './components/CurrencyLanguageModal';
import { ScholarshipClassificationModal } from './components/ScholarshipClassificationModal';
import { BankLoanFinder } from './components/BankLoanFinder';
import { ChatbotAssistant } from './components/ChatbotAssistant';

// Dedicated Page Components
import { AllSchemesPage } from './components/pages/AllSchemesPage';
import { CategoryDedicatedPage } from './components/pages/CategoryDedicatedPage';
import { MatchedSchemesPage } from './components/pages/MatchedSchemesPage';
import { CATEGORY_PAGE_CONFIGS } from './data/categoryPageConfigs';
import { BankPage } from './components/pages/BankPage';
import { ReligionsPage } from './components/pages/ReligionsPage';

import { t } from './i18n/translations';
import { applyFullPageTranslation } from './utils/googleTranslate';
import { 
  parseQualificationQuery, 
  evaluateSchemeAcademicEligibility,
  matchesSchemeQuery 
} from './utils/qualificationSearch';
import { getDeadlineInfo, sortSchemes } from './utils/deadlineUtils';
import { matchesPersonaFilter } from './utils/userFriendlyHelpers';
import { Scale, X, CheckCircle2 } from 'lucide-react';

// URL Hash to Page Mapping for instant deep-linking and browser navigation
const HASH_TO_PAGE = {
  '': 'all',
  '#/': 'all',
  '#/all': 'all',
  '#/all-schemes': 'all',
  '#/matched': 'matched',
  '#/matched-schemes': 'matched',
  '#/eligible-schemes': 'matched',
  '#/matches': 'matched',
  '#/scholarships': 'scholarships',
  '#/scholarship': 'scholarships',
  '#/agriculture': 'agriculture',
  '#/farmer': 'agriculture',
  '#/farmers': 'agriculture',
  '#/health': 'health',
  '#/health-insurance': 'health',
  '#/insurance': 'health',
  '#/business': 'business',
  '#/msme': 'business',
  '#/business-msme': 'business',
  '#/housing': 'housing',
  '#/urban': 'housing',
  '#/housing-urban': 'housing',
  '#/women': 'women_child',
  '#/women-child': 'women_child',
  '#/social-security': 'social_security',
  '#/pension': 'social_security',
  '#/bank': 'banks',
  '#/banks': 'banks',
  '#/religions': 'religions',
  '#/religion': 'religions',
  '#/faiths': 'religions',
  '#/nsp': 'nsp',
  '#/nsp-hub': 'nsp'
};

const PAGE_TO_HASH = {
  all: '#/all-schemes',
  matched: '#/matched-schemes',
  scholarships: '#/scholarships',
  agriculture: '#/agriculture',
  health: '#/health-insurance',
  business: '#/business-msme',
  housing: '#/housing-urban',
  women_child: '#/women-child',
  social_security: '#/social-security',
  banks: '#/bank',
  religions: '#/religions',
  nsp: '#/nsp-hub'
};

function MainApp() {
  // Accessibility, Theme & Language
  const [fontSize, setFontSize] = useState(() => {
    try {
      return localStorage.getItem('shrie_font_size') || 'normal';
    } catch {
      return 'normal';
    }
  }); // 'sm', 'normal', 'lg'
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_theme');
      if (saved === 'galaxy') return 'galaxy';
      if (saved === 'cyber') return 'cyber';
      return 'light';
    } catch {
      return 'light';
    }
  });
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('shrie_language') || 'en';
    } catch {
      return 'en';
    }
  });
  
  // Dedicated Single Page Routing (synchronized with window.location.hash)
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const hash = window.location.hash || '';
      const cleanHash = hash.split('?')[0].replace(/\/+$/, '') || '#/';
      return HASH_TO_PAGE[cleanHash] || HASH_TO_PAGE[hash] || 'all';
    } catch {
      return 'all';
    }
  });

  // Global Filter & Search State
  const [searchQuery, setSearchQuery] = useState(() => {
    try {
      return localStorage.getItem('shrie_search_query') || '';
    } catch {
      return '';
    }
  });
  const [selectedPersona, setSelectedPersona] = useState(() => {
    try {
      return localStorage.getItem('shrie_selected_persona') || 'all';
    } catch {
      return 'all';
    }
  });
  const [selectedLevel, setSelectedLevel] = useState(() => {
    try {
      return localStorage.getItem('shrie_selected_level') || 'all';
    } catch {
      return 'all';
    }
  });
  const [selectedState, setSelectedState] = useState(() => {
    try {
      return localStorage.getItem('shrie_selected_state') || 'all';
    } catch {
      return 'all';
    }
  });
  const [sortBy, setSortBy] = useState(() => {
    try {
      return localStorage.getItem('shrie_sort_by') || 'popular';
    } catch {
      return 'popular';
    }
  });
  const [statusFilter, setStatusFilter] = useState(() => {
    try {
      return localStorage.getItem('shrie_status_filter') || 'all';
    } catch {
      return 'all';
    }
  });
  const [matchedSchemeIds, setMatchedSchemeIds] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_matched_schemes');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [wizardProfile, setWizardProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_wizard_form_data');
      return saved ? { ...DEFAULT_WIZARD_FORM_DATA, ...JSON.parse(saved) } : DEFAULT_WIZARD_FORM_DATA;
    } catch {
      return DEFAULT_WIZARD_FORM_DATA;
    }
  });

  // Modals State
  const [allSchemes, setAllSchemes] = useState(() => getLiveSchemes());
  const [selectedScheme, setSelectedScheme] = useState(() => {
    try {
      const hash = window.location.hash || '';
      const match = hash.match(/^#\/scheme\/([^/?#]+)/);
      if (match && match[1]) {
        const targetId = decodeURIComponent(match[1]);
        return getLiveSchemes().find(s => s.id === targetId) || null;
      }
    } catch {}
    return null;
  });
  const [isEligibilityOpen, setIsEligibilityOpen] = useState(false);
  const [isDocToolOpen, setIsDocToolOpen] = useState(false);
  const [isDbtGuideOpen, setIsDbtGuideOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [isHelplineOpen, setIsHelplineOpen] = useState(false);
  const [isCurrencyModalOpen, setIsCurrencyModalOpen] = useState(false);
  const [isBankFinderOpen, setIsBankFinderOpen] = useState(false);
  const [isClassificationOpen, setIsClassificationOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // Live Auto-Updated Schemes & Online Synchronization State
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState(() => getLastSyncTime());
  const [syncToast, setSyncToast] = useState(null);

  // Always start at top on browser refresh
  useEffect(() => {
    try {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    } catch {}
  }, []);

  // Auto-sync listener & periodic background check
  useEffect(() => {
    checkAndTriggerAutoSync();

    const handleUpdate = (e) => {
      const updated = getLiveSchemes();
      setAllSchemes(updated);
      setSyncStatus(getLastSyncTime());
      if (e?.detail?.count) {
        setSyncToast({
          message: `Daily internet update: ${e.detail.count} schemes & scholarships synchronized with official portals.`,
          time: new Date().toLocaleTimeString()
        });
        setTimeout(() => setSyncToast(null), 5000);
      }
    };

    window.addEventListener('shrie:schemes-updated', handleUpdate);
    return () => window.removeEventListener('shrie:schemes-updated', handleUpdate);
  }, []);

  const handleTriggerManualSync = async () => {
    setIsSyncing(true);
    const result = await syncLiveSchemesNow();
    if (result && result.schemes) {
      setAllSchemes(result.schemes);
    }
    setSyncStatus(getLastSyncTime());
    setIsSyncing(false);
    setSyncToast({
      message: result?.message || 'Daily Internet Sync completed with official national portals!',
      time: new Date().toLocaleTimeString()
    });
    setTimeout(() => setSyncToast(null), 5000);
    return result;
  };

  // Bookmarks / Saved Schemes (Defaults strictly empty as requested)
  const [savedSchemeIds, setSavedSchemeIds] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_saved_schemes');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      // Clean up legacy pre-populated defaults & invalid non-string entries
      if (Array.isArray(parsed)) {
        const sanitized = parsed.filter(id => typeof id === 'string' && id.trim() !== '');
        const isLegacyDefault = sanitized.length === 2 &&
          sanitized.includes('post-matric-sc-st-obc') &&
          sanitized.includes('ayushman-bharat-pmjay');
        if (isLegacyDefault) {
          localStorage.removeItem('shrie_saved_schemes');
          return [];
        }
        return sanitized;
      }
      return [];
    } catch {
      return [];
    }
  });

  // Compared Schemes
  const [comparedSchemeIds, setComparedSchemeIds] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_compared_schemes');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Sync hash changes (Browser Back / Forward / Bookmarks / Direct Scheme Deep-Links)
  useEffect(() => {
    const handleHashChange = () => {
      try {
        const hash = window.location.hash || '';
        const schemeMatch = hash.match(/^#\/scheme\/([^/?#]+)/);
        if (schemeMatch && schemeMatch[1]) {
          const targetId = decodeURIComponent(schemeMatch[1]);
          const found = allSchemes.find(s => s.id === targetId) || null;
          setSelectedScheme(found);
          return;
        }
        setSelectedScheme(null);
        const cleanHash = hash.split('?')[0].replace(/\/+$/, '') || '#/';
        const target = HASH_TO_PAGE[cleanHash] || HASH_TO_PAGE[hash] || 'all';
        setCurrentPage(target);
      } catch (err) {
        console.error('Hash navigation error:', err);
        setCurrentPage('all');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [allSchemes]);

  const handleOpenScheme = (scheme) => {
    if (!scheme) return;
    setSelectedScheme(scheme);
    try {
      const targetHash = `#/scheme/${encodeURIComponent(scheme.id)}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    } catch {}
  };

  const handleCloseScheme = () => {
    setSelectedScheme(null);
    try {
      if (window.location.hash.startsWith('#/scheme/')) {
        const pageHash = PAGE_TO_HASH[currentPage] || '#/all-schemes';
        window.location.hash = pageHash;
      }
    } catch {}
  };

  // Page Navigator function
  const handleNavigatePage = (pageId) => {
    setSelectedScheme(null);
    setCurrentPage(pageId);
    const targetHash = PAGE_TO_HASH[pageId] || '#/all-schemes';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auto-save search and filter preferences
  useEffect(() => {
    try {
      localStorage.setItem('shrie_search_query', searchQuery);
      localStorage.setItem('shrie_selected_persona', selectedPersona);
      localStorage.setItem('shrie_selected_level', selectedLevel);
      localStorage.setItem('shrie_selected_state', selectedState);
      localStorage.setItem('shrie_sort_by', sortBy);
      localStorage.setItem('shrie_status_filter', statusFilter);
      if (matchedSchemeIds) {
        localStorage.setItem('shrie_matched_schemes', JSON.stringify(matchedSchemeIds));
      } else {
        localStorage.removeItem('shrie_matched_schemes');
      }
      localStorage.setItem('shrie_compared_schemes', JSON.stringify(comparedSchemeIds));
    } catch (err) {
      console.warn('LocalStorage auto-save error:', err);
    }
  }, [searchQuery, selectedPersona, selectedLevel, selectedState, sortBy, statusFilter, matchedSchemeIds, comparedSchemeIds]);

  // Sync theme and font size classes on documentElement
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-sm', 'font-normal', 'font-lg');
    root.classList.add(`font-${fontSize}`);
    try {
      localStorage.setItem('shrie_font_size', fontSize);
    } catch (err) {
      console.warn('Could not save font size to localStorage:', err);
    }
  }, [fontSize]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'cyber', 'light', 'galaxy', 'supernova', 'superneo', 'neogalaxy');
    if (theme === 'galaxy') {
      root.classList.add('dark', 'galaxy');
    } else if (theme === 'cyber') {
      root.classList.add('dark', 'cyber');
    } else {
      root.classList.add('light');
    }
    try {
      localStorage.setItem('shrie_theme', theme);
    } catch (err) {
      console.error(err);
    }
  }, [theme]);

  // Persist language, update html lang attribute, and trigger full-page translation
  useEffect(() => {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.lang = language || 'en';
    }
    try {
      localStorage.setItem('shrie_language', language);
    } catch (err) {
      console.error(err);
    }
    applyFullPageTranslation(language);
  }, [language]);

  // Sync saved bookmarks with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('shrie_saved_schemes', JSON.stringify(savedSchemeIds));
    } catch (err) {
      console.error('LocalStorage write error', err);
    }
  }, [savedSchemeIds]);

  // Toggle Save Scheme (accepts either scheme object or string ID)
  const handleToggleSave = (schemeOrId) => {
    const schemeId = typeof schemeOrId === 'string' ? schemeOrId : schemeOrId?.id;
    if (!schemeId) return;
    setSavedSchemeIds((prev) => {
      if (prev.includes(schemeId)) {
        return prev.filter(id => id !== schemeId);
      } else {
        return [...prev, schemeId];
      }
    });
  };

  // Toggle Compare Scheme
  const handleToggleCompare = (scheme) => {
    const schemeId = typeof scheme === 'string' ? scheme : scheme?.id;
    if (!schemeId) return;
    setComparedSchemeIds((prev) => {
      if (prev.includes(schemeId)) {
        return prev.filter(id => id !== schemeId);
      } else {
        if (prev.length >= 3) {
          setSyncToast({
            title: 'Comparison Limit Reached',
            message: 'You can compare a maximum of 3 schemes simultaneously. Remove one from the Compare bar to add another.',
            time: new Date().toLocaleTimeString(),
            isWarning: true
          });
          setTimeout(() => setSyncToast(null), 4000);
          return prev;
        }
        return [...prev, schemeId];
      }
    });
  };

  const handleRemoveComparedScheme = (schemeId) => {
    setComparedSchemeIds(prev => prev.filter(id => id !== schemeId));
  };

  // Compute live scheme counts per category
  const categoryCounts = useMemo(() => {
    const counts = {
      all: allSchemes.length,
      scholarships: 0,
      agriculture: 0,
      health: 0,
      business: 0,
      housing: 0,
      women_child: 0,
      social_security: 0,
      banks: '12+ Banks',
      religions: '8 Faiths',
      nsp: 0
    };

    for (const s of allSchemes) {
      if (counts[s.category] !== undefined) {
        counts[s.category]++;
      }
      if (
        (s.portalName && s.portalName.toLowerCase().includes('nsp')) ||
        s.category === 'scholarships' ||
        (s.officialUrl && s.officialUrl.includes('scholarships.gov.in'))
      ) {
        counts.nsp++;
      }
    }

    return counts;
  }, [allSchemes]);

  // Parse Academic Search queries (marks %, degree, branch)
  const parsedAcademic = useMemo(() => {
    return parseQualificationQuery(searchQuery);
  }, [searchQuery]);

  // Filter schemes for AllSchemesPage
  const { activeSchemes, expiredSchemes, statusCounts } = useMemo(() => {
    const baseMatches = allSchemes.filter((scheme) => {
      // 1. Text Search & Academic Qualification Filter
      if (searchQuery.trim() !== '') {
        const textMatches = matchesSchemeQuery(scheme, searchQuery);

        let academicEligible = false;
        if (parsedAcademic.isAcademicQuery) {
          const evalResult = evaluateSchemeAcademicEligibility(scheme, parsedAcademic);
          academicEligible = Boolean(evalResult && evalResult.matches);
        }

        if (!textMatches && !academicEligible) return false;
      }

      // 2. Persona Filter
      if (!matchesPersonaFilter(scheme, selectedPersona)) {
        return false;
      }

      // 3. Central vs State Filter
      if (selectedLevel === 'central') {
        const isCentral = scheme.level && (
          scheme.level.toLowerCase().includes('central') || 
          scheme.level.toLowerCase().includes('national')
        );
        if (!isCentral) return false;
      }
      if (selectedLevel === 'state') {
        const isState = scheme.level && scheme.level.toLowerCase().includes('state');
        if (!isState) return false;
      }

      // 4. State / UT Filter (All-India Central Schemes + Selected State's Schemes)
      if (selectedState !== 'all') {
        const schemeStates = scheme.criteriaChecks?.states;
        const isAllIndia = schemeStates === 'all' || !schemeStates;
        const schemeStatesList = Array.isArray(schemeStates)
          ? schemeStates
          : (typeof schemeStates === 'string' ? [schemeStates] : []);
        const isNorthEastMatch = selectedState && ['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Sikkim', 'Tripura'].includes(selectedState) &&
          schemeStatesList.some(st => st.toLowerCase().includes('north eastern'));
        const isSpecificStateMatch = schemeStatesList.some(
          st => st.toLowerCase() === selectedState.toLowerCase()
        );
        const isLevelMatch = scheme.level && scheme.level.toLowerCase().includes(selectedState.toLowerCase());

        if (selectedLevel === 'state') {
          if (!isSpecificStateMatch && !isLevelMatch && !isNorthEastMatch) return false;
        } else {
          if (!isAllIndia && !isSpecificStateMatch && !isLevelMatch && !isNorthEastMatch) return false;
        }
      }

      return true;
    });

    let activeTotal = 0;
    let urgentTotal = 0;
    let continuousTotal = 0;
    let expiredTotal = 0;

    for (const scheme of baseMatches) {
      const info = getDeadlineInfo(scheme);
      if (info.isExpired) {
        expiredTotal++;
      } else {
        activeTotal++;
        if (info.statusType === 'closing_soon') urgentTotal++;
        else if (info.statusType === 'continuous') continuousTotal++;
      }
    }

    const counts = {
      all: baseMatches.length,
      active: activeTotal,
      urgent: urgentTotal,
      continuous: continuousTotal,
      expired: expiredTotal
    };

    const statusFiltered = baseMatches.filter((scheme) => {
      if (statusFilter === 'all') return true;
      const info = getDeadlineInfo(scheme);
      if (statusFilter === 'active') return !info.isExpired;
      if (statusFilter === 'urgent') return !info.isExpired && info.statusType === 'closing_soon';
      if (statusFilter === 'continuous') return !info.isExpired && info.statusType === 'continuous';
      if (statusFilter === 'expired') return info.isExpired;
      return true;
    });

    const sorted = sortSchemes(statusFiltered, sortBy, parsedAcademic.isAcademicQuery, searchQuery);

    // When a specific State/UT is selected, surface that state's dedicated schemes at the top
    if (selectedState !== 'all') {
      sorted.sort((a, b) => {
        const aIsState = Array.isArray(a.criteriaChecks?.states) && a.criteriaChecks.states.some(st => st.toLowerCase() === selectedState.toLowerCase() || (['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Sikkim', 'Tripura'].includes(selectedState) && st.toLowerCase().includes('north eastern')));
        const bIsState = Array.isArray(b.criteriaChecks?.states) && b.criteriaChecks.states.some(st => st.toLowerCase() === selectedState.toLowerCase() || (['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Sikkim', 'Tripura'].includes(selectedState) && st.toLowerCase().includes('north eastern')));
        if (aIsState && !bIsState) return -1;
        if (!aIsState && bIsState) return 1;
        return 0;
      });
    }

    const activeList = [];
    const expiredList = [];
    for (const scheme of sorted) {
      const info = getDeadlineInfo(scheme);
      if (info.isExpired) {
        expiredList.push(scheme);
      } else {
        activeList.push(scheme);
      }
    }

    return {
      allMatchingSchemes: sorted,
      activeSchemes: activeList,
      expiredSchemes: expiredList,
      statusCounts: counts
    };
  }, [allSchemes, searchQuery, parsedAcademic, selectedPersona, selectedLevel, selectedState, sortBy, statusFilter]);

  const comparedSchemesList = useMemo(() => {
    return allSchemes.filter(s => comparedSchemeIds.includes(s.id));
  }, [allSchemes, comparedSchemeIds]);

  const savedSchemesList = useMemo(() => {
    return allSchemes.filter(s => savedSchemeIds.includes(s.id));
  }, [allSchemes, savedSchemeIds]);

  const matchedSchemesList = useMemo(() => {
    if (Array.isArray(matchedSchemeIds) && matchedSchemeIds.length > 0) {
      return allSchemes.filter(s => matchedSchemeIds.includes(s.id));
    }
    return calculateEligibleSchemes(wizardProfile || DEFAULT_WIZARD_FORM_DATA, allSchemes);
  }, [allSchemes, matchedSchemeIds, wizardProfile]);

  return (
    <MotionConfig reducedMotion="user">
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollProgressBar />
      
      {/* 1. Global Master Navbar with Sub-Navigation for all Single Pages */}
      <Navbar 
        fontSize={fontSize}
        setFontSize={setFontSize}
        theme={theme}
        setTheme={setTheme}
        language={language}
        setLanguage={setLanguage}
        savedCount={savedSchemeIds.length}
        compareCount={comparedSchemeIds.length}
        matchedCount={matchedSchemeIds ? matchedSchemeIds.length : 0}
        onOpenSaved={() => setIsSavedOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenEligibility={() => setIsEligibilityOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenNspHub={() => handleNavigatePage('nsp')}
        onOpenDocTool={() => setIsDocToolOpen(true)}
        onOpenDbtGuide={() => setIsDbtGuideOpen(true)}
        onOpenHelpline={() => setIsHelplineOpen(true)}
        onOpenCurrencyLanguages={() => setIsCurrencyModalOpen(true)}
        onOpenBankFinder={() => handleNavigatePage('banks')}
        onOpenClassification={() => setIsClassificationOpen(true)}
        currentPage={currentPage}
        onNavigatePage={handleNavigatePage}
        categoryCounts={categoryCounts}
        onTriggerSync={handleTriggerManualSync}
        isSyncing={isSyncing}
        syncStatus={syncStatus}
        totalSchemesCount={allSchemes.length}
      />

      {/* 2. Single Pages Router with Smooth View Transitions */}
      <main id="main-content" tabIndex={-1} style={{ flex: 1, outline: 'none' }}>
      <AnimatePresence mode="wait">
      <motion.div
        key={currentPage}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: CIVIC_EASE }}
      >
      <ErrorBoundary key={currentPage}>
      {currentPage === 'matched' ? (
        <MatchedSchemesPage
          matchedSchemes={matchedSchemesList}
          wizardProfile={wizardProfile}
          onNavigatePage={handleNavigatePage}
          onOpenEligibility={() => setIsEligibilityOpen(true)}
          onResetMatches={() => setMatchedSchemeIds(null)}
          onViewDetails={(s) => handleOpenScheme(s)}
          savedSchemeIds={savedSchemeIds}
          onToggleSave={handleToggleSave}
          comparedSchemeIds={comparedSchemeIds}
          onToggleCompare={handleToggleCompare}
          onOpenDocTool={() => setIsDocToolOpen(true)}
          onOpenDbtGuide={() => setIsDbtGuideOpen(true)}
          onOpenNspHub={() => handleNavigatePage('nsp')}
          language={language}
          parsedAcademic={parsedAcademic}
          theme={theme}
        />
      ) : currentPage === 'nsp' ? (
        <NspHub onFilterNspScholarships={() => handleNavigatePage('scholarships')} language={language} />
      ) : currentPage === 'banks' ? (
        <BankPage 
          onNavigatePage={handleNavigatePage}
          userProfile={parsedAcademic.isAcademicQuery ? parsedAcademic : null}
          language={language}
        />
      ) : currentPage === 'religions' ? (
        <ReligionsPage 
          onNavigatePage={handleNavigatePage}
          onOpenClassification={() => setIsClassificationOpen(true)}
          theme={theme}
        />
      ) : currentPage !== 'all' && CATEGORY_PAGE_CONFIGS[currentPage] ? (
        <CategoryDedicatedPage 
          categoryId={currentPage}
          allSchemes={allSchemes}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onNavigatePage={handleNavigatePage}
          onViewDetails={(s) => handleOpenScheme(s)}
          savedSchemeIds={savedSchemeIds}
          onToggleSave={handleToggleSave}
          comparedSchemeIds={comparedSchemeIds}
          onToggleCompare={handleToggleCompare}
          language={language}
          parsedAcademic={parsedAcademic}
          onOpenBankFinder={() => handleNavigatePage('banks')}
          onOpenNspHub={() => handleNavigatePage('nsp')}
          onOpenClassification={() => setIsClassificationOpen(true)}
          onOpenDbtGuide={() => setIsDbtGuideOpen(true)}
          onOpenHelpline={() => setIsHelplineOpen(true)}
          theme={theme}
        />
      ) : (
        <AllSchemesPage 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedPersona={selectedPersona}
          setSelectedPersona={setSelectedPersona}
          selectedState={selectedState}
          setSelectedState={setSelectedState}
          onOpenEligibility={() => setIsEligibilityOpen(true)}
          onOpenAssistant={() => setIsAssistantOpen(true)}
          onOpenCurrencyLanguages={() => setIsCurrencyModalOpen(true)}
          onOpenBankFinder={() => handleNavigatePage('banks')}
          totalSchemesCount={allSchemes.length}
          allSchemes={allSchemes}
          language={language}
          matchedSchemeIds={matchedSchemeIds}
          setMatchedSchemeIds={setMatchedSchemeIds}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          statusCounts={statusCounts}
          categoryCounts={categoryCounts}
          onNavigatePage={handleNavigatePage}
          setIsClassificationOpen={setIsClassificationOpen}
          onOpenDocTool={() => setIsDocToolOpen(true)}
          onOpenDbtGuide={() => setIsDbtGuideOpen(true)}
          onOpenHelpline={() => setIsHelplineOpen(true)}
          parsedAcademic={parsedAcademic}
          activeSchemes={activeSchemes}
          expiredSchemes={expiredSchemes}
          selectedLevel={selectedLevel}
          setSelectedLevel={setSelectedLevel}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onViewDetails={(s) => handleOpenScheme(s)}
          savedSchemeIds={savedSchemeIds}
          handleToggleSave={handleToggleSave}
          comparedSchemeIds={comparedSchemeIds}
          handleToggleCompare={handleToggleCompare}
        />
      )}
      </ErrorBoundary>
      </motion.div>
      </AnimatePresence>
      </main>

      {/* Floating Compare Widget */}
      <AnimatePresence>
      {comparedSchemeIds.length > 0 && (
        <motion.div 
          key="floating-compare-bar"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={CIVIC_SPRING}
          role="button"
          tabIndex={0}
          aria-label={`Open side-by-side comparison for ${comparedSchemeIds.length} selected schemes`}
          className="floating-compare-widget"
          style={{
            position: 'fixed',
            bottom: isAssistantOpen ? '1.5rem' : '5.85rem',
            right: isAssistantOpen ? 'auto' : '1.5rem',
            left: isAssistantOpen ? '1.5rem' : 'auto',
            background: '#0f294a',
            color: '#ffffff',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: 'var(--radius-full)',
            padding: '0.62rem 1.15rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            boxShadow: 'var(--shadow-xl)',
            zIndex: 99,
            cursor: 'pointer'
          }}
          onClick={() => setIsCompareOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsCompareOpen(true);
            }
          }}
          title="Click to compare selected schemes side-by-side"
        >
          <Scale size={17} style={{ flexShrink: 0 }} aria-hidden="true" />
          <span style={{ fontSize: '0.86rem', fontWeight: 700, letterSpacing: '0.01em', fontVariantNumeric: 'tabular-nums' }}>
            {t('compare', language)} ({comparedSchemeIds.length}/3 Schemes)
          </span>
          <span
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.18)',
              color: '#ffffff',
              fontSize: '0.68rem',
              fontWeight: 700,
              padding: '0.14rem 0.48rem',
              borderRadius: 'var(--radius-full)',
              textTransform: 'uppercase'
            }}
          >
            View
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setComparedSchemeIds([]);
            }}
            style={{
              background: 'rgba(0, 0, 0, 0.25)',
              border: 'none',
              color: '#ffffff',
              width: 22,
              height: 22,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              marginLeft: '0.15rem',
              padding: 0
            }}
            title="Clear comparison list"
            aria-label="Clear comparison list"
          >
            <X size={13} />
          </button>
        </motion.div>
      )}
      </AnimatePresence>

      {/* 3. Global Footer with Single Pages Navigation */}
      <Footer 
        onOpenHelpline={() => setIsHelplineOpen(true)}
        onOpenDbtGuide={() => setIsDbtGuideOpen(true)}
        onOpenDocTool={() => setIsDocToolOpen(true)}
        onNavigatePage={handleNavigatePage}
        language={language}
      />

      {/* 4. Modals & Interactive Overlays */}
      {selectedScheme && (
        <SchemeDetailModal 
          scheme={selectedScheme}
          onClose={handleCloseScheme}
          isSaved={savedSchemeIds.includes(selectedScheme.id)}
          onToggleSave={handleToggleSave}
          isCompared={comparedSchemeIds.includes(selectedScheme.id)}
          onToggleCompare={handleToggleCompare}
          language={language}
        />
      )}

      {isEligibilityOpen && (
        <EligibilityWizard 
          onClose={() => setIsEligibilityOpen(false)}
          allSchemes={allSchemes}
          onApplyMatchedFilter={(ids, profileData) => {
            setMatchedSchemeIds(ids);
            if (profileData) {
              setWizardProfile(profileData);
            }
            handleNavigatePage('matched');
          }}
          onViewSchemeDetails={(scheme) => {
            setIsEligibilityOpen(false);
            handleOpenScheme(scheme);
          }}
          language={language}
        />
      )}

      {isDocToolOpen && (
        <DocReadinessTool 
          onClose={() => setIsDocToolOpen(false)}
          language={language}
        />
      )}

      {isDbtGuideOpen && (
        <DbtGuideModal 
          onClose={() => setIsDbtGuideOpen(false)}
        />
      )}

      {isCompareOpen && (
        <SchemeCompareModal 
          comparedSchemes={comparedSchemesList}
          onClose={() => setIsCompareOpen(false)}
          onRemoveScheme={handleRemoveComparedScheme}
          onViewDetails={(s) => {
            setIsCompareOpen(false);
            handleOpenScheme(s);
          }}
        />
      )}

      {isSavedOpen && (
        <SavedSchemesModal 
          savedSchemes={savedSchemesList}
          onClose={() => setIsSavedOpen(false)}
          onRemoveScheme={handleToggleSave}
          onViewDetails={(s) => {
            setIsSavedOpen(false);
            handleOpenScheme(s);
          }}
          onImportPlan={(importedIds) => {
            if (Array.isArray(importedIds)) {
              setSavedSchemeIds(importedIds);
              setSyncToast({
                title: 'Planner Backup Restored',
                message: `Restored ${importedIds.length} saved schemes, statuses, and personal notes.`,
                time: new Date().toLocaleTimeString()
              });
              setTimeout(() => setSyncToast(null), 4000);
            }
          }}
        />
      )}

      {isHelplineOpen && (
        <HelplineDirectoryModal 
          onClose={() => setIsHelplineOpen(false)}
        />
      )}

      {/* All 22 Indian Currency Languages Modal */}
      {isCurrencyModalOpen && (
        <CurrencyLanguageModal 
          currentLanguage={language}
          onSelectLanguage={(langCode) => setLanguage(langCode)}
          onClose={() => setIsCurrencyModalOpen(false)}
        />
      )}

      {/* Nearest Bank & Education Loans Finder Modal */}
      <BankLoanFinder 
        isOpen={isBankFinderOpen}
        onClose={() => setIsBankFinderOpen(false)}
        userProfile={parsedAcademic}
        language={language}
      />

      {/* Government Scholarship Classification & Minority Guidelines Modal */}
      <ScholarshipClassificationModal 
        isOpen={isClassificationOpen}
        onClose={() => setIsClassificationOpen(false)}
        onSelectScheme={(schemeId) => {
          const found = allSchemes.find(s => s.id === schemeId);
          setIsClassificationOpen(false);
          if (found) handleOpenScheme(found);
        }}
      />

      {/* 24/7 IGENITE AI Scholarship & Scheme Assistant Widget */}
      <ChatbotAssistant 
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        onToggleOpen={() => setIsAssistantOpen(prev => !prev)}
        onViewSchemeDetails={(scheme) => handleOpenScheme(scheme)}
        onOpenHelpline={() => setIsHelplineOpen(true)}
        onOpenBankFinder={() => setIsBankFinderOpen(true)}
        savedSchemeIds={savedSchemeIds}
        onToggleSaveScheme={handleToggleSave}
        appLanguage={language}
        theme={theme}
        hasCompareWidget={comparedSchemeIds.length > 0}
      />

      {/* Floating Daily Internet Sync Notification Banner */}
      <AnimatePresence>
      {syncToast && (
        <motion.div 
          key="sync-toast"
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.22, ease: CIVIC_EASE }}
          className="sync-toast-notification"
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: isAssistantOpen ? '5.5rem' : '6.25rem',
            right: '2rem',
            zIndex: 9999,
            backgroundColor: '#0f172a',
            color: '#ffffff',
            border: syncToast.isWarning ? '1px solid rgba(245, 158, 11, 0.55)' : '1px solid rgba(34, 197, 94, 0.45)',
            boxShadow: 'var(--shadow-xl)',
            borderRadius: 'var(--radius-lg)',
            padding: '0.85rem 1.2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem',
            maxWidth: '440px',
            fontSize: '0.86rem'
          }}
        >
          <div style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            backgroundColor: syncToast.isWarning ? '#d97706' : '#16a34a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <CheckCircle2 size={18} color="#ffffff" aria-hidden="true" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, color: syncToast.isWarning ? '#fbbf24' : '#4ade80', fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span>{syncToast.title || 'Daily Portal Sync'}</span>
              <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 400 }}>({syncToast.time})</span>
            </div>
            <div style={{ color: '#cbd5e1', fontSize: '0.78rem', marginTop: '0.15rem', lineHeight: 1.35 }}>
              {syncToast.message}
            </div>
          </div>
          <button 
            onClick={() => setSyncToast(null)}
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '0.2rem', display: 'flex', alignItems: 'center' }}
            title="Dismiss notification"
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </motion.div>
      )}
      </AnimatePresence>

    </div>
    </MotionConfig>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught display error:', error, errorInfo);
  }
  handleReset = () => {
    try {
      localStorage.removeItem('shrie_search_query');
      localStorage.removeItem('shrie_selected_persona');
      localStorage.removeItem('shrie_selected_level');
      localStorage.removeItem('shrie_matched_schemes');
    } catch {}
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', backgroundColor: '#0f172a', color: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
          <div style={{ maxWidth: '520px', backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '1rem', padding: '2rem', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#38bdf8', marginBottom: '0.75rem' }}>System Protection</div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem', color: '#f8fafc' }}>Display Protection Shield</h2>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              A display error occurred. We have prevented a blank screen. Click below to safely reset search filters and reload.
            </p>
            <button 
              onClick={this.handleReset} 
              style={{ backgroundColor: '#2563eb', color: '#ffffff', border: 'none', padding: '0.75rem 1.75rem', borderRadius: '0.5rem', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer' }}
            >
              Reset Search & Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}

export default App;

