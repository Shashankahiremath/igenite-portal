import React from 'react';
import {
  Landmark,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

const OFFICIAL_PORTALS = [
  { name: 'National Scholarship Portal (NSP)', url: 'https://scholarships.gov.in' },
  { name: 'myScheme Official Portal', url: 'https://myscheme.gov.in' },
  { name: 'Direct Benefit Transfer (DBT) Bharat', url: 'https://dbtbharat.gov.in' },
  { name: 'DigiLocker Digital Documents', url: 'https://digilocker.gov.in' },
  { name: 'UMANG Citizen Services', url: 'https://web.umang.gov.in' },
  { name: 'PM-KISAN Samman Nidhi', url: 'https://pmkisan.gov.in' }
];

const SECTOR_PAGES = [
  { id: 'all', label: 'All Government Schemes' },
  { id: 'scholarships', label: 'Scholarships & Education' },
  { id: 'agriculture', label: 'Agriculture & Farmers' },
  { id: 'health', label: 'Health & Insurance' },
  { id: 'business', label: 'Business & MSME' },
  { id: 'housing', label: 'Housing & Clean Energy' },
  { id: 'women_child', label: 'Women & Child Welfare' },
  { id: 'social_security', label: 'Social Security & Pensions' },
  { id: 'banks', label: 'Bank & Branch Locator' }
];

export function Footer({ onOpenHelpline, onOpenDbtGuide, onOpenDocTool, onNavigatePage }) {
  return (
    <footer
      className="no-print"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderTop: '1px solid var(--border-color)',
        marginTop: '5.5rem'
      }}
    >
      <div className="tricolor-stripe" />

      <div className="container" style={{ paddingTop: '4.5rem', paddingBottom: '2.75rem' }}>
        <div className="footer-grid">
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.9rem' }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--brand-mark-bg)',
                  color: 'var(--brand-mark-fg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Landmark size={17} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <span style={{ fontSize: '1.3rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text-main)' }}>
                IGENITE<span style={{ color: 'var(--saffron)' }}>.</span>
              </span>
            </div>

            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: '38ch', marginBottom: '1.15rem' }}>
              Unified directory for Central and State Government welfare schemes, Direct Benefit Transfers (DBT), and scholarships across India.
            </p>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: 'var(--india-green)', fontWeight: 600 }}>
              <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>Verified .gov.in Links · Private Device Storage</span>
            </div>
          </div>

          {/* Sector Portals Column */}
          <div>
            <h4 className="footer-heading">Sector Portals</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {SECTOR_PAGES.map((page) => (
                <li key={page.id}>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => onNavigatePage?.(page.id)}
                  >
                    {page.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Guidance Tools Column */}
          <div>
            <h4 className="footer-heading">Citizen Tools</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <li>
                <button type="button" className="footer-link" onClick={onOpenDbtGuide}>
                  Aadhaar &amp; NPCI Seeding Guide
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={onOpenDocTool}>
                  Document Readiness Checklist
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={onOpenHelpline}>
                  National Helplines &amp; CPGRAMS
                </button>
              </li>
              <li>
                <a href="location-permission.html" target="_blank" rel="noopener noreferrer" className="footer-link">
                  <span>Location Permissions</span>
                  <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://digilocker.gov.in" target="_blank" rel="noopener noreferrer" className="footer-link">
                  <span>DigiLocker Verification</span>
                  <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Official Portals Column */}
          <div>
            <h4 className="footer-heading">Official Portals</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {OFFICIAL_PORTALS.map((portal) => (
                <li key={portal.url}>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    <span>{portal.name}</span>
                    <ExternalLink size={11} strokeWidth={1.75} style={{ flexShrink: 0, opacity: 0.7 }} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '1.75rem',
            marginTop: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem 1.5rem',
            fontSize: '0.78rem',
            color: 'var(--text-light)'
          }}
        >
          <span>© 2026–27 IGENITE. Built for Indian citizens under Digital India standards.</span>

          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1.25rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Access</span>
            <span>Hyperlinking Policy</span>
            <span>WCAG 2.1 AA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
