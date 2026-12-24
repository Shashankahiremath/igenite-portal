import React, { useState } from 'react';
import { 
  GraduationCap, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ArrowRight, 
  Layers, 
  Award, 
  BookOpen,
  CheckSquare,
  Square,
  FileCheck2,
  BadgeCheck
} from 'lucide-react';

export function NspHub({ onFilterNspScholarships, language = 'en' }) {
  const [activeTab, setActiveTab] = useState('types'); // 'types', 'overview', 'process', 'documents', 'criteria', 'deadlines'
  
  // Interactive checklist for Common Documents
  const [checkedDocs, setCheckedDocs] = useState({
    aadhaar: true,
    bank_linked: true,
    income_cert: false,
    caste_cert: false,
    marksheet: true,
    domicile_cert: false,
    bonafide_cert: false,
    disability_cert: false,
    bank_details: true,
    photo_others: true
  });

  const toggleDoc = (key) => {
    setCheckedDocs(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // 1. Official 7 Main Types of Scholarships on NSP
  const scholarshipTypes = [
    {
      id: 1,
      name: 'Pre-Matric Scholarships',
      hindi: 'मैट्रिक-पूर्व छात्रवृत्ति',
      kannada: 'ಮೆಟ್ರಿಕ್-ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿವೇತನ',
      desc: 'For eligible students studying before higher education (typically Class 1 to Class 10).',
      target: 'Class 1 to Class 10 students',
      coverage: 'School fees, uniform allowance, day-scholar & hosteller maintenance grant',
      color: '#3b82f6',
      badge: 'School Level',
      schemes: 'Pre-Matric for SC, ST, Minorities & Children of sanitation workers'
    },
    {
      id: 2,
      name: 'Post-Matric Scholarships',
      hindi: 'मैट्रिक-उत्तर छात्रवृत्ति',
      kannada: 'ಮೆಟ್ರಿಕ್-ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
      desc: 'For eligible students pursuing studies after Class 10, depending on the particular scheme.',
      target: 'Class 11, 12, ITI, Diploma, UG, PG & Professional degrees',
      coverage: 'Full non-refundable institutional fee waiver + monthly stipend',
      color: '#10b981',
      badge: 'College / Higher Ed',
      schemes: 'Post-Matric SC/ST/OBC/EWS, PMS for Minorities'
    },
    {
      id: 3,
      name: 'Merit-Based Scholarships',
      hindi: 'मेधा-आधारित छात्रवृत्ति',
      kannada: 'ಮೆರಿಟ್-ಆಧಾರಿತ ವಿದ್ಯಾರ್ಥಿವೇತನ',
      desc: 'Awarded based mainly on outstanding academic performance and other prescribed merit conditions.',
      target: 'Board toppers, high percentile holders, competitive exam rankers',
      coverage: 'Annual cash awards up to ₹80,000 / yr + research contingencies',
      color: '#8b5cf6',
      badge: 'Academic Excellence',
      schemes: 'Central Sector Scheme (CSSS), PMRF Fellowship, AICTE Pragati Merit'
    },
    {
      id: 4,
      name: 'Means / Income-Based Scholarships',
      hindi: 'आय-आधारित / आर्थिक सहायता छात्रवृत्ति',
      kannada: 'ಆದಾಯ-ಆಧಾರಿತ / ಆರ್ಥಿಕ ನೆರವು',
      desc: 'Dedicated to talented students meeting specified low family-income requirements.',
      target: 'Low-income households (income under ₹1.5L – ₹3.5L per annum)',
      coverage: 'Prevents educational dropout at secondary & senior-secondary stages',
      color: '#f59e0b',
      badge: 'Need-Based Support',
      schemes: 'National Means-cum-Merit Scholarship Scheme (NMMSS)'
    },
    {
      id: 5,
      name: 'Minority Scholarships',
      hindi: 'अल्पसंख्यक समुदाय छात्रवृत्ति',
      kannada: 'ಅಲ್ಪಸಂಖ್ಯಾತ ಸಮುದಾಯದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
      desc: 'Government schemes available to eligible members of notified minority communities, subject to scheme rules.',
      target: 'Notified minorities: Muslims, Christians, Sikhs, Buddhists, Jains, Parsis',
      coverage: 'Admission fee reimbursement, tuition fees and maintenance allowance',
      color: '#ec4899',
      badge: 'Notified Minorities',
      schemes: 'Begum Hazrat Mahal, Post-Matric Minority Scheme (MoMA)'
    },
    {
      id: 6,
      name: 'Central Sector Scholarships',
      hindi: 'केंद्रीय क्षेत्र छात्रवृत्ति योजनाएं',
      kannada: 'ಕೇಂದ್ರ ವಲಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆಗಳು',
      desc: 'Administered and 100% funded directly by Central Government departments and ministries.',
      target: 'National merit pool across Central Universities & affiliated colleges',
      coverage: 'Direct PFMS transfer from Central Ministries without State fund lag',
      color: '#06b6d4',
      badge: '100% Central Funded',
      schemes: 'Ministry of Education CSSS, Top Class Education for SC/ST students'
    },
    {
      id: 7,
      name: 'Special-Category Scholarships',
      hindi: 'विशेष श्रेणी छात्रवृत्ति',
      kannada: 'ವಿಶೇಷ ವರ್ಗದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
      desc: 'Target particular groups, courses, disabilities (Divyangjan), regions (NER), or single girl children.',
      target: 'Persons with Disabilities (UDID 40%+), NER students, Single Girl Child',
      coverage: 'Assistive devices allowances, technical degrees, specialized stipends',
      color: '#6366f1',
      badge: 'Focused Target Groups',
      schemes: 'Saksham Scheme for Divyangjan, Pragati for Girls, Ishan Uday for NER'
    }
  ];

  // 2. Typical 8-Step NSP Process Flow
  const typicalNspProcess = [
    {
      step: 1,
      title: 'Student Registration',
      action: 'OTR & Face RD e-KYC',
      desc: 'Student registers on the NSP portal using the NSP OTR app or website with Aadhaar and generates a 14-digit universal OTR ID.'
    },
    {
      step: 2,
      title: 'Find Scholarship',
      action: 'Explore Portal Catalog',
      desc: 'Search Central Sector, Centrally Sponsored, UGC, or AICTE schemes matching academic qualification, level, and category.'
    },
    {
      step: 3,
      title: 'Check Eligibility',
      action: 'Verify Guidelines',
      desc: 'Confirm family income limits, minimum marks percentage, domicile, and recognized institution (AISHE / U-DISE) affiliation.'
    },
    {
      step: 4,
      title: 'Apply Online',
      action: 'Submit & Upload Docs',
      desc: 'Fill out the digital application form on scholarships.gov.in, link course details, and upload mandatory scanned documents.'
    },
    {
      step: 5,
      title: 'Institute Verification',
      action: 'Principal / INO Review',
      desc: 'Institute Nodal Officer (INO) checks bonafide enrollment, roll number, course duration, and marks before approving Level 1.'
    },
    {
      step: 6,
      title: 'Department / Authority Verification',
      action: 'DNO / SNO Verification',
      desc: 'District (DNO) and State (SNO) welfare authorities cross-verify caste, domicile, and income validity on government databases.'
    },
    {
      step: 7,
      title: 'Approval',
      action: 'Merit List Sanction',
      desc: 'Competent Ministry sanctions application into the final award list and generates a payment file on PFMS.'
    },
    {
      step: 8,
      title: 'DBT Payment',
      action: 'Aadhaar Bank Credit',
      desc: 'Funds are directly credited into beneficiary’s Aadhaar-linked NPCI-seeded bank account with zero fee deductions or delays.'
    }
  ];

  // 3. Common Documents List
  const commonDocuments = [
    { id: 'aadhaar', label: 'Aadhaar Card', desc: 'Used for student biometric e-KYC and OTR identity authentication', mandatory: true },
    { id: 'bank_linked', label: 'Aadhaar-linked / verified bank account', desc: 'Bank account must be seeded with Aadhaar on NPCI mapper for DBT', mandatory: true },
    { id: 'income_cert', label: 'Income certificate', desc: 'Issued by competent revenue authority (SDO / Tehsildar / e-District)', mandatory: true },
    { id: 'caste_cert', label: 'Caste / category certificate (where applicable)', desc: 'SC, ST, OBC or EWS certificate with digital verification barcode', mandatory: false },
    { id: 'marksheet', label: 'Previous examination marksheet', desc: 'Valid mark memo proving minimum required marks/percentile', mandatory: true },
    { id: 'domicile_cert', label: 'Domicile certificate (where applicable)', desc: 'Proof of permanent residence for state-quota or state-level schemes', mandatory: false },
    { id: 'bonafide_cert', label: 'Admission / bonafide certificate', desc: 'Official signed & stamped letter from your school / college / university', mandatory: true },
    { id: 'disability_cert', label: 'Disability certificate (where applicable)', desc: 'UDID card or medical certificate showing 40%+ disability for Saksham', mandatory: false },
    { id: 'bank_details', label: 'Bank details', desc: 'Bank passbook copy showing Account Number, Account Holder Name & IFSC', mandatory: true },
    { id: 'photo_others', label: 'Photograph & other scheme-specific documents', desc: 'Recent passport photo, fee receipt, or parent undertaking declaration', mandatory: true }
  ];

  const totalDocsCount = commonDocuments.length;
  const readyDocsCount = Object.values(checkedDocs).filter(Boolean).length;
  const readinessPercent = Math.round((readyDocsCount / totalDocsCount) * 100);

  // 4. Feature Matrix Table
  const nspFeatureMatrix = [
    { feature: 'Full Name', info: 'National Scholarship Portal (NSP)', desc: 'Government of India unified mission-mode project under Digital India.' },
    { feature: 'Purpose', info: 'One platform for government scholarship applications', desc: 'Single-window system for application, processing, multi-level verification & disbursal.' },
    { feature: 'Official Portal', info: 'https://scholarships.gov.in/', link: 'https://scholarships.gov.in/', desc: 'Official apex domain managed by National Informatics Centre (NIC).' },
    { feature: 'Target Students', info: 'School, college, university and other eligible students', desc: 'From Class 1 to Post-Doctoral fellowships across all recognized streams.' },
    { feature: 'Scholarship Schemes', info: 'Central Sector, Centrally Sponsored & participating govt scholarships', desc: 'Administered by MoE, MoSJE, MoMA, MoTA, DoEPwD, UGC, and AICTE.' },
    { feature: 'Application Mode', info: '100% Online (Web Portal & NSP OTR App)', desc: 'Paperless submission with digital Aadhaar e-KYC and Face RD biometrics.' },
    { feature: 'Verification Hierarchy', info: 'Institute/authority & government-level multi-tier verification', desc: 'Level 1: Institute (INO) -> Level 2: District (DNO) -> Level 3: State (SNO).' },
    { feature: 'Payment Disbursal', info: 'Generally through Direct Benefit Transfer (DBT)', desc: 'Processed via Public Financial Management System (PFMS) & NPCI Aadhaar bridge.' },
    { feature: 'Eligibility', info: 'Depends on the individual scholarship', desc: 'Each ministry defines specific notification guidelines and allocated quotas.' },
    { feature: 'Common Criteria', info: 'Income, marks, category, course, institution & domicile', desc: 'Transparent conditions evaluated digitally against applicant profile.' }
  ];

  // 5. Common Criteria Details
  const commonCriteriaDetails = [
    {
      title: 'Family Annual Income',
      desc: 'Most need-based scholarships require parental income within prescribed thresholds.',
      thresholds: 'Pre-Matric: Under ₹1.0L – ₹2.5L | Post-Matric: Under ₹2.5L | Top Class: Under ₹8.0L',
      docRequired: 'Income Certificate issued by Revenue Authority (Tehsildar / SDO / e-District portal)'
    },
    {
      title: 'Academic Marks & Merit',
      desc: 'Minimum score in previous annual examination or national competitive entrance tests.',
      thresholds: 'Merit Schemes (CSSS / PMRF): 80th percentile or 50%–60%+ marks in qualifying exams',
      docRequired: 'Attested Marksheet / Academic Transcript of previous passed year'
    },
    {
      title: 'Social & Religious Category',
      desc: 'Specific allocations for marginalized, vulnerable communities and minority groups.',
      thresholds: 'SC, ST, OBC, EWS, Divyangjan (40%+ disability), and 6 Notified Religious Minorities',
      docRequired: 'Digital Caste / Community Certificate with Barcode or Self-Declaration'
    },
    {
      title: 'Course & Study Level',
      desc: 'Valid enrollment in an approved regular academic, professional, or technical program.',
      thresholds: 'Class 1 to 12, ITI, Diploma, Undergraduate (BA/B.Sc/B.Tech/MBBS), PG, M.Phil & Ph.D',
      docRequired: 'Admission Fee Receipt, Bonafide Student Certificate, College Roll Number'
    },
    {
      title: 'Participating Institution',
      desc: 'Educational institution must be active, accredited, and verified on the NSP master database.',
      thresholds: 'Must possess a valid AISHE (Higher Ed) or U-DISE (School) registration code',
      docRequired: 'Institutional Bonafide stamped & signed by Principal or Head of Institution'
    },
    {
      title: 'State Domicile & Residence',
      desc: 'Establishes state quota eligibility for state-specific or centrally sponsored schemes.',
      thresholds: 'Permanent resident of the respective Indian State or Union Territory',
      docRequired: 'Domicile / Nativity / Permanent Resident Certificate issued by competent authority'
    }
  ];

  // 6. Deadlines
  const deadlines = [
    { scheme: 'Post-Matric Scholarship for SC/ST/OBC Students', ministry: 'Ministry of Social Justice & Tribal Affairs', date: '31 October 2026', status: 'Active' },
    { scheme: 'AICTE Pragati (Girls) & Saksham (Divyang) Technical Grants', ministry: 'AICTE / Ministry of Education', date: '31 December 2026', status: 'Active' },
    { scheme: 'PM-YASASVI Top Class Education (Class 9-12)', ministry: 'Ministry of Social Justice & Empowerment', date: '15 November 2026', status: 'Active' },
    { scheme: 'Central Sector Scheme of Scholarships (CSSS) for College/Univ', ministry: 'Department of Higher Education (MoE)', date: '31 October 2026', status: 'Active' },
    { scheme: 'National Means-cum-Merit Scholarship Scheme (NMMSS)', ministry: 'Department of School Education (MoE)', date: '15 November 2026', status: 'Active' },
    { scheme: 'Begum Hazrat Mahal National Scholarship for Minority Girls', ministry: 'Ministry of Minority Affairs', date: '30 November 2026', status: 'Active' }
  ];

  return (
    <div className="container animate-fade-in-up" style={{ padding: '2rem 1.25rem', paddingBottom: '4rem' }}>
      
      {/* ⚠️ Prominent Important Notice Banner */}
      <div 
        className="nsp-notice-banner"
        style={{
          backgroundColor: 'rgba(234, 88, 12, 0.08)',
          border: '1px solid rgba(234, 88, 12, 0.35)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem 1.5rem',
          marginBottom: '1.75rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '1rem'
        }}
      >
        <AlertCircle size={24} style={{ color: '#ea580c', flexShrink: 0, marginTop: '2px' }} />
        <div>
          <div style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
            ⚠️ Important Notice About NSP:
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-main)', lineHeight: 1.55 }}>
            <strong>NSP is not one single scholarship.</strong> It is the Government of India's central online portal hosting multiple scholarship schemes. Each scheme has its own eligibility requirements, benefit amount, and application period.
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: 1.4 }}>
            <em>Clarification: This portal provides authoritative guidance for the official Government of India National Scholarship Portal (<a href="https://scholarships.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 700 }}>scholarships.gov.in</a>). If you meant a third-party mobile application named "NSP Hub", you can explore official schemes directly here.</em>
          </div>
        </div>
      </div>

      {/* 1. Header Banner */}
      <div 
        className="nsp-hero-banner"
        style={{
          background: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
          color: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          padding: '2.5rem 2rem',
          marginBottom: '2rem',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ maxWidth: '840px', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', backgroundColor: '#3b82f6', color: '#ffffff', padding: '0.25rem 0.85rem', borderRadius: '9999px', fontSize: '0.78rem', fontWeight: 800, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            <GraduationCap size={15} />
            <span>National Scholarship Portal (NSP) Guide</span>
          </div>

          <h1 style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.7rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: '0.75rem', color: '#fff', letterSpacing: '-0.02em' }}>
            National Scholarship Portal (NSP)
          </h1>

          <p style={{ fontSize: '1.05rem', color: '#e2e8f0', lineHeight: 1.6, marginBottom: '1.5rem', fontWeight: 500 }}>
            <strong>NSP stands for National Scholarship Portal.</strong> It is the Government of India's online platform for scholarship applications, processing, multi-level verification, and direct benefit transfer (DBT) disbursement.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button 
              onClick={onFilterNspScholarships}
              className="btn btn-saffron"
              style={{ padding: '0.75rem 1.5rem', fontSize: '0.95rem', fontWeight: 800 }}
            >
              <span>Explore NSP Scholarships Catalog</span>
              <ArrowRight size={16} />
            </button>

            <a 
              href="https://scholarships.gov.in/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-outline"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.12)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.35)', textDecoration: 'none', fontWeight: 700 }}
            >
              <span>Visit Official scholarships.gov.in</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* 2. Interactive Navigation Tabs */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        borderBottom: '1px solid var(--border-color)',
        marginBottom: '2rem',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        paddingBottom: '0.5rem'
      }}>
        <button
          onClick={() => setActiveTab('types')}
          className={`btn btn-sm ${activeTab === 'types' ? 'btn-primary' : 'btn-outline'}`}
          style={{ gap: '0.4rem', fontWeight: 700, borderRadius: 'var(--radius-full)' }}
        >
          <Award size={14} />
          <span>7 Types of Scholarships</span>
        </button>

        <button
          onClick={() => setActiveTab('process')}
          className={`btn btn-sm ${activeTab === 'process' ? 'btn-primary' : 'btn-outline'}`}
          style={{ gap: '0.4rem', fontWeight: 700, borderRadius: 'var(--radius-full)' }}
        >
          <Layers size={14} />
          <span>8-Step Typical Process</span>
        </button>

        <button
          onClick={() => setActiveTab('documents')}
          className={`btn btn-sm ${activeTab === 'documents' ? 'btn-primary' : 'btn-outline'}`}
          style={{ gap: '0.4rem', fontWeight: 700, borderRadius: 'var(--radius-full)' }}
        >
          <FileCheck2 size={14} />
          <span>Common Documents Checklist</span>
        </button>

        <button
          onClick={() => setActiveTab('overview')}
          className={`btn btn-sm ${activeTab === 'overview' ? 'btn-primary' : 'btn-outline'}`}
          style={{ gap: '0.4rem', fontWeight: 700, borderRadius: 'var(--radius-full)' }}
        >
          <BookOpen size={14} />
          <span>NSP Specification Table</span>
        </button>

        <button
          onClick={() => setActiveTab('criteria')}
          className={`btn btn-sm ${activeTab === 'criteria' ? 'btn-primary' : 'btn-outline'}`}
          style={{ gap: '0.4rem', fontWeight: 700, borderRadius: 'var(--radius-full)' }}
        >
          <CheckCircle2 size={14} />
          <span>Eligibility Criteria</span>
        </button>

        <button
          onClick={() => setActiveTab('deadlines')}
          className={`btn btn-sm ${activeTab === 'deadlines' ? 'btn-primary' : 'btn-outline'}`}
          style={{ gap: '0.4rem', fontWeight: 700, borderRadius: 'var(--radius-full)' }}
        >
          <Clock size={14} />
          <span>AY 2026-27 Deadlines</span>
        </button>
      </div>

      {/* 3. TAB CONTENT */}

      {/* TAB 1: 7 Main Types of Scholarships on NSP */}
      {activeTab === 'types' && (
        <section className="animate-fade-in-up">
          <div style={{ marginBottom: '1.5rem' }}>
            <span className="badge badge-blue" style={{ fontSize: '0.74rem', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
              NSP Classification
            </span>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.35rem 0' }}>
              Main Types of Scholarships on NSP
            </h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              The National Scholarship Portal categorizes schemes by student stage, academic performance, economic need, and demographic group:
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.5rem'
          }}>
            {scholarshipTypes.map((t) => (
              <div
                key={t.id}
                className="card-interactive"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderTop: `4px solid ${t.color}`,
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.35rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                    <span style={{
                      backgroundColor: `${t.color}15`,
                      color: t.color,
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--radius-full)'
                    }}>
                      Type {t.id}: {t.badge}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {language === 'hi' ? t.hindi : language === 'kn' ? t.kannada : ''}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.45rem' }}>
                    {t.id}. {t.name}
                  </h3>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '0.85rem' }}>
                    {t.desc}
                  </p>

                  <div style={{
                    backgroundColor: 'var(--bg-muted)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.65rem 0.75rem',
                    fontSize: '0.8rem',
                    marginBottom: '0.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem'
                  }}>
                    <div>
                      <strong style={{ color: 'var(--text-main)' }}>Target Group:</strong>{' '}
                      <span style={{ color: 'var(--text-muted)' }}>{t.target}</span>
                    </div>
                    <div>
                      <strong style={{ color: 'var(--text-main)' }}>Benefit Scope:</strong>{' '}
                      <span style={{ color: 'var(--text-muted)' }}>{t.coverage}</span>
                    </div>
                  </div>
                </div>

                <div style={{
                  paddingTop: '0.65rem',
                  borderTop: '1px solid var(--border-color)',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)'
                }}>
                  <strong>Key Schemes:</strong> {t.schemes}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: Typical 8-Step NSP Process */}
      {activeTab === 'process' && (
        <section className="animate-fade-in-up">
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-xl)',
            padding: '2rem',
            marginBottom: '2rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ maxWidth: '800px', marginBottom: '1.75rem' }}>
              <span className="badge badge-green" style={{ fontSize: '0.74rem', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                End-to-End Workflow
              </span>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.35rem 0' }}>
                Typical NSP Process (8 Stages)
              </h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                From initial registration to direct bank account payment, every application on NSP progresses through these 8 standardized stages:
              </p>
            </div>

            {/* Visual Process Pipeline */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.25rem',
              position: 'relative'
            }}>
              {typicalNspProcess.map((step) => (
                <div
                  key={step.step}
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.25rem',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div style={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        backgroundColor: 'var(--primary)',
                        color: 'var(--on-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        fontSize: '0.95rem'
                      }}>
                        {step.step}
                      </div>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#f97316', textTransform: 'uppercase' }}>
                        {step.action}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                      {step.title}
                    </h3>

                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      {step.desc}
                    </p>
                  </div>

                  <div style={{ marginTop: '0.85rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: '#16a34a', fontWeight: 700 }}>
                    <CheckCircle2 size={13} />
                    <span>Digital Verification Gateway</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Summary Pill Bar */}
            <div style={{
              marginTop: '1.75rem',
              padding: '0.85rem 1.25rem',
              backgroundColor: 'rgba(59, 130, 246, 0.08)',
              border: '1px solid rgba(59, 130, 246, 0.25)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.85rem',
              color: 'var(--text-main)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap'
            }}>
              <span>Summary:</span>
              <span style={{ color: 'var(--primary)', fontWeight: 800 }}>
                Student Registration &gt; Find Scholarship &gt; Check Eligibility &gt; Apply Online &gt; Institute Verification &gt; Authority Verification &gt; Approval &gt; DBT Payment
              </span>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: Common Documents Checklist */}
      {activeTab === 'documents' && (
        <section className="animate-fade-in-up">
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-xl)',
            padding: '2rem',
            marginBottom: '2rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span className="badge badge-green" style={{ fontSize: '0.74rem', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  Interactive Document Readiness
                </span>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.35rem 0' }}>
                  Common Documents for NSP Applications
                </h2>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Depending on the scholarship, students may need the following digital documents. Check off what you have ready:
                </p>
              </div>

              {/* Live Readiness Counter */}
              <div style={{
                backgroundColor: readinessPercent >= 70 ? 'rgba(34, 197, 94, 0.12)' : 'rgba(234, 88, 12, 0.12)',
                border: `1px solid ${readinessPercent >= 70 ? '#22c55e' : '#ea580c'}`,
                borderRadius: 'var(--radius-lg)',
                padding: '0.75rem 1.25rem',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '1.35rem', fontWeight: 900, color: readinessPercent >= 70 ? '#16a34a' : '#ea580c' }}>
                  {readyDocsCount} / {totalDocsCount} Ready ({readinessPercent}%)
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {readinessPercent >= 80 ? '✅ Ready to apply online' : '⚠️ Gather remaining documents'}
                </div>
              </div>
            </div>

            {/* Checklist Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1rem'
            }}>
              {commonDocuments.map((doc) => {
                const isChecked = !!checkedDocs[doc.id];
                return (
                  <div
                    key={doc.id}
                    onClick={() => toggleDoc(doc.id)}
                    className="card-interactive"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.85rem',
                      padding: '1rem 1.25rem',
                      backgroundColor: isChecked ? 'rgba(34, 197, 94, 0.05)' : 'var(--bg-muted)',
                      border: isChecked ? '1px solid rgba(34, 197, 94, 0.35)' : '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ marginTop: '2px', color: isChecked ? '#16a34a' : 'var(--text-muted)' }}>
                      {isChecked ? <CheckSquare size={20} /> : <Square size={20} />}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                        <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)', textDecoration: isChecked ? 'none' : 'none' }}>
                          {doc.label}
                        </span>
                        {doc.mandatory && (
                          <span style={{ fontSize: '0.68rem', backgroundColor: 'rgba(239, 68, 68, 0.12)', color: '#ef4444', padding: '0.15rem 0.45rem', borderRadius: '4px', fontWeight: 700 }}>
                            Mandatory
                          </span>
                        )}
                      </div>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                        {doc.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tips Banner */}
            <div style={{
              marginTop: '1.5rem',
              padding: '1rem 1.25rem',
              backgroundColor: 'rgba(59, 130, 246, 0.08)',
              border: '1px solid rgba(59, 130, 246, 0.25)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '0.85rem',
              color: 'var(--text-main)'
            }}>
              <BadgeCheck size={22} style={{ color: '#3b82f6', flexShrink: 0 }} />
              <div>
                <strong>Pro Tip:</strong> Ensure documents are scanned clearly in PDF or JPG format (under 200 KB) and your bank account is active on the <strong>NPCI Aadhaar Payment Bridge</strong> before submitting.
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: Feature Matrix & Specification Table */}
      {activeTab === 'overview' && (
        <section className="animate-fade-in-up">
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-xl)',
            padding: '2rem',
            marginBottom: '2rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.25rem 0' }}>
                  National Scholarship Portal (NSP) Master Specification
                </h2>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Authoritative reference architecture defined by the Government of India under National e-Governance Plan (NeGP).
                </p>
              </div>

              <a
                href="https://scholarships.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="badge badge-blue"
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', padding: '0.35rem 0.75rem' }}
              >
                <span>scholarships.gov.in</span>
                <ExternalLink size={12} />
              </a>
            </div>

            {/* Structured Table */}
            <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '2px solid var(--border-color)' }}>
                    <th style={{ padding: '0.85rem 1.25rem', fontWeight: 800, color: 'var(--text-main)', width: '22%' }}>Feature</th>
                    <th style={{ padding: '0.85rem 1.25rem', fontWeight: 800, color: 'var(--text-main)', width: '40%' }}>Official Information</th>
                    <th style={{ padding: '0.85rem 1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>Citizen Context & Implementation</th>
                  </tr>
                </thead>
                <tbody>
                  {nspFeatureMatrix.map((row, idx) => (
                    <tr 
                      key={idx} 
                      style={{ 
                        borderBottom: '1px solid var(--border-color)',
                        backgroundColor: idx % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.015)'
                      }}
                    >
                      <td style={{ padding: '0.85rem 1.25rem', fontWeight: 700, color: 'var(--ashoka-navy)' }}>
                        {row.feature}
                      </td>
                      <td style={{ padding: '0.85rem 1.25rem', fontWeight: 600, color: 'var(--text-main)' }}>
                        {row.link ? (
                          <a 
                            href={row.link} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            style={{ color: 'var(--primary)', fontWeight: 800, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                          >
                            <span>{row.info}</span>
                            <ExternalLink size={13} />
                          </a>
                        ) : (
                          row.info
                        )}
                      </td>
                      <td style={{ padding: '0.85rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.84rem', lineHeight: 1.45 }}>
                        {row.desc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* TAB 5: Common Eligibility Criteria */}
      {activeTab === 'criteria' && (
        <section className="animate-fade-in-up">
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-xl)',
            padding: '2rem',
            marginBottom: '2rem'
          }}>
            <div style={{ maxWidth: '780px', marginBottom: '1.75rem' }}>
              <span className="badge badge-green" style={{ fontSize: '0.74rem', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                Conditions & Requirements
              </span>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.4rem 0' }}>
                Common Eligibility Criteria on NSP
              </h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                Eligibility depends on the individual scholarship scheme, but every government program evaluates applicants across these six fundamental parameters:
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.25rem'
            }}>
              {commonCriteriaDetails.map((crit, idx) => (
                <div 
                  key={idx}
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
                      <div style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        backgroundColor: 'var(--primary)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.8rem',
                        fontWeight: 800
                      }}>
                        {idx + 1}
                      </div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                        {crit.title}
                      </h3>
                    </div>

                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '0.85rem' }}>
                      {crit.desc}
                    </p>

                    <div style={{
                      backgroundColor: 'rgba(59, 130, 246, 0.08)',
                      border: '1px solid rgba(59, 130, 246, 0.2)',
                      padding: '0.5rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'var(--text-main)',
                      marginBottom: '0.75rem'
                    }}>
                      ⚡ <strong>Benchmarks:</strong> {crit.thresholds}
                    </div>
                  </div>

                  <div style={{
                    paddingTop: '0.65rem',
                    borderTop: '1px solid var(--border-color)',
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)'
                  }}>
                    <strong>Verification Doc:</strong> {crit.docRequired}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 6: AY 2026-27 Deadlines */}
      {activeTab === 'deadlines' && (
        <section className="animate-fade-in-up">
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-xl)',
            padding: '2rem',
            marginBottom: '2rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.25rem 0' }}>
                  Academic Year 2026-27 Application Deadlines
                </h2>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Official registration windows for major Central Sector and Centrally Sponsored schemes on NSP.
                </p>
              </div>

              <div className="badge badge-green" style={{ fontSize: '0.78rem' }}>
                <Clock size={12} />
                <span>Portal Open for AY 2026-27</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {deadlines.map((item, idx) => (
                <div 
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1rem 1.25rem',
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    flexWrap: 'wrap',
                    gap: '0.75rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <CheckCircle2 size={18} style={{ color: '#16a34a', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>
                        {item.scheme}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {item.ministry}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700 }}>
                        Registration Closes
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#b91c1c', fontWeight: 800 }}>
                        {item.date}
                      </div>
                    </div>
                    <span className="badge badge-green" style={{ fontSize: '0.74rem' }}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Bottom Fast Track CTA */}
      <div style={{
        backgroundColor: 'var(--bg-muted)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <GraduationCap size={24} style={{ color: 'var(--primary)' }} />
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Ready to Explore Matching Scholarships?
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Browse the complete authentic catalog of 23 central, AICTE, and state scholarships on our dedicated portal.
            </div>
          </div>
        </div>

        <button
          onClick={onFilterNspScholarships}
          className="btn btn-primary"
          style={{ fontWeight: 800 }}
        >
          <span>View Scholarships Portal</span>
          <ArrowRight size={15} />
        </button>
      </div>

    </div>
  );
}
