const FORBIDDEN_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export const VALID_TRACKER_STATUSES = new Set([
  'Not Started',
  'Gathering Docs',
  'Submitted',
  'Approved'
]);

const STATUTORY_HTTP_FALLBACK_HOSTS = new Set([
  'pmrf.in',
  'jansamarth.in',
  'poshantracker.in',
  'mudra.org.in',
  'cgtmse.in',
  'standupmitra.in',
  'sbmurban.org',
  'npscra.nsdl.co.in',
  'maandhan.in'
]);

/**
 * Recursively copies plain JSON data while stripping prototype-pollution keys
 * (__proto__, constructor, prototype).
 */
export function stripPrototypePollution(value, depth = 0) {
  if (depth > 12) return null;
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(item => stripPrototypePollution(item, depth + 1));
  }
  const cleanObj = {};
  for (const [key, val] of Object.entries(value)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key)) continue;
    cleanObj[key] = stripPrototypePollution(val, depth + 1);
  }
  return cleanObj;
}

/**
 * Safely parses JSON text and strips prototype-pollution vectors.
 */
export function safeJsonParse(rawText, fallback = null) {
  if (!rawText || typeof rawText !== 'string') return fallback;
  try {
    const parsed = JSON.parse(rawText);
    return stripPrototypePollution(parsed);
  } catch {
    return fallback;
  }
}

/**
 * Strips ASCII control characters (except newlines/tabs when allowed) and caps length.
 */
export function sanitizeText(value, maxLength = 500, allowNewlines = false) {
  if (value === null || value === undefined) return '';
  const raw = String(value);
  let cleaned = '';
  for (let i = 0; i < raw.length; i++) {
    const code = raw.charCodeAt(i);
    if (code === 127 || (code < 32 && !(allowNewlines && (code === 9 || code === 10 || code === 13)))) {
      if (!allowNewlines) cleaned += ' ';
      continue;
    }
    cleaned += raw[i];
  }
  return cleaned.trim().slice(0, maxLength);
}

/**
 * Validates and normalizes an external URL, blocking javascript:, data:, vbscript:, file:, etc.
 * Upgrades trusted .gov.in / .nic.in http:// URLs to https:// automatically.
 */
export function sanitizeExternalUrl(urlStr, fallback = 'https://myscheme.gov.in') {
  if (!urlStr || typeof urlStr !== 'string') return fallback;
  const trimmed = urlStr.trim();
  if (!trimmed || trimmed.length > 2048) return fallback;

  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();

    if (protocol === 'https:') {
      return parsed.toString();
    }

    if (protocol === 'http:') {
      const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
      if (
        host.endsWith('.gov.in') ||
        host.endsWith('.nic.in') ||
        host.endsWith('.ac.in') ||
        STATUTORY_HTTP_FALLBACK_HOSTS.has(host)
      ) {
        parsed.protocol = 'https:';
        return parsed.toString();
      }
      return fallback;
    }

    return fallback;
  } catch {
    return fallback;
  }
}

/**
 * Checks whether a URL is an authentic Indian Government or statutory domain over HTTPS/HTTP.
 */
export function isTrustedIndianGovtUrl(urlStr) {
  const safe = sanitizeExternalUrl(urlStr, '');
  if (!safe) return false;
  try {
    const parsed = new URL(safe);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    return (
      host.endsWith('.gov.in') ||
      host === 'gov.in' ||
      host.endsWith('.nic.in') ||
      host === 'nic.in' ||
      host.endsWith('.ac.in') ||
      STATUTORY_HTTP_FALLBACK_HOSTS.has(host)
    );
  } catch {
    return false;
  }
}

/**
 * Masks sensitive personal identifiers (Aadhaar, PAN, IFSC, Email, Mobile, API keys)
 * before sending user questions to external AI services.
 */
export function redactSensitivePii(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    // Google API keys
    .replace(/AIza[0-9A-Za-z_-]{20,}/g, '[REDACTED_KEY]')
    // 12-digit Aadhaar (with optional spaces/dashes)
    .replace(/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, '[REDACTED_AADHAAR]')
    // PAN card (5 letters, 4 digits, 1 letter)
    .replace(/\b[A-Z]{5}\d{4}[A-Z]\b/gi, '[REDACTED_PAN]')
    // Indian IFSC code
    .replace(/\b[A-Z]{4}0[A-Z0-9]{6}\b/gi, '[REDACTED_IFSC]')
    // Email addresses
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[REDACTED_EMAIL]')
    // 10-digit Indian mobile numbers (with optional +91)
    .replace(/(?:\+91[\s-]?)?\b[6-9]\d{9}\b/g, '[REDACTED_PHONE]');
}

/**
 * Validates optional user-provided Gemini API key format.
 */
export function isValidGeminiApiKey(key) {
  if (!key || typeof key !== 'string') return false;
  const trimmed = key.trim();
  if (trimmed.length < 20 || trimmed.length > 120) return false;
  return /^[A-Za-z0-9_-]+$/.test(trimmed);
}

/**
 * Strictly whitelists and sanitizes a scheme object fetched from remote sync or LocalStorage cache.
 */
export function sanitizeSyncedScheme(rawItem, validCategories) {
  if (!rawItem || typeof rawItem !== 'object' || Array.isArray(rawItem)) return null;
  const clean = stripPrototypePollution(rawItem);

  const id = sanitizeText(clean.id, 100).replace(/[^a-zA-Z0-9_-]/g, '');
  const name = sanitizeText(clean.name, 200);
  const category = sanitizeText(clean.category, 40);
  if (!id || FORBIDDEN_OBJECT_KEYS.has(id) || !name) return null;
  if (validCategories && !validCategories.has(category)) return null;

  const safeOfficialUrl = clean.officialUrl ? sanitizeExternalUrl(clean.officialUrl, '') : '';
  if (clean.officialUrl && (!safeOfficialUrl || !isTrustedIndianGovtUrl(safeOfficialUrl))) {
    return null;
  }

  const amountNum = Number(clean.amountValue);
  const safeAmount = Number.isFinite(amountNum) && amountNum >= 0 && amountNum <= 50000000 ? amountNum : undefined;

  const sanitizeStringArray = (arr, maxItems = 12, maxLen = 200) =>
    Array.isArray(arr)
      ? arr.slice(0, maxItems).map(item => sanitizeText(item, maxLen)).filter(Boolean)
      : undefined;

  const result = {
    id,
    name,
    shortName: clean.shortName ? sanitizeText(clean.shortName, 80) : undefined,
    category,
    personas: sanitizeStringArray(clean.personas, 10, 30) || ['all'],
    targetAudience: sanitizeStringArray(clean.targetAudience, 10, 80),
    level: sanitizeText(clean.level || 'Central Sector Scheme', 80),
    state: sanitizeText(clean.state || 'All India', 60),
    ministry: clean.ministry ? sanitizeText(clean.ministry, 140) : undefined,
    portalName: clean.portalName ? sanitizeText(clean.portalName, 140) : undefined,
    maxBenefit: sanitizeText(clean.maxBenefit || 'See Official Portal', 140),
    amountValue: safeAmount,
    deadline: sanitizeText(clean.deadline || 'Always Open', 80),
    shortDesc: sanitizeText(clean.shortDesc || clean.description || '', 400),
    description: clean.description ? sanitizeText(clean.description, 1000) : undefined,
    overview: clean.overview ? sanitizeText(clean.overview, 1000) : undefined,
    eligibilityText: clean.eligibilityText ? sanitizeText(clean.eligibilityText, 500) : undefined,
    eligibilityCriteria: sanitizeStringArray(clean.eligibilityCriteria, 12, 240),
    documentsRequired: sanitizeStringArray(clean.documentsRequired, 15, 160),
    stepsToApply: sanitizeStringArray(clean.stepsToApply, 12, 280),
    officialUrl: safeOfficialUrl || 'https://myscheme.gov.in',
    status: clean.status === 'closed' ? 'closed' : 'open',
    tags: sanitizeStringArray(clean.tags, 12, 40) || ['Latest 2026', 'Online Verified']
  };

  Object.keys(result).forEach((k) => {
    if (result[k] === undefined) delete result[k];
  });

  return result;
}
