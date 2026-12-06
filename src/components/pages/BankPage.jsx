import React from 'react';
import { BankLoanFinder } from '../BankLoanFinder';
import { 
  Landmark, 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  Compass, 
  ExternalLink
} from 'lucide-react';

export function BankPage({
  onNavigatePage,
  userProfile = null,
  language = 'en'
}) {
  return (
    <div className="bank-dedicated-page animate-fade-in-up" style={{ minHeight: '80vh', paddingBottom: '3.5rem' }}>
      
      {/* 1. Breadcrumb Header */}
      <div style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-color)', padding: '0.65rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
            <button 
              onClick={() => onNavigatePage('all')}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: 0 }}
            >
              <ArrowLeft size={14} />
              <span>All Schemes Portal</span>
            </button>
            <span style={{ color: 'var(--text-muted)' }}>/</span>
            <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>National Bank Loans & Nearest Branch Finder</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="badge badge-green" style={{ fontSize: '0.74rem' }}>
              <CheckCircle2 size={12} /> Live RBI / PSU Concessional Interest Rates
            </span>
          </div>
        </div>
      </div>

      {/* 2. Hero Header */}
      <section 
        className="bank-page-hero"
        style={{ 
          background: 'linear-gradient(135deg, #064e3b 0%, #047857 50%, #059669 100%)',
          color: '#ffffff',
          padding: '2.5rem 0',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ maxWidth: '800px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <span style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(8px)',
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Landmark size={14} />
                  <span>Dedicated Bank & Credit Center</span>
                </span>

                <span style={{
                  backgroundColor: 'rgba(249, 115, 22, 0.9)',
                  padding: '0.25rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}>
                  <ShieldCheck size={12} />
                  <span>Vidya Lakshmi & Mudra Official Integration</span>
                </span>
              </div>

              <h1 style={{ fontSize: '2.1rem', fontWeight: 900, margin: '0 0 0.4rem 0', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                {language === 'kn'
                  ? 'ರಾಷ್ಟ್ರೀಯ ಬ್ಯಾಂಕ್ ಸಾಲಗಳು ಮತ್ತು ಸಮೀಪದ ಶಾಖೆಗಳ ಶೋಧಕ'
                  : language === 'hi'
                  ? 'राष्ट्रीय बैंक ऋण एवं निकटतम शाखा खोज केंद्र'
                  : 'National Bank Loans & Nearest Branch Locator'}
              </h1>

              {((language === 'hi') || (language === 'kn')) && (
                <div style={{ fontSize: '1.05rem', opacity: 0.92, fontWeight: 600, marginBottom: '0.85rem', color: '#a7f3d0' }}>
                  National Bank Loans, Interest Rate Comparison & Branch Locator
                </div>
              )}

              <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.55, opacity: 0.92, maxWidth: '720px' }}>
                Compare subsidized educational loans, PM Mudra entrepreneurship loans, and Kisan Credit Cards across India's leading PSU and Private banks. Calculate EMIs and locate your nearest physical branch with live GPS location.
              </p>
            </div>

            {/* Quick Diagnostic Shortcut */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', alignSelf: 'center' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 800, opacity: 0.85 }}>
                GPS & Location Tools:
              </span>
              <a
                href="location-permission.html"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(8px)',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.35)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  padding: '0.5rem 0.95rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  textDecoration: 'none',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}
              >
                <Compass size={14} />
                <span>GPS Command Center</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* 4 Bank Metrics */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
            marginTop: '2rem'
          }}>
            <div style={{
              backgroundColor: 'rgba(0, 0, 0, 0.22)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem 1.15rem'
            }}>
              <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.04em', opacity: 0.85, fontWeight: 700, marginBottom: '0.25rem' }}>
                Partner Banks
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, letterSpacing: '-0.01em', marginBottom: '0.2rem' }}>
                12+ National Banks
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>
                SBI, PNB, BoB, Canara, HDFC, ICICI
              </div>
            </div>

            <div style={{
              backgroundColor: 'rgba(0, 0, 0, 0.22)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem 1.15rem'
            }}>
              <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.04em', opacity: 0.85, fontWeight: 700, marginBottom: '0.25rem' }}>
                Concessional Rates
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, letterSpacing: '-0.01em', marginBottom: '0.2rem' }}>
                From 6.85% p.a.
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>
                Subsidized student & agricultural credit
              </div>
            </div>

            <div style={{
              backgroundColor: 'rgba(0, 0, 0, 0.22)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem 1.15rem'
            }}>
              <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.04em', opacity: 0.85, fontWeight: 700, marginBottom: '0.25rem' }}>
                Collateral Security
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, letterSpacing: '-0.01em', marginBottom: '0.2rem' }}>
                Zero Collateral
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>
                Under CGTMSE & CGFSEL credit guarantees
              </div>
            </div>

            <div style={{
              backgroundColor: 'rgba(0, 0, 0, 0.22)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem 1.15rem'
            }}>
              <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.04em', opacity: 0.85, fontWeight: 700, marginBottom: '0.25rem' }}>
                Interactive Location
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 900, letterSpacing: '-0.01em', marginBottom: '0.2rem' }}>
                Live GPS Locator
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.85 }}>
                Branch distance & direct navigation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Bank Component View */}
      <main id="main-content" className="container" style={{ marginTop: '2rem' }}>
        <BankLoanFinder 
          isInline={true}
          isOpen={true}
          onClose={() => onNavigatePage('all')}
          userProfile={userProfile}
          initialQualification={userProfile?.qualification?.id || 'class_12'}
          language={language}
        />
      </main>

    </div>
  );
}
