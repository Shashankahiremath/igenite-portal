import React, { useState, useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  Building2, 
  Calendar, 
  FileText, 
  Bookmark, 
  Printer, 
  Share2, 
  HelpCircle, 
  Check, 
  ShieldCheck,
  Lock,
  AlertTriangle,
  Clock,
  Volume2,
  VolumeX,
  Scale
} from 'lucide-react';
import { getDeadlineInfo } from '../utils/deadlineUtils';
import { getSchemeShareUrl, getSpeechLocale } from '../utils/userFriendlyHelpers';
import { sanitizeExternalUrl } from '../utils/security';

const DOC_CHECKLIST_STORAGE_KEY = 'shrie_scheme_doc_checklist';

export function SchemeDetailModal({ 
  scheme, 
  onClose, 
  isSaved, 
  onToggleSave,
  isCompared = false,
  onToggleCompare,
  language = 'en'
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [docChecklistMap, setDocChecklistMap] = useState(() => {
    try {
      const saved = localStorage.getItem(DOC_CHECKLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Stop speech synthesis on unmount or scheme change
  useEffect(() => {
    return () => {
      try {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
      } catch {}
    };
  }, [scheme]);

  if (!scheme) return null;

  const deadlineInfo = getDeadlineInfo(scheme);
  const safeOfficialUrl = sanitizeExternalUrl(scheme.officialUrl);
  const requiredDocs = Array.isArray(scheme.documentsRequired)
    ? scheme.documentsRequired
    : ['Aadhaar Card', 'Bank Account details'];
  const schemeCheckedDocs = docChecklistMap[scheme.id] || {};
  const checkedDocsCount = requiredDocs.filter(doc => Boolean(schemeCheckedDocs[doc])).length;
  const docReadinessPct = requiredDocs.length > 0 ? Math.round((checkedDocsCount / requiredDocs.length) * 100) : 0;

  const handleToggleDocCheck = (docName) => {
    setDocChecklistMap((prev) => {
      const currentForScheme = prev[scheme.id] || {};
      const next = {
        ...prev,
        [scheme.id]: {
          ...currentForScheme,
          [docName]: !currentForScheme[docName]
        }
      };
      try {
        localStorage.setItem(DOC_CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleResetDocChecklist = () => {
    setDocChecklistMap((prev) => {
      const next = { ...prev };
      delete next[scheme.id];
      try {
        localStorage.setItem(DOC_CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleToggleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const criteriaText = Array.isArray(scheme.eligibilityCriteria)
      ? scheme.eligibilityCriteria.slice(0, 4).join('. ')
      : (scheme.eligibilityText || '');
    const stepsText = Array.isArray(scheme.stepsToApply)
      ? scheme.stepsToApply.slice(0, 4).join('. ')
      : '';
    const speechText = [
      `${scheme.name}.`,
      scheme.maxBenefit ? `Benefit: ${scheme.maxBenefit}.` : '',
      scheme.overview || scheme.shortDesc || '',
      criteriaText ? `Key eligibility: ${criteriaText}.` : '',
      stepsText ? `How to apply: ${stepsText}.` : ''
    ]
      .filter(Boolean)
      .join(' ');

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = getSpeechLocale(language);
    utterance.rate = 0.98;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleShare = () => {
    const deepLink = getSchemeShareUrl(scheme.id);
    const text = `${scheme.name} — ${scheme.maxBenefit}\nDirect Link: ${deepLink}\nOfficial Portal: ${safeOfficialUrl}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        role="dialog"
        aria-modal="true"
        aria-label={scheme.name}
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '850px', maxHeight: '92vh' }}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
              <span className="badge badge-blue">{scheme.level}</span>
              {deadlineInfo.isExpired ? (
                <span className="badge" style={{ backgroundColor: 'rgba(239, 68, 68, 0.18)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.35)' }}>
                  <Lock size={12} />
                  <span>Application Closed</span>
                </span>
              ) : deadlineInfo.statusType === 'closing_soon' ? (
                <span className="badge" style={{ backgroundColor: 'rgba(234, 88, 12, 0.18)', color: '#ea580c', border: '1px solid rgba(234, 88, 12, 0.35)' }}>
                  <span className="pulse-indicator" style={{ width: 6, height: 6, backgroundColor: '#ea580c' }} />
                  <Clock size={12} />
                  <span>Closing Soon ({deadlineInfo.daysRemaining}d left)</span>
                </span>
              ) : deadlineInfo.statusType === 'continuous' ? (
                <span className="badge badge-blue">
                  <span>Continuous / Open 365 Days</span>
                </span>
              ) : (
                <span className="badge badge-green">
                  <span className="pulse-indicator" style={{ width: 6, height: 6 }} />
                  <span>{scheme.applicationStatus || 'Open'}</span>
                </span>
              )}
              <span className="badge badge-amber">{scheme.portalName}</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.25 }}>
              {language === 'hi' && scheme.hindiName 
                ? scheme.hindiName 
                : language === 'kn' && scheme.kannadaName 
                ? scheme.kannadaName 
                : scheme.name}
            </h2>
            {((language === 'hi' && scheme.hindiName) || (language === 'kn' && scheme.kannadaName)) && (
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                {scheme.name}
              </div>
            )}
          </div>

          <div className="no-print" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
            {typeof window !== 'undefined' && 'speechSynthesis' in window && (
              <button
                onClick={handleToggleSpeak}
                className={`btn btn-sm ${isSpeaking ? 'btn-primary' : 'btn-outline'}`}
                style={{ fontSize: '0.76rem', gap: '0.35rem', padding: '0.35rem 0.65rem' }}
                title={isSpeaking ? 'Stop reading aloud' : 'Listen to scheme summary, eligibility & steps'}
                aria-label={isSpeaking ? 'Stop reading aloud' : 'Listen to scheme details'}
              >
                {isSpeaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
                <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
              </button>
            )}
            <button 
              onClick={onClose}
              aria-label="Close scheme details"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-muted)',
                padding: '0.4rem',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Ministry & Deadline Banner */}
        <div style={{ backgroundColor: 'var(--bg-muted)', padding: '0.75rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.825rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-main)' }}>
            <Building2 size={15} style={{ color: 'var(--ashoka-navy)' }} />
            <span><strong>Ministry:</strong> {scheme.ministry}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: deadlineInfo.isExpired ? '#ef4444' : '#b91c1c', fontWeight: 600 }}>
            <Calendar size={15} />
            <span>{deadlineInfo.isExpired ? 'Deadline Passed:' : 'Deadline:'} {scheme.deadline}</span>
          </div>
        </div>

        {/* Expired Scheme Alert Banner */}
        {deadlineInfo.isExpired && (
          <div style={{
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            borderBottom: '1px solid rgba(239, 68, 68, 0.25)',
            padding: '0.85rem 1.5rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
            fontSize: '0.85rem',
            color: 'var(--text-main)'
          }}>
            <AlertTriangle size={18} style={{ color: '#ef4444', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontWeight: 700, color: '#ef4444', marginBottom: '0.2rem' }}>
                Application Window Closed for Current Session (Cutoff: {scheme.deadline})
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                {scheme.expiredReason || 'The application window for this scheme has concluded. You can review all eligibility criteria and required documents below to prepare in advance for the upcoming cycle.'}
              </div>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="no-print" style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', padding: '0 1.5rem', gap: '1rem', backgroundColor: 'var(--bg-card)' }}>
          {[
            { id: 'overview', label: 'Overview & Benefits' },
            { id: 'eligibility', label: 'Eligibility Criteria' },
            { id: 'documents', label: 'Documents Required' },
            { id: 'apply', label: 'How to Apply' },
            { id: 'faqs', label: 'FAQs & Help' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: activeTab === tab.id ? '3px solid var(--ashoka-navy)' : '3px solid transparent',
                color: activeTab === tab.id ? 'var(--ashoka-navy)' : 'var(--text-muted)',
                fontWeight: activeTab === tab.id ? 700 : 500,
                padding: '0.85rem 0.25rem',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div className="modal-body">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div>
              {/* Highlighted Benefit Card */}
              <div style={{
                background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
                color: '#ffffff',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem 1.5rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                boxShadow: 'var(--shadow-md)'
              }}>
                <div>
                  <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.9 }}>
                    Total Entitlement / Benefit Grant
                  </div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '0.2rem' }}>
                    {scheme.maxBenefit}
                  </div>
                  <div style={{ fontSize: '0.825rem', opacity: 0.9, marginTop: '0.25rem' }}>
                    Disbursal Mode: <strong>{scheme.benefitType}</strong>
                  </div>
                </div>

                <a 
                  href={safeOfficialUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-saffron"
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <span>Apply on Official Portal</span>
                  <ExternalLink size={16} />
                </a>
              </div>

              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                About the Scheme
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {scheme.overview}
              </p>

              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-main)' }}>
                Key Highlights
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
                <div style={{ backgroundColor: 'var(--bg-muted)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>IMPLEMENTATION LEVEL</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>{scheme.level}</div>
                </div>
                <div style={{ backgroundColor: 'var(--bg-muted)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>PRIMARY TARGET AUDIENCE</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem', textTransform: 'capitalize' }}>
                    {Array.isArray(scheme.targetAudience) ? scheme.targetAudience.join(', ') : (scheme.targetAudience || 'All Eligible Citizens')}
                  </div>
                </div>
                <div style={{ backgroundColor: 'var(--bg-muted)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>APPLICATION CHANNEL</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>{scheme.portalName || 'Official Government Portal'}</div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ELIGIBILITY CRITERIA */}
          {activeTab === 'eligibility' && (
            <div>
              <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.12)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <ShieldCheck size={24} style={{ color: 'var(--ashoka-navy)', flexShrink: 0 }} />
                <div style={{ fontSize: '0.875rem', color: 'var(--text-main)' }}>
                  Please ensure you satisfy all the following mandatory conditions before submitting your application.
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {(Array.isArray(scheme.eligibilityCriteria) ? scheme.eligibilityCriteria : (scheme.eligibilityText ? [scheme.eligibilityText] : ['Satisfy criteria on official portal'])).map((item, idx) => (
                  <div 
                    key={idx}
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.85rem 1.1rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem'
                    }}
                  >
                    <CheckCircle2 size={18} style={{ color: '#16a34a', marginTop: '2px', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.925rem', color: 'var(--text-main)', lineHeight: 1.45 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: DOCUMENTS REQUIRED (Interactive Checklist) */}
          {activeTab === 'documents' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 700, margin: 0 }}>
                    Interactive Pre-Application Document Checklist ({checkedDocsCount}/{requiredDocs.length} Ready)
                  </p>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
                    Tick each document as you gather clear scanned copies (PDF / JPEG under 200KB). Progress is auto-saved.
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {checkedDocsCount > 0 && (
                    <button
                      onClick={handleResetDocChecklist}
                      className="btn btn-sm btn-outline"
                      style={{ fontSize: '0.72rem', padding: '0.25rem 0.55rem' }}
                    >
                      Reset
                    </button>
                  )}
                  <a 
                    href="https://digilocker.gov.in" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="badge badge-blue" 
                    style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <span>Fetch via DigiLocker</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* Readiness Progress Bar */}
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ height: 8, backgroundColor: 'var(--bg-muted)', borderRadius: '9999px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                  <div
                    style={{
                      width: `${docReadinessPct}%`,
                      height: '100%',
                      backgroundColor: docReadinessPct === 100 ? '#16a34a' : 'var(--primary)',
                      transition: 'width 0.25s ease'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {requiredDocs.map((doc, idx) => {
                  const isChecked = Boolean(schemeCheckedDocs[doc]);
                  return (
                    <label
                      key={idx}
                      style={{
                        backgroundColor: isChecked ? 'rgba(34, 197, 94, 0.1)' : 'var(--bg-muted)',
                        border: isChecked ? '1px solid rgba(34, 197, 94, 0.45)' : '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        padding: '0.75rem 1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleDocCheck(doc)}
                          style={{ width: 17, height: 17, accentColor: '#16a34a', cursor: 'pointer', flexShrink: 0 }}
                        />
                        <FileText size={16} style={{ color: isChecked ? '#16a34a' : 'var(--ashoka-navy)', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)', textDecoration: isChecked ? 'line-through' : 'none', opacity: isChecked ? 0.85 : 1 }}>
                          {doc}
                        </span>
                      </div>

                      <span className={`badge ${isChecked ? 'badge-green' : 'badge-amber'}`} style={{ fontSize: '0.7rem' }}>
                        {isChecked ? 'Ready' : 'Required'}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: HOW TO APPLY */}
          {activeTab === 'apply' && (
            <div>
              <div style={{ marginBottom: '1.25rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                  Standard Online Application Workflow
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Follow these step-by-step instructions to prevent rejection or verification delays:
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
                {(Array.isArray(scheme.stepsToApply) ? scheme.stepsToApply : ['Visit the official portal at ' + (scheme.officialUrl || 'gov.in'), 'Complete verification and submit required documents']).map((step, idx) => (
                  <div 
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '1rem'
                    }}
                  >
                    <div style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: 'var(--ashoka-navy)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      flexShrink: 0
                    }}>
                      {idx + 1}
                    </div>
                    <div style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.85rem 1rem',
                      flex: 1
                    }}>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: 1.5 }}>
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct Apply CTA inside Tab 4 (How to Apply) */}
              <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                <a
                  href={safeOfficialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-saffron"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.75rem 1.75rem',
                    fontSize: '0.95rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                    boxShadow: '0 4px 14px rgba(249, 115, 22, 0.4)'
                  }}
                  title={`Apply for ${scheme.name} on ${scheme.portalName || 'official portal'}`}
                >
                  <span>Apply Now on Official Portal ({scheme.portalName || 'gov.in'})</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          )}

          {/* TAB 5: FAQS */}
          {activeTab === 'faqs' && (
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {scheme.faqs && scheme.faqs.map((faq, idx) => (
                  <div 
                    key={idx}
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1rem'
                    }}
                  >
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ashoka-navy)', marginBottom: '0.4rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <HelpCircle size={18} style={{ color: '#f97316', flexShrink: 0, marginTop: '2px' }} />
                      <span>{faq.q}</span>
                    </div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5, paddingLeft: '1.6rem' }}>
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="modal-footer no-print">
          <button 
            onClick={handlePrint}
            className="btn btn-outline"
            title="Print or Save Checklist as PDF"
          >
            <Printer size={15} />
            <span>Print Checklist</span>
          </button>

          <button 
            onClick={() => {
              const deepLink = getSchemeShareUrl(scheme.id);
              const waText = `🇮🇳 *${scheme.name}* (${scheme.level})\n💰 *Benefit:* ${scheme.maxBenefit}\n📅 *Deadline:* ${scheme.deadline}\n🔗 *Details:* ${deepLink}\n🏛️ *Official Portal:* ${safeOfficialUrl}\n\nShared via IGENITE Portal`;
              window.open(`https://wa.me/?text=${encodeURIComponent(waText)}`, '_blank', 'noopener,noreferrer');
            }}
            className="btn btn-outline"
            style={{
              backgroundColor: 'rgba(34, 197, 94, 0.12)',
              borderColor: 'rgba(34, 197, 94, 0.4)',
              color: '#22c55e',
              fontWeight: 700
            }}
            title="Share directly on WhatsApp"
          >
            <Share2 size={15} />
            <span>WhatsApp Share</span>
          </button>

          <button 
            onClick={handleShare}
            className="btn btn-outline"
            title="Copy direct scheme link to clipboard"
          >
            {copied ? <Check size={15} style={{ color: '#16a34a' }} /> : <Share2 size={15} />}
            <span>{copied ? 'Copied Link!' : 'Copy Link'}</span>
          </button>

          {onToggleCompare && (
            <button
              onClick={() => onToggleCompare(scheme)}
              className="btn btn-outline"
              style={{
                backgroundColor: isCompared ? 'rgba(59, 130, 246, 0.16)' : 'transparent',
                borderColor: isCompared ? 'var(--primary)' : 'var(--border-color)',
                color: isCompared ? 'var(--primary)' : 'var(--text-main)'
              }}
              title="Add or remove from side-by-side comparison"
            >
              <Scale size={15} />
              <span>{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>
          )}

          <button 
            onClick={() => onToggleSave(scheme)}
            className="btn btn-outline"
            style={{
              backgroundColor: isSaved ? 'rgba(239, 68, 68, 0.2)' : 'transparent',
              borderColor: isSaved ? '#ef4444' : 'var(--border-color)',
              color: isSaved ? '#f87171' : 'var(--text-main)'
            }}
          >
            <Bookmark size={15} fill={isSaved ? '#ef4444' : 'none'} />
            <span>{isSaved ? 'Saved in My List' : 'Save Scheme'}</span>
          </button>

          <a 
            href={safeOfficialUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className={`btn ${deadlineInfo.isExpired ? 'btn-outline' : 'btn-saffron'}`}
            style={{ 
              textDecoration: 'none',
              fontWeight: 800,
              gap: '0.45rem',
              ...(deadlineInfo.isExpired ? { borderColor: 'rgba(239, 68, 68, 0.4)', color: 'var(--text-main)' } : { boxShadow: '0 3px 12px rgba(249, 115, 22, 0.4)' })
            }}
            title={`Leaves IGENITE and opens official government site (${scheme.portalName || 'gov.in'}) safely in a new tab`}
            aria-label={`${deadlineInfo.isExpired ? 'Visit official archive portal' : 'Apply on official government portal'} ${scheme.portalName || 'gov.in'} (opens safely in a new browser tab)`}
          >
            <span>{deadlineInfo.isExpired ? 'Official Portal (New Tab)' : `Apply on Official Govt Site (${scheme.portalName || 'gov.in'})`}</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
