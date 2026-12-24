import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  X, 
  Bookmark, 
  Trash2, 
  Printer, 
  Calendar, 
  CalendarPlus,
  Building2, 
  ArrowRight,
  Lock,
  Clock,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Download,
  Upload
} from 'lucide-react';
import { getDeadlineInfo } from '../utils/deadlineUtils';
import {
  buildSchemeCalendarIcs,
  buildSavedPlanBackup,
  parseSavedPlanBackup
} from '../utils/userFriendlyHelpers';
import { sanitizeExternalUrl, safeJsonParse } from '../utils/security';

export function SavedSchemesModal({ 
  savedSchemes, 
  onClose, 
  onRemoveScheme, 
  onViewDetails,
  onImportPlan
}) {
  // Persistent state for application status & OTR/Application notes per scheme
  const [statuses, setStatuses] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_tracker_statuses');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_tracker_notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [projectionYears, setProjectionYears] = useState(4);
  const [backupFeedback, setBackupFeedback] = useState(null);
  const fileInputRef = useRef(null);

  const triggerDownload = (content, filename, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadCalendar = (scheme) => {
    const ics = buildSchemeCalendarIcs(scheme);
    if (!ics) return;
    triggerDownload(ics.icsContent, ics.filename, 'text/calendar;charset=utf-8');
  };

  const handleExportBackup = () => {
    let docChecklists = {};
    try {
      const savedDocs = localStorage.getItem('shrie_scheme_doc_checklist');
      docChecklists = savedDocs ? safeJsonParse(savedDocs, {}) : {};
    } catch {}
    const payload = buildSavedPlanBackup({
      savedIds: (savedSchemes || []).map(s => s.id),
      statuses,
      notes,
      docChecklists
    });
    const dateStamp = new Date().toISOString().slice(0, 10);
    triggerDownload(JSON.stringify(payload, null, 2), `igenite-planner-backup-${dateStamp}.json`, 'application/json');
    setBackupFeedback({ type: 'success', text: 'Backup exported successfully.' });
    setTimeout(() => setBackupFeedback(null), 3500);
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 512 * 1024) {
      setBackupFeedback({ type: 'error', text: 'Backup file exceeds 512 KB security limit.' });
      setTimeout(() => setBackupFeedback(null), 4500);
      return;
    }
    try {
      const text = await file.text();
      const restored = parseSavedPlanBackup(text);
      setStatuses(restored.statuses);
      setNotes(restored.notes);
      try {
        localStorage.setItem('shrie_tracker_statuses', JSON.stringify(restored.statuses));
        localStorage.setItem('shrie_tracker_notes', JSON.stringify(restored.notes));
        localStorage.setItem('shrie_scheme_doc_checklist', JSON.stringify(restored.docChecklists));
      } catch {}
      if (onImportPlan) {
        onImportPlan(restored.savedSchemeIds);
      }
      setBackupFeedback({ type: 'success', text: `Restored ${restored.savedSchemeIds.length} saved schemes.` });
      setTimeout(() => setBackupFeedback(null), 4000);
    } catch (err) {
      setBackupFeedback({ type: 'error', text: err?.message || 'Could not read backup file.' });
      setTimeout(() => setBackupFeedback(null), 4500);
    }
  };

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  useEffect(() => {
    try {
      localStorage.setItem('shrie_tracker_statuses', JSON.stringify(statuses));
    } catch {}
  }, [statuses]);

  useEffect(() => {
    try {
      localStorage.setItem('shrie_tracker_notes', JSON.stringify(notes));
    } catch {}
  }, [notes]);

  const updateStatus = (id, newStatus) => {
    setStatuses(prev => ({ ...prev, [id]: newStatus }));
  };

  const updateNotes = (id, newNote) => {
    setNotes(prev => ({ ...prev, [id]: newNote }));
  };

  const handlePrint = () => {
    window.print();
  };

  const benefitStats = useMemo(() => {
    if (!savedSchemes || savedSchemes.length === 0) {
      return { annualTotal: 0, multiYearTotal: 0, submittedCount: 0, approvedCount: 0 };
    }
    let annual = 0;
    let submitted = 0;
    let approved = 0;
    for (const s of savedSchemes) {
      const val = Number(s.amountValue) || 15000;
      annual += val;
      const st = statuses[s.id] || 'Not Started';
      if (st === 'Submitted') submitted++;
      if (st === 'Approved') approved++;
    }
    return {
      annualTotal: annual,
      multiYearTotal: annual * projectionYears,
      submittedCount: submitted,
      approvedCount: approved
    };
  }, [savedSchemes, statuses, projectionYears]);

  if (!savedSchemes || savedSchemes.length === 0) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" role="dialog" aria-modal="true" aria-label="No saved schemes" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px', textAlign: 'center', padding: '2.5rem' }}>
          <Bookmark size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
            No Saved Schemes Yet
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
            Bookmark government schemes and scholarships while exploring the catalog to calculate your multi-year DBT benefit projection and track your application status here.
          </p>
          {backupFeedback && (
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: backupFeedback.type === 'error' ? '#ef4444' : '#16a34a', marginBottom: '0.85rem' }}>
              {backupFeedback.text}
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            style={{ display: 'none' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button onClick={onClose} className="btn btn-primary">
              Explore Catalog
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn btn-outline"
              style={{ gap: '0.4rem' }}
            >
              <Upload size={15} />
              <span>Restore Backup (.json)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        role="dialog"
        aria-modal="true"
        aria-label="My Saved Schemes Application Tracker"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '880px', maxHeight: '92vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
            <div className="modal-icon-badge" style={{ color: 'var(--semantic-danger-fg)', backgroundColor: 'var(--semantic-danger-bg)', borderColor: 'var(--semantic-danger-border)' }}>
              <Bookmark size={18} aria-hidden="true" />
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                Application Tracker &amp; Benefit Calculator ({savedSchemes.length})
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.15rem 0 0 0' }}>
                Private device storage: your saved schemes &amp; notes stay only inside this browser
              </p>
            </div>
          </div>

          <button type="button" onClick={onClose} aria-label="Close My Saved Schemes" className="modal-close-btn">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Multi-Year Scholarship & DBT Benefit Calculator Banner */}
        <div style={{
          padding: '0.95rem 1.5rem',
          backgroundColor: 'var(--bg-muted)',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                1-Year Combined Benefit
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>
                ₹{benefitStats.annualTotal.toLocaleString('en-IN')} / yr
              </div>
            </div>

            <div style={{ height: '30px', width: '1px', backgroundColor: 'var(--border-color)' }} />

            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                {projectionYears}-Year Projected Payout
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--semantic-success-fg)', fontVariantNumeric: 'tabular-nums' }}>
                ₹{benefitStats.multiYearTotal.toLocaleString('en-IN')}
              </div>
            </div>

            <div style={{ height: '30px', width: '1px', backgroundColor: 'var(--border-color)' }} />

            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                Tracker Progress
              </div>
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.15rem' }}>
                <CheckCircle2 size={15} style={{ color: 'var(--semantic-success-fg)', flexShrink: 0 }} aria-hidden="true" />
                <span>{benefitStats.submittedCount} Applied • {benefitStats.approvedCount} Sanctioned</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginRight: '0.15rem' }}>
              <Calculator size={13} aria-hidden="true" /> Duration:
            </span>
            {[
              { yrs: 1, label: '1 Yr' },
              { yrs: 2, label: '2 Yrs (PG)' },
              { yrs: 3, label: '3 Yrs (UG)' },
              { yrs: 4, label: '4 Yrs (B.Tech)' },
              { yrs: 5, label: '5 Yrs (MBBS)' }
            ].map((opt) => (
              <button
                type="button"
                key={opt.yrs}
                onClick={() => setProjectionYears(opt.yrs)}
                aria-pressed={projectionYears === opt.yrs}
                style={{
                  height: 28,
                  padding: '0 0.55rem',
                  borderRadius: 'var(--radius-sm)',
                  border: projectionYears === opt.yrs ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                  backgroundColor: projectionYears === opt.yrs ? 'var(--primary)' : 'var(--bg-card)',
                  color: projectionYears === opt.yrs ? 'var(--on-primary)' : 'var(--text-main)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  whiteSpace: 'nowrap'
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable list of saved schemes */}
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {savedSchemes.map((scheme) => {
            const currentStatus = statuses[scheme.id] || 'Not Started';
            const currentNote = notes[scheme.id] || '';

            return (
              <div 
                key={scheme.id}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    {(() => {
                      const deadlineInfo = getDeadlineInfo(scheme);
                      return (
                        <>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                            <span className="badge badge-blue">{scheme.level}</span>
                            {deadlineInfo.isExpired ? (
                              <span className="badge" style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.35)' }}>
                                <Lock size={11} />
                                <span>Application Closed</span>
                              </span>
                            ) : deadlineInfo.statusType === 'closing_soon' ? (
                              <span className="badge" style={{ backgroundColor: 'rgba(234, 88, 12, 0.15)', color: '#ea580c', border: '1px solid rgba(234, 88, 12, 0.35)' }}>
                                <Clock size={11} />
                                <span>Closing Soon ({deadlineInfo.daysRemaining}d left)</span>
                              </span>
                            ) : null}
                            <span className="badge badge-amber">{scheme.portalName}</span>
                          </div>

                          <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                            {scheme.name}
                          </h4>

                          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--ashoka-navy)', marginBottom: '0.5rem' }}>
                            Entitlement: {scheme.maxBenefit}
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.78rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                            <span style={{ color: 'var(--semantic-danger-fg)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                              <Calendar size={13} aria-hidden="true" />
                              <span>{deadlineInfo.isExpired ? `Deadline Passed: ${scheme.deadline}` : `Deadline: ${scheme.deadline}`}</span>
                            </span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                              <Building2 size={13} aria-hidden="true" />
                              <span>{scheme.ministry}</span>
                            </span>
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  {/* Actions & Status Dropdown */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                    <button 
                      type="button"
                      onClick={() => onRemoveScheme(scheme.id)}
                      style={{ background: 'none', border: 'none', color: 'var(--semantic-danger-fg)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', fontWeight: 600, padding: '0.2rem 0.35rem', borderRadius: 'var(--radius-sm)' }}
                      title="Remove from saved"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      <span>Remove</span>
                    </button>

                    {/* Status Pill Dropdown */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Status:</span>
                      <select 
                        value={currentStatus}
                        onChange={(e) => updateStatus(scheme.id, e.target.value)}
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          padding: '0.3rem 0.55rem',
                          borderRadius: 'var(--radius-sm)',
                          border: currentStatus === 'Approved' ? '1px solid var(--semantic-success-border)' : currentStatus === 'Submitted' ? '1px solid var(--semantic-info-border)' : '1px solid var(--border-color)',
                          backgroundColor: currentStatus === 'Approved' ? 'var(--semantic-success-bg)' : currentStatus === 'Submitted' ? 'var(--semantic-info-bg)' : 'var(--bg-muted)',
                          color: currentStatus === 'Approved' ? 'var(--semantic-success-fg)' : currentStatus === 'Submitted' ? 'var(--semantic-info-fg)' : 'var(--text-main)',
                          outline: 'none',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Not Started">Not Started</option>
                        <option value="Gathering Docs">Gathering Documents</option>
                        <option value="Submitted">Application Submitted</option>
                        <option value="Approved">Approved / Disbursed</option>
                      </select>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.25rem', flexWrap: 'wrap' }}>
                      {buildSchemeCalendarIcs(scheme) && (
                        <button
                          onClick={() => handleDownloadCalendar(scheme)}
                          className="btn btn-sm btn-outline"
                          style={{ fontSize: '0.76rem', padding: '0.35rem 0.6rem', gap: '0.3rem' }}
                          title="Download .ics deadline reminder with 7-day & 1-day alerts"
                        >
                          <CalendarPlus size={13} style={{ color: 'var(--primary)' }} />
                          <span>Remind (.ics)</span>
                        </button>
                      )}
                      <button 
                        onClick={() => {
                          onClose();
                          onViewDetails(scheme);
                        }}
                        className="btn btn-sm btn-outline"
                        style={{ fontSize: '0.78rem', padding: '0.35rem 0.65rem' }}
                      >
                        <span>Checklist</span>
                        <ArrowRight size={12} />
                      </button>

                      <a
                        href={sanitizeExternalUrl(scheme.officialUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-saffron"
                        style={{ 
                          textDecoration: 'none', 
                          display: 'inline-flex', 
                          alignItems: 'center', 
                          gap: '0.35rem', 
                          fontWeight: 800,
                          fontSize: '0.78rem',
                          padding: '0.35rem 0.65rem',
                          boxShadow: '0 2px 8px rgba(249, 115, 22, 0.35)'
                        }}
                        title={`Apply directly on official portal: ${scheme.officialUrl}`}
                      >
                        <span>Apply</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Personal Notes Box */}
                <div style={{ marginTop: '0.85rem', paddingTop: '0.85rem', borderTop: '1px dashed var(--border-color)' }}>
                  <input 
                    type="text"
                    placeholder="Add personal notes (e.g. Application No, Bank branch, CSC reference...)"
                    value={currentNote}
                    onChange={(e) => updateNotes(scheme.id, e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.4rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-muted)',
                      fontSize: '0.8rem',
                      color: 'var(--text-main)',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="modal-footer no-print" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            style={{ display: 'none' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button onClick={handlePrint} className="btn btn-outline btn-sm" style={{ gap: '0.35rem' }}>
              <Printer size={14} />
              <span>Print Planner</span>
            </button>
            <button onClick={handleExportBackup} className="btn btn-outline btn-sm" style={{ gap: '0.35rem' }} title="Export saved schemes, notes & checklists as JSON backup">
              <Download size={14} />
              <span>Export Backup</span>
            </button>
            <button onClick={() => fileInputRef.current?.click()} className="btn btn-outline btn-sm" style={{ gap: '0.35rem' }} title="Restore saved planner from a JSON backup file">
              <Upload size={14} />
              <span>Import</span>
            </button>
            {backupFeedback && (
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: backupFeedback.type === 'error' ? '#ef4444' : '#16a34a' }}>
                {backupFeedback.text}
              </span>
            )}
          </div>

          <button onClick={onClose} className="btn btn-primary">
            Close Planner
          </button>
        </div>
      </div>
    </div>
  );
}
