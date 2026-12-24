import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  X, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Users, 
  GraduationCap, 
  Sprout, 
  Zap, 
  UserCheck, 
  Accessibility, 
  Hammer, 
  RotateCcw,
  SlidersHorizontal,
  Info
} from 'lucide-react';
import { STATES_LIST, SCHEMES_DATA, RELIGIONS_LIST } from '../data/schemesData';
import { DEFAULT_WIZARD_FORM_DATA, calculateEligibleSchemes } from '../utils/eligibilityEngine';
import { CIVIC_EASE } from '../utils/motionConstants';

export function EligibilityWizard({ 
  onClose, 
  onApplyMatchedFilter,
  allSchemes = SCHEMES_DATA,
  language = 'en'
}) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_wizard_form_data');
      return saved ? { ...DEFAULT_WIZARD_FORM_DATA, ...JSON.parse(saved) } : DEFAULT_WIZARD_FORM_DATA;
    } catch {
      return DEFAULT_WIZARD_FORM_DATA;
    }
  });

  // Auto-save form progress to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('shrie_wizard_form_data', JSON.stringify(formData));
    } catch (e) {
      console.warn('EligibilityWizard auto-save error:', e);
    }
  }, [formData]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const activeCatalog = Array.isArray(allSchemes) && allSchemes.length > 0 ? allSchemes : SCHEMES_DATA;
  const matchedSchemes = calculateEligibleSchemes(formData, activeCatalog);
  const matchedScholarships = matchedSchemes.filter(s => s.category === 'scholarships');
  const matchedWelfareSchemes = matchedSchemes.filter(s => s.category !== 'scholarships');
  const totalPotentialBenefit = matchedSchemes.reduce((acc, curr) => acc + (curr.amountValue || 0), 0);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };

  const resetForm = () => {
    setFormData(DEFAULT_WIZARD_FORM_DATA);
    setStep(1);
  };

  return (
    <motion.div
      className="modal-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
    >
      <motion.div 
        className="modal-content" 
        role="dialog"
        aria-modal="true"
        aria-label="Eligibility Checker"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.24, ease: CIVIC_EASE }}
        style={{ maxWidth: '800px', maxHeight: '92vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
            <div className="modal-icon-badge" style={{ color: 'var(--saffron)', backgroundColor: 'var(--saffron-light)', borderColor: 'rgba(234, 88, 12, 0.28)' }}>
              <SlidersHorizontal size={18} aria-hidden="true" />
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                {language === 'kn'
                  ? 'ಅರ್ಹತಾ ಪರಿಶೀಲಕ'
                  : language === 'hi'
                  ? 'पात्रता जांचें'
                  : 'Eligibility Checker'}
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
                Answer 4 simple questions to find matching schemes — your answers stay privately on this device
              </p>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            aria-label="Close Eligibility Checker"
            className="modal-close-btn"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Progress Bar */}
        <div style={{ backgroundColor: 'var(--bg-muted)', padding: '0.65rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.8rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flex: 1, minWidth: '160px', maxWidth: '340px' }}>
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                style={{
                  height: 6,
                  flex: 1,
                  borderRadius: 3,
                  backgroundColor: step >= i ? 'var(--primary)' : 'var(--border-color)',
                  transition: 'background-color 0.2s ease'
                }} 
              />
            ))}
          </div>

          <div style={{ fontWeight: 600, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            Step {step} of 4: {
              step === 1 ? 'Persona & Age' :
              step === 2 ? 'Location & Residence' :
              step === 3 ? 'Category & Income' : 'Special Status & Summary'
            }
          </div>
        </div>

        {/* Body Content */}
        <div className="modal-body" style={{ minHeight: '340px' }}>
          <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.18, ease: CIVIC_EASE }}
          >
          
          {/* STEP 1: PERSONA & AGE */}
          {step === 1 && (
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                1. What best describes your primary profile?
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                Selecting the right category allows our engine to pinpoint eligible scholarships and grants.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '0.75rem', marginBottom: '1.75rem' }}>
                {[
                  { id: 'student', label: 'Student / Scholar', icon: <GraduationCap size={20} /> },
                  { id: 'farmer', label: 'Farmer / Kisan', icon: <Sprout size={20} /> },
                  { id: 'women', label: 'Women & Girls', icon: <Sparkles size={20} /> },
                  { id: 'youth', label: 'Youth / Jobseeker', icon: <Zap size={20} /> },
                  { id: 'senior', label: 'Senior Citizen (60+)', icon: <UserCheck size={20} /> },
                  { id: 'artisan', label: 'Artisan / Small Business', icon: <Hammer size={20} /> },
                  { id: 'divyangjan', label: 'Divyangjan (PWD)', icon: <Accessibility size={20} /> },
                  { id: 'all', label: 'General Citizen', icon: <Users size={20} /> }
                ].map((item) => {
                  const isSelected = formData.persona === item.id;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setFormData({ ...formData, persona: item.id })}
                      aria-pressed={isSelected}
                      style={{
                        padding: '1rem 0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                        backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--bg-card)',
                        color: 'var(--text-main)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        cursor: 'pointer',
                        textAlign: 'center',
                        fontWeight: isSelected ? 700 : 600,
                        fontSize: '0.85rem',
                        transition: 'border-color 0.15s ease, background-color 0.15s ease'
                      }}
                    >
                      <div style={{ color: isSelected ? 'var(--primary)' : 'var(--text-muted)', display: 'flex' }}>
                        {item.icon}
                      </div>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Age Slider */}
              <div style={{ backgroundColor: 'var(--bg-muted)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                    Your Age:
                  </label>
                  <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--ashoka-navy)' }}>
                    {formData.age} Years Old
                  </span>
                </div>
                <input 
                  type="range" 
                  min="6" 
                  max="85" 
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                  style={{ width: '100%', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  <span>School (6 yrs)</span>
                  <span>Youth (18-35 yrs)</span>
                  <span>Senior (60+ yrs)</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: LOCATION & RESIDENCE */}
          {step === 2 && (
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                2. Where do you reside?
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                Certain housing and rural development schemes are specifically aimed at rural communities.
              </p>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                  Select State / Union Territory:
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-main)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    fontWeight: 500
                  }}
                >
                  {STATES_LIST.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text-main)' }}>
                  Area Type:
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                  {[
                    { id: 'all', label: 'All / Not Specific' },
                    { id: 'rural', label: 'Rural Area (Village/Panchayat)' },
                    { id: 'urban', label: 'Urban Area (Municipality/City)' }
                  ].map((area) => {
                    const isSelected = formData.residence === area.id;
                    return (
                      <button
                        type="button"
                        key={area.id}
                        onClick={() => setFormData({ ...formData, residence: area.id })}
                        aria-pressed={isSelected}
                        style={{
                          padding: '0.85rem 0.5rem',
                          borderRadius: 'var(--radius-md)',
                          border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                          backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--bg-card)',
                          color: 'var(--text-main)',
                          cursor: 'pointer',
                          fontWeight: isSelected ? 700 : 600,
                          fontSize: '0.85rem',
                          textAlign: 'center'
                        }}
                      >
                        {area.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: RELIGION, CASTE & INCOME */}
          {step === 3 && (
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                3. Religion, Social Category & Household Income
              </h4>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                Scholarships are categorized by religious-minority notifications (Central & State) and social reservation quotas.
              </p>

              {/* Constitutional Clarification Callout */}
              <div className="callout-info" style={{
                padding: '0.75rem 1rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.65rem'
              }}>
                <Info size={18} style={{ color: 'var(--semantic-info-fg)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <div style={{ fontSize: '0.8rem', color: 'var(--text-main)', lineHeight: 1.45 }}>
                  <strong style={{ color: 'var(--semantic-info-fg)' }}>Official Classification Note:</strong> Hinduism is the national majority religion. Maratha is a community/caste identity, NOT a religion. The 6 nationally notified religious-minority communities under the NCM Act 1992 are: <strong>Muslim, Christian, Sikh, Buddhist, Jain, and Parsi/Zoroastrian</strong>.
                </div>
              </div>

              {/* 1. Religion Selection */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                  A. Religion / Faith:
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '0.5rem' }}>
                  {RELIGIONS_LIST.map((rel) => {
                    const isSelected = (formData.religion || 'hinduism') === rel.id;
                    return (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => {
                          const newFormData = { ...formData, religion: rel.id };
                          // If Karnataka and Islam selected, suggest 2B if user is on default
                          if (formData.state === 'Karnataka' && rel.id === 'islam' && formData.caste === 'OBC') {
                            newFormData.caste = '2B';
                          }
                          setFormData(newFormData);
                        }}
                        aria-pressed={isSelected}
                        style={{
                          padding: '0.65rem 0.7rem',
                          borderRadius: 'var(--radius-md)',
                          border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                          backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--bg-card)',
                          color: 'var(--text-main)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.25rem',
                          transition: 'border-color 0.15s ease, background-color 0.15s ease'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '0.35rem' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{rel.label}</span>
                          {isSelected && <CheckCircle2 size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} aria-hidden="true" />}
                        </div>
                        <span style={{
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          padding: '0.1rem 0.4rem',
                          borderRadius: '4px',
                          display: 'inline-block',
                          width: 'fit-content',
                          backgroundColor: rel.isNotifiedMinority ? 'var(--semantic-success-bg)' : 'var(--bg-muted)',
                          color: rel.isNotifiedMinority ? 'var(--semantic-success-fg)' : 'var(--text-muted)'
                        }}>
                          {rel.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Social / Caste Category & Karnataka Reservation Sub-Quotas */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    B. Social Category & State Reservation Quota:
                  </label>
                  {formData.state === 'Karnataka' && (
                    <span style={{ fontSize: '0.74rem', color: '#f59e0b', fontWeight: 600 }}>
                      Karnataka State SSP Quotas Active
                    </span>
                  )}
                </div>

                {formData.state === 'Karnataka' ? (
                  <>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))', gap: '0.45rem', marginBottom: '0.5rem' }}>
                      {['General', 'SC', 'ST', 'Cat-1', '2A', '2B', '3A', '3B', 'EWS'].map((cat) => {
                        const isSelected = formData.caste === cat;
                        const is2B = cat === '2B';
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setFormData({ ...formData, caste: cat })}
                            aria-pressed={isSelected}
                            style={{
                              padding: '0.6rem 0.4rem',
                              borderRadius: 'var(--radius-md)',
                              border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                              backgroundColor: isSelected ? 'var(--primary)' : 'var(--bg-card)',
                              color: isSelected ? 'var(--on-primary)' : 'var(--text-main)',
                              cursor: 'pointer',
                              fontWeight: 700,
                              fontSize: '0.84rem',
                              textAlign: 'center',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                            title={is2B ? 'Category 2B: Karnataka Muslim backward class reservation' : cat}
                          >
                            <span>{cat}</span>
                            {is2B && (
                              <div style={{ fontSize: '0.64rem', fontWeight: 600, opacity: isSelected ? 0.9 : 0.7 }}>
                                (Muslim)
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0 0 0.5rem 0' }}>
                      Karnataka SSP: <strong>2B</strong> is allocated for Muslim backward classes; <strong>Cat-1, 2A, 3A, 3B</strong> cover other OBC categories.
                    </p>
                  </>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '0.5rem' }}>
                    {['General', 'OBC', 'SC', 'ST', 'EWS'].map((cat) => {
                      const isSelected = formData.caste === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setFormData({ ...formData, caste: cat })}
                          aria-pressed={isSelected}
                          style={{
                            padding: '0.65rem 0.5rem',
                            borderRadius: 'var(--radius-md)',
                            border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                            backgroundColor: isSelected ? 'var(--primary)' : 'var(--bg-card)',
                            color: isSelected ? 'var(--on-primary)' : 'var(--text-main)',
                            cursor: 'pointer',
                            fontWeight: 700,
                            fontSize: '0.86rem',
                            textAlign: 'center'
                          }}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 3. Annual Household Income Slider */}
              <div style={{ backgroundColor: 'var(--bg-muted)', padding: '1.15rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <label htmlFor="wizard-income-slider" style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    C. Annual Household Income (Gross):
                  </label>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--semantic-success-fg)', fontVariantNumeric: 'tabular-nums' }}>
                    {formatCurrency(formData.income)} / year
                  </span>
                </div>

                <input 
                  id="wizard-income-slider"
                  type="range" 
                  min="50000" 
                  max="1200000" 
                  step="25000"
                  value={formData.income}
                  aria-label="Annual Household Income in Rupees"
                  aria-valuetext={`${formatCurrency(formData.income)} per year`}
                  onChange={(e) => setFormData({ ...formData, income: parseInt(e.target.value) })}
                  style={{ width: '100%', cursor: 'pointer', margin: '0.4rem 0' }}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  <span>₹50,000 (BPL)</span>
                  <span>₹2.5 Lakh (Post-Matric Cap)</span>
                  <span>₹8.0 Lakh (OBC NCL / AICTE)</span>
                  <span>₹12 Lakh+</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: SPECIAL STATUS & RESULTS SUMMARY */}
          {step === 4 && (
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                4. Any Special Qualifications or Eligibility Tags?
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                Check all that apply to unlock special priority reservations and exclusive grants:
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: formData.isSingleGirlChild ? 'rgba(236, 72, 153, 0.15)' : 'var(--bg-card)',
                  cursor: 'pointer'
                }}>
                  <input 
                    type="checkbox" 
                    checked={formData.isSingleGirlChild}
                    onChange={(e) => setFormData({ ...formData, isSingleGirlChild: e.target.checked })}
                    style={{ width: 18, height: 18 }}
                  />
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)' }}>Single Girl Child / Female Applicant</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Unlocks Pragati, Begum Hazrat, Sukanya</div>
                  </div>
                </label>

                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: formData.isDivyangjan ? 'rgba(59, 130, 246, 0.18)' : 'var(--bg-card)',
                  cursor: 'pointer'
                }}>
                  <input 
                    type="checkbox" 
                    checked={formData.isDivyangjan}
                    onChange={(e) => setFormData({ ...formData, isDivyangjan: e.target.checked })}
                    style={{ width: 18, height: 18 }}
                  />
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)' }}>Divyangjan / PWD (40%+ Disability)</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Unlocks AICTE Saksham & Niramaya</div>
                  </div>
                </label>
              </div>

              {/* Live Match Results Box */}
              <div className="callout-success" style={{
                padding: '1.25rem 1.4rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--semantic-success-fg)', fontWeight: 700, fontSize: '0.9rem' }}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>Eligibility Match Summary</span>
                  </div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '0.2rem' }}>
                    {matchedSchemes.length} Schemes &amp; Scholarships Matched!
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.45rem', marginBottom: '0.4rem' }}>
                    <span className="badge badge-blue" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                      <GraduationCap size={13} aria-hidden="true" />
                      <span>{matchedScholarships.length} Eligible Scholarships</span>
                    </span>
                    <span className="badge badge-green" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>{matchedWelfareSchemes.length} Eligible Govt Schemes</span>
                    </span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    Estimated Potential Entitlement: <strong style={{ color: 'var(--semantic-success-fg)', fontVariantNumeric: 'tabular-nums' }}>{formatCurrency(totalPotentialBenefit)}</strong> in benefits
                  </div>
                </div>

                <button
                  onClick={() => {
                    onApplyMatchedFilter(matchedSchemes.map(s => s.id), formData);
                    onClose();
                  }}
                  className="btn btn-green"
                  style={{ padding: '0.75rem 1.5rem', fontSize: '0.95rem' }}
                >
                  <span>View Matched Schemes</span>
                  <ArrowRight size={16} />
                </button>
              </div>

            </div>
          )}

          </motion.div>
          </AnimatePresence>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <div>
            <button 
              onClick={resetForm}
              className="btn btn-outline btn-sm"
              title="Reset all criteria"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {step > 1 && (
              <button 
                onClick={() => setStep(step - 1)}
                className="btn btn-outline"
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>
            )}

            {step < 4 ? (
              <button 
                onClick={() => setStep(step + 1)}
                className="btn btn-primary"
              >
                <span>Next Step</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button 
                onClick={() => {
                  onApplyMatchedFilter(matchedSchemes.map(s => s.id), formData);
                  onClose();
                }}
                className="btn btn-green"
              >
                <span>Explore {matchedSchemes.length} Matches</span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
