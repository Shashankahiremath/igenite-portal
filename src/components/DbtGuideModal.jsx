import React, { useState, useEffect } from 'react';
import { 
  X, 
  AlertTriangle, 
  ExternalLink, 
  ShieldCheck, 
  Landmark, 
  FileText 
} from 'lucide-react';

export function DbtGuideModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('difference');

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        role="dialog"
        aria-modal="true"
        aria-label="Direct Benefit Transfer and NPCI Aadhaar Seeding Guide"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '820px', maxHeight: '92vh' }}
      >
        {/* Header */}
        <div className="modal-header" style={{ background: 'linear-gradient(90deg, #1e3a8a 0%, #15803d 100%)', color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fef08a'
            }}>
              <Landmark size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>
                Direct Benefit Transfer (DBT) & NPCI Seeding Master Guide
              </h3>
              <p style={{ fontSize: '0.78rem', color: '#e2e8f0' }}>
                Ensure your bank account is correctly configured to receive government subsidies & scholarships without delays
              </p>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            aria-label="Close DBT and NPCI Seeding Guide"
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '0.25rem' }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Tab switcher */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-card)', padding: '0 1.5rem', gap: '1rem' }}>
          {[
            { id: 'difference', label: 'Linking vs NPCI Seeding' },
            { id: 'check_status', label: 'How to Check Status' },
            { id: 'reasons', label: 'Why Payments Fail & Fixes' },
            { id: 'mandate', label: 'Bank Mandate Form' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: activeTab === tab.id ? '3px solid #15803d' : '3px solid transparent',
                color: activeTab === tab.id ? '#15803d' : 'var(--text-muted)',
                fontWeight: activeTab === tab.id ? 700 : 500,
                padding: '0.85rem 0.25rem',
                fontSize: '0.875rem',
                cursor: 'pointer'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* TAB 1: DIFFERENCE */}
          {activeTab === 'difference' && (
            <div>
              <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <AlertTriangle size={24} style={{ color: '#ea580c', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '0.875rem', color: '#9a3412', lineHeight: 1.5 }}>
                  <strong>In Simple Words:</strong> <strong>DBT (Direct Benefit Transfer)</strong> sends government scholarship money straight to your bank account, and <strong>NPCI Aadhaar Seeding</strong> marks <em>one main bank account</em> in India&apos;s national banking network to receive it. More than 80% of rejected payouts happen because Aadhaar was only given for KYC linking instead of NPCI seeding.
                </div>
              </div>

              {/* Side-by-Side Comparison Box */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                {/* Aadhaar Linking */}
                <div style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#1e40af', fontWeight: 700 }}>
                    <FileText size={18} />
                    <span>Aadhaar Linking (General KYC)</span>
                  </div>
                  <ul style={{ fontSize: '0.85rem', color: 'var(--text-muted)', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
                    <li>Merely attaches your Aadhaar number as identity proof (KYC) for your bank account.</li>
                    <li>Can be linked with <strong>multiple</strong> bank accounts at the same time.</li>
                    <li>Does <strong>NOT</strong> enable automatic crediting of government DBT welfare funds.</li>
                  </ul>
                </div>

                {/* NPCI Aadhaar Seeding */}
                <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #86efac', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#15803d', fontWeight: 700 }}>
                    <ShieldCheck size={18} />
                    <span>NPCI Aadhaar Seeding (DBT Enabled)</span>
                  </div>
                  <ul style={{ fontSize: '0.85rem', color: '#166534', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
                    <li>Maps your Aadhaar directly on the <strong>NPCI Aadhaar Payment Bridge (APB)</strong>.</li>
                    <li>Only <strong>ONE bank account</strong> in India can be active on the NPCI mapper at any given time.</li>
                    <li><strong>Mandatory</strong> for receiving scholarships, PM-KISAN, LPG subsidy, and pensions.</li>
                  </ul>
                </div>
              </div>

              <div style={{ fontSize: '0.875rem', color: 'var(--text-main)', lineHeight: 1.5 }}>
                When the Government of India sends funds through the Public Financial Management System (PFMS), it looks up your Aadhaar on the NPCI national server and deposits the money into whichever bank account is active on that mapper.
              </div>
            </div>
          )}

          {/* TAB 2: CHECK STATUS */}
          {activeTab === 'check_status' && (
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                3 Simple Ways to Check Your Aadhaar Bank Seeding Status
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                Verify if your account is active on NPCI before the scholarship/scheme deadline passes:
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Method 1 */}
                <div style={{ backgroundColor: 'var(--bg-muted)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                    <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ashoka-navy)' }}>
                      Method 1: Check Online via UIDAI Resident Portal
                    </span>
                    <a 
                      href="https://myaadhaar.uidai.gov.in" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="badge badge-blue"
                      style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                    >
                      <span>myAadhaar Portal</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                  <ol style={{ fontSize: '0.85rem', color: 'var(--text-muted)', paddingLeft: '1.25rem', lineHeight: 1.5 }}>
                    <li>Login to <strong>myaadhaar.uidai.gov.in</strong> with your Aadhaar number and OTP.</li>
                    <li>Click on the <strong>"Bank Seeding Status"</strong> tile.</li>
                    <li>Check if Status shows <strong>"Active"</strong> and note which bank name is listed.</li>
                  </ol>
                </div>

                {/* Method 2 */}
                <div style={{ backgroundColor: 'var(--bg-muted)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ashoka-navy)', display: 'block', marginBottom: '0.4rem' }}>
                    Method 2: Check via your Bank's Mobile App or Netbanking
                  </span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    Major banks (SBI, PNB, BoB, Canara, HDFC, ICICI, India Post Payments Bank) provide a direct "DBT / Aadhaar Seeding" menu in their mobile apps where you can view status and enable seeding with 1-click OTP verification.
                  </p>
                </div>

                {/* Method 3 */}
                <div style={{ backgroundColor: 'var(--bg-muted)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--ashoka-navy)', display: 'block', marginBottom: '0.4rem' }}>
                    Method 3: Submit NPCI Mandate at Bank Branch
                  </span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    Visit your home branch with your Passbook and Aadhaar copy. Ask the bank officer: <em>"Please seed my Aadhaar in the NPCI mapper for DBT government benefit credit."</em> It usually updates within 24 to 48 hours.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: WHY PAYMENTS FAIL */}
          {activeTab === 'reasons' && (
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {[
                  {
                    title: '1. Dormant or Inoperative Bank Account',
                    desc: 'If no transactions occurred in your bank account for over 12 months, banks freeze the account. DBT funds sent to inoperative accounts immediately bounce back.'
                  },
                  {
                    title: '2. Name Mismatch Between Aadhaar and Bank Record',
                    desc: 'Even minor spelling variations (e.g., initials vs full name) can cause PFMS validation failure. Ensure your bank passbook name matches Aadhaar.'
                  },
                  {
                    title: '3. Minor or Joint Account Issues',
                    desc: 'For students under 18, many zero-balance minor accounts have transaction caps. Ensure the student has an individual savings account or complete full KYC.'
                  },
                  {
                    title: '4. Multiple Bank Accounts Confusion',
                    desc: 'Citizens often look for scholarship money in Account A, while the funds actually went into Account B because Account B was the one mapped with NPCI.'
                  }
                ].map((item, idx) => (
                  <div key={idx} style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#b91c1c', marginBottom: '0.35rem' }}>
                      {item.title}
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: BANK MANDATE FORM */}
          {activeTab === 'mandate' && (
            <div>
              <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #86efac', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#166534', marginBottom: '0.25rem' }}>
                  Standard Mandate for NPCI Aadhaar Seeding
                </h4>
                <p style={{ fontSize: '0.85rem', color: '#15803d' }}>
                  Every commercial bank in India accepts the standard RBI/NPCI consent form:
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem', fontFamily: 'monospace', fontSize: '0.825rem', lineHeight: 1.6, color: 'var(--text-main)' }}>
                <div>To: The Branch Manager, [Your Bank Name]</div>
                <div>Subject: Application for Linking/Seeding Aadhaar Number and Receiving DBT Benefits through NPCI Mapper</div>
                <br />
                <div>I am maintaining a Savings Bank Account No: ____________________ with your Branch.</div>
                <div>My Aadhaar Number is: ________________________.</div>
                <br />
                <div><strong>Consent:</strong> I hereby give my consent to seed my Aadhaar Number with my account and map it with NPCI Aadhaar Payment Bridge (APB) to receive all Direct Benefit Transfer (DBT) funds from Government of India.</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-primary">
            <span>Got it, Close Guide</span>
          </button>
        </div>
      </div>
    </div>
  );
}
