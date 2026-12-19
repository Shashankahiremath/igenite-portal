import React, { useState, useEffect } from 'react';
import { 
  X, 
  Search, 
  Check, 
  Banknote, 
  Info
} from 'lucide-react';
import { CURRENCY_LANGUAGES, t } from '../i18n/translations';

export function CurrencyLanguageModal({ 
  currentLanguage, 
  onSelectLanguage, 
  onClose 
}) {
  const [search, setSearch] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const filteredLanguages = CURRENCY_LANGUAGES.filter(lang => {
    if (!search.trim()) return true;
    const q = search.toLowerCase().trim();
    return (
      (lang.code && lang.code.toLowerCase() === q) ||
      (lang.name && lang.name.toLowerCase().includes(q)) ||
      (lang.nativeName && lang.nativeName.toLowerCase().includes(q)) ||
      (lang.region && lang.region.toLowerCase().includes(q)) ||
      (lang.script && lang.script.toLowerCase().includes(q)) ||
      (lang.denominationSample && lang.denominationSample.toLowerCase().includes(q))
    );
  });

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1200 }}>
      <div 
        className="modal-content animate-fade-in-up" 
        role="dialog"
        aria-modal="true"
        aria-label="22 Official Currency Languages Selector"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '1140px', width: '92%', maxHeight: '92vh', display: 'flex', flexDirection: 'column' }}
      >
        {/* Modal Header */}
        <div className="modal-header" style={{
          background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.15) 0%, rgba(249, 115, 22, 0.15) 100%)',
          borderBottom: '1px solid var(--border-color)',
          padding: '1.25rem 1.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f97316 0%, #1e3a8a 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 3px 10px rgba(249, 115, 22, 0.35)',
              border: '2px solid rgba(255, 255, 255, 0.2)'
            }}>
              <Banknote size={24} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                  {t('currencyPanelTitle', currentLanguage)} • 22 Official Currency Languages
                </h3>
                <span className="badge badge-amber" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                  RBI 8th Schedule
                </span>
              </div>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', margin: '0.2rem 0 0 0' }}>
                {t('currencyPanelSubtitle', currentLanguage) || 'Select any of the 22 constitutional languages depicted on Indian Rupee banknotes to browse the portal in that native language.'}
              </p>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            aria-label="Close 22 Official Currency Languages Selector"
            className="btn btn-outline btn-sm"
            style={{ borderRadius: '50%', width: 34, height: 34, padding: 0 }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Currency Note Fun Fact Bar */}
        <div style={{
          backgroundColor: 'var(--bg-muted)',
          padding: '0.75rem 1.5rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          fontSize: '0.82rem',
          color: 'var(--text-muted)'
        }}>
          <Info size={16} style={{ color: 'var(--ashoka-navy)', flexShrink: 0 }} />
          <span>
            <strong>Currency Note Fact:</strong> Contemporary Indian banknotes feature a 15-language vertical panel on the reverse side, English and Hindi prominently on the front and back, and all 22 official languages in the 8th Schedule of the Constitution of India.
          </span>
        </div>

        {/* Search Bar */}
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-card)' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'var(--bg-muted)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '0.5rem 0.85rem',
            gap: '0.65rem'
          }}>
            <Search size={18} style={{ color: 'var(--text-muted)' }} />
            <input 
              type="text"
              placeholder="Search language by name (e.g. Tamil, Punjabi, বাংলা, ગુજરાતી, Marathi, Urdu...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                flex: 1,
                fontSize: '0.9rem',
                color: 'var(--text-main)',
                fontFamily: 'inherit'
              }}
            />
            {search && (
              <button 
                onClick={() => setSearch('')}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Languages Grid */}
        <div className="modal-body" style={{ padding: '1.25rem 1.5rem', overflowY: 'auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '0.85rem'
          }}>
            {filteredLanguages.map((lang) => {
              const isSelected = currentLanguage === lang.code;
              return (
                <div
                  key={lang.code}
                  onClick={() => {
                    onSelectLanguage(lang.code);
                    onClose();
                  }}
                  style={{
                    backgroundColor: isSelected ? 'var(--bg-muted)' : 'var(--bg-card)',
                    border: isSelected ? '2px solid var(--ashoka-navy)' : '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.85rem 1rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    boxShadow: isSelected ? '0 0 0 2px rgba(59, 130, 246, 0.25)' : 'var(--shadow-sm)'
                  }}
                  className="card-interactive"
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = 'var(--ashoka-navy)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.4rem' }}>
                    <div>
                      <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.2 }}>
                        {lang.nativeName}
                      </div>
                      <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                        {lang.name}
                      </div>
                    </div>

                    {isSelected ? (
                      <span style={{
                        backgroundColor: '#15803d',
                        color: '#ffffff',
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <Check size={14} />
                      </span>
                    ) : (
                      <span className="badge" style={{
                        fontSize: '0.65rem',
                        backgroundColor: 'var(--bg-muted)',
                        color: 'var(--text-muted)',
                        border: '1px solid var(--border-color)',
                        padding: '0.15rem 0.45rem'
                      }}>
                        {lang.panelPosition}
                      </span>
                    )}
                  </div>

                  {/* Currency note denomination depiction */}
                  <div style={{
                    marginTop: '0.5rem',
                    padding: '0.4rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(249, 115, 22, 0.08)',
                    border: '1px dashed rgba(249, 115, 22, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.78rem'
                  }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                      ₹ Note Text:
                    </span>
                    <span style={{ fontWeight: 700, color: '#f97316' }}>
                      {lang.denominationSample}
                    </span>
                  </div>

                  <div style={{ marginTop: '0.4rem', fontSize: '0.72rem', color: 'var(--text-light)' }}>
                    📍 {lang.region}
                  </div>
                </div>
              );
            })}
          </div>

          {filteredLanguages.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              <p style={{ fontWeight: 600 }}>No language matched "{search}"</p>
              <button 
                onClick={() => setSearch('')}
                className="btn btn-sm btn-outline"
                style={{ marginTop: '0.5rem' }}
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="modal-footer" style={{ justifyContent: 'space-between', padding: '0.85rem 1.5rem' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Showing <strong>{filteredLanguages.length}</strong> of 22 Official Currency Languages (+ English)
          </div>

          <button 
            onClick={onClose}
            className="btn btn-primary btn-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
