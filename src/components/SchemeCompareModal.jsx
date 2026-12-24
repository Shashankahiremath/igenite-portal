import React, { useEffect } from 'react';
import { 
  X, 
  Scale, 
  Trash2,
  ExternalLink
} from 'lucide-react';

export function SchemeCompareModal({ 
  comparedSchemes, 
  onClose, 
  onRemoveScheme, 
  onViewDetails 
}) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!comparedSchemes || comparedSchemes.length === 0) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" role="dialog" aria-modal="true" aria-label="No schemes selected for comparison" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px', textAlign: 'center', padding: '2rem' }}>
          <Scale size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
            No Schemes Selected for Comparison
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Click the "Compare" icon on any scheme card to compare up to 3 government schemes side by side.
          </p>
          <button onClick={onClose} className="btn btn-primary" style={{ margin: '0 auto' }}>
            Browse Schemes Catalog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        role="dialog"
        aria-modal="true"
        aria-label="Side-by-Side Scheme Comparison"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '1000px', maxHeight: '92vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
            <div className="modal-icon-badge">
              <Scale size={18} aria-hidden="true" />
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                Side-by-Side Scheme Comparison ({comparedSchemes.length}/3)
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
                Compare financial benefits, eligibility limits, and required paperwork
              </p>
            </div>
          </div>

          <button type="button" onClick={onClose} aria-label="Close Scheme Comparison" className="modal-close-btn">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Comparison Table */}
        <div className="modal-body" style={{ overflowX: 'auto', padding: 0 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '2px solid var(--border-color)' }}>
                <th style={{ padding: '1rem', width: '22%', fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Criteria / Feature
                </th>
                {comparedSchemes.map((scheme) => (
                  <th key={scheme.id} style={{ padding: '1rem', width: `${78 / comparedSchemes.length}%`, verticalAlign: 'top' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.25 }}>
                        {scheme.name}
                      </span>
                      <button 
                        type="button"
                        onClick={() => onRemoveScheme(scheme.id)}
                        style={{ background: 'none', border: 'none', color: 'var(--semantic-danger-fg)', cursor: 'pointer', padding: '0.2rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                        title="Remove from comparison"
                        aria-label={`Remove ${scheme.name} from comparison`}
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                      {scheme.ministry}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Financial Benefit Row */}
              <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(30, 58, 138, 0.03)' }}>
                <td style={{ padding: '1rem', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                  Financial Benefit
                </td>
                {comparedSchemes.map((scheme) => (
                  <td key={scheme.id} style={{ padding: '1rem', fontWeight: 800, fontSize: '1rem', color: 'var(--ashoka-navy)' }}>
                    {scheme.maxBenefit}
                  </td>
                ))}
              </tr>

              {/* Benefit Type Row */}
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                  Disbursal Mode
                </td>
                {comparedSchemes.map((scheme) => (
                  <td key={scheme.id} style={{ padding: '1rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                    <span className="badge badge-blue">{scheme.benefitType}</span>
                  </td>
                ))}
              </tr>

              {/* Scheme Level */}
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                  Level & Scheme Type
                </td>
                {comparedSchemes.map((scheme) => (
                  <td key={scheme.id} style={{ padding: '1rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                    {scheme.level}
                  </td>
                ))}
              </tr>

              {/* Target Audience */}
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                  Target Beneficiary
                </td>
                {comparedSchemes.map((scheme) => (
                  <td key={scheme.id} style={{ padding: '1rem', fontSize: '0.85rem', color: 'var(--text-main)', textTransform: 'capitalize' }}>
                    {Array.isArray(scheme.targetAudience) ? scheme.targetAudience.join(', ') : (scheme.targetAudience || 'Eligible citizens')}
                  </td>
                ))}
              </tr>

              {/* Eligibility Criteria Highlights */}
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                  Key Eligibility
                </td>
                {comparedSchemes.map((scheme) => (
                  <td key={scheme.id} style={{ padding: '1rem', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                    <ul style={{ paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      {(Array.isArray(scheme.eligibilityCriteria) ? scheme.eligibilityCriteria : (scheme.eligibilityText ? [scheme.eligibilityText] : [])).slice(0, 3).map((crit, idx) => (
                        <li key={idx}>{crit}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Required Documents */}
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                  Key Documents
                </td>
                {comparedSchemes.map((scheme) => (
                  <td key={scheme.id} style={{ padding: '1rem', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                      {(Array.isArray(scheme.documentsRequired) ? scheme.documentsRequired : []).slice(0, 3).map((doc, idx) => (
                        <span key={idx} className="badge badge-amber" style={{ fontSize: '0.68rem' }}>
                          {doc}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Deadlines & Action */}
              <tr>
                <td style={{ padding: '1rem', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                  Action & Application
                </td>
                {comparedSchemes.map((scheme) => (
                  <td key={scheme.id} style={{ padding: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--semantic-danger-fg)', fontWeight: 700, marginBottom: '0.5rem' }}>
                      Deadline: {scheme.deadline}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <a
                        href={scheme.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-saffron"
                        style={{ 
                          width: '100%', 
                          textDecoration: 'none', 
                          display: 'inline-flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          gap: '0.35rem', 
                          fontWeight: 800,
                          fontSize: '0.8rem',
                          boxShadow: '0 2px 8px rgba(249, 115, 22, 0.35)'
                        }}
                        title={`Apply for ${scheme.name} on official portal`}
                      >
                        <span>Apply Online</span>
                        <ExternalLink size={13} />
                      </a>
                      <button 
                        onClick={() => {
                          onClose();
                          onViewDetails(scheme);
                        }}
                        className="btn btn-sm btn-outline"
                        style={{ width: '100%', fontSize: '0.78rem' }}
                      >
                        View Full Details
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-outline">
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
}
