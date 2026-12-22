import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Send,
  X,
  Minimize2,
  Maximize2,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Bookmark,
  ThumbsUp,
  ThumbsDown,
  Bell,
  PhoneCall,
  Mail,
  Calendar,
  ChevronRight,
  Download,
  BarChart2,
  ShieldCheck,
  User,
  PanelLeftClose,
  PanelLeftOpen,
  Banknote,
  Landmark,
  Percent,
  Mic,
  MicOff,
  Globe
} from 'lucide-react';
import {
  fetchLiveInternetAnswer,
  isDeviceOnline,
  getCustomApiKey,
  saveCustomApiKey
} from '../utils/liveAiService';
import {
  searchSchemesKnowledgeBase,
  detectLanguage,
  BOT_KNOWLEDGE,
  ELIGIBILITY_WIZARD_STEPS,
  evaluateInteractiveProfile,
  logChatQuery,
  logFeedback,
  registerSchemeReminder,
  getChatAnalytics,
  getUnansweredQueries,
  clearUnansweredQueries
} from '../utils/chatbotEngine';
import botAvatarImg from '../assets/bot-avatar.jpg';
import { CURRENCY_LANGUAGES, t } from '../i18n/translations';
import { getSpeechLocale } from '../utils/userFriendlyHelpers';

const CHAT_GREETINGS = {
  en: (name) => `Hello${name}! How can I help you?`,
  hi: (name) => `नमस्ते${name}! मैं आपकी क्या सहायता कर सकता हूँ?`,
  kn: (name) => `ನಮಸ್ಕಾರ${name}! ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?`,
  ta: (name) => `வணக்கம்${name}! நான் உங்களுக்கு எப்படி உதவ முடியும்?`,
  te: (name) => `నమస్కారం${name}! నేను మీకు ఎలా సహాయం చేయగలను?`,
  bn: (name) => `নমস্কার${name}! আমি আপনাকে কীভাবে সাহায্য করতে পারি?`,
  mr: (name) => `नमस्कार${name}! मी तुम्हाला कशी मदत करू शकतो?`,
  gu: (name) => `નમસ્તે${name}! હું તમને કેવી રીતે મદદ કરી શકું?`,
  ml: (name) => `നമസ്കാരം${name}! എനിക്ക് നിങ്ങളെ എങ്ങനെ സഹായിക്കാനാകും?`,
  pa: (name) => `ਸਤ ਸ੍ਰੀ ਅਕਾਲ${name}! ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?`,
  or: (name) => `ନମସ୍କାର${name}! ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?`,
  as: (name) => `নমস্কাৰ${name}! মই আপোনাক কেনেকৈ সহায় কৰিব পাৰোঁ?`,
  ur: (name) => `آداب${name}! میں آپ کی کس طرح مدد کر سکتا ہوں؟`,
  sa: (name) => `नमस्ते${name}! अहं भवते कथं साहाय्यं कर्तुं शक्नोमि?`,
  ne: (name) => `नमस्ते${name}! म तपाईंलाई कसरी मद्दत गर्न सक्छु?`,
  gom: (name) => `नमस्कार${name}! हांव तुमकां कशी मदत करूं शकतां?`,
  ks: (name) => `آداب${name}! بہٕ کِتھ کٔنؠ ہیکہٕ تۄہہِ مَدَتھ کٔرِتھ؟`,
  sd: (name) => `السلام عليڪم${name}! مان اوهان جي ڪيئن مدد ڪري سگهان ٿو؟`,
  mai: (name) => `नमस्कार${name}! हम अहाँ के कोना मदद क' सकैत छी?`,
  doi: (name) => `नमस्ते${name}! में तुंदी किस चाल्ली मदद करी सकदां?`,
  brx: (name) => `खुलुमबाय${name}! आं नोंथांखौ माबोरै मदद खालामनो हायो?`,
  mni: (name) => `খুরুমজরি${name}! ঐনা নহাকপু করম্না মতেং পাংবা য়াগনি?`,
  sat: (name) => `ᱡᱚᱦᱟᱨ${name}! ᱤᱧ ᱟᱢ ᱪᱮᱫ ᱞᱮᱠᱟᱛᱮᱧ ᱜᱚᱲᱚ ᱫᱟᱲᱮᱭᱟᱢᱟ?`
};

let msgSequence = 0;
const createMsgId = (prefix) => `${prefix}_${Date.now()}_${++msgSequence}`;

/**
 * Simple inline markdown renderer: **bold**, *italic*, `code`, bullet lists
 * Renders bot message text safely without dangerouslySetInnerHTML
 */
function renderMarkdown(text) {
  if (!text) return null;
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    // Parse inline tokens: **bold**, *italic*, `code`
    const parts = [];
    let remaining = line;
    let key = 0;

    while (remaining.length > 0) {
      // Bold: **text**
      const boldMatch = remaining.match(/^(.*?)\*\*(.+?)\*\*(.*)/s);
      if (boldMatch) {
        if (boldMatch[1]) parts.push(<span key={key++}>{boldMatch[1]}</span>);
        parts.push(<strong key={key++}>{boldMatch[2]}</strong>);
        remaining = boldMatch[3];
        continue;
      }
      // Inline code: `text`
      const codeMatch = remaining.match(/^(.*?)`(.+?)`(.*)/s);
      if (codeMatch) {
        if (codeMatch[1]) parts.push(<span key={key++}>{codeMatch[1]}</span>);
        parts.push(<code key={key++} style={{ backgroundColor: 'rgba(0,0,0,0.08)', padding: '1px 5px', borderRadius: '4px', fontSize: '0.85em', fontFamily: 'monospace' }}>{codeMatch[2]}</code>);
        remaining = codeMatch[3];
        continue;
      }
      // Italic: *text*
      const italicMatch = remaining.match(/^(.*?)\*(.+?)\*(.*)/s);
      if (italicMatch) {
        if (italicMatch[1]) parts.push(<span key={key++}>{italicMatch[1]}</span>);
        parts.push(<em key={key++}>{italicMatch[2]}</em>);
        remaining = italicMatch[3];
        continue;
      }
      parts.push(<span key={key++}>{remaining}</span>);
      break;
    }

    // Bullet point line
    if (line.startsWith('• ') || line.startsWith('- ') || line.match(/^\d+\.\s/)) {
      return (
        <div key={lineIdx} style={{ display: 'flex', gap: '0.4rem', marginBottom: '2px' }}>
          <span style={{ flexShrink: 0, color: 'var(--saffron)', fontWeight: 700, marginTop: '1px' }}>
            {line.startsWith('• ') ? '•' : line.startsWith('- ') ? '•' : line.match(/^(\d+\.)/)?.[1] || '•'}
          </span>
          <span style={{ flex: 1 }}>
            {parts.length > 0 ? parts : line.replace(/^[•-]\s|^\d+\.\s/, '')}
          </span>
        </div>
      );
    }

    return (
      <div key={lineIdx} style={{ minHeight: line.trim() === '' ? '0.5rem' : undefined }}>
        {parts.length > 0 ? parts : line || null}
      </div>
    );
  });
}

export function ChatbotAssistant({
  isOpen,
  onClose,
  onToggleOpen,
  onViewSchemeDetails,
  onOpenHelpline,
  onOpenBankFinder,
  savedSchemeIds = [],
  onToggleSaveScheme,
  appLanguage = 'en',
  theme = 'galaxy',
  hasCompareWidget = false
}) {
  const isGalaxy = theme === 'galaxy';
  const isCyber = theme === 'cyber';
  const botAccentColor = isGalaxy ? '#c084fc' : isCyber ? '#00f2fe' : '#3b82f6';
  const botGlowShadow = isGalaxy ? '0 0 16px rgba(168, 85, 247, 0.65)' : isCyber ? '0 0 16px rgba(0, 242, 254, 0.75)' : '0 0 14px rgba(59, 130, 246, 0.5)';
  const botBadgeBg = isGalaxy ? '#a855f7' : isCyber ? '#00f2fe' : '#2563eb';
  const botBadgeText = isCyber ? '#060515' : '#ffffff';
  const botBadgeLabel = '24/7 AI';

  // Full-screen by default as requested!
  const [isFullScreen, setIsFullScreen] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [language, setLanguage] = useState(appLanguage);
  const [botAvatarSrc] = useState(botAvatarImg);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState(null);
  const recognitionRef = useRef(null);
  const voiceTimerRef = useRef(null);

  // Live Internet & Online AI Integration State
  const [isOnline, setIsOnline] = useState(() => isDeviceOnline());
  const [isLiveAiSearching, setIsLiveAiSearching] = useState(false);
  const [showAiSettings, setShowAiSettings] = useState(false);
  const [customApiKey, setCustomApiKey] = useState(() => getCustomApiKey());
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [aiStatusNotice, setAiStatusNotice] = useState(null);

  const showNotice = (text, tone = 'info') => {
    setAiStatusNotice({ text, tone });
    setTimeout(() => setAiStatusNotice(null), 4000);
  };

  // Online / Offline Connectivity Monitor
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  // Guided Eligibility Wizard state
  const [, setWizardStepIndex] = useState(-1);
  const [wizardProfile, setWizardProfile] = useState({
    course: '',
    state: '',
    income: null,
    category: '',
    gender: '',
    institution: ''
  });

  // Conversation memory
  const [sessionContext, setSessionContext] = useState({
    lastMatchedSchemes: [],
    lastQueryTopic: '',
    state: '',
    category: ''
  });

  // Analytics & Admin modal
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [analyticsData, setAnalyticsData] = useState(getChatAnalytics());
  const [unansweredList, setUnansweredList] = useState(getUnansweredQueries());

  // In-chat Reminder Form state
  const [reminderContact, setReminderContact] = useState('');
  const [reminderType, setReminderType] = useState('email');
  const [reminderSchemeName] = useState('Upcoming Scholarships');
  const [reminderSavedStatus, setReminderSavedStatus] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to bottom on message updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const showVoiceStatus = (text, tone = 'info', autoClearMs = 4500) => {
    if (voiceTimerRef.current) clearTimeout(voiceTimerRef.current);
    setVoiceStatus(text ? { text, tone } : null);
    if (text && autoClearMs > 0) {
      voiceTimerRef.current = setTimeout(() => {
        setVoiceStatus(null);
      }, autoClearMs);
    }
  };

  const handleVoiceToggle = async () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showVoiceStatus('Voice input requires Chrome, Edge, or Safari.', 'warning');
      return;
    }

    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListening(false);
      setVoiceStatus(null);
      return;
    }

    // Request mic permission upfront so browser prompts clearly and surfaces device errors
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch (err) {
        const errName = err?.name || '';
        if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
          showVoiceStatus('Microphone access blocked. Allow mic permission in your browser address bar.', 'warning', 6000);
        } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
          showVoiceStatus('No microphone detected. Please connect a mic and try again.', 'warning', 6000);
        } else {
          showVoiceStatus('Could not access microphone. Check browser mic settings.', 'warning', 5000);
        }
        return;
      }
    }

    try {
      const recognition = new SpeechRecognition();
      const speechLocale = getSpeechLocale(language);
      const selectedLang = CURRENCY_LANGUAGES.find((l) => l.code === language);
      const langLabel = selectedLang ? selectedLang.nativeName : 'English';

      recognition.lang = speechLocale;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognitionRef.current = recognition;

      let hadError = false;

      recognition.onstart = () => {
        setIsListening(true);
        showVoiceStatus(`Listening in ${langLabel} (${speechLocale})... Speak now`, 'listening', 0);
      };

      recognition.onresult = (event) => {
        const results = event.results;
        if (!results || results.length === 0) return;

        let transcript = '';
        let isFinal = false;
        for (let i = 0; i < results.length; i++) {
          transcript += results[i][0]?.transcript || '';
          if (results[i].isFinal) isFinal = true;
        }

        const cleanTranscript = transcript.trim();
        if (cleanTranscript) {
          setInputText(cleanTranscript);
        }

        if (isFinal) {
          setIsListening(false);
          setVoiceStatus(null);
          if (cleanTranscript) {
            handleSendMessage(cleanTranscript);
          }
        }
      };

      recognition.onerror = (event) => {
        hadError = true;
        setIsListening(false);
        const code = event?.error || '';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          showVoiceStatus('Microphone permission denied. Enable mic access in browser settings.', 'warning', 6000);
        } else if (code === 'audio-capture') {
          showVoiceStatus('No working microphone found on this device.', 'warning', 5000);
        } else if (code === 'no-speech') {
          showVoiceStatus('No speech detected. Tap the mic and speak clearly.', 'warning', 4000);
        } else if (code === 'network') {
          showVoiceStatus('Voice recognition service unavailable offline or blocked.', 'warning', 5000);
        } else if (code !== 'aborted') {
          showVoiceStatus('Could not capture voice. Please try again.', 'warning', 4000);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        if (!hadError) {
          setVoiceStatus((prev) => (prev?.tone === 'listening' ? null : prev));
        }
      };

      recognition.start();
    } catch {
      setIsListening(false);
      showVoiceStatus('Unable to start microphone right now.', 'warning');
    }
  };

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Auto-collapse sidebar on small mobile screens
  useEffect(() => {
    const checkWidth = () => {
      if (typeof window !== 'undefined' && window.innerWidth < 840) {
        setIsSidebarOpen(false);
      }
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  // Stop microphone cleanly when closing chat or unmounting
  useEffect(() => {
    if (!isOpen && recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {}
      setIsListening(false);
      setVoiceStatus(null);
    }
    return () => {
      if (voiceTimerRef.current) clearTimeout(voiceTimerRef.current);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
    };
  }, [isOpen]);

  // Initial welcome message — run once on mount
  useEffect(() => {
    resetChat(appLanguage || language);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync language when parent app changes it
  useEffect(() => {
    if (appLanguage && appLanguage !== language) {
      setLanguage(appLanguage);
      resetChat(appLanguage);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appLanguage]);

  const getUserGreeting = (lang = language) => {
    let name = '';
    try {
      name = localStorage.getItem('shrie_user_name') || '';
      if (!name) {
        const wizardData = JSON.parse(localStorage.getItem('shrie_wizard_form_data') || '{}');
        if (wizardData && wizardData.name && wizardData.name.trim()) name = wizardData.name.trim();
      }
    } catch {}

    const cleanName = name ? ` ${name.trim()}` : '';
    const greetFn = CHAT_GREETINGS[lang] || CHAT_GREETINGS.en;
    return greetFn(cleanName);
  };

  const resetChat = (lang = language) => {
    setWizardStepIndex(-1);
    setWizardProfile({
      course: '',
      state: '',
      income: null,
      category: '',
      gender: '',
      institution: ''
    });
    setSessionContext({
      lastMatchedSchemes: [],
      lastQueryTopic: '',
      state: '',
      category: ''
    });

    setMessages([
      {
        id: 'welcome_1',
        sender: 'bot',
        text: getUserGreeting(lang),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quickChips: [
          { id: 'quiz', label: lang === 'kn' ? '🎯 ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ' : lang === 'hi' ? '🎯 पात्रता चेक करें' : `🎯 ${t('checkEligibility', lang)}`, action: 'start_quiz' },
          { id: 'karnataka', label: lang === 'kn' ? '🏛️ ಸ್ಕಾಲರ್‌ಶಿಪ್‌ಗಳು' : lang === 'hi' ? '🏛️ छात्रवृत्तियाँ' : `🏛️ ${t('cat_scholarships', lang)}`, query: 'Which scholarships are currently open?' },
          { id: 'loans', label: lang === 'kn' ? '🏦 ಶೈಕ್ಷಣಿಕ ಸಾಲಗಳು' : lang === 'hi' ? '🏦 शिक्षा ऋण' : '🏦 Education Loans', query: 'What education loan schemes are available?' },
          { id: 'nsp_docs', label: lang === 'kn' ? '📑 ಅಗತ್ಯ ದಾಖಲೆಗಳು' : lang === 'hi' ? '📑 आवश्यक दस्तावेज' : '📑 Required Documents', query: 'What documents are needed for scholarship applications?' }
        ]
      }
    ]);
  };

  // Start the interactive 6-step eligibility flow
  const handleStartWizard = () => {
    setWizardStepIndex(0);
    const firstStep = ELIGIBILITY_WIZARD_STEPS[0];
    const qText = firstStep.question[language] || firstStep.question.en;

    const userMsg = {
      id: createMsgId('usr'),
      sender: 'user',
      text: language === 'kn' ? 'ನನ್ನ ಅರ್ಹತಾ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ (ಪ್ರಶ್ನಾವಳಿ)' : language === 'hi' ? 'मेरी पात्रता के अनुसार योजनाएँ खोजें' : 'Check my eligibility with step-by-step questions',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const botStepMsg = {
      id: createMsgId('bot_wiz'),
      sender: 'bot',
      text: `**Step 1 of ${ELIGIBILITY_WIZARD_STEPS.length}:** ${qText}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      wizardStep: 0,
      options: firstStep.options
    };

    setMessages(prev => [...prev, userMsg, botStepMsg]);
  };

  // Handle choice in the Guided Eligibility Flow
  const handleWizardChoice = (stepIndex, option) => {
    const currentStepDef = ELIGIBILITY_WIZARD_STEPS[stepIndex];
    const updatedProfile = {
      ...wizardProfile,
      [currentStepDef.id]: option.val !== undefined ? option.val : (option.queryVal || option.label)
    };
    setWizardProfile(updatedProfile);

    // Record user answer in chat
    const userMsg = {
      id: createMsgId('usr'),
      sender: 'user',
      text: option.label,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const nextStepIndex = stepIndex + 1;

    if (nextStepIndex < ELIGIBILITY_WIZARD_STEPS.length) {
      setWizardStepIndex(nextStepIndex);
      const nextStepDef = ELIGIBILITY_WIZARD_STEPS[nextStepIndex];
      const qText = nextStepDef.question[language] || nextStepDef.question.en;

      const botStepMsg = {
        id: createMsgId('bot_wiz'),
        sender: 'bot',
        text: `**Step ${nextStepIndex + 1} of ${ELIGIBILITY_WIZARD_STEPS.length}:** ${qText}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        wizardStep: nextStepIndex,
        options: nextStepDef.options
      };

      setMessages(prev => [...prev, userMsg, botStepMsg]);
    } else {
      // Completed all steps -> Evaluate schemes!
      setWizardStepIndex(-1);
      setIsTyping(true);

      setTimeout(() => {
        setIsTyping(false);
        const matches = evaluateInteractiveProfile(updatedProfile);
        const topMatches = matches.slice(0, 5);

        let resultText = '';
        if (language === 'kn') {
          resultText = `🎉 **ಅಭಿನಂದನೆಗಳು! ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುವ ${matches.length} ಯೋಜನೆಗಳು ದೊರೆತಿವೆ.**\n\n` +
            `• **ಕೋರ್ಸ್:** ${updatedProfile.course}\n` +
            `• **ರಾಜ್ಯ:** ${updatedProfile.state}\n` +
            `• **ವರ್ಗ:** ${updatedProfile.category} | **ಆದಾಯ ಮಿತಿ:** ಹೊಂದಾಣಿಕೆಯಾಗಿದೆ\n\n` +
            `ಕೆಳಗಿನ ಯೋಜನೆಗಳಿಗೆ ನೀವು ನೇರವಾಗಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು:`;
        } else if (language === 'hi') {
          resultText = `🎉 **बधाई हो! आपकी प्रोफ़ाइल के अनुसार ${matches.length} योजनाएँ उपलब्ध हैं।**\n\n` +
            `• **कोर्स:** ${updatedProfile.course}\n` +
            `• **राज्य:** ${updatedProfile.state}\n` +
            `• **श्रेणी:** ${updatedProfile.category}\n\n` +
            `नीचे दी गई योजनाओं में आप सीधे आधिकारिक पोर्टल पर आवेदन कर सकते हैं:`;
        } else {
          resultText = `🎉 **Great news! We found ${matches.length} matching schemes for your profile.**\n\n` +
            `• **Course / Level:** ${updatedProfile.course}\n` +
            `• **Domicile State:** ${updatedProfile.state}\n` +
            `• **Category:** ${updatedProfile.category}\n\n` +
            `Here are the top recommended scholarships with direct application portals and deadlines:`;
        }

        const botResultMsg = {
          id: createMsgId('bot_res'),
          sender: 'bot',
          text: resultText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          matchedSchemes: topMatches,
          sources: [
            { title: 'National Scholarship Portal (NSP)', url: 'https://scholarships.gov.in', domain: 'scholarships.gov.in' },
            { title: 'State Scholarships Central Directory', url: 'https://myscheme.gov.in', domain: 'myscheme.gov.in' }
          ],
          showReminderSignup: true,
          quickChips: [
            { id: 'docs', label: '📑 Required Documents Checklist', query: 'What documents are required for these schemes?' },
            { id: 'steps', label: '🚀 How to Apply Step-by-Step', query: 'What is the step-by-step application process?' },
            { id: 'restart', label: '🔄 Check with Different Criteria', action: 'start_quiz' }
          ]
        };

        setSessionContext(prev => ({
          ...prev,
          lastMatchedSchemes: topMatches,
          state: updatedProfile.state,
          category: updatedProfile.category
        }));

        setMessages(prev => [...prev, userMsg, botResultMsg]);
        logChatQuery('Interactive Eligibility Finder Completed', 'interactive_wizard', true, language);
        setAnalyticsData(getChatAnalytics());
      }, 700);
    }
  };

  // Submit free text query with Live Internet & Local Dual Engine
  const handleSendMessage = async (textToSend = inputText) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    // Detect language of message if not explicitly set
    const detected = detectLanguage(trimmed);
    const activeLang = language || detected || 'en';

    const userMsg = {
      id: createMsgId('usr'),
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // 1. Fast local verification from national schemes knowledge base
    const localResult = searchSchemesKnowledgeBase(trimmed, activeLang, sessionContext);

    let finalAnswer = localResult.answer;
    let isLiveResult = false;
    let liveEngine = null;

    // Determine if query warrants live online AI retrieval:
    // Either local database fell back, or query specifically asks for latest / online updates
    const isLiveSearchWanted = localResult.isFallback || 
      /\b(latest|current|recent|new|update|2026|news|online|internet|google|website|apply now|portal link)\b/i.test(trimmed);

    if (isLiveSearchWanted && isDeviceOnline()) {
      setIsLiveAiSearching(true);
      try {
        const liveAiAnswer = await fetchLiveInternetAnswer(trimmed, activeLang);
        if (liveAiAnswer && liveAiAnswer.text) {
          finalAnswer = liveAiAnswer.text;
          isLiveResult = true;
          liveEngine = liveAiAnswer.engine;
        }
      } catch (err) {
        console.warn('Live AI search failed, using local database:', err);
      } finally {
        setIsLiveAiSearching(false);
      }
    }

    setIsTyping(false);

    // Update session memory
    setSessionContext(prev => ({
      ...prev,
      lastMatchedSchemes: localResult.matchedSchemes || prev.lastMatchedSchemes,
      lastQueryTopic: localResult.intent
    }));

    // Log analytics
    logChatQuery(trimmed, localResult.intent, !localResult.isFallback || isLiveResult, activeLang);
    setAnalyticsData(getChatAnalytics());
    if (localResult.isFallback && !isLiveResult) {
      setUnansweredList(getUnansweredQueries());
    }

    const botMsg = {
      id: createMsgId('bot'),
      sender: 'bot',
      text: finalAnswer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      matchedSchemes: localResult.matchedSchemes,
      sources: localResult.sources || [
        { title: 'National Scholarship Portal', url: 'https://scholarships.gov.in', domain: 'scholarships.gov.in' },
        { title: 'myScheme Official Portal', url: 'https://myscheme.gov.in', domain: 'myscheme.gov.in' },
        { title: 'DBT Bharat National Portal', url: 'https://dbtbharat.gov.in', domain: 'dbtbharat.gov.in' }
      ],
      isFallback: localResult.isFallback && !isLiveResult,
      isLiveResult,
      liveEngine,
      showReminderSignup: localResult.showReminderSignup,
      quickChips: localResult.quickChips || (localResult.isFallback && !isLiveResult
        ? [
            { id: 'quiz', label: '🎯 Eligibility Quiz', action: 'start_quiz' },
            { id: 'esc_mail', label: '📧 Email Helpdesk', action: 'email' },
            { id: 'esc_help', label: '📞 National Helplines', action: 'helpline' }
          ]
        : [
            { id: 'quiz', label: '🎯 Eligibility Quiz', action: 'start_quiz' },
            { id: 'deadlines', label: '⏰ Deadlines This Month', query: 'Which scholarships close this month?' },
            { id: 'docs', label: '📑 Required Documents', query: 'What documents are needed for these?' },
            { id: 'mistakes', label: '⚠️ Common Mistakes to Avoid', query: 'What are the common mistakes in scholarship applications?' }
          ])
    };

    setMessages(prev => [...prev, botMsg]);
  };

  // Handle Quick Chips clicks
  const handleChipClick = (chip) => {
    if (chip.action === 'start_quiz') {
      handleStartWizard();
    } else if (chip.action === 'escalate') {
      handleEscalateToHuman();
    } else if (chip.action === 'email') {
      openEmailSupport();
    } else if (chip.action === 'helpline') {
      if (onOpenHelpline) onOpenHelpline();
    } else if (chip.action === 'bank_finder') {
      if (onOpenBankFinder) onOpenBankFinder();
    } else if (chip.query) {
      handleSendMessage(chip.query);
    }
  };

  // Handle Human Escalation
  const handleEscalateToHuman = () => {
    const userMsg = {
      id: createMsgId('usr'),
      sender: 'user',
      text: language === 'kn' ? 'ನನ್ನನ್ನು ಮಾನವ ಅಧಿಕಾರಿಗೆ ವರ್ಗಾಯಿಸಿ' : language === 'hi' ? 'मुझे मानव सहायता अधिकारी से जोड़ें' : 'Connect me with human helpdesk support',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const escalationText = language === 'kn'
      ? `**ಮಾನವ ಬೆಂಬಲ ಮತ್ತು ಕುಂದುಕೊರತೆ ನಿವಾರಣೆ (Human Escalation):**\n\n` +
        `ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ತಿರಸ್ಕೃತವಾಗಿದ್ದರೆ ಅಥವಾ ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಗಳಿದ್ದರೆ ನೀವು ನಮ್ಮೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಬಹುದು:\n\n` +
        `• **ಇಮೇಲ್ ಸಹಾಯವಾಣಿ:** grievance@igenite.gov.in ಗೆ ನಿಮ್ಮ ವಿವರ ಕಳುಹಿಸಿ.\n` +
        `• **ರಾಷ್ಟ್ರೀಯ ಟೋಲ್-ಫ್ರೀ:** NSP (0120-6619540) | ಕರ್ನಾಟಕ SSP (1902)`
      : language === 'hi'
      ? `**मानव सहायता एवं शिकायत निवारण (Human Escalation):**\n\n` +
        `यदि आपका आवेदन अस्वीकृत हो गया है या कोई जटिल तकनीकी समस्या है, तो आप नीचे दिए गए माध्यमों से संपर्क कर सकते हैं:\n\n` +
        `• **ईमेल सहायता:** grievance@igenite.gov.in पर विवरण भेजें।\n` +
        `• **राष्ट्रीय टोल-फ्री:** NSP (0120-6619540) | राष्ट्रीय हेल्पलाइन (1800-11-2001)`
      : `**Human Escalation & Grievance Resolution:**\n\n` +
        `For complicated edge cases, rejected scholarship appeals, or Aadhaar seeding discrepancies, connect with our dedicated human helpdesk:\n\n` +
        `• **Email Grievance Desk:** grievance@igenite.gov.in with CPGRAMS ticket logging.\n` +
        `• **National Toll-Free Helplines:** NSP (0120-6619540) | DBT Bharat (1800-11-2001)`;

    const botMsg = {
      id: createMsgId('bot'),
      sender: 'bot',
      text: escalationText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isFallback: true,
      quickChips: [
        { id: 'mail', label: '📧 Send Grievance Email', action: 'email' },
        { id: 'help', label: '📞 National Helplines Directory', action: 'helpline' }
      ]
    };

    setMessages(prev => [...prev, userMsg, botMsg]);
  };

  const openEmailSupport = () => {
    const subject = encodeURIComponent(`Scholarship Query Escalation - Academic Year 2026-27`);
    const body = encodeURIComponent(
      `Dear IGENITE Support Desk,\n\nI need human guidance on the following matter:\nTopic: ${sessionContext.lastQueryTopic || 'Application edge case'}\nState: ${sessionContext.state || 'Karnataka/All India'}\nCategory: ${sessionContext.category || 'General/SC/ST/OBC'}\n\nPlease review and guide me.\nThank you.`
    );
    window.open(`mailto:grievance@igenite.gov.in?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
  };

  // Feedback handler (Thumbs Up / Down)
  const handleFeedback = (isHelpful, msgId) => {
    logFeedback(isHelpful, msgId);
    setAnalyticsData(getChatAnalytics());
    setMessages(prev =>
      prev.map(m => (m.id === msgId ? { ...m, feedbackRecorded: isHelpful ? 'up' : 'down' } : m))
    );
  };

  // Handle in-chat reminder registration
  const handleSaveReminder = (e) => {
    e.preventDefault();
    if (!reminderContact.trim()) return;

    registerSchemeReminder(reminderContact.trim(), reminderSchemeName, reminderType);
    setReminderSavedStatus(true);
    setAnalyticsData(getChatAnalytics());
    setTimeout(() => {
      setReminderContact('');
    }, 2500);
  };

  // Download Analytics report as JSON
  const handleDownloadAnalytics = () => {
    const report = {
      project: 'IGENITE - National Schemes & Scholarships Assistant',
      generatedAt: new Date().toISOString(),
      analytics: analyticsData,
      unansweredQueries: unansweredList
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `igenite-assistant-analytics-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* 1. Floating Launcher Button (Bottom-Right, Redesigned & Interactive) */}
      {!isOpen && (
        <div style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 95 }}>
          {/* Playful Floating Greeting Tooltip (Hidden when Compare Widget is active above launcher) */}
          {!hasCompareWidget && (
            <div
              className="chatbot-preview-tooltip"
              style={{
                borderColor: botAccentColor,
                boxShadow: botGlowShadow
              }}
            >
              <Sparkles size={14} style={{ color: '#f97316' }} />
              <span>Need scheme or scholarship help? Ask IGENITE AI!</span>
            </div>
          )}

          <div
            onClick={onToggleOpen}
            className="chatbot-launcher-glow animate-fade-in-up"
            style={{
              color: '#ffffff',
              borderRadius: 'var(--radius-full)',
              padding: '0.75rem 1.35rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              cursor: 'pointer',
              borderColor: botAccentColor,
              boxShadow: botGlowShadow
            }}
            title="Open 24/7 IGENITE AI Scholarship & Scheme Assistant"
          >
            {/* Glowing Bot Avatar */}
            <div style={{ position: 'relative', display: 'flex' }}>
              <span
                style={{
                  position: 'absolute',
                  inset: -3,
                  borderRadius: '50%',
                  backgroundColor: botAccentColor,
                  opacity: 0.75,
                  animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite'
                }}
              />
              <img
                src={botAvatarSrc}
                alt="IGENITE AI Avatar"
                decoding="async"
                style={{
                  position: 'relative',
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: `2px solid ${botAccentColor}`,
                  boxShadow: botGlowShadow
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ fontSize: '0.96rem', fontWeight: 800, letterSpacing: '-0.01em', color: '#ffffff' }}>
                  IGENITE AI
                </span>
                <span
                  style={{
                    backgroundColor: botBadgeBg,
                    color: botBadgeText,
                    fontSize: '0.62rem',
                    fontWeight: 900,
                    padding: '0.12rem 0.45rem',
                    borderRadius: 'var(--radius-full)',
                    letterSpacing: '0.04em',
                    boxShadow: `0 0 8px ${botAccentColor}`
                  }}
                >
                  {botBadgeLabel}
                </span>
              </div>
              <span style={{ fontSize: '0.74rem', opacity: 0.9, fontWeight: 500, color: '#e2e8f0' }}>
                {language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಹಾಯಕ' : language === 'hi' ? 'योजना एवं छात्रवृत्ति सहायक' : 'Eligibility & Application Guide'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 2. Interactive Chat Window (Full-Screen Studio or Compact Dock) */}
      {isOpen && (
        <div
          className={isFullScreen ? "chatbot-fullscreen-container" : "chatbot-compact-container"}
          role="dialog"
          aria-modal="true"
          aria-label="IGENITE AI Assistant"
        >
          {/* Top Indian Tricolor Accent Line */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '3.5px',
            background: 'linear-gradient(90deg, #ff9933 0%, #ffffff 50%, #138808 100%)',
            zIndex: 30
          }} />

          {/* Left AI Navigation Sidebar (Full-Screen Mode) */}
          {isFullScreen && isSidebarOpen && (
            <aside
              style={{
                width: '310px',
                minWidth: '290px',
                maxWidth: '330px',
                height: '100%',
                backgroundColor: 'var(--bg-card)',
                borderRight: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                zIndex: 20,
                boxShadow: '4px 0 24px rgba(0, 0, 0, 0.04)',
                position: 'relative'
              }}
            >
              {/* Sidebar Header & Brand */}
              <div style={{ padding: '1.25rem 1.15rem 1rem', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{ position: 'relative' }}>
                      <img
                        src={botAvatarSrc}
                        alt="IGENITE AI"
                        decoding="async"
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: '12px',
                          objectFit: 'cover',
                          border: `2px solid ${botAccentColor}`,
                          boxShadow: botGlowShadow
                        }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          bottom: -2,
                          right: -2,
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          backgroundColor: botAccentColor,
                          border: '2px solid var(--bg-card)',
                          boxShadow: `0 0 6px ${botAccentColor}`
                        }}
                      />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ fontSize: '1rem', fontWeight: 900, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
                          IGENITE AI
                        </span>
                        <span
                          style={{
                            backgroundColor: botBadgeBg,
                            color: botBadgeText,
                            fontSize: '0.62rem',
                            fontWeight: 900,
                            padding: '0.12rem 0.45rem',
                            borderRadius: 'var(--radius-full)',
                            letterSpacing: '0.04em',
                            boxShadow: `0 0 6px ${botAccentColor}`
                          }}
                        >
                          RAG 2.0
                        </span>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '2px' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: botAccentColor, boxShadow: `0 0 6px ${botAccentColor}`, display: 'inline-block' }} />
                        <span>National Scheme Hub</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsSidebarOpen(false)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: '0.35rem',
                      display: 'flex',
                      alignItems: 'center',
                      borderRadius: '8px'
                    }}
                    title="Collapse Sidebar"
                  >
                    <PanelLeftClose size={18} />
                  </button>
                </div>

                {/* Primary Action Button: New Chat */}
                <button
                  onClick={() => resetChat(language)}
                  style={{
                    width: '100%',
                    marginTop: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '0.65rem 1rem',
                    borderRadius: '12px',
                    backgroundColor: 'var(--primary)',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',
                    transition: 'all 0.2s ease'
                  }}
                  className="hover-lift"
                >
                  <RotateCcw size={15} />
                  <span>+ New Conversation</span>
                </button>
              </div>

              {/* Scrollable Quick Guided Discoveries */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 0.5rem 0.35rem' }}>
                  Guided Explorations
                </div>

                {[
                  { icon: '🎯', label: '5-Question Eligibility Quiz', action: 'start_quiz' },
                  { icon: '🏦', label: 'Bank Loans & CSIS Subsidy', query: 'What are the education loan schemes and interest subsidies available?' },
                  { icon: '🏛️', label: 'Karnataka SSP Post-Matric SC', query: 'Am I eligible for post-matric SC scholarship in Karnataka?' },
                  { icon: '👩‍🎓', label: '1st Year BSc Girls Schemes', query: 'Which schemes are open for 1st year BSc girls?' },
                  { icon: '📑', label: 'NSP Pre-Matric Documents', query: 'What documents are needed for NSP pre-matric scholarship?' },
                  { icon: '⏰', label: 'Scholarships Closing This Month', query: 'Which scholarships close this month?' },
                  { icon: '⚠️', label: 'Avoid Top 5 Application Mistakes', query: 'What are the common mistakes in NSP application?' },
                  { icon: '💳', label: 'NPCI & DBT Bank Seeding Check', query: 'How to seed Aadhaar with bank for scholarship DBT?' },
                  { icon: '🛕', label: '8 Religions & Minority Concessions', query: 'What scholarships and schemes exist for religious minorities?' }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (item.action === 'start_quiz') handleStartWizard();
                      else handleSendMessage(item.query);
                    }}
                    className="chatbot-sidebar-btn"
                  >
                    <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                    <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.label}</span>
                    <ChevronRight size={13} style={{ color: 'var(--text-muted)', opacity: 0.6 }} />
                  </button>
                ))}
              </div>

              {/* Language Switcher & Utilities */}
              <div style={{ padding: '0.95rem 1rem', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-muted)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Conversation Language
                  </span>
                  <span style={{ fontSize: '0.62rem', fontWeight: 700, color: 'var(--primary)' }}>
                    22 Official + EN
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    backgroundColor: 'var(--bg-card)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.35rem 0.6rem',
                    border: '1px solid var(--border-color)',
                    marginBottom: '0.75rem'
                  }}
                >
                  <Globe size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <select
                    aria-label="Conversation Language"
                    value={language}
                    onChange={(e) => {
                      const nextLang = e.target.value;
                      setLanguage(nextLang);
                      resetChat(nextLang);
                    }}
                    style={{
                      flex: 1,
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: 'var(--text-main)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {CURRENCY_LANGUAGES.map((item) => (
                      <option key={item.code} value={item.code} style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-main)' }}>
                        {item.nativeName} ({item.name})
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '0.45rem' }}>
                  <button
                    onClick={() => setShowAnalyticsModal(true)}
                    style={{
                      flex: 1,
                      padding: '0.5rem 0.75rem',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-main)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.35rem',
                      cursor: 'pointer'
                    }}
                    title="Audit Analytics"
                  >
                    <BarChart2 size={13} />
                    <span>Audit</span>
                  </button>
                </div>
              </div>
            </aside>
          )}

          {/* Main Central Workspace */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              backgroundColor: 'var(--bg-page)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Top Workspace Header */}
            <div
              style={{
                padding: '0.85rem 1.25rem',
                background: isFullScreen 
                  ? 'var(--bg-card)' 
                  : 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)',
                color: isFullScreen ? 'var(--text-main)' : '#ffffff',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                zIndex: 10
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {isFullScreen && !isSidebarOpen && (
                  <button
                    onClick={() => setIsSidebarOpen(true)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: '0.35rem',
                      display: 'flex',
                      alignItems: 'center',
                      borderRadius: '8px'
                    }}
                    title="Open Sidebar"
                  >
                    <PanelLeftOpen size={20} />
                  </button>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div style={{ position: 'relative' }}>
                    <img
                      src={botAvatarSrc}
                      alt="IGENITE AI"
                      decoding="async"
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: `2px solid ${botAccentColor}`,
                        boxShadow: botGlowShadow
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        backgroundColor: botAccentColor,
                        border: '2px solid var(--bg-card)',
                        boxShadow: `0 0 6px ${botAccentColor}`
                      }}
                    />
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <h3 style={{ fontSize: '0.98rem', fontWeight: 800, margin: 0, color: isFullScreen ? 'var(--text-main)' : '#ffffff' }}>
                        IGENITE AI Scholarship Navigator
                      </h3>
                      <span
                        style={{
                          backgroundColor: isOnline ? 'rgba(34, 197, 94, 0.15)' : 'rgba(148, 163, 184, 0.2)',
                          color: isOnline ? '#15803d' : '#64748b',
                          border: `1px solid ${isOnline ? 'rgba(34, 197, 94, 0.3)' : 'rgba(148, 163, 184, 0.3)'}`,
                          fontSize: '0.64rem',
                          fontWeight: 800,
                          padding: '0.12rem 0.5rem',
                          borderRadius: 'var(--radius-full)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}
                        title={isOnline ? "Connected to Internet: Real-time government portal search active" : "Offline: Verified portal schemes active"}
                      >
                        <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: isOnline ? '#22c55e' : '#94a3b8', display: 'inline-block' }} />
                        <span>{isOnline ? 'Live Internet AI' : 'Offline Mode'}</span>
                      </span>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: isFullScreen ? 'var(--text-muted)' : 'rgba(255, 255, 255, 0.85)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <ShieldCheck size={12} style={{ color: '#22c55e' }} />
                      <span>{isOnline ? 'Dual-Engine: National Portals + Real-time Web Search' : 'Verified Schemes Active'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons on Right Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                {/* Live Internet AI Settings Toggle */}
                <button
                  onClick={() => setShowAiSettings(prev => !prev)}
                  style={{
                    background: showAiSettings ? 'var(--primary)' : (isFullScreen ? 'var(--bg-muted)' : 'rgba(255, 255, 255, 0.12)'),
                    border: '1px solid var(--border-color)',
                    color: showAiSettings ? '#ffffff' : (isFullScreen ? 'var(--text-main)' : '#ffffff'),
                    padding: '0.35rem 0.65rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.74rem',
                    fontWeight: 700
                  }}
                  title="Internet AI & Live Search Settings"
                >
                  <Globe size={14} style={{ color: isOnline ? '#22c55e' : '#94a3b8' }} />
                  <span style={{ display: 'none', md: 'inline' }}>Live AI</span>
                </button>

                {/* Language selector when in compact mode */}
                {!isFullScreen && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      backgroundColor: 'rgba(255, 255, 255, 0.12)',
                      borderRadius: 'var(--radius-full)',
                      padding: '2px 8px',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      marginRight: '0.35rem',
                      maxWidth: '130px'
                    }}
                  >
                    <select
                      aria-label="Conversation Language"
                      value={language}
                      onChange={(e) => {
                        const nextLang = e.target.value;
                        setLanguage(nextLang);
                        resetChat(nextLang);
                      }}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: '#ffffff',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        width: '100%'
                      }}
                    >
                      {CURRENCY_LANGUAGES.map((item) => (
                        <option key={item.code} value={item.code} style={{ color: '#0f172a', backgroundColor: '#ffffff' }}>
                          {item.nativeName} ({item.name})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Reset / Clear Chat */}
                <button
                  onClick={() => resetChat(language)}
                  style={{
                    background: isFullScreen ? 'var(--bg-muted)' : 'rgba(255, 255, 255, 0.12)',
                    border: '1px solid var(--border-color)',
                    color: isFullScreen ? 'var(--text-main)' : '#ffffff',
                    width: 32,
                    height: 32,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.15s ease'
                  }}
                  title="Reset Conversation"
                >
                  <RotateCcw size={15} />
                </button>

                {/* Toggle View Mode: Full-Screen ⮂ Compact */}
                <button
                  onClick={() => setIsFullScreen(!isFullScreen)}
                  style={{
                    background: isFullScreen ? 'var(--bg-muted)' : 'rgba(255, 255, 255, 0.12)',
                    border: '1px solid var(--border-color)',
                    color: isFullScreen ? 'var(--text-main)' : '#ffffff',
                    width: 32,
                    height: 32,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.15s ease'
                  }}
                  title={isFullScreen ? 'Switch to Compact Floating Mode' : 'Expand to Full Screen Studio'}
                >
                  {isFullScreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                </button>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  style={{
                    background: isFullScreen ? 'var(--bg-muted)' : 'rgba(255, 255, 255, 0.12)',
                    border: '1px solid var(--border-color)',
                    color: isFullScreen ? 'var(--text-main)' : '#ffffff',
                    width: 32,
                    height: 32,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.15s ease'
                  }}
                  title="Close Assistant [Esc]"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Live Internet AI Settings Banner */}
            {showAiSettings && (
              <div
                className="animate-fade-in-up"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderBottom: '1px solid var(--border-color)',
                  padding: '1rem 1.25rem',
                  boxShadow: 'var(--shadow-md)',
                  zIndex: 15
                }}
              >
                <div style={{ maxWidth: '860px', margin: '0 auto' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '0.88rem', color: 'var(--text-main)' }}>
                      <Globe size={16} style={{ color: 'var(--primary)' }} />
                      <span>Live Internet AI & Auto-Search Settings</span>
                    </div>
                    <button
                      onClick={() => setShowAiSettings(false)}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0 }}
                    >
                      <X size={15} />
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', fontSize: '0.82rem' }}>
                    {/* Status Card */}
                    <div style={{ backgroundColor: 'var(--bg-muted)', padding: '0.75rem 0.95rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                        Internet Connection Status:
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: isOnline ? '#15803d' : '#ea580c', fontWeight: 800 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: isOnline ? '#22c55e' : '#ea580c' }} />
                        <span>{isOnline ? 'Online (Real-time Internet Active)' : 'Offline (Verified Schemes Active)'}</span>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                        Active Engine: <strong>Free Zero-Config Live AI (No API key required)</strong>
                      </div>
                    </div>

                    {/* Optional Custom Gemini Key */}
                    <div style={{ backgroundColor: 'var(--bg-muted)', padding: '0.75rem 0.95rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                        Custom Google Gemini API Key (Optional):
                      </div>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <input
                          type="password"
                          placeholder={customApiKey ? "Key saved (leave empty to keep)" : "Paste AIzaSy... key"}
                          value={apiKeyInput}
                          onChange={(e) => setApiKeyInput(e.target.value)}
                          style={{
                            flex: 1,
                            padding: '0.35rem 0.6rem',
                            fontSize: '0.78rem',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'var(--bg-card)',
                            color: 'var(--text-main)'
                          }}
                        />
                        <button
                          onClick={() => {
                            if (apiKeyInput.trim()) {
                              const cleanedKey = apiKeyInput.trim();
                              if (!/^AIza[0-9A-Za-z_-]{20,}$/.test(cleanedKey) && !/^[A-Za-z0-9_-]{20,120}$/.test(cleanedKey)) {
                                showNotice('Invalid API key format. Key must be 20-120 alphanumeric characters.', 'warning');
                                return;
                              }
                              saveCustomApiKey(cleanedKey);
                              setCustomApiKey(cleanedKey);
                              setApiKeyInput('');
                              showNotice('Gemini API key saved for this browser tab session only.', 'success');
                            } else if (customApiKey) {
                              saveCustomApiKey('');
                              setCustomApiKey('');
                              showNotice('Cleared custom key. Returned to Free Zero-Config Live AI.', 'info');
                            }
                          }}
                          className="btn btn-sm btn-primary"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.76rem', fontWeight: 700 }}
                        >
                          {apiKeyInput.trim() ? 'Save Key' : (customApiKey ? 'Clear' : 'Save')}
                        </button>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                        {customApiKey ? 'Session-only key active (auto-clears when tab closes).' : 'Leave empty to use built-in free live search automatically.'}
                      </div>
                      {aiStatusNotice && (
                        <div style={{
                          marginTop: '0.5rem',
                          padding: '0.4rem 0.65rem',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          backgroundColor: aiStatusNotice.tone === 'success' ? 'rgba(34, 197, 94, 0.14)' : aiStatusNotice.tone === 'warning' ? 'rgba(245, 158, 11, 0.14)' : 'rgba(59, 130, 246, 0.14)',
                          color: aiStatusNotice.tone === 'success' ? '#22c55e' : aiStatusNotice.tone === 'warning' ? '#f59e0b' : 'var(--primary)',
                          border: '1px solid currentColor'
                        }}>
                          {aiStatusNotice.text}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Conversation Stream Canvas */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '1.5rem 1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                backgroundColor: 'var(--bg-page)'
              }}
            >
              <div style={{ maxWidth: '860px', width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                
                {/* Message Bubbles */}
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                      gap: '0.45rem',
                      width: '100%'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', maxWidth: msg.sender === 'user' ? '82%' : '100%' }}>
                      {/* Avatar */}
                      {msg.sender === 'bot' && (
                        <img
                          src={botAvatarSrc}
                          alt="Bot"
                          decoding="async"
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            flexShrink: 0,
                            marginTop: '2px',
                            border: `1.5px solid ${botAccentColor}`,
                            boxShadow: `0 0 8px ${botAccentColor}66`
                          }}
                        />
                      )}

                      <div style={{ flex: 1, minWidth: 0 }}>
                        {/* Bubble Container */}
                        <div
                          className={msg.sender === 'user' ? 'chatbot-bubble-user' : 'chatbot-bubble-bot'}
                          style={{
                            fontSize: '0.9rem',
                            lineHeight: 1.6,
                            whiteSpace: 'pre-line'
                          }}
                        >
                          {/* Bot Header inside bubble */}
                          {msg.sender === 'bot' && (
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                marginBottom: '0.65rem',
                                fontSize: '0.74rem',
                                fontWeight: 800,
                                color: 'var(--primary)'
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <Sparkles size={14} style={{ color: '#f97316' }} />
                                <span>IGENITE AI Assistant</span>
                              </div>
                              <span style={{ 
                                fontSize: '0.65rem', 
                                color: msg.isLiveResult ? '#2563eb' : '#15803d', 
                                backgroundColor: msg.isLiveResult ? 'rgba(37, 99, 235, 0.12)' : 'rgba(34, 197, 94, 0.15)', 
                                padding: '0.12rem 0.5rem', 
                                borderRadius: 'var(--radius-full)',
                                border: `1px solid ${msg.isLiveResult ? 'rgba(37, 99, 235, 0.3)' : 'rgba(34, 197, 94, 0.3)'}`
                              }}>
                                {msg.isLiveResult ? 'Live Verified' : 'Verified'}
                              </span>
                            </div>
                          )}

                          {/* Message Body Content */}
                          <div style={{ color: msg.sender === 'user' ? '#ffffff' : 'var(--text-main)', fontWeight: 500 }}>
                            {msg.sender === 'bot' ? renderMarkdown(msg.text) : msg.text}
                          </div>

                          {/* Interactive Wizard Choice Buttons (Radio Grid) */}
                          {msg.options && (
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                                gap: '0.55rem',
                                marginTop: '1rem'
                              }}
                            >
                              {msg.options.map((opt, optIdx) => (
                                <button
                                  key={opt.id}
                                  onClick={() => handleWizardChoice(msg.wizardStep, opt)}
                                  className="card-interactive"
                                  style={{
                                    textAlign: 'left',
                                    padding: '0.75rem 0.95rem',
                                    backgroundColor: 'var(--bg-muted)',
                                    border: '1.5px solid var(--border-color)',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--text-main)',
                                    fontSize: '0.84rem',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    transition: 'all 0.15s ease'
                                  }}
                                >
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                                    <span style={{
                                      width: 22,
                                      height: 22,
                                      borderRadius: '50%',
                                      backgroundColor: 'rgba(37, 99, 235, 0.15)',
                                      color: 'var(--primary)',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      fontSize: '0.72rem',
                                      fontWeight: 800
                                    }}>
                                      {optIdx + 1}
                                    </span>
                                    <span>{opt.label}</span>
                                  </div>
                                  <ChevronRight size={15} style={{ color: 'var(--text-muted)' }} />
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Matching Schemes Recommendation Cards */}
                          {msg.matchedSchemes && msg.matchedSchemes.length > 0 && (
                            <div style={{ marginTop: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                              <div style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                Matching Government Schemes ({msg.matchedSchemes.length}):
                              </div>

                              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
                                {msg.matchedSchemes.map((scheme) => (
                                  <div
                                    key={scheme.id}
                                    style={{
                                      backgroundColor: 'var(--bg-muted)',
                                      borderRadius: 'var(--radius-md)',
                                      padding: '0.95rem',
                                      border: '1px solid var(--border-color)',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '0.65rem',
                                      overflow: 'hidden'
                                    }}
                                  >
                                    <div>
                                      <div style={{ fontSize: '0.94rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.35, wordBreak: 'break-word' }}>
                                        {scheme.name}
                                      </div>
                                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                                        {scheme.ministry || scheme.portalName}
                                      </div>
                                    </div>

                                    {/* Financial Benefit Badge - Wraps cleanly inside card, never overflows */}
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                                      <span
                                        className="badge badge-green"
                                        style={{
                                          fontSize: '0.74rem',
                                          padding: '0.22rem 0.6rem',
                                          fontWeight: 800,
                                          maxWidth: '100%',
                                          whiteSpace: 'normal',
                                          wordBreak: 'break-word',
                                          overflowWrap: 'anywhere',
                                          lineHeight: 1.35,
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '0.35rem'
                                        }}
                                      >
                                        <Banknote size={13} style={{ flexShrink: 0 }} />
                                        <span>{scheme.maxBenefit || 'Direct DBT'}</span>
                                      </span>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                                      <Calendar size={14} style={{ color: '#f97316' }} />
                                      <span>Deadline: <strong style={{ color: 'var(--text-main)' }}>{scheme.deadline}</strong></span>
                                    </div>

                                    {/* Action Buttons */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.25rem' }}>
                                      <button
                                        onClick={() => {
                                          if (onViewSchemeDetails) onViewSchemeDetails(scheme);
                                        }}
                                        className="btn btn-sm btn-outline"
                                        style={{ flex: 1, padding: '0.4rem 0.65rem', fontSize: '0.76rem', gap: '0.35rem', justifyContent: 'center', fontWeight: 700 }}
                                      >
                                        <span>View Details</span>
                                      </button>

                                      {scheme.officialUrl && (
                                        <a
                                          href={scheme.officialUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="btn btn-sm btn-saffron"
                                          style={{ padding: '0.4rem 0.75rem', fontSize: '0.76rem', textDecoration: 'none', gap: '0.35rem', fontWeight: 700 }}
                                          title="Open Official Portal"
                                        >
                                          <span>Apply</span>
                                          <ExternalLink size={12} />
                                        </a>
                                      )}

                                      {onToggleSaveScheme && (
                                        <button
                                          onClick={() => onToggleSaveScheme(scheme.id)}
                                          style={{
                                            background: savedSchemeIds.includes(scheme.id) ? '#fef3c7' : 'var(--bg-card)',
                                            border: '1px solid var(--border-color)',
                                            color: savedSchemeIds.includes(scheme.id) ? '#d97706' : 'var(--text-muted)',
                                            borderRadius: 'var(--radius-sm)',
                                            padding: '0.4rem 0.55rem',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center'
                                          }}
                                          title={savedSchemeIds.includes(scheme.id) ? 'Saved' : 'Save Scheme'}
                                        >
                                          <Bookmark size={14} fill={savedSchemeIds.includes(scheme.id) ? '#d97706' : 'none'} />
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Matching Education Loans & Bank Schemes */}
                          {msg.matchedLoanSchemes && msg.matchedLoanSchemes.length > 0 && (
                            <div style={{ marginTop: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                              <div style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <Landmark size={14} style={{ color: 'var(--primary)' }} />
                                <span>Matching Bank Education Loans & Subsidies ({msg.matchedLoanSchemes.length}):</span>
                              </div>

                              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem' }}>
                                {msg.matchedLoanSchemes.map((loan) => (
                                  <div
                                    key={loan.id}
                                    style={{
                                      backgroundColor: 'var(--bg-muted)',
                                      borderRadius: 'var(--radius-md)',
                                      padding: '1rem',
                                      border: '1.5px solid var(--border-color)',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '0.65rem',
                                      overflow: 'hidden',
                                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
                                    }}
                                  >
                                    {/* Bank & Loan Title Header */}
                                    <div>
                                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px', flexWrap: 'wrap', gap: '0.35rem' }}>
                                        <span style={{
                                          fontSize: '0.72rem',
                                          fontWeight: 800,
                                          color: 'var(--primary)',
                                          backgroundColor: 'var(--primary-light)',
                                          padding: '0.15rem 0.55rem',
                                          borderRadius: 'var(--radius-full)'
                                        }}>
                                          🏦 {loan.bankShortName || loan.bankName || 'Partner Bank'}
                                        </span>
                                        {loan.tollFree && (
                                          <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                                            📞 {loan.tollFree.split('/')[0]}
                                          </span>
                                        )}
                                      </div>

                                      <div style={{ fontSize: '0.94rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.35, wordBreak: 'break-word', marginTop: '4px' }}>
                                        {loan.name}
                                      </div>
                                      
                                      {loan.minQualificationLabel && (
                                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                                          🎓 {loan.minQualificationLabel}
                                        </div>
                                      )}
                                    </div>

                                    {/* Key Metric Tags (Interest Rate & Max Amount) - clean wrapping */}
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                                      <span
                                        className="badge badge-green"
                                        style={{
                                          fontSize: '0.74rem',
                                          padding: '0.22rem 0.6rem',
                                          fontWeight: 800,
                                          maxWidth: '100%',
                                          whiteSpace: 'normal',
                                          wordBreak: 'break-word',
                                          overflowWrap: 'anywhere',
                                          lineHeight: 1.35,
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '0.35rem'
                                        }}
                                      >
                                        <Percent size={12} style={{ flexShrink: 0 }} />
                                        <span>{loan.interestRate}</span>
                                      </span>

                                      <span
                                        className="badge badge-blue"
                                        style={{
                                          fontSize: '0.74rem',
                                          padding: '0.22rem 0.6rem',
                                          fontWeight: 800,
                                          maxWidth: '100%',
                                          whiteSpace: 'normal',
                                          wordBreak: 'break-word',
                                          overflowWrap: 'anywhere',
                                          lineHeight: 1.35,
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '0.35rem'
                                        }}
                                      >
                                        <Banknote size={13} style={{ flexShrink: 0 }} />
                                        <span>{loan.maxAmount}</span>
                                      </span>
                                    </div>

                                    {/* Collateral & Moratorium Specifications */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', lineHeight: 1.35 }}>
                                        <ShieldCheck size={13} style={{ color: '#22c55e', flexShrink: 0, marginTop: '2px' }} />
                                        <span><strong>Collateral:</strong> {loan.collateralRequirement}</span>
                                      </div>
                                      {loan.moratoriumPeriod && (
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', lineHeight: 1.35 }}>
                                          <Calendar size={13} style={{ color: '#f97316', flexShrink: 0, marginTop: '2px' }} />
                                          <span><strong>Moratorium:</strong> {loan.moratoriumPeriod}</span>
                                        </div>
                                      )}
                                      {loan.subsidyAvailable && (
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', lineHeight: 1.35, color: '#b45309' }}>
                                          <Sparkles size={13} style={{ color: '#f59e0b', flexShrink: 0, marginTop: '2px' }} />
                                          <span><strong>Subsidy:</strong> {loan.subsidyAvailable}</span>
                                        </div>
                                      )}
                                    </div>

                                    {/* Action Links */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.25rem', flexWrap: 'wrap' }}>
                                      <a
                                        href={loan.portalUrl || 'https://www.vidyalakshmi.co.in'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-sm btn-saffron"
                                        style={{ flex: 1, minWidth: '130px', padding: '0.42rem 0.75rem', fontSize: '0.76rem', textDecoration: 'none', gap: '0.35rem', fontWeight: 800, justifyContent: 'center' }}
                                        title="Apply on Official Portal (Vidya Lakshmi)"
                                      >
                                        <span>Apply Online</span>
                                        <ExternalLink size={12} />
                                      </a>

                                      {onOpenBankFinder && (
                                        <button
                                          onClick={onOpenBankFinder}
                                          className="btn btn-sm btn-outline"
                                          style={{ padding: '0.42rem 0.65rem', fontSize: '0.76rem', gap: '0.35rem', fontWeight: 700 }}
                                          title="Locate Nearest Bank Branches with Bank Location"
                                        >
                                          <span>Bank Location 📍</span>
                                        </button>
                                      )}

                                      {loan.officialWebsite && (
                                        <a
                                          href={loan.officialWebsite}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="btn btn-sm btn-outline"
                                          style={{ padding: '0.42rem 0.6rem', fontSize: '0.76rem', textDecoration: 'none' }}
                                          title="Open Bank Official Website"
                                        >
                                          <ExternalLink size={13} />
                                        </a>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Verified Official Sources Citation Links */}
                          {msg.sources && msg.sources.length > 0 && (
                            <div
                              style={{
                                marginTop: '0.95rem',
                                paddingTop: '0.75rem',
                                borderTop: '1px dashed var(--border-color)',
                                fontSize: '0.76rem'
                              }}
                            >
                              <div style={{ fontWeight: 800, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                                🔗 {BOT_KNOWLEDGE[language]?.sourcesLabel || 'Verified Official Sources'}:
                              </div>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {msg.sources.map((src, idx) => (
                                  <a
                                    key={idx}
                                    href={src.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.35rem',
                                      color: 'var(--primary)',
                                      textDecoration: 'none',
                                      backgroundColor: 'var(--primary-light)',
                                      padding: '0.25rem 0.65rem',
                                      borderRadius: 'var(--radius-full)',
                                      fontWeight: 700,
                                      fontSize: '0.74rem'
                                    }}
                                  >
                                    <span>{src.title}</span>
                                    <ExternalLink size={11} />
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Free Deadline Reminder Signup Widget */}
                          {msg.showReminderSignup && (
                            <div
                              style={{
                                marginTop: '0.95rem',
                                backgroundColor: 'var(--bg-muted)',
                                padding: '0.95rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)'
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 800, fontSize: '0.84rem', color: '#f97316', marginBottom: '0.5rem' }}>
                                <Bell size={15} />
                                <span>Get Free Deadline Reminder Alerts</span>
                              </div>

                              {reminderSavedStatus ? (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#15803d', fontSize: '0.82rem', fontWeight: 700 }}>
                                  <CheckCircle2 size={16} />
                                  <span>{BOT_KNOWLEDGE[language]?.reminderSuccess || 'Reminder registered! You will receive timely alerts.'}</span>
                                </div>
                              ) : (
                                <form onSubmit={handleSaveReminder} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                                    <select
                                      value={reminderType}
                                      onChange={(e) => setReminderType(e.target.value)}
                                      style={{
                                        padding: '0.45rem',
                                        borderRadius: 'var(--radius-sm)',
                                        border: '1px solid var(--border-color)',
                                        backgroundColor: 'var(--bg-card)',
                                        color: 'var(--text-main)',
                                        fontSize: '0.8rem',
                                        fontWeight: 700
                                      }}
                                    >
                                      <option value="email">Email</option>
                                      <option value="sms">SMS</option>
                                    </select>

                                    <input
                                      type={reminderType === 'email' ? 'email' : 'tel'}
                                      placeholder={reminderType === 'email' ? 'Enter email address' : '10-digit mobile number'}
                                      value={reminderContact}
                                      onChange={(e) => setReminderContact(e.target.value)}
                                      required
                                      style={{
                                        flex: 1,
                                        minWidth: '180px',
                                        padding: '0.45rem 0.75rem',
                                        borderRadius: 'var(--radius-sm)',
                                        border: '1px solid var(--border-color)',
                                        backgroundColor: 'var(--bg-card)',
                                        color: 'var(--text-main)',
                                        fontSize: '0.8rem'
                                      }}
                                    />
                                    <button
                                      type="submit"
                                      className="btn btn-sm btn-saffron"
                                      style={{ padding: '0.45rem 0.95rem', fontSize: '0.8rem', fontWeight: 800 }}
                                    >
                                      Notify Me
                                    </button>
                                  </div>
                                </form>
                              )}
                            </div>
                          )}

                          {/* Fallback / Human Escalation Options Card */}
                          {msg.isFallback && (
                            <div
                              style={{
                                marginTop: '0.95rem',
                                padding: '0.95rem',
                                backgroundColor: 'rgba(249, 115, 22, 0.08)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid rgba(249, 115, 22, 0.3)',
                                color: 'var(--text-main)',
                                fontSize: '0.82rem'
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, marginBottom: '0.4rem', color: '#ea580c' }}>
                                <AlertCircle size={16} />
                                <span>Human Assistance & Grievance Desk</span>
                              </div>
                              <p style={{ margin: '0 0 0.65rem 0', lineHeight: 1.5, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                Need personalized help or resolving a portal issue? Connect with student counselors:
                              </p>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <button
                                  onClick={openEmailSupport}
                                  style={{
                                    backgroundColor: 'var(--ashoka-navy)',
                                    color: '#ffffff',
                                    border: 'none',
                                    borderRadius: 'var(--radius-sm)',
                                    padding: '0.45rem 0.85rem',
                                    fontWeight: 800,
                                    fontSize: '0.78rem',
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.35rem'
                                  }}
                                >
                                  <Mail size={14} />
                                  <span>Email Support</span>
                                </button>
                                {onOpenHelpline && (
                                  <button
                                    onClick={onOpenHelpline}
                                    style={{
                                      backgroundColor: 'var(--bg-card)',
                                      color: 'var(--text-main)',
                                      border: '1px solid var(--border-color)',
                                      borderRadius: 'var(--radius-sm)',
                                      padding: '0.45rem 0.85rem',
                                      fontWeight: 800,
                                      fontSize: '0.78rem',
                                      cursor: 'pointer',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.35rem'
                                    }}
                                  >
                                    <PhoneCall size={14} />
                                    <span>National Helplines</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Response Feedback (Thumbs Up / Down) */}
                          {msg.sender === 'bot' && (
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                marginTop: '0.85rem',
                                paddingTop: '0.5rem',
                                borderTop: '1px solid var(--border-color)',
                                fontSize: '0.74rem',
                                color: 'var(--text-muted)'
                              }}
                            >
                              <span style={{ fontWeight: 600 }}>Was this information helpful?</span>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                                <button
                                  onClick={() => handleFeedback(true, msg.id)}
                                  style={{
                                    background: msg.feedbackRecorded === 'up' ? '#dcfce7' : 'none',
                                    border: 'none',
                                    color: msg.feedbackRecorded === 'up' ? '#15803d' : 'var(--text-muted)',
                                    cursor: 'pointer',
                                    padding: '3px 6px',
                                    borderRadius: '4px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '3px',
                                    fontWeight: 700
                                  }}
                                  title="Helpful response"
                                >
                                  <ThumbsUp size={14} />
                                </button>
                                <button
                                  onClick={() => handleFeedback(false, msg.id)}
                                  style={{
                                    background: msg.feedbackRecorded === 'down' ? '#fee2e2' : 'none',
                                    border: 'none',
                                    color: msg.feedbackRecorded === 'down' ? '#b91c1c' : 'var(--text-muted)',
                                    cursor: 'pointer',
                                    padding: '3px 6px',
                                    borderRadius: '4px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '3px',
                                    fontWeight: 700
                                  }}
                                  title="Needs improvement"
                                >
                                  <ThumbsDown size={14} />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Quick Interactive Prompt Chips */}
                        {msg.quickChips && (
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: '0.45rem',
                              marginTop: '0.45rem'
                            }}
                          >
                            {msg.quickChips.map((chip) => (
                              <button
                                key={chip.id}
                                onClick={() => handleChipClick(chip)}
                                className="chatbot-chip-btn"
                              >
                                <span>{chip.label}</span>
                              </button>
                            ))}
                          </div>
                        )}

                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', padding: '0.15rem 0.45rem', fontWeight: 500, display: 'inline-block' }}>
                          {msg.timestamp}
                        </span>
                      </div>

                      {/* User Avatar */}
                      {msg.sender === 'user' && (
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '2px',
                            boxShadow: '0 2px 8px rgba(249, 115, 22, 0.35)'
                          }}
                        >
                          <User size={17} />
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Animated Typing Wave Indicator */}
                {isTyping && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <img
                      src={botAvatarSrc}
                      alt="AI Bot Typing"
                      decoding="async"
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: `1.5px solid ${botAccentColor}`,
                        boxShadow: `0 0 8px ${botAccentColor}66`
                      }}
                    />

                    <div
                      className="chatbot-bubble-bot"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.65rem',
                        padding: '0.75rem 1.15rem',
                        width: 'fit-content'
                      }}
                    >
                      <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                        <div className="typing-dot-1" style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#f97316' }} />
                        <div className="typing-dot-2" style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
                        <div className="typing-dot-3" style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#15803d' }} />
                      </div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                        {isLiveAiSearching ? 'Finding best match...' : 'Finding best match...'}
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Bottom Command Center (Docked Prompt Suggestions & High-Tech Input Bar) */}
            <div
              style={{
                padding: '0.65rem 1.25rem 1rem',
                backgroundColor: 'var(--bg-card)',
                borderTop: '1px solid var(--border-color)',
                zIndex: 10
              }}
            >
              <div style={{ maxWidth: '860px', width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                
                {/* Horizontally Scrolling Suggested Questions Bar */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    overflowX: 'auto',
                    scrollbarWidth: 'none',
                    whiteSpace: 'nowrap',
                    paddingBottom: '2px'
                  }}
                >
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Sparkles size={12} style={{ color: '#f97316' }} />
                    <span>Suggestions:</span>
                  </span>

                  {[
                    { label: '🎯 Eligibility Quiz', action: 'start_quiz' },
                    { label: '🏦 Bank Loans & Subsidies', query: 'What are the education loan schemes and interest subsidies available?' },
                    { label: '🏛️ Karnataka SC', query: 'Am I eligible for post-matric SC scholarship in Karnataka?' },
                    { label: '👩‍🎓 1st Year BSc Girls', query: 'Which schemes are open for 1st year BSc girls?' },
                    { label: '📑 NSP Documents', query: 'What documents are needed for NSP pre-matric scholarship?' },
                    { label: '⏰ Deadlines', query: 'Which scholarships close this month?' },
                    { label: '💳 Bank Seeding', query: 'How to seed Aadhaar with bank for scholarship DBT?' }
                  ].map((shortcut, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => {
                        if (shortcut.action === 'start_quiz') handleStartWizard();
                        else handleSendMessage(shortcut.query);
                      }}
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-main)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        flexShrink: 0,
                        transition: 'all 0.15s ease'
                      }}
                      className="card-interactive"
                    >
                      {shortcut.label}
                    </button>
                  ))}
                </div>

                {/* Live Voice / Microphone Status Banner */}
                {voiceStatus && (
                  <div
                    role="status"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      padding: '0.4rem 0.85rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      backgroundColor:
                        voiceStatus.tone === 'listening'
                          ? 'rgba(239, 68, 68, 0.14)'
                          : 'rgba(245, 158, 11, 0.14)',
                      color: voiceStatus.tone === 'listening' ? '#ef4444' : '#f59e0b',
                      border: `1px solid ${
                        voiceStatus.tone === 'listening'
                          ? 'rgba(239, 68, 68, 0.35)'
                          : 'rgba(245, 158, 11, 0.35)'
                      }`
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      {voiceStatus.tone === 'listening' && (
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: '#ef4444',
                            display: 'inline-block',
                            animation: 'ping 1.4s cubic-bezier(0, 0, 0.2, 1) infinite'
                          }}
                        />
                      )}
                      <span>{voiceStatus.text}</span>
                    </div>
                    {voiceStatus.tone === 'listening' && (
                      <button
                        type="button"
                        onClick={handleVoiceToggle}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'inherit',
                          fontWeight: 800,
                          fontSize: '0.72rem',
                          cursor: 'pointer',
                          textDecoration: 'underline'
                        }}
                      >
                        Stop
                      </button>
                    )}
                  </div>
                )}

                {/* Sleek Input Stadium Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    backgroundColor: 'var(--bg-muted)',
                    borderRadius: 'var(--radius-full)',
                    padding: '0.45rem 0.85rem',
                    border: '1.5px solid var(--border-color)',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                    transition: 'border-color 0.2s ease'
                  }}
                >
                  <div style={{ color: '#f97316', display: 'flex', alignItems: 'center' }}>
                    <Sparkles size={18} />
                  </div>

                  <input
                    ref={inputRef}
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={
                      language === 'kn'
                        ? 'ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ (ಉದಾ: "ನಾನು 1ನೇ ವರ್ಷದ BSc ವಿದ್ಯಾರ್ಥಿನಿ, ಯಾವ ಸ್ಕಾಲರ್‌ಶಿಪ್ ಇವೆ?")...'
                        : language === 'hi'
                        ? 'हिन्दी में पूछें (उदा: "कर्नाटक में SC पोस्ट-मैट्रिक छात्रवृत्ति की पात्रता क्या है?")...'
                        : (() => {
                            const selectedLang = CURRENCY_LANGUAGES.find(l => l.code === language);
                            return selectedLang && selectedLang.code !== 'en'
                              ? `Ask in ${selectedLang.nativeName} (${selectedLang.name})...`
                              : 'Ask in any of 22+ Indian languages or English (e.g., "Am I eligible for SC scholarship?")...';
                          })()
                    }
                    style={{
                      flex: 1,
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      fontSize: '0.92rem',
                      color: 'var(--text-main)',
                      padding: '0.45rem 0.25rem',
                      fontWeight: 500
                    }}
                  />

                  <button
                    type="button"
                    onClick={handleVoiceToggle}
                    aria-label={isListening ? 'Stop voice input' : 'Start microphone voice input'}
                    aria-pressed={isListening}
                    title={isListening ? 'Listening... Click to stop' : 'Speak your question in your selected language'}
                    style={{
                      background: isListening
                        ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                        : 'var(--bg-card)',
                      color: isListening ? '#ffffff' : 'var(--primary)',
                      border: isListening ? 'none' : '1px solid var(--border-color)',
                      borderRadius: '50%',
                      width: 38,
                      height: 38,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isListening ? '0 0 14px rgba(239, 68, 68, 0.65)' : 'none',
                      transition: 'all 0.2s ease',
                      flexShrink: 0
                    }}
                  >
                    {isListening ? <MicOff size={16} /> : <Mic size={16} />}
                  </button>

                  <button
                    type="submit"
                    disabled={!inputText.trim()}
                    style={{
                      background: inputText.trim() 
                        ? 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)' 
                        : 'var(--bg-card)',
                      color: inputText.trim() ? '#ffffff' : 'var(--text-muted)',
                      border: 'none',
                      borderRadius: '50%',
                      width: 38,
                      height: 38,
                      cursor: inputText.trim() ? 'pointer' : 'default',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: inputText.trim() ? '0 4px 14px rgba(37, 99, 235, 0.4)' : 'none',
                      transition: 'all 0.2s ease',
                      flexShrink: 0
                    }}
                  >
                    <Send size={16} />
                  </button>
                </form>

                {/* Bottom Assurance Note */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)',
                    padding: '0 0.5rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <ShieldCheck size={13} style={{ color: '#22c55e' }} />
                    <span>Answers retrieved strictly from official government portals (NSP, SSP Karnataka, myScheme).</span>
                  </div>
                  <button
                    onClick={handleEscalateToHuman}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#f97316',
                      fontWeight: 800,
                      cursor: 'pointer',
                      fontSize: '0.72rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <PhoneCall size={12} />
                    <span>Counselor Helpdesk</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Analytics & Improvement Loop Modal (Project Reviewer / Evaluation Drawer) */}
      {showAnalyticsModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2100,
            padding: '1rem'
          }}
        >
          <div
            className="animate-fade-in-up"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '85vh',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'var(--shadow-xl)',
              border: '1px solid var(--border-color)',
              overflow: 'hidden'
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                padding: '1rem 1.25rem',
                backgroundColor: 'var(--ashoka-navy)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '3px solid #22c55e'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <BarChart2 size={22} style={{ color: '#22c55e' }} />
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#ffffff' }}>
                    Assistant Analytics & Continuous Improvement Loop
                  </h3>
                  <div style={{ fontSize: '0.72rem', opacity: 0.9 }}>
                    Evaluation dashboard for queries, fallbacks, and escalation metrics
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowAnalyticsModal(false)}
                style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Summary Metrics Cards */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                  gap: '0.75rem'
                }}
              >
                <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-muted)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>TOTAL QUERIES</div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--ashoka-navy)' }}>{analyticsData.totalQueries}</div>
                </div>

                <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-muted)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>MATCHED QUERIES</div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#15803d' }}>{analyticsData.matchedQueries}</div>
                </div>

                <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-muted)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>EDGE / ESCALATED</div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ea580c' }}>{analyticsData.escalatedQueries}</div>
                </div>

                <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-muted)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>USER SATISFACTION</div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#2563eb' }}>
                    {analyticsData.helpfulVotes + analyticsData.unhelpfulVotes > 0
                      ? `${Math.round((analyticsData.helpfulVotes / (analyticsData.helpfulVotes + analyticsData.unhelpfulVotes)) * 100)}%`
                      : '100%'}
                  </div>
                </div>
              </div>

              {/* Unanswered Queries & Fallback Log Table */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <AlertCircle size={15} style={{ color: '#ea580c' }} />
                    <span>Unanswered / Edge Query Queue ({unansweredList.length})</span>
                  </h4>
                  {unansweredList.length > 0 && (
                    <button
                      onClick={() => {
                        clearUnansweredQueries();
                        setUnansweredList([]);
                      }}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.72rem', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Clear Queue
                    </button>
                  )}
                </div>

                {unansweredList.length === 0 ? (
                  <div style={{ padding: '1rem', backgroundColor: 'var(--bg-muted)', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    <CheckCircle2 size={24} style={{ color: '#22c55e', margin: '0 auto 0.4rem auto' }} />
                    All queries have been successfully matched against verified government schemes!
                  </div>
                ) : (
                  <div style={{ maxHeight: '180px', overflowY: 'auto', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                      <thead>
                        <tr style={{ backgroundColor: 'var(--bg-muted)', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                          <th style={{ padding: '0.45rem 0.6rem' }}>Timestamp</th>
                          <th style={{ padding: '0.45rem 0.6rem' }}>Query</th>
                          <th style={{ padding: '0.45rem 0.6rem' }}>Lang</th>
                          <th style={{ padding: '0.45rem 0.6rem' }}>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {unansweredList.map((item) => (
                          <tr key={item.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <td style={{ padding: '0.45rem 0.6rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                              {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </td>
                            <td style={{ padding: '0.45rem 0.6rem', fontWeight: 600 }}>{item.query}</td>
                            <td style={{ padding: '0.45rem 0.6rem', textTransform: 'uppercase' }}>{item.language}</td>
                            <td style={{ padding: '0.45rem 0.6rem' }}>
                              <span style={{ backgroundColor: '#ffedd5', color: '#c2410c', padding: '0.1rem 0.35rem', borderRadius: '4px', fontSize: '0.68rem', fontWeight: 700 }}>
                                Escalated
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Top Questions / Intents */}
              <div>
                <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  Top Query Topics
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {Object.entries(analyticsData.topTopics).map(([topic, count]) => (
                    <div
                      key={topic}
                      style={{
                        padding: '0.35rem 0.75rem',
                        backgroundColor: 'var(--bg-muted)',
                        borderRadius: 'var(--radius-full)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.76rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem'
                      }}
                    >
                      <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{topic.replace(/_/g, ' ')}</span>
                      <span style={{ backgroundColor: 'var(--ashoka-navy)', color: '#ffffff', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700 }}>
                        {count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div
              style={{
                padding: '0.85rem 1.25rem',
                backgroundColor: 'var(--bg-muted)',
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Useful for final-year project documentation and viva presentations.
              </div>
              <button
                onClick={handleDownloadAnalytics}
                className="btn btn-sm btn-saffron"
                style={{ gap: '0.35rem', fontWeight: 700 }}
              >
                <Download size={14} />
                <span>Export Analytics JSON</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
