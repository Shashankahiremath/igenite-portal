// Maps IGENITE language codes to Google Translate language codes
const GT_LANG_MAP = {
  en: 'en',
  hi: 'hi',
  as: 'as',
  bn: 'bn',
  gu: 'gu',
  kn: 'kn',
  ml: 'ml',
  mr: 'mr',
  ne: 'ne',
  or: 'or',
  pa: 'pa',
  sa: 'sa',
  ta: 'ta',
  te: 'te',
  ur: 'ur',
  sd: 'sd',
  doi: 'doi',
  mai: 'mai',
  gom: 'gom',
  mni: 'mni-Mtei'
};

const SUPPORTED_INCLUDED = Object.values(GT_LANG_MAP).filter((c) => c !== 'en').join(',');
const GT_CONTAINER_ID = 'google_translate_element';
const GT_SCRIPT_ID = 'google-translate-script';

let scriptLoadingPromise = null;
let lastAppliedGtLang = 'en';

function isBrowser() {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

function getGtCode(langCode) {
  return GT_LANG_MAP[langCode] || null;
}

function setGoogTransCookie(value) {
  if (!isBrowser()) return;
  try {
    const expires = value ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = `googtrans=${value}; path=/${expires}`;
    const host = window.location.hostname;
    if (host && host.includes('.') && host !== '127.0.0.1') {
      document.cookie = `googtrans=${value}; path=/; domain=.${host}${expires}`;
      document.cookie = `googtrans=${value}; path=/; domain=${host}${expires}`;
    }
  } catch {
    // Ignore cookie errors on file:/// or restricted environments
  }
}

function ensureContainer() {
  if (!isBrowser()) return null;
  let el = document.getElementById(GT_CONTAINER_ID);
  if (!el) {
    el = document.createElement('div');
    el.id = GT_CONTAINER_ID;
    el.className = 'notranslate';
    el.setAttribute('aria-hidden', 'true');
    el.style.display = 'none';
    document.body.appendChild(el);
  }
  return el;
}

function loadGoogleTranslateScript() {
  if (!isBrowser()) return Promise.resolve(false);
  if (window.google?.translate?.TranslateElement) return Promise.resolve(true);
  if (scriptLoadingPromise) return scriptLoadingPromise;

  ensureContainer();

  scriptLoadingPromise = new Promise((resolve) => {
    window.googleTranslateElementInit = () => {
      try {
        ensureContainer();
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: SUPPORTED_INCLUDED,
            autoDisplay: false
          },
          GT_CONTAINER_ID
        );
        resolve(true);
      } catch {
        resolve(false);
      }
    };

    if (document.getElementById(GT_SCRIPT_ID)) {
      return;
    }

    const script = document.createElement('script');
    script.id = GT_SCRIPT_ID;
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    script.defer = true;
    script.onerror = () => resolve(false);
    document.head.appendChild(script);

    // Timeout safeguard so offline/blocked environments never hang
    setTimeout(() => resolve(Boolean(window.google?.translate?.TranslateElement)), 8000);
  });

  return scriptLoadingPromise;
}

function triggerComboSelect(gtCode, attempt = 0) {
  if (!isBrowser()) return;
  const combo = document.querySelector('.goog-te-combo');
  if (combo) {
    if (combo.value !== gtCode) {
      combo.value = gtCode;
      combo.dispatchEvent(new Event('change'));
    }
    return;
  }
  if (attempt < 20) {
    setTimeout(() => triggerComboSelect(gtCode, attempt + 1), 250);
  }
}

export function applyFullPageTranslation(langCode) {
  if (!isBrowser()) return;
  if (window.location.protocol === 'file:') return;

  const gtCode = getGtCode(langCode);

  if (!langCode || langCode === 'en' || !gtCode) {
    const wasTranslated =
      lastAppliedGtLang !== 'en' ||
      document.documentElement.classList.contains('translated-ltr') ||
      document.documentElement.classList.contains('translated-rtl');
    setGoogTransCookie('');
    lastAppliedGtLang = 'en';
    if (wasTranslated) {
      const combo = document.querySelector('.goog-te-combo');
      if (combo) {
        combo.value = '';
        combo.dispatchEvent(new Event('change'));
      }
      // Reload once to cleanly remove Google Translate's injected <font> wrappers
      window.location.reload();
    }
    return;
  }

  setGoogTransCookie(`/en/${gtCode}`);
  lastAppliedGtLang = gtCode;

  loadGoogleTranslateScript().then((loaded) => {
    if (loaded) {
      triggerComboSelect(gtCode);
    }
  });
}
