import { parseDeadlineDate } from './deadlineUtils.js';
import {
  VALID_TRACKER_STATUSES,
  safeJsonParse,
  sanitizeText,
  stripPrototypePollution
} from './security.js';

const PERSONA_RULES = {
  student: {
    categories: ['scholarships'],
    audienceTerms: ['student', 'scholar'],
    textTerms: ['student', 'scholarship']
  },
  farmer: {
    categories: ['agriculture'],
    audienceTerms: ['farmer', 'kisan', 'agri'],
    textTerms: ['farmer', 'kisan', 'agriculture', 'crop']
  },
  women: {
    categories: ['women_child'],
    audienceTerms: ['women', 'girl', 'female', 'mother'],
    textTerms: ['women', 'girl', 'mahila', 'matru']
  },
  youth: {
    categories: ['business'],
    audienceTerms: ['youth', 'job', 'unemployed'],
    textTerms: ['youth', 'employment', 'apprentice', 'skill']
  },
  health: {
    categories: ['health'],
    audienceTerms: ['health', 'patient', 'family', 'pregnant', 'senior'],
    textTerms: ['health', 'hospital', 'insurance', 'ayushman', 'medical', 'maternity']
  },
  business: {
    categories: ['business'],
    audienceTerms: ['business', 'msme', 'entrepreneur', 'artisan', 'vendor'],
    textTerms: ['msme', 'mudra', 'loan', 'business', 'entrepreneur', 'enterprise', 'artisan']
  },
  senior: {
    categories: ['social_security'],
    audienceTerms: ['senior', 'elder', 'pensioner'],
    textTerms: ['senior', 'pension', '60', '70+', 'elder']
  },
  divyangjan: {
    categories: [],
    audienceTerms: ['divyang', 'disab', 'pwd'],
    textTerms: ['divyang', 'disability', 'udid', 'saksham']
  },
  artisan: {
    categories: ['business'],
    audienceTerms: ['artisan', 'craft', 'msme'],
    textTerms: ['artisan', 'vishwakarma', 'weaver', 'handicraft']
  }
};

/**
 * Checks whether a scheme matches the selected persona chip from HeroBanner/App filters.
 */
export function matchesPersonaFilter(scheme, selectedPersona) {
  if (!scheme) return false;
  if (!selectedPersona || selectedPersona === 'all') return true;

  const rule = PERSONA_RULES[selectedPersona];
  if (!rule) return true;

  if (rule.categories.includes(scheme.category)) return true;

  const audienceList = Array.isArray(scheme.targetAudience)
    ? scheme.targetAudience
    : Array.isArray(scheme.targetCitizens)
    ? scheme.targetCitizens
    : [];

  const lowerAudience = audienceList.map(item => String(item).toLowerCase());
  if (lowerAudience.some(a => rule.audienceTerms.some(term => a.includes(term)))) {
    return true;
  }

  const combinedText = [
    scheme.name,
    scheme.overview,
    scheme.shortDesc,
    scheme.description,
    Array.isArray(scheme.tags) ? scheme.tags.join(' ') : ''
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return rule.textTerms.some(term => combinedText.includes(term));
}

const SPEECH_LOCALES = {
  en: 'en-IN',
  hi: 'hi-IN',
  bn: 'bn-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  mr: 'mr-IN',
  gu: 'gu-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  or: 'or-IN',
  pa: 'pa-IN',
  ur: 'ur-IN',
  as: 'as-IN',
  sa: 'sa-IN',
  gom: 'kok-IN',
  ne: 'ne-NP',
  mai: 'hi-IN',
  sat: 'hi-IN',
  ks: 'ks-IN',
  sd: 'sd-IN',
  doi: 'hi-IN',
  brx: 'hi-IN',
  mni: 'hi-IN'
};

/**
 * Returns the closest BCP-47 speech locale for Web Speech API (STT & TTS).
 */
export function getSpeechLocale(langCode) {
  return SPEECH_LOCALES[langCode] || 'en-IN';
}

function escapeIcsText(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function formatIcsDateOnly(dateObj) {
  const yyyy = dateObj.getFullYear();
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const dd = String(dateObj.getDate()).padStart(2, '0');
  return `${yyyy}${mm}${dd}`;
}

/**
 * Builds an RFC 5545 .ics calendar reminder for a scheme deadline.
 * Returns null if the scheme has no parseable calendar deadline.
 */
export function buildSchemeCalendarIcs(scheme) {
  if (!scheme) return null;
  const deadlineDate = parseDeadlineDate(scheme.deadline);
  if (!deadlineDate) return null;

  const startStr = formatIcsDateOnly(deadlineDate);
  const nextDay = new Date(deadlineDate.getFullYear(), deadlineDate.getMonth(), deadlineDate.getDate() + 1);
  const endStr = formatIcsDateOnly(nextDay);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const safeId = String(scheme.id || 'scheme').replace(/[^a-zA-Z0-9_-]/g, '-');

  const descriptionLines = [
    `Scheme: ${scheme.name}`,
    scheme.ministry ? `Ministry: ${scheme.ministry}` : '',
    scheme.maxBenefit ? `Benefit: ${scheme.maxBenefit}` : '',
    scheme.portalName ? `Portal: ${scheme.portalName}` : '',
    scheme.officialUrl ? `Apply Online: ${scheme.officialUrl}` : ''
  ].filter(Boolean);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//IGENITE National Schemes Portal//Deadline Reminder//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:igenite-${safeId}-${startStr}@igenite.portal`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${startStr}`,
    `DTEND;VALUE=DATE:${endStr}`,
    `SUMMARY:${escapeIcsText(`Deadline: ${scheme.name}`)}`,
    `DESCRIPTION:${escapeIcsText(descriptionLines.join('\n'))}`,
    scheme.officialUrl ? `URL:${scheme.officialUrl}` : '',
    'BEGIN:VALARM',
    'TRIGGER:-P7D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(`7 days left to apply for ${scheme.name}`)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(`Tomorrow is the deadline for ${scheme.name}`)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].filter(Boolean);

  return {
    icsContent: lines.join('\r\n'),
    filename: `${safeId}-deadline.ics`
  };
}

/**
 * Builds a shareable URL pointing directly to a scheme detail modal via hash.
 */
export function getSchemeShareUrl(schemeId) {
  if (!schemeId) return '';
  if (typeof window === 'undefined' || !window.location) {
    return `#/scheme/${encodeURIComponent(schemeId)}`;
  }
  const base = window.location.href
    ? window.location.href.split('#')[0]
    : `${window.location.origin === 'null' ? '' : window.location.origin}${window.location.pathname || ''}`;
  return `${base}#/scheme/${encodeURIComponent(schemeId)}`;
}

/**
 * Serializes user's saved application planner data into a portable JSON backup object.
 */
export function buildSavedPlanBackup({
  savedIds = [],
  statuses = {},
  notes = {},
  docChecklists = {}
}) {
  return {
    app: 'IGENITE National Schemes Portal',
    version: 1,
    exportedAt: new Date().toISOString(),
    savedSchemeIds: Array.isArray(savedIds) ? savedIds.filter(id => typeof id === 'string' && id.trim()) : [],
    statuses: statuses && typeof statuses === 'object' ? statuses : {},
    notes: notes && typeof notes === 'object' ? notes : {},
    docChecklists: docChecklists && typeof docChecklists === 'object' ? docChecklists : {}
  };
}

/**
 * Validates and parses an imported JSON backup for the application planner.
 * Protects against prototype pollution, oversized inputs, and malformed status values.
 */
export function parseSavedPlanBackup(jsonText) {
  if (!jsonText || typeof jsonText !== 'string') {
    throw new Error('Empty backup file.');
  }
  if (jsonText.length > 512 * 1024) {
    throw new Error('Backup file exceeds 512 KB security limit.');
  }

  const parsed = safeJsonParse(jsonText, null);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || !Array.isArray(parsed.savedSchemeIds)) {
    throw new Error('Invalid IGENITE planner backup format.');
  }

  const savedSchemeIds = [...new Set(
    parsed.savedSchemeIds
      .slice(0, 250)
      .filter(id => typeof id === 'string')
      .map(id => sanitizeText(id, 100).replace(/[^a-zA-Z0-9_-]/g, ''))
      .filter(Boolean)
  )];

  const rawStatuses = stripPrototypePollution(parsed.statuses);
  const statuses = {};
  if (rawStatuses && typeof rawStatuses === 'object' && !Array.isArray(rawStatuses)) {
    for (const [k, v] of Object.entries(rawStatuses).slice(0, 250)) {
      const cleanKey = sanitizeText(k, 100).replace(/[^a-zA-Z0-9_-]/g, '');
      if (cleanKey && VALID_TRACKER_STATUSES.has(v)) {
        statuses[cleanKey] = v;
      }
    }
  }

  const rawNotes = stripPrototypePollution(parsed.notes);
  const notes = {};
  if (rawNotes && typeof rawNotes === 'object' && !Array.isArray(rawNotes)) {
    for (const [k, v] of Object.entries(rawNotes).slice(0, 250)) {
      const cleanKey = sanitizeText(k, 100).replace(/[^a-zA-Z0-9_-]/g, '');
      if (cleanKey && typeof v === 'string') {
        notes[cleanKey] = sanitizeText(v, 500);
      }
    }
  }

  const rawChecklists = stripPrototypePollution(parsed.docChecklists);
  const docChecklists = {};
  if (rawChecklists && typeof rawChecklists === 'object' && !Array.isArray(rawChecklists)) {
    for (const [schemeId, docsObj] of Object.entries(rawChecklists).slice(0, 250)) {
      const cleanSchemeId = sanitizeText(schemeId, 100).replace(/[^a-zA-Z0-9_-]/g, '');
      if (cleanSchemeId && docsObj && typeof docsObj === 'object' && !Array.isArray(docsObj)) {
        const cleanDocs = {};
        for (const [docName, checked] of Object.entries(docsObj).slice(0, 30)) {
          const cleanDoc = sanitizeText(docName, 160);
          if (cleanDoc && typeof checked === 'boolean') {
            cleanDocs[cleanDoc] = checked;
          }
        }
        docChecklists[cleanSchemeId] = cleanDocs;
      }
    }
  }

  return { savedSchemeIds, statuses, notes, docChecklists };
}
