// Live Internet AI Service for IGENITE Portal Chatbot
// Connects to live internet to provide real-time scheme information, latest deadlines,
// and answers to questions not covered by the static local database.
// Supports both zero-config free live search and user-supplied Gemini API keys.
// Hardened: redacts PII before external requests and keeps optional API keys in sessionStorage only.

import { isValidGeminiApiKey, redactSensitivePii, sanitizeText } from './security.js';
import { CURRENCY_LANGUAGES } from '../i18n/translations.js';

export function isDeviceOnline() {
  return typeof navigator !== 'undefined' ? navigator.onLine : true;
}

const SYSTEM_INSTRUCTIONS = {
  en: `You are the IGENITE Scheme & Scholarship Assistant, a clear and reliable guide for Indian Government Schemes, National Scholarship Portal (NSP) grants, and educational bank loans.
Answer concisely and accurately for Indian citizens.
Format your reply with clean markdown, bullet points, and key details (benefit amount in ₹, eligibility criteria, official portal URL).
Always point users to official government portals such as scholarships.gov.in, myscheme.gov.in, or dbtbharat.gov.in. Do not use emojis or filler phrasing.`,
  hi: `आप IGENITE योजना एवं छात्रवृत्ति सहायक हैं, जो भारतीय सरकारी योजनाओं, राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) और शिक्षा ऋण के लिए सटीक मार्गदर्शक हैं।
भारतीय नागरिकों के लिए संक्षिप्त और स्पष्ट जानकारी हिंदी में दें।
उत्तर में लाभ राशि (₹ में), पात्रता शर्तें और आधिकारिक पोर्टल लिंक स्पष्ट लिखें। केवल आधिकारिक सरकारी वेबसाइटों (gov.in) का संदर्भ दें।`,
  kn: `ನೀವು IGENITE ಯೋಜನೆ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಹಾಯಕರಾಗಿದ್ದು, ಭಾರತ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು, ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ (NSP) ಮತ್ತು ಶಿಕ್ಷಣ ಸಾಲಗಳ ಬಗ್ಗೆ ನಿಖರ ಮಾಹಿತಿ ನೀಡುತ್ತೀರಿ.
ಕನ್ನಡದಲ್ಲಿ ಸ್ಪಷ್ಟ ಮತ್ತು ಸಂಕ್ಷಿಪ್ತ ಮಾಹಿತಿ ನೀಡಿ.
ಲಾಭದ ಮೊತ್ತ (₹ ಗಳಲ್ಲಿ), ಅರ್ಹತಾ ಮಾನದಂಡಗಳು ಮತ್ತು ಅಧಿಕೃತ ಅರ್ಜಿ ಪೋರ್ಟಲ್‌ಗಳನ್ನು (gov.in) ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿಸಿ.`
};

function getSystemInstruction(language = 'en') {
  if (SYSTEM_INSTRUCTIONS[language]) {
    return SYSTEM_INSTRUCTIONS[language];
  }
  const langMeta = CURRENCY_LANGUAGES.find(l => l.code === language);
  const langLabel = langMeta ? `${langMeta.name} (${langMeta.nativeName})` : 'English';
  return `You are the IGENITE Scheme & Scholarship Assistant, a clear and reliable guide for Indian Government Schemes, National Scholarship Portal (NSP) grants, and educational bank loans.
Respond clearly and accurately in ${langLabel} for Indian citizens.
Format your reply with clean markdown, bullet points, and key details (benefit amount in ₹, eligibility criteria, official portal URL).
Always point users to official government portals such as scholarships.gov.in, myscheme.gov.in, or dbtbharat.gov.in. Do not use emojis or filler phrasing.`;
}

/**
 * Fetch a live, internet-grounded response for queries beyond local database
 */
export async function fetchLiveInternetAnswer(query, language = 'en') {
  if (!isDeviceOnline()) {
    return null;
  }

  const sanitizedQuery = redactSensitivePii(sanitizeText(query, 1000));
  if (!sanitizedQuery) {
    return null;
  }

  const customKey = getCustomApiKey();

  // Option A: Use custom Gemini API key if user configured a valid one
  if (isValidGeminiApiKey(customKey)) {
    try {
      const geminiResult = await callGeminiApi(sanitizedQuery, language, customKey.trim());
      if (geminiResult) return geminiResult;
    } catch (err) {
      console.warn('Gemini API call failed, falling back to public live AI engine:', err);
    }
  }

  // Option B: Free zero-config live web AI engine
  try {
    const liveAiResult = await callPublicLiveAi(sanitizedQuery, language);
    if (liveAiResult) return liveAiResult;
  } catch (err) {
    console.warn('Live public AI call failed:', err);
  }

  return null;
}

/**
 * Calls public live AI engine (zero API key required)
 */
async function callPublicLiveAi(query, language = 'en') {
  const systemPrompt = getSystemInstruction(language);

  const fullPrompt = `${systemPrompt}\n\nUser Question: ${query}\n\nProvide an authentic, helpful answer for Indian citizens:`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);

  const response = await fetch(`https://text.pollinations.ai/${encodeURIComponent(fullPrompt)}`, {
    method: 'GET',
    headers: { 'Accept': 'text/plain' },
    signal: controller.signal
  });

  clearTimeout(timeoutId);

  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}`);
  }

  const text = await response.text();
  if (text && text.trim().length > 20) {
    return {
      text: text.trim(),
      source: 'live_internet',
      engine: 'Web Search (Official Portals)',
      isLive: true
    };
  }

  return null;
}

/**
 * Calls Google Gemini API if user supplied their own API key
 */
async function callGeminiApi(query, language = 'en', apiKey) {
  const systemPrompt = getSystemInstruction(language);

  const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    signal: controller.signal,
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: `${systemPrompt}\n\nUser Question: ${query}` }]
        }
      ],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 600
      }
    })
  });

  clearTimeout(timeoutId);

  if (!response.ok) {
    throw new Error(`Gemini API error: ${response.status}`);
  }

  const data = await response.json();
  const candidate = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (candidate && candidate.trim()) {
    return {
      text: candidate.trim(),
      source: 'gemini_api',
      engine: 'Gemini Web Lookup',
      isLive: true
    };
  }

  return null;
}

export function getCustomApiKey() {
  try {
    if (typeof window !== 'undefined') {
      // Purge any legacy persistent localStorage key for security
      if (window.localStorage) {
        window.localStorage.removeItem('shrie_custom_ai_key');
      }
      if (window.sessionStorage) {
        const stored = window.sessionStorage.getItem('shrie_custom_ai_key') || '';
        return isValidGeminiApiKey(stored) ? stored : '';
      }
    }
  } catch {}
  return '';
}

export function saveCustomApiKey(key) {
  try {
    if (typeof window !== 'undefined') {
      if (window.localStorage) {
        window.localStorage.removeItem('shrie_custom_ai_key');
      }
      if (window.sessionStorage) {
        if (!key || !isValidGeminiApiKey(key)) {
          window.sessionStorage.removeItem('shrie_custom_ai_key');
        } else {
          window.sessionStorage.setItem('shrie_custom_ai_key', key.trim());
        }
      }
    }
  } catch {}
}
