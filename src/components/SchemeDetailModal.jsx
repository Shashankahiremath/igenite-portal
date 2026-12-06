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
  Clock
} from 'lucide-react';
import { getDeadlineInfo } from '../utils/deadlineUtils';

export function SchemeDetailModal({ 
  scheme, 
  onClose, 
  isSaved, 
  onToggleSave,
  language = 'en'
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!scheme) return null;

  const deadlineInfo = getDeadlineInfo(scheme);

  const handleShare = () => {
    const text = `Check out this government scheme: ${scheme.name} - Benefit: ${scheme.maxBenefit}. Apply at: ${scheme.officialUrl}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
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

          <button 
            onClick={onClose}
            className="no-print"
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
                  href={scheme.officialUrl} 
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

          {/* TAB 3: DOCUMENTS REQUIRED */}
          {activeTab === 'documents' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Keep clear scanned copies (PDF / JPEG under 200KB) ready:
                </p>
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {(Array.isArray(scheme.documentsRequired) ? scheme.documentsRequired : ['Aadhaar Card', 'Bank Account details']).map((doc, idx) => (
                  <div 
                    key={idx}
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.75rem 1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <FileText size={16} style={{ color: 'var(--ashoka-navy)' }} />
                      <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                        {doc}
                      </span>
                    </div>

                    <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>
                      Required
                    </span>
                  </div>
                ))}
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
                  href={scheme.officialUrl}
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
              const waText = `🇮🇳 *${scheme.name}* (${scheme.level})\n💰 *Benefit:* ${scheme.maxBenefit}\n📅 *Deadline:* ${scheme.deadline}\n🔗 *Apply at:* ${scheme.officialUrl}\n\nShared via Shrie (श्री) Portal`;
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
            title="Copy scheme summary & link to clipboard"
          >
            {copied ? <Check size={15} style={{ color: '#16a34a' }} /> : <Share2 size={15} />}
            <span>{copied ? 'Copied Link!' : 'Copy Link'}</span>
          </button>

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
            href={scheme.officialUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className={`btn ${deadlineInfo.isExpired ? 'btn-outline' : 'btn-saffron'}`}
            style={{ 
              textDecoration: 'none',
              fontWeight: 800,
              gap: '0.45rem',
              ...(deadlineInfo.isExpired ? { borderColor: 'rgba(239, 68, 68, 0.4)', color: 'var(--text-main)' } : { boxShadow: '0 3px 12px rgba(249, 115, 22, 0.4)' })
            }}
            title={`Apply for ${scheme.name} on ${scheme.portalName || 'official portal'}`}
          >
            <span>{deadlineInfo.isExpired ? 'Visit Official Portal (Archive)' : `Apply on Official Portal (${scheme.portalName || 'gov.in'})`}</span>
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
