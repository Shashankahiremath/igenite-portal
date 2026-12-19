import React from 'react';
import { 
  Landmark, 
  ExternalLink, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export function Footer({ onOpenHelpline, onOpenDbtGuide, onOpenDocTool, onNavigatePage }) {
  const officialPortals = [
    { name: 'National Scholarship Portal (NSP)', url: 'https://scholarships.gov.in' },
    { name: 'myScheme Official Portal', url: 'https://myscheme.gov.in' },
    { name: 'Direct Benefit Transfer (DBT) Bharat', url: 'https://dbtbharat.gov.in' },
    { name: 'DigiLocker Digital Documents', url: 'https://digilocker.gov.in' },
    { name: 'UMANG Citizen Services', url: 'https://web.umang.gov.in' },
    { name: 'PM-KISAN Samman Nidhi', url: 'https://pmkisan.gov.in' },
    { name: 'Ayushman Bharat (PM-JAY)', url: 'https://beneficiary.nha.gov.in' },
    { name: 'CPGRAMS Citizen Grievances', url: 'https://pgportal.gov.in' }
  ];

  const singlePages = [
    { id: 'all', label: 'All Government Schemes' },
    { id: 'scholarships', label: 'Scholarships & Education' },
    { id: 'agriculture', label: 'Agriculture & Farmers' },
    { id: 'health', label: 'Health & Universal Insurance' },
    { id: 'business', label: 'Business & MSME Loans' },
    { id: 'housing', label: 'Housing & Clean Energy' },
    { id: 'women_child', label: 'Women & Child Welfare' },
    { id: 'social_security', label: 'Social Security & Pensions' },
    { id: 'banks', label: 'National Bank & Branch Locator' }
  ];

  const handlePageClick = (pageId) => {
    if (onNavigatePage) {
      onNavigatePage(pageId);
    }
  };

  return (
    <footer className="no-print" style={{ backgroundColor: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', marginTop: '4rem' }}>
      {/* Tricolor stripe */}
      <div className="tricolor-stripe" />

      <div className="container" style={{ padding: '3.5rem 1.25rem 2rem 1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                border: '2px solid #f97316'
              }}>
                <Landmark size={20} />
              </div>
              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--ashoka-navy)' }}>
                IGENITE<span style={{ color: '#f97316' }}>.</span>
              </span>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              IGENITE — Unified National Gateway for Central and State Government Welfare Schemes, Direct Benefit Transfers (DBT), and Higher Education Scholarships in India.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--india-green)', fontWeight: 600 }}>
              <ShieldCheck size={16} aria-hidden="true" />
              <span>100% Verified Official .gov.in Links • Private Device Storage</span>
            </div>
          </div>

          {/* Dedicated Sector Pages */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Dedicated Sector Portals
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.84rem' }}>
              {singlePages.map((page) => (
                <li key={page.id}>
                  <button
                    onClick={() => handlePageClick(page.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: 0,
                      textAlign: 'left',
                      font: 'inherit',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      transition: 'color 0.15s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                  >
                    <ChevronRight size={13} />
                    <span>{page.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Guidance Tools */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Citizen Guidance Tools
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem' }}>
              <li>
                <button 
                  onClick={onOpenDbtGuide}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0, textAlign: 'left', font: 'inherit' }}
                >
                  Aadhaar & NPCI Seeding Master Guide
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenDocTool}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0, textAlign: 'left', font: 'inherit' }}
                >
                  Document Readiness Score Calculator
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenHelpline}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0, textAlign: 'left', font: 'inherit' }}
                >
                  National Helplines & CPGRAMS
                </button>
              </li>
              <li>
                <a href="location-permission.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none' }}>
                  <span>Geolocation & Permission Command Center</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://digilocker.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <span>DigiLocker Document Verification</span>
                  <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>

          {/* Official Portals Directory */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Verified Portals (.gov.in)
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem', fontSize: '0.825rem' }}>
              {officialPortals.slice(0, 6).map((portal, idx) => (
                <a 
                  key={idx}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none' }}
                >
                  <span>{portal.name}</span>
                  <ExternalLink size={11} />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Legal Disclaimer & Compliance */}
        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.78rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            © 2026-27 IGENITE. Designed for Indian Citizens under Digital India & National e-Governance standards.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Access</span>
            <span>Hyperlinking Policy</span>
            <span>W3C Accessibility AA</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
