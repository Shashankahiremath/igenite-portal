import React from 'react';
import { motion } from 'motion/react';
import { 
  Bookmark, 
  Scale, 
  Calendar, 
  Building2, 
  ArrowRight, 
  CheckCircle2, 
  Banknote,
  GraduationCap,
  Lock,
  Clock,
  Infinity as InfinityIcon,
  AlertCircle,
  Share2,
  ExternalLink
} from 'lucide-react';
import { t } from '../i18n/translations';
import { evaluateSchemeAcademicEligibility } from '../utils/qualificationSearch';
import { getDeadlineInfo } from '../utils/deadlineUtils';
import { getSchemeShareUrl } from '../utils/userFriendlyHelpers';
import { sanitizeExternalUrl } from '../utils/security';
import { CIVIC_EASE } from '../utils/motionConstants';

export function SchemeCard({ 
  scheme, 
  onViewDetails, 
  isSaved, 
  onToggleSave, 
  isCompared, 
  onToggleCompare,
  language,
  academicProfile
}) {
  const deadlineInfo = getDeadlineInfo(scheme);

  const safeOfficialUrl = sanitizeExternalUrl(scheme.officialUrl);

  const handleWhatsAppShare = (e) => {
    e.stopPropagation();
    const deepLink = getSchemeShareUrl(scheme.id);
    const shareText = `🇮🇳 *${scheme.name}* (${scheme.level})\n💰 *Benefit:* ${scheme.maxBenefit}\n📅 *Deadline:* ${scheme.deadline}\n🔗 *Details:* ${deepLink}\n🏛️ *Official Portal:* ${safeOfficialUrl}\n\nDiscovered via IGENITE — National Schemes & Scholarships Portal`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'scholarships': return { bg: 'rgba(59, 130, 246, 0.15)', border: 'rgba(59, 130, 246, 0.35)', text: '#60a5fa' };
      case 'agriculture': return { bg: 'rgba(34, 197, 94, 0.15)', border: 'rgba(34, 197, 94, 0.35)', text: '#4ade80' };
      case 'health': return { bg: 'rgba(239, 68, 68, 0.15)', border: 'rgba(239, 68, 68, 0.35)', text: '#f87171' };
      case 'business': return { bg: 'rgba(168, 85, 247, 0.15)', border: 'rgba(168, 85, 247, 0.35)', text: '#c084fc' };
      case 'housing': return { bg: 'rgba(249, 115, 22, 0.15)', border: 'rgba(249, 115, 22, 0.35)', text: '#fb923c' };
      case 'women_child': return { bg: 'rgba(236, 72, 153, 0.15)', border: 'rgba(236, 72, 153, 0.35)', text: '#f472b6' };
      default: return { bg: 'rgba(148, 163, 184, 0.15)', border: 'rgba(148, 163, 184, 0.35)', text: '#94a3b8' };
    }
  };

  const catStyle = getCategoryColor(scheme.category);

  const academicEval = academicProfile?.isAcademicQuery 
    ? evaluateSchemeAcademicEligibility(scheme, academicProfile) 
    : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.3, ease: CIVIC_EASE }}
      className={`card-interactive ${deadlineInfo.isExpired ? 'card-expired' : ''}`}
      style={{
        backgroundColor: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: deadlineInfo.isExpired ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid var(--border-color)',
        padding: '1.35rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: deadlineInfo.isExpired ? 'none' : 'var(--shadow-sm)',
        position: 'relative',
        opacity: deadlineInfo.isExpired ? 0.88 : 1,
        height: '100%'
      }}
    >
      <div>
        {/* Top Badges Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span style={{
              backgroundColor: catStyle.bg,
              border: `1px solid ${catStyle.border}`,
              color: catStyle.text,
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '0.2rem 0.6rem',
              borderRadius: 'var(--radius-full)',
              textTransform: 'uppercase',
              letterSpacing: '0.03em'
            }}>
              {(scheme.category || 'schemes').replace('_', ' & ')}
            </span>

            <span className="badge badge-blue" style={{ fontSize: '0.7rem' }}>
              {scheme.level}
            </span>
          </div>

          {/* Dynamic Application Status Pill based on Deadline Status */}
          {deadlineInfo.isExpired ? (
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.35rem', 
                fontSize: '0.74rem', 
                fontWeight: 700, 
                color: '#ef4444', 
                backgroundColor: 'rgba(239, 68, 68, 0.14)', 
                border: '1px solid rgba(239, 68, 68, 0.4)',
                padding: '0.22rem 0.65rem', 
                borderRadius: '9999px' 
              }}
              title={scheme.expiredReason || 'Application cycle closed'}
            >
              <Lock size={12} />
              <span>Application Closed</span>
            </div>
          ) : deadlineInfo.statusType === 'closing_soon' ? (
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.35rem', 
                fontSize: '0.74rem', 
                fontWeight: 700, 
                color: '#ea580c', 
                backgroundColor: 'rgba(234, 88, 12, 0.14)', 
                border: '1px solid rgba(234, 88, 12, 0.4)',
                padding: '0.22rem 0.65rem', 
                borderRadius: '9999px' 
              }}
              title={`Closing in ${deadlineInfo.daysRemaining} days`}
            >
              <span className="pulse-indicator" style={{ width: 6, height: 6, backgroundColor: '#ea580c', boxShadow: '0 0 6px #ea580c' }} />
              <Clock size={12} />
              <span>Closing Soon ({deadlineInfo.daysRemaining}d left)</span>
            </div>
          ) : deadlineInfo.statusType === 'continuous' ? (
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.35rem', 
                fontSize: '0.74rem', 
                fontWeight: 700, 
                color: '#3b82f6', 
                backgroundColor: 'rgba(59, 130, 246, 0.14)', 
                border: '1px solid rgba(59, 130, 246, 0.4)',
                padding: '0.22rem 0.65rem', 
                borderRadius: '9999px' 
              }}
              title="Continuous enrollment / Open 365 days"
            >
              <InfinityIcon size={12} />
              <span>Continuous / Always Open</span>
            </div>
          ) : (
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.35rem', 
                fontSize: '0.74rem', 
                fontWeight: 700, 
                color: '#22c55e', 
                backgroundColor: 'rgba(34, 197, 94, 0.15)', 
                border: '1px solid rgba(34, 197, 94, 0.3)',
                padding: '0.22rem 0.65rem', 
                borderRadius: '9999px' 
              }}
              title={deadlineInfo.daysRemaining ? `${deadlineInfo.daysRemaining} days remaining until deadline` : 'Application Open'}
            >
              <span className="pulse-indicator" style={{ width: 6, height: 6 }} />
              <span>{deadlineInfo.daysRemaining ? `Open (${deadlineInfo.daysRemaining}d left)` : t('applicationOpen', language)}</span>
            </div>
          )}
        </div>

        {/* Scheme Title & Localized Name */}
        <h3 style={{ 
          fontSize: '1.2rem', 
          fontWeight: 700, 
          marginBottom: '0.25rem', 
          color: deadlineInfo.isExpired ? 'var(--text-main)' : 'var(--text-main)', 
          lineHeight: 1.3 
        }}>
          {language === 'hi' && scheme.hindiName
            ? scheme.hindiName
            : language === 'kn' && scheme.kannadaName
            ? scheme.kannadaName
            : scheme.name}
        </h3>
        {((language === 'hi' && scheme.hindiName) || (language === 'kn' && scheme.kannadaName)) && (
          <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '0.75rem', fontWeight: 500 }}>
            {scheme.name}
          </div>
        )}

        {/* Ministry */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
          <Building2 size={13} style={{ flexShrink: 0, color: 'var(--ashoka-navy)' }} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {scheme.ministry}
          </span>
        </div>

        {/* Expired Reason Banner (Shown clearly on expired scheme cards) */}
        {deadlineInfo.isExpired && (
          <div style={{
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
            border: '1px dashed rgba(239, 68, 68, 0.35)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.45rem 0.75rem',
            marginBottom: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.76rem',
            color: '#ef4444',
            fontWeight: 600
          }}>
            <AlertCircle size={14} style={{ flexShrink: 0 }} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {scheme.expiredReason || 'Application window closed. Available for archive & review.'}
            </span>
          </div>
        )}

        {/* Academic Qualification & Marks Evaluation Pill */}
        {academicEval && academicEval.matches && !deadlineInfo.isExpired && (
          <div style={{
            backgroundColor: 'rgba(34, 197, 94, 0.12)',
            border: '1px solid rgba(34, 197, 94, 0.35)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.4rem 0.75rem',
            marginBottom: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.78rem',
            color: '#22c55e',
            fontWeight: 700
          }}>
            <GraduationCap size={16} style={{ flexShrink: 0 }} />
            <span>Eligible for your {academicProfile.rawScore || ''}: {academicEval.reason}</span>
          </div>
        )}

        {/* Highlighted Monetary/Benefit Box */}
        <div style={{
          backgroundColor: deadlineInfo.isExpired ? 'rgba(148, 163, 184, 0.08)' : 'rgba(59, 130, 246, 0.08)',
          border: deadlineInfo.isExpired ? '1px dashed rgba(148, 163, 184, 0.35)' : '1px dashed rgba(59, 130, 246, 0.35)',
          borderRadius: 'var(--radius-md)',
          padding: '0.75rem 1rem',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <div style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            backgroundColor: deadlineInfo.isExpired ? '#64748b' : 'var(--brand-mark-bg)',
            color: deadlineInfo.isExpired ? '#ffffff' : 'var(--brand-mark-fg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Banknote size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
              {t('financialBenefit', language)}
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: deadlineInfo.isExpired ? 'var(--text-main)' : 'var(--ashoka-navy)' }}>
              {scheme.maxBenefit}
            </div>
          </div>
        </div>

        {/* Short Description */}
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {scheme.shortDesc || scheme.description || ''}
        </p>

        {/* Key Eligibility Criteria Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
          {(Array.isArray(scheme.eligibilityCriteria) ? scheme.eligibilityCriteria : (scheme.eligibilityText ? [scheme.eligibilityText] : [])).slice(0, 2).map((item, idx) => (
            <span key={idx} style={{
              backgroundColor: 'var(--bg-muted)',
              color: 'var(--text-main)',
              fontSize: '0.72rem',
              padding: '0.2rem 0.5rem',
              borderRadius: 'var(--radius-sm)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              border: '1px solid var(--border-color)'
            }}>
              <CheckCircle2 size={11} style={{ color: deadlineInfo.isExpired ? '#94a3b8' : '#22c55e' }} />
              <span style={{ maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {item}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer & Action Buttons */}
      <div>
        {/* Deadline Information */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Calendar 
              size={13} 
              style={{ 
                color: deadlineInfo.isExpired 
                  ? '#ef4444' 
                  : (deadlineInfo.statusType === 'closing_soon' ? '#ea580c' : '#22c55e') 
              }} 
            />
            {deadlineInfo.isExpired ? (
              <span><strong style={{ color: '#ef4444' }}>Deadline Passed:</strong> {scheme.deadline}</span>
            ) : (
              <span>{t('deadlineLabel', language)}: <strong style={{ color: 'var(--text-main)' }}>{scheme.deadline}</strong></span>
            )}
          </div>

          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            via {scheme.portalName || 'Official Portal'}
          </span>
        </div>

        {/* Buttons Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button 
            type="button"
            onClick={() => onViewDetails(scheme)} 
            className="btn btn-outline btn-arrow-hover"
            style={{ 
              flex: 1, 
              height: 36,
              padding: '0 0.65rem', 
              fontSize: '0.82rem',
              fontWeight: 600,
              minWidth: '104px',
              whiteSpace: 'nowrap',
              ...(deadlineInfo.isExpired ? { 
                borderColor: 'rgba(239, 68, 68, 0.4)', 
                color: 'var(--text-main)',
                backgroundColor: 'rgba(239, 68, 68, 0.06)'
              } : {})
            }}
          >
            <span>{deadlineInfo.isExpired ? 'Past Details' : t('viewDetails', language)}</span>
            <ArrowRight size={13} className="btn-arrow-icon" aria-hidden="true" />
          </button>

          {/* Direct Apply Button to Official Portal */}
          <a
            href={safeOfficialUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="btn btn-saffron"
            style={{
              flex: 1,
              height: 36,
              padding: '0 0.65rem',
              fontSize: '0.82rem',
              fontWeight: 700,
              textDecoration: 'none',
              gap: '0.35rem',
              minWidth: '104px',
              whiteSpace: 'nowrap',
              justifyContent: 'center'
            }}
            title={`Opens official government website (${scheme.portalName || 'gov.in'}) in a new tab`}
            aria-label={`Apply for ${scheme.name} on official government portal ${scheme.portalName || 'gov.in'} (opens in a new tab)`}
          >
            <span>{t('applyNow', language)}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>

          {/* WhatsApp Share button */}
          <button 
            type="button"
            onClick={handleWhatsAppShare}
            className="btn btn-outline btn-click-pop"
            style={{
              width: 36,
              height: 36,
              padding: 0,
              flexShrink: 0,
              backgroundColor: 'var(--semantic-success-bg)',
              borderColor: 'var(--semantic-success-border)',
              color: 'var(--semantic-success-fg)'
            }}
            title="Share scheme details via WhatsApp & Copy Link"
            aria-label={`Share ${scheme.name} details via WhatsApp`}
          >
            <Share2 size={15} aria-hidden="true" />
          </button>

          {/* Compare toggle */}
          <button 
            type="button"
            onClick={() => onToggleCompare(scheme)}
            className="btn btn-outline btn-click-pop"
            style={{
              width: 36,
              height: 36,
              padding: 0,
              flexShrink: 0,
              backgroundColor: isCompared ? 'var(--semantic-info-bg)' : 'transparent',
              borderColor: isCompared ? 'var(--semantic-info-border)' : 'var(--border-color)',
              color: isCompared ? 'var(--semantic-info-fg)' : 'var(--text-main)'
            }}
            title={isCompared ? "Remove from comparison" : "Add to comparison"}
            aria-label={isCompared ? `Remove ${scheme.name} from comparison` : `Add ${scheme.name} to side-by-side comparison`}
            aria-pressed={isCompared}
          >
            <Scale size={15} aria-hidden="true" style={{ transform: isCompared ? 'scale(1.12)' : 'scale(1)', transition: 'transform 0.2s ease' }} />
          </button>

          {/* Bookmark toggle */}
          <button 
            type="button"
            onClick={() => onToggleSave(scheme)}
            className="btn btn-outline btn-click-pop"
            style={{
              width: 36,
              height: 36,
              padding: 0,
              flexShrink: 0,
              backgroundColor: isSaved ? 'var(--semantic-danger-bg)' : 'transparent',
              borderColor: isSaved ? 'var(--semantic-danger-border)' : 'var(--border-color)',
              color: isSaved ? 'var(--semantic-danger-fg)' : 'var(--text-main)'
            }}
            title={isSaved ? "Saved privately in this browser — click to remove" : "Save scheme privately on this device"}
            aria-label={isSaved ? `Remove ${scheme.name} from saved list` : `Save ${scheme.name} privately on this device`}
            aria-pressed={isSaved}
          >
            <Bookmark size={15} aria-hidden="true" fill={isSaved ? 'currentColor' : 'none'} style={{ transform: isSaved ? 'scale(1.12)' : 'scale(1)', transition: 'transform 0.2s ease' }} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default SchemeCard;
