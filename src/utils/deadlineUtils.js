import { scoreSchemeMatch } from './qualificationSearch.js';

/**
 * IGENITE National Portal - Deadline & Expiry Management Utility
 * Accurately parses deadline dates, determines urgency status, and classifies schemes into:
 * - 'expired': Deadline has passed or scheme application window is closed (Always placed at the bottom)
 * - 'closing_soon': Active scheme with deadline <= 30 days away
 * - 'open_far': Active scheme with deadline far in future (> 30 days away)
 * - 'continuous': Scheme is continuous, year-round, or always open
 */

// Dynamic reference date for current portal session
export function getCurrentPortalDate() {
  return new Date();
}
export const CURRENT_PORTAL_DATE = new Date();

/**
 * Parses human-readable date strings into JavaScript Date objects.
 * Handles formats like:
 * - "31 October 2026"
 * - "15 November 2026"
 * - "31 December 2026 (Rabi)"
 * - "31 August 2026"
 * - "15 September 2026"
 */
export function parseDeadlineDate(deadlineStr) {
  if (!deadlineStr || typeof deadlineStr !== 'string') return null;

  const match = deadlineStr.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
  if (match) {
    const day = parseInt(match[1], 10);
    const monthName = match[2].toLowerCase();
    const year = parseInt(match[3], 10);

    const monthMap = {
      january: 0, jan: 0,
      february: 1, feb: 1,
      march: 2, mar: 2,
      april: 3, apr: 3,
      may: 4,
      june: 5, jun: 5,
      july: 6, jul: 6,
      august: 7, aug: 7,
      september: 8, sep: 8, sept: 8,
      october: 9, oct: 9,
      november: 10, nov: 10,
      december: 11, dec: 11
    };

    if (monthMap[monthName] !== undefined) {
      return new Date(year, monthMap[monthName], day, 23, 59, 59);
    }
  }

  return null;
}

/**
 * Evaluates comprehensive deadline status for any scheme object.
 */
export function getDeadlineInfo(scheme, refDate = new Date()) {
  if (!scheme) {
    return {
      isExpired: false,
      isContinuous: true,
      statusType: 'continuous',
      daysRemaining: null,
      parsedDate: null,
      statusBadge: { label: 'Always Open', color: 'blue' }
    };
  }

  // 1. Check explicit expired flags or status keywords
  const isExplicitlyExpired = scheme.isExpired === true;
  const statusLower = (scheme.applicationStatus || '').toLowerCase();
  const statusIndicatesClosed = 
    statusLower.includes('expired') || 
    statusLower.includes('closed') || 
    statusLower.includes('concluded') ||
    statusLower.includes('archived');

  const deadlineStr = scheme.deadline || '';
  const parsedDate = parseDeadlineDate(deadlineStr);

  // 2. Continuous / Year-round check
  const isContinuous = !isExplicitlyExpired && (
    deadlineStr.toLowerCase().includes('always open') ||
    deadlineStr.toLowerCase().includes('year-round') ||
    deadlineStr.toLowerCase().includes('continuous') ||
    deadlineStr.toLowerCase().includes('anytime') ||
    deadlineStr.toLowerCase().includes('within 270 days')
  );

  let daysRemaining = null;
  let isDatePast = false;

  if (parsedDate) {
    const diffMs = parsedDate.getTime() - refDate.getTime();
    daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    if (daysRemaining < 0) {
      isDatePast = true;
    }
  }

  // Overall expired determination
  const isExpired = isExplicitlyExpired || statusIndicatesClosed || isDatePast;

  let statusType = 'open_far';

  if (isExpired) {
    statusType = 'expired';
  } else if (isContinuous) {
    statusType = 'continuous';
  } else if (daysRemaining !== null && daysRemaining <= 31) {
    statusType = 'closing_soon'; // urgent deadline approaching within 1 month (<= 31 days)
  } else {
    statusType = 'open_far'; // ample time, far from deadline
  }

  return {
    isExpired,
    isContinuous,
    parsedDate,
    daysRemaining,
    statusType,
    deadlineFormatted: parsedDate ? parsedDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : deadlineStr,
    statusBadge: {
      type: statusType,
      label: isExpired 
        ? 'Application Closed / Expired'
        : (statusType === 'closing_soon'
            ? `Closing Soon (${daysRemaining} Days Left)`
            : (statusType === 'open_far' && daysRemaining !== null
                ? `Active (Far Deadline: ${daysRemaining}d Left)`
                : (scheme.applicationStatus || 'Application Open'))),
      color: isExpired 
        ? 'red' 
        : (statusType === 'closing_soon' 
            ? 'orange' 
            : (statusType === 'continuous' ? 'blue' : 'green'))
    }
  };
}

/**
 * Universal Scheme Sorter:
 * Ensures active schemes are sorted by search relevance and user's chosen criterion,
 * AND ALL expired schemes are strictly anchored AT THE BOTTOM!
 */
export function sortSchemes(schemesList, sortBy, isAcademicQuery = false, searchQuery = '') {
  return [...schemesList].sort((a, b) => {
    const infoA = getDeadlineInfo(a);
    const infoB = getDeadlineInfo(b);

    // Rule 1: Active schemes always come before Expired schemes
    if (!infoA.isExpired && infoB.isExpired) return -1;
    if (infoA.isExpired && !infoB.isExpired) return 1;

    // Rule 2: If a search query is active, sort by relevance score
    if (searchQuery && typeof searchQuery === 'string' && searchQuery.trim()) {
      const scoreA = scoreSchemeMatch(a, searchQuery);
      const scoreB = scoreSchemeMatch(b, searchQuery);
      if (scoreA !== scoreB) {
        return scoreB - scoreA;
      }
    }

    // If both schemes have equal score or no search query:
    if (sortBy === 'benefit_high' || isAcademicQuery) {
      const benefitDiff = (b.amountValue || 0) - (a.amountValue || 0);
      if (benefitDiff !== 0) return benefitDiff;
    }

    if (sortBy === 'deadline') {
      // Sort upcoming deadlines first (soonest deadline first)
      if (infoA.parsedDate && infoB.parsedDate) {
        return infoA.parsedDate.getTime() - infoB.parsedDate.getTime();
      }
      if (infoA.parsedDate && !infoB.parsedDate) return -1;
      if (!infoA.parsedDate && infoB.parsedDate) return 1;
    }

    if (sortBy === 'deadline_far') {
      // Far from deadline first (longest time remaining)
      if (infoA.parsedDate && infoB.parsedDate) {
        return infoB.parsedDate.getTime() - infoA.parsedDate.getTime();
      }
      if (infoA.parsedDate && !infoB.parsedDate) return -1;
      if (!infoA.parsedDate && infoB.parsedDate) return 1;
    }

    // Default: Popular / Featured schemes first
    if (a.popular && !b.popular) return -1;
    if (!a.popular && b.popular) return 1;
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;

    return 0;
  });
}
