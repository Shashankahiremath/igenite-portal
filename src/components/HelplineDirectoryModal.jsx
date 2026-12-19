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
        <div className="modal-header" style={{ background: 'linear-gradient(90deg, #991b1b 0%, #b91c1c 100%)', color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff'
            }}>
              <PhoneCall size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>
                National Emergency Helplines & Grievance Directory
              </h3>
              <p style={{ fontSize: '0.78rem', color: '#fecaca' }}>
                Toll-free contact lines for government schemes, scholarships, and citizen grievance redressal
              </p>
            </div>
          </div>

          <button type="button" onClick={onClose} aria-label="Close Helpline Directory" style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '0.25rem' }}>
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* CPGRAMS Banner */}
          <div style={{
            backgroundColor: '#eff6ff',
            border: '1px solid #bfdbfe',
            borderRadius: 'var(--radius-md)',
            padding: '1rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1e40af' }}>
                Unresolved Scheme Complaint? Lodge on CPGRAMS
              </div>
              <div style={{ fontSize: '0.8rem', color: '#3b82f6', marginTop: '0.15rem' }}>
                Centralized Public Grievance Redress and Monitoring System (Department of ARPG)
              </div>
            </div>

            <a 
              href="https://pgportal.gov.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-sm btn-primary"
              style={{ textDecoration: 'none' }}
            >
              <span>Visit pgportal.gov.in</span>
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Grid of Helpline Numbers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem' }}>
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
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#b91c1c', letterSpacing: '0.02em', marginBottom: '0.25rem' }}>
                  {line.number}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={12} />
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
