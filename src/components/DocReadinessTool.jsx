import React, { useState, useEffect } from 'react';
import { 
  FileCheck2, 
  ExternalLink, 
  Info, 
  Check, 
  X,
  MapPin
} from 'lucide-react';
import { ESSENTIAL_DOCUMENTS } from '../data/schemesData';

export function DocReadinessTool({ onClose, language = 'en' }) {
  // Start with default checks for Aadhaar (Auto-saved in LocalStorage)
  const [checkedDocs, setCheckedDocs] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_checked_docs');
      return saved ? JSON.parse(saved) : {
        aadhaar: true,
        npci_bank: false,
        income_cert: false,
        caste_cert: false,
        domicile_cert: true,
        academic_records: true
      };
    } catch {
      return {
        aadhaar: true,
        npci_bank: false,
        income_cert: false,
        caste_cert: false,
        domicile_cert: true,
        academic_records: true
      };
    }
  });

  // Auto-save checklist to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('shrie_checked_docs', JSON.stringify(checkedDocs));
    } catch (e) {
      console.warn('DocReadinessTool auto-save error:', e);
    }
  }, [checkedDocs]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const toggleDoc = (id) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Calculate readiness score
  const currentScore = ESSENTIAL_DOCUMENTS.reduce((sum, d) => {
    return sum + (checkedDocs[d.id] ? d.weight : 0);
  }, 0);

  const getScoreColor = (score) => {
    if (score >= 80) return '#16a34a';
    if (score >= 50) return '#ea580c';
    return '#dc2626';
  };

  const getScoreMessage = (score) => {
    if (score === 100) return 'Fully Ready! You possess all primary certificates to apply for 100% of Indian government schemes & scholarships.';
    if (score >= 75) return 'High Readiness! You can apply for almost all major scholarships and welfare schemes right now.';
    if (score >= 50) return 'Moderate Readiness. You are missing 1 or 2 critical documents that may cause DBT payments or applications to bounce.';
    return 'Action Needed! Please arrange your Aadhaar mobile linking and NPCI bank seeding first.';
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        role="dialog"
        aria-modal="true"
        aria-label="Document Readiness Checker"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '820px', maxHeight: '92vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
            <div className="modal-icon-badge" style={{ color: 'var(--semantic-info-fg)', backgroundColor: 'var(--semantic-info-bg)', borderColor: 'var(--semantic-info-border)' }}>
              <FileCheck2 size={18} aria-hidden="true" />
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                {language === 'kn'
                  ? 'ದಾಖಲೆಗಳ ಸಿದ್ಧತೆ ಪರಿಶೀಲನೆ | Document Readiness'
                  : language === 'hi'
                  ? 'दस्तावेज तत्परता परीक्षक | Document Readiness'
                  : 'Document Readiness Checker'}
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
                Test your paperwork readiness privately on this device (saved locally, no login or upload needed)
              </p>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            aria-label="Close Document Readiness Checker"
            className="modal-close-btn"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {/* Visual Readiness Score Bar */}
          <div style={{
            backgroundColor: 'var(--bg-muted)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            marginBottom: '1.5rem',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.25rem'
          }}>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                Your Document Readiness Score
              </div>
              <div style={{ fontSize: '2.4rem', fontWeight: 900, color: getScoreColor(currentScore), lineHeight: 1.1 }}>
                {currentScore}%
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-main)', marginTop: '0.35rem', maxWidth: '480px', lineHeight: 1.4 }}>
                {getScoreMessage(currentScore)}
              </div>
            </div>

            {/* Progress Bar Gauge */}
            <div style={{ minWidth: '220px', flex: 1, maxWidth: '280px' }}>
              <div style={{ height: 12, backgroundColor: 'var(--border-color)', borderRadius: 6, overflow: 'hidden', marginBottom: '0.5rem' }}>
                <div style={{
                  height: '100%',
                  width: `${currentScore}%`,
                  backgroundColor: getScoreColor(currentScore),
                  borderRadius: 6,
                  transition: 'width 0.3s ease, background-color 0.3s ease'
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>0% Incomplete</span>
                <span>Target: 100% Ready</span>
              </div>
            </div>
          </div>

          {/* Quick Notice about DigiLocker */}
          <div className="callout-info" style={{
            padding: '0.9rem 1rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flex: 1, minWidth: '240px' }}>
              <Info size={18} style={{ color: 'var(--semantic-info-fg)', flexShrink: 0 }} aria-hidden="true" />
              <span style={{ fontSize: '0.84rem', color: 'var(--text-main)', lineHeight: 1.45 }}>
                Under National e-Governance rules, certificates fetched via <strong>DigiLocker</strong> are legally valid at par with original physical documents across all portals.
              </span>
            </div>
            <a 
              href="https://digilocker.gov.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-sm btn-primary"
              style={{ whiteSpace: 'nowrap' }}
            >
              <span>Open DigiLocker</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>

          {/* Interactive Document Checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {ESSENTIAL_DOCUMENTS.map((doc) => {
              const isChecked = checkedDocs[doc.id];
              return (
                <div 
                  key={doc.id}
                  onClick={() => toggleDoc(doc.id)}
                  style={{
                    backgroundColor: isChecked ? 'var(--bg-card)' : 'var(--bg-muted)',
                    border: isChecked ? '2px solid #16a34a' : '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1rem 1.25rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    boxShadow: isChecked ? '0 2px 4px rgba(22, 163, 74, 0.08)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                      <div style={{
                        width: 24,
                        height: 24,
                        borderRadius: 6,
                        border: isChecked ? '2px solid #16a34a' : '2px solid #94a3b8',
                        backgroundColor: isChecked ? '#16a34a' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        marginTop: '2px',
                        flexShrink: 0
                      }}>
                        {isChecked && <Check size={16} strokeWidth={3} />}
                      </div>

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.975rem', fontWeight: 700, color: 'var(--text-main)' }}>
                            {doc.name}
                          </span>
                          <span className={isChecked ? 'badge badge-green' : 'badge badge-amber'} style={{ fontSize: '0.7rem' }}>
                            {doc.importance}
                          </span>
                        </div>

                        {language === 'kn' && doc.kannadaName && (
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                            {doc.kannadaName}
                          </div>
                        )}
                        {language === 'hi' && doc.hindiName && (
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                            {doc.hindiName}
                          </div>
                        )}

                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.45, marginTop: '0.4rem' }}>
                          {doc.description}
                        </p>

                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--semantic-info-fg)', fontWeight: 600, marginTop: '0.45rem' }}>
                          <MapPin size={13} style={{ flexShrink: 0 }} aria-hidden="true" />
                          <span>How to obtain: {doc.howToGet}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ fontSize: '0.85rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: isChecked ? 'var(--semantic-success-fg)' : 'var(--text-muted)', flexShrink: 0 }}>
                      +{doc.weight} pts
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Footer */}
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            Status: <strong>{currentScore}/100 points</strong> ready
          </div>

          <button 
            onClick={onClose}
            className="btn btn-primary"
          >
            <span>Continue to Catalog</span>
          </button>
        </div>
      </div>
    </div>
  );
}
