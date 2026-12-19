import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  Landmark, 
  GraduationCap, 
  ExternalLink, 
  ShieldCheck, 
  CheckCircle2, 
  Building2, 
  AlertTriangle,
  Users
} from 'lucide-react';
import { RELIGIONS_LIST, GOVERNMENT_ELIGIBILITY_CATEGORIES } from '../data/schemesData';

export function ScholarshipClassificationModal({ isOpen, onClose, onSelectScheme }) {
  const [activeTab, setActiveTab] = useState('classification'); // 'classification', 'central_minority', 'karnataka', 'engineering'

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content animate-fade-in-up" 
        role="dialog"
        aria-modal="true"
        aria-label="Government Scholarship Classification and Minority Guidelines"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '960px', maxHeight: '92vh' }}
      >
        {/* Modal Header */}
        <div className="modal-header" style={{ padding: '1.25rem 1.75rem', background: 'var(--bg-muted)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              backgroundColor: 'var(--ashoka-navy)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 2px 10px rgba(37, 99, 235, 0.35)'
            }}>
              <BookOpen size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
                <span className="badge badge-blue">Official Taxonomy & Portals</span>
                <span className="badge badge-green">Central & Karnataka State 2026-27</span>
              </div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                Government Scholarship Classification & Minority Guidelines
              </h2>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            aria-label="Close Government Scholarship Classification Guide"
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

        {/* Tab Navigation */}
        <div style={{ 
          display: 'flex', 
          borderBottom: '1px solid var(--border-color)', 
          padding: '0 1.5rem', 
          gap: '1rem', 
          backgroundColor: 'var(--bg-card)',
          overflowX: 'auto'
        }}>
          {[
            { id: 'classification', label: '1. Religion vs. Eligibility Classification' },
            { id: 'central_minority', label: '2. Central Minority Schemes' },
            { id: 'karnataka', label: '3. Karnataka State (SSP / Minorities)' },
            { id: 'engineering', label: '4. Engineering & Professional Matrix' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: activeTab === tab.id ? '3px solid var(--ashoka-navy)' : '3px solid transparent',
                color: activeTab === tab.id ? 'var(--ashoka-navy)' : 'var(--text-muted)',
                fontWeight: activeTab === tab.id ? 800 : 600,
                padding: '0.85rem 0.25rem',
                fontSize: '0.865rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div className="modal-body" style={{ padding: '1.75rem' }}>
          
          {/* TAB 1: CLASSIFICATION HIERARCHY */}
          {activeTab === 'classification' && (
            <div>
              {/* Critical Clarification Callout */}
              <div style={{
                backgroundColor: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.4)',
                borderRadius: 'var(--radius-md)',
                padding: '1.1rem 1.35rem',
                marginBottom: '1.75rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.85rem'
              }}>
                <AlertTriangle size={24} style={{ color: '#d97706', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#b45309', margin: '0 0 0.35rem 0' }}>
                    Important Constitutional & Government Classification Note
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-main)', lineHeight: 1.55 }}>
                    <strong>Hinduism is the national majority religion</strong> and is NOT a nationally notified religious-minority category. 
                    Furthermore, <strong>Maratha is a community/caste identity, NOT a religion</strong>. A welfare chart or portal must never put "Hindu" or "Maratha" in the same category as the six notified religious minorities.
                  </p>
                </div>
              </div>

              {/* 2-Column Split: Religion vs Government Eligibility */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem', marginBottom: '1.75rem' }}>
                
                {/* Column A: Religion */}
                <div style={{
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                    <Users size={18} style={{ color: 'var(--ashoka-navy)' }} />
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                      Religion Classification
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    National Commission for Minorities (NCM Act 1992) recognizes 6 notified minority communities:
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {RELIGIONS_LIST.map((rel) => (
                      <div 
                        key={rel.id}
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.55rem 0.85rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                            {rel.label}
                          </span>
                        </div>
                        <span className={`badge ${rel.isNotifiedMinority ? 'badge-green' : 'badge-blue'}`} style={{ fontSize: '0.7rem' }}>
                          {rel.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column B: Government Eligibility */}
                <div style={{
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                    <ShieldCheck size={18} style={{ color: '#15803d' }} />
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                      Government Eligibility Hierarchy
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    Schemes apply criteria across social, economic, merit, and state quotas:
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {GOVERNMENT_ELIGIBILITY_CATEGORIES.map((cat) => (
                      <div 
                        key={cat.id}
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.5rem 0.75rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.15rem'
                        }}
                      >
                        <span style={{ fontWeight: 700, fontSize: '0.825rem', color: 'var(--text-main)' }}>
                          • {cat.label}
                        </span>
                        <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          {cat.description}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Hierarchy Flow Arrow Strip */}
              <div style={{
                backgroundColor: 'rgba(59, 130, 246, 0.08)',
                border: '1px dashed rgba(59, 130, 246, 0.35)',
                borderRadius: 'var(--radius-md)',
                padding: '0.85rem 1.25rem',
                fontSize: '0.8rem',
                color: 'var(--text-main)',
                lineHeight: 1.6
              }}>
                <strong>Universal Eligibility Priority Flow:</strong><br />
                <code>SC/ST → OBC (Cat-1/2A/2B/3A/3B in Karnataka) → EWS → PwD / Divyangjan → Religious Minority → Merit / Academic Excellence → Income Thresholds (BPL) → Girl Students → Ex-Servicemen & Wards → General</code>
              </div>
            </div>
          )}

          {/* TAB 2: CENTRAL MINORITY SCHEMES */}
          {activeTab === 'central_minority' && (
            <div>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                  Central Government Education & Livelihood Schemes for Minorities (2026-27)
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                  Administered by the Ministry of Minority Affairs for the six nationally notified religious-minority communities (Muslim, Christian, Sikh, Buddhist, Jain, and Parsi).
                </p>
              </div>

              <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.825rem' }}>
                  <thead>
                    <tr style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '2px solid var(--border-color)', textAlign: 'left' }}>
                      <th style={{ padding: '0.75rem 1rem', color: 'var(--text-main)' }}>Scheme Name</th>
                      <th style={{ padding: '0.75rem 1rem', color: 'var(--text-main)' }}>Main Beneficiaries</th>
                      <th style={{ padding: '0.75rem 1rem', color: 'var(--text-main)' }}>Financial Benefit</th>
                      <th style={{ padding: '0.75rem 1rem', color: 'var(--text-main)' }}>Income Limit</th>
                      <th style={{ padding: '0.75rem 1rem', color: 'var(--text-main)' }}>Official Portal</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <button
                          type="button"
                          onClick={() => onSelectScheme && onSelectScheme('moma-merit-cum-means')}
                          style={{ background: 'none', border: 'none', color: 'var(--ashoka-navy)', fontWeight: 700, textAlign: 'left', cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
                          title="Click to view full scheme details"
                        >
                          Merit-cum-Means (MCM) Scholarship ↗
                        </button>
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        Minority students in Technical/Professional courses (Engineering, MBBS, MBA, Architecture)
                      </td>
                      <td style={{ padding: '0.75rem 1rem', color: '#15803d', fontWeight: 700 }}>
                        Up to ₹20,000/yr (100% full fee for 85+ premier institutes like IITs/NITs) + ₹1,000/mo
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>₹2,50,000/yr</td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          NSP <ExternalLink size={12} />
                        </a>
                      </td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.01)' }}>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <button
                          type="button"
                          onClick={() => onSelectScheme && onSelectScheme('moma-post-matric-minorities')}
                          style={{ background: 'none', border: 'none', color: 'var(--ashoka-navy)', fontWeight: 700, textAlign: 'left', cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
                          title="Click to view full scheme details"
                        >
                          Post-Matric Scholarship for Minorities ↗
                        </button>
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        Minority students from Class 11 up to Ph.D. (PUC, Diploma, BA, B.Sc, B.Com, MA, M.Sc)
                      </td>
                      <td style={{ padding: '0.75rem 1rem', color: '#15803d', fontWeight: 700 }}>
                        Admission & Tuition Fee (up to ₹10,000/yr) + Up to ₹1,200/month maintenance
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>₹2,00,000/yr</td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          NSP <ExternalLink size={12} />
                        </a>
                      </td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <button
                          type="button"
                          onClick={() => onSelectScheme && onSelectScheme('pm-vikas-scheme')}
                          style={{ background: 'none', border: 'none', color: 'var(--ashoka-navy)', fontWeight: 700, textAlign: 'left', cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
                          title="Click to view full scheme details"
                        >
                          PM VIKAS (Pradhan Mantri Virasat Ka Samvardhan) ↗
                        </button>
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        Minority craftspeople, traditional artisans, school dropouts & youth
                      </td>
                      <td style={{ padding: '0.75rem 1rem', color: '#15803d', fontWeight: 700 }}>
                        Free NSQF Skill Training + ₹1,500/mo Stipend + MUDRA credit linkage
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>₹5,00,000/yr</td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <a href="https://minorityaffairs.gov.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          MoMA Portal <ExternalLink size={12} />
                        </a>
                      </td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.01)' }}>
                      <td style={{ padding: '0.75rem 1rem', fontWeight: 700 }}>
                        Begum Hazrat Mahal National Scholarship
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        Meritorious minority girl students studying in Classes 9 to 12 (50%+ marks)
                      </td>
                      <td style={{ padding: '0.75rem 1rem', color: '#15803d', fontWeight: 700 }}>
                        ₹5,000/yr (Class 9-10) & ₹6,000/yr (Class 11-12)
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>₹2,00,000/yr</td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          NSP <ExternalLink size={12} />
                        </a>
                      </td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <button
                          type="button"
                          onClick={() => onSelectScheme && onSelectScheme('pre-matric-minority-scholarship')}
                          style={{ background: 'none', border: 'none', color: '#ef4444', fontWeight: 700, textAlign: 'left', cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
                          title="Click to view archived scheme details"
                        >
                          Pre-Matric Scholarship for Minorities (Expired) ↗
                        </button>
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        Minority students studying in Class 9 and 10 with 50%+ marks
                      </td>
                      <td style={{ padding: '0.75rem 1rem', color: '#15803d', fontWeight: 700 }}>
                        Up to ₹10,700/year (Tuition + Maintenance)
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>₹1,00,000/yr</td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          NSP (Previous Session Closed) <ExternalLink size={12} />
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ backgroundColor: 'var(--bg-muted)', padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <strong>Important:</strong> Scheme rules, continuation, income limits, and eligible classes can change across academic cycles. Older circulars circulating online should not be treated as automatically valid without verifying current notifications on scholarships.gov.in.
              </div>
            </div>
          )}

          {/* TAB 3: KARNATAKA STATE PORTAL & DIRECTORATE OF MINORITIES */}
          {activeTab === 'karnataka' && (
            <div>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                  Karnataka State Scholarship Portal (SSP) & Directorate of Minorities Hub
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                  Official schemes for Karnataka domicile students across SC, ST, Category-1, 2A, 2B (Muslims), 3A, 3B, and Religious Minorities.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
                
                {/* Card 1: Karnataka SSP Post-Matric */}
                <div style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                    <span className="badge badge-blue">Karnataka SSP</span>
                    <span className="badge badge-green">Post-Matric</span>
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                    Karnataka SSP Post-Matric Scholarship
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                    Covers 100% Tuition Fee Concession + Maintenance (₹1,500 - ₹3,500/mo) for PUC, Degree, Engineering, and Medical courses.
                  </p>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.5rem' }}>
                    • Quotas: SC, ST, Cat-1, 2A, 2B (Muslims), 3A, 3B, Minorities<br />
                    • Income: ₹2.5L (SC/ST/Minorities) | ₹1.0L (OBC)
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <button 
                      type="button" 
                      onClick={() => onSelectScheme && onSelectScheme('karnataka-ssp-post-matric')} 
                      className="btn btn-sm btn-primary" 
                      style={{ fontSize: '0.76rem', width: '100%' }}
                    >
                      <span>View in IGENITE Catalog</span>
                    </button>
                    <a href="https://ssp.postmatric.karnataka.gov.in" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline" style={{ fontSize: '0.76rem', width: '100%' }}>
                      <span>Visit SSP Portal</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                {/* Card 2: Vidyasiri Food & Accommodation */}
                <div style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                    <span className="badge badge-amber">BCWD Karnataka</span>
                    <span className="badge badge-green">Vidyasiri ePASS</span>
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                    Vidyasiri - Food & Accommodation
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                    Provides ₹1,500/month for 10 months (₹15,000/yr) for students living in private PGs/rented rooms outside hometown (&gt; 5 km).
                  </p>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.5rem' }}>
                    • For students not getting departmental hostel seats<br />
                    • SC, ST, OBC, and Minority post-matric students
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <button 
                      type="button" 
                      onClick={() => onSelectScheme && onSelectScheme('karnataka-vidyasiri-epass')} 
                      className="btn btn-sm btn-primary" 
                      style={{ fontSize: '0.76rem', width: '100%' }}
                    >
                      <span>View in IGENITE Catalog</span>
                    </button>
                    <a href="https://ssp.postmatric.karnataka.gov.in" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline" style={{ fontSize: '0.76rem', width: '100%' }}>
                      <span>Apply via SSP ePASS</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                {/* Card 3: Arivu Education Loan */}
                <div style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                    <span className="badge badge-green">KMDC Karnataka</span>
                    <span className="badge badge-blue">2% Interest</span>
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                    Arivu Education Loan Scheme
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                    Subsidized loans of ₹1,00,000 to ₹3,00,000/yr (up to ₹12 Lakhs total) at only 2% nominal interest for Engineering, MBBS, and MBA.
                  </p>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.5rem' }}>
                    • Direct tuition demand draft to KEA / colleges<br />
                    • Repayment starts 1 year after graduation
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <button 
                      type="button" 
                      onClick={() => onSelectScheme && onSelectScheme('karnataka-arivu-education-loan')} 
                      className="btn btn-sm btn-primary" 
                      style={{ fontSize: '0.76rem', width: '100%' }}
                    >
                      <span>View in IGENITE Catalog</span>
                    </button>
                    <a href="https://kmdc.karnataka.gov.in" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline" style={{ fontSize: '0.76rem', width: '100%' }}>
                      <span>Visit KMDC Portal</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                {/* Card 4: Overseas Scholarship */}
                <div style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                    <span className="badge badge-purple">DOM Karnataka</span>
                    <span className="badge badge-green">₹20 Lakh Grant</span>
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                    Directorate of Minorities Overseas Grant
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                    Up to ₹20,00,000 (100% non-repayable grant) for Karnataka minority graduates pursuing Masters or Ph.D. in recognized foreign universities.
                  </p>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.5rem' }}>
                    • Minimum 60% marks in Bachelor degree<br />
                    • Family income under ₹8,00,000/year
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <button 
                      type="button" 
                      onClick={() => onSelectScheme && onSelectScheme('karnataka-minorities-overseas-scholarship')} 
                      className="btn btn-sm btn-primary" 
                      style={{ fontSize: '0.76rem', width: '100%' }}
                    >
                      <span>View in IGENITE Catalog</span>
                    </button>
                    <a href="https://dom.karnataka.gov.in" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline" style={{ fontSize: '0.76rem', width: '100%' }}>
                      <span>dom.karnataka.gov.in</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

              </div>

              {/* Other Karnataka Pillars */}
              <div style={{
                backgroundColor: 'var(--bg-muted)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.25rem',
                fontSize: '0.825rem',
                color: 'var(--text-main)'
              }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                  Additional Karnataka State Support Programmes:
                </h4>
                <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
                  <li><strong>Free Competitive Exam Coaching:</strong> 9-month residential coaching for UPSC (IAS/IPS), KPSC (KAS), Banking, and GATE with ₹5,000/month living stipend via Directorate of Minorities & Social Welfare.</li>
                  <li><strong>State Ph.D. Fellowship:</strong> ₹25,000/month fellowship for full-time SC/ST and Minority doctoral researchers in state universities.</li>
                  <li><strong>Post-Matric Hostel Admission:</strong> Free boarding, lodging, and library facilities in Government hostels run by Backward Classes Welfare Dept (BCWD) and Social Welfare Dept (DSW).</li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 4: ENGINEERING & PROFESSIONAL STUDENT MATRIX */}
          {activeTab === 'engineering' && (
            <div>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                  Engineering & Professional Degree Scholarship Roadmap
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                  For an engineering student (B.Tech / B.E.), financial support can be availed from multiple official channels depending on merit, category, or state domicile.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                
                <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <Building2 size={16} style={{ color: 'var(--ashoka-navy)' }} />
                    <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--text-main)' }}>
                      1. National Scholarship Portal (NSP)
                    </span>
                  </div>
                  <ul style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, paddingLeft: '1.2rem', lineHeight: 1.6 }}>
                    <li><strong>Merit-cum-Means (MCM):</strong> For minority students (up to ₹20,000/yr or full fee for IIT/NIT).</li>
                    <li><strong>Central Sector Scheme (CSSS):</strong> Meritorious 12th pass students above 80th percentile (₹12,000 - ₹20,000/yr).</li>
                    <li><strong>Post-Matric SC/ST/OBC:</strong> Full tuition fee reimbursement + living allowance.</li>
                  </ul>
                </div>

                <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <GraduationCap size={16} style={{ color: '#15803d' }} />
                    <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--text-main)' }}>
                      2. AICTE Scholarships
                    </span>
                  </div>
                  <ul style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, paddingLeft: '1.2rem', lineHeight: 1.6 }}>
                    <li><strong>AICTE Pragati:</strong> ₹50,000/year for meritorious girl students in degree/diploma.</li>
                    <li><strong>AICTE Saksham:</strong> ₹50,000/year for differently-abled students (40%+ disability).</li>
                    <li><strong>AICTE PG Scholarship:</strong> ₹12,400/month for GATE qualified M.Tech students.</li>
                  </ul>
                </div>

                <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <Landmark size={16} style={{ color: '#d97706' }} />
                    <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--text-main)' }}>
                      3. Karnataka State Portals
                    </span>
                  </div>
                  <ul style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, paddingLeft: '1.2rem', lineHeight: 1.6 }}>
                    <li><strong>Karnataka SSP:</strong> Full tuition fee waiver through university e-attestation.</li>
                    <li><strong>Vidyasiri ePASS:</strong> ₹15,000/year meal & PG rent stipend.</li>
                    <li><strong>Arivu Loan (KMDC):</strong> Up to ₹3 Lakhs/year at only 2% nominal interest.</li>
                  </ul>
                </div>

              </div>

              {/* Pro-tip alert */}
              <div style={{
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.35)',
                borderRadius: 'var(--radius-md)',
                padding: '0.85rem 1.25rem',
                fontSize: '0.825rem',
                color: 'var(--text-main)'
              }}>
                <CheckCircle2 size={16} style={{ color: '#16a34a', display: 'inline', marginRight: 6 }} />
                <strong>Golden Rule for Engineering Students:</strong> Under Central Government norms, a student can avail only ONE government-funded tuition scholarship at a time for the same course. However, subsidized loans (like KMDC Arivu) or living/hostel grants (like Vidyasiri) can often be clubbed as per state rules.
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="modal-footer" style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-muted)' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Verified with National Scholarship Portal (scholarships.gov.in) & Karnataka SSP (ssp.postmatric.karnataka.gov.in)
          </div>

          <button onClick={onClose} className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
            <span>Close Guide</span>
          </button>
        </div>

      </div>
    </div>
  );
}

export default ScholarshipClassificationModal;
