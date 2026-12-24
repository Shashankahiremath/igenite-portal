import React, { useEffect } from 'react';
import { 
  X, 
  PhoneCall, 
  ExternalLink, 
  Clock
} from 'lucide-react';
import { NATIONAL_HELPLINES } from '../data/schemesData';

export function HelplineDirectoryModal({ onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const allHelplines = [
    ...NATIONAL_HELPLINES,
    { service: 'National Consumer Helpline (NCH)', number: '1915', hours: '8:00 AM to 8:00 PM' },
    { service: 'Divyangjan Disability Helpline', number: '1800-180-5122', hours: 'Mon-Sat 9:00 AM - 5:30 PM' },
    { service: 'Elderline (Senior Citizen National Helpline)', number: '14567', hours: '8:00 AM to 8:00 PM' }
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        role="dialog"
        aria-modal="true"
        aria-label="National Emergency Helplines and Grievance Directory"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '750px', maxHeight: '92vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
            <div className="modal-icon-badge" style={{ color: 'var(--semantic-danger-fg)', backgroundColor: 'var(--semantic-danger-bg)', borderColor: 'var(--semantic-danger-border)' }}>
              <PhoneCall size={18} aria-hidden="true" />
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                National Helplines &amp; Grievance Directory
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
                Toll-free contact lines for schemes, scholarships, and citizen grievance redressal
              </p>
            </div>
          </div>

          <button type="button" onClick={onClose} aria-label="Close Helpline Directory" className="modal-close-btn">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* CPGRAMS Banner */}
          <div className="callout-info" style={{
            padding: '1rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.85rem'
          }}>
            <div style={{ flex: 1, minWidth: '220px' }}>
              <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--semantic-info-fg)' }}>
                Unresolved Scheme Complaint? Lodge on CPGRAMS
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '0.15rem' }}>
                Centralized Public Grievance Redress and Monitoring System (Department of ARPG)
              </div>
            </div>

            <a 
              href="https://pgportal.gov.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-sm btn-primary"
              style={{ whiteSpace: 'nowrap' }}
            >
              <span>Visit pgportal.gov.in</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>

          {/* Grid of Helpline Numbers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem' }}>
            {allHelplines.map((line, idx) => (
              <div 
                key={idx}
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem'
                }}
              >
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                  {line.service}
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--semantic-danger-fg)', fontVariantNumeric: 'tabular-nums', letterSpacing: '0.02em', marginBottom: '0.3rem' }}>
                  {line.number}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Clock size={12} aria-hidden="true" />
                  <span>{line.hours}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-outline">
            Close Helplines
          </button>
        </div>
      </div>
    </div>
  );
}
