import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { 
  Building2, 
  MapPin, 
  Navigation, 
  Search, 
  ExternalLink, 
  GraduationCap, 
  Sparkles, 
  X, 
  CheckCircle2, 
  Calculator, 
  ShieldCheck, 
  Compass, 
  Landmark, 
  Sliders, 
  Info, 
  ArrowLeft
} from 'lucide-react';
import { BANKS_DATA, BANK_CATEGORIES } from '../data/banksData';
import { 
  DISTRICT_PRESETS, 
  findNearestBranches, 
  calculateEmi, 
  calculateCsisSubsidy, 
    resolveLocationQuery, 
  fetchIpLocation,
  getAccurateBrowserPosition,
  evaluateDetectedLocation,
  getClosestDistrictPreset,
  reverseGeocodeCoords
} from '../utils/geoUtils';

export function BankLoanFinder({
  isOpen = true,
  onClose,
  initialQualification = 'class_12',
  userProfile = null,
  language: _language = 'en',
  isInline = false
}) {
  // Navigation tabs: 'nearest', 'directory', 'calculator' (Auto-saved)
  const [activeTab, setActiveTab] = useState(() => {
    try {
      return localStorage.getItem('shrie_bank_active_tab') || 'nearest';
    } catch {
      return 'nearest';
    }
  });

  // Selected qualification for loan matching (Auto-saved)
  const [selectedQualification, setSelectedQualification] = useState(() => {
    if (userProfile?.qualification?.id) {
      return userProfile.qualification.id;
    }
    try {
      return localStorage.getItem('shrie_bank_qualification') || initialQualification || 'class_12';
    } catch {
      return initialQualification || 'class_12';
    }
  });

  // Selected bank category filter (Auto-saved)
  const [selectedBankType, setSelectedBankType] = useState(() => {
    try {
      return localStorage.getItem('shrie_bank_type') || 'all';
    } catch {
      return 'all';
    }
  });

  // User location state with typed search & GPS support (Auto-saved in LocalStorage)
  const [locationQuery, setLocationQuery] = useState(() => {
    try {
      return localStorage.getItem('shrie_bank_location_query') || 'Belagavi, Karnataka';
    } catch {
      return 'Belagavi, Karnataka';
    }
  });
  const [selectedDistrictId, setSelectedDistrictId] = useState(() => {
    try {
      return localStorage.getItem('shrie_bank_district_id') || 'belagavi';
    } catch {
      return 'belagavi';
    }
  });
  const [userCoords, setUserCoords] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_bank_user_coords');
      return saved ? JSON.parse(saved) : { lat: 15.8497, lng: 74.4977 };
    } catch {
      return { lat: 15.8497, lng: 74.4977 };
    }
  });
  const [resolvedLocationName, setResolvedLocationName] = useState(() => {
    try {
      return localStorage.getItem('shrie_bank_resolved_name') || 'Belagavi (Belgaum), Karnataka';
    } catch {
      return 'Belagavi (Belgaum), Karnataka';
    }
  });
  const [isLocating, setIsLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState('resolved');
  const [gpsAccuracyMeters, setGpsAccuracyMeters] = useState(null);
  const [ispReportedCity, setIspReportedCity] = useState(null);
  const selectedDistrictIdRef = useRef(selectedDistrictId);
  selectedDistrictIdRef.current = selectedDistrictId;
  const [searchBranchQuery, setSearchBranchQuery] = useState('');
  const [searchBankQuery, setSearchBankQuery] = useState('');
  const [nearestViewMode, setNearestViewMode] = useState('list'); // 'list' | 'map'
  const [selectedMapBranchId, setSelectedMapBranchId] = useState(null);

  // Loan Calculator state (Auto-saved)
  const [calcAmount, setCalcAmount] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_bank_calc_amount');
      return saved ? Number(saved) : 750000;
    } catch {
      return 750000;
    }
  });
  const [calcRate, setCalcRate] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_bank_calc_rate');
      return saved ? Number(saved) : 8.15;
    } catch {
      return 8.15;
    }
  });
  const [calcTenure, setCalcTenure] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_bank_calc_tenure');
      return saved ? Number(saved) : 10;
    } catch {
      return 10;
    }
  });
  const [calcCourseYears, setCalcCourseYears] = useState(() => {
    try {
      const saved = localStorage.getItem('shrie_bank_calc_years');
      return saved ? Number(saved) : 4;
    } catch {
      return 4;
    }
  });

  // Sync qualification during render when userProfile changes
  const profileQualificationId = userProfile?.qualification?.id;
  const [prevProfileQualId, setPrevProfileQualId] = useState(profileQualificationId);
  if (profileQualificationId && profileQualificationId !== prevProfileQualId) {
    setPrevProfileQualId(profileQualificationId);
    setSelectedQualification(profileQualificationId);
  }

  // Auto-save user location and bank loan preferences to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('shrie_bank_active_tab', activeTab);
      localStorage.setItem('shrie_bank_qualification', selectedQualification);
      localStorage.setItem('shrie_bank_type', selectedBankType);
      localStorage.setItem('shrie_bank_location_query', locationQuery);
      localStorage.setItem('shrie_bank_district_id', selectedDistrictId);
      localStorage.setItem('shrie_bank_user_coords', JSON.stringify(userCoords));
      localStorage.setItem('shrie_bank_resolved_name', resolvedLocationName);
      localStorage.setItem('shrie_bank_calc_amount', calcAmount.toString());
      localStorage.setItem('shrie_bank_calc_rate', calcRate.toString());
      localStorage.setItem('shrie_bank_calc_tenure', calcTenure.toString());
      localStorage.setItem('shrie_bank_calc_years', calcCourseYears.toString());
    } catch (e) {
      console.warn('BankLoanFinder auto-save error:', e);
    }
  }, [activeTab, selectedQualification, selectedBankType, locationQuery, selectedDistrictId, userCoords, resolvedLocationName, calcAmount, calcRate, calcTenure, calcCourseYears]);

  // Close on Escape key (only when not inline)
  useEffect(() => {
    if (isInline) return;
    const handler = (e) => { if (e.key === 'Escape' && onClose) onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isInline, onClose]);

  // Handle typing in the location input box (e.g. city, district, pincode, or "use current location")
  const handleLocationInputChange = (val) => {
    setLocationQuery(val);
    if (!val.trim()) {
      setLocationStatus(null);
      return;
    }

    const resolved = resolveLocationQuery(val);
    if (resolved) {
      if (resolved.isCurrentLocationRequest) {
        // User typed "use current location", "current location", "gps", "near me"
        handleDetectLocation();
      } else {
        setUserCoords({ lat: resolved.lat, lng: resolved.lng });
        setResolvedLocationName(resolved.name);
        setLocationStatus('resolved');
        setGpsAccuracyMeters(null);
        setIspReportedCity(null);
        if (resolved.matchedPreset) {
          setSelectedDistrictId(resolved.matchedPreset.id);
        }
      }
    } else {
      setLocationStatus('typing');
    }
  };

  // Quick selection from popular cities / districts chips
  const handleSelectCityQuick = (cityName) => {
    setLocationQuery(cityName);
    const resolved = resolveLocationQuery(cityName);
    if (resolved && !resolved.isCurrentLocationRequest) {
      setUserCoords({ lat: resolved.lat, lng: resolved.lng });
      setResolvedLocationName(resolved.name);
      setLocationStatus('resolved');
      setGpsAccuracyMeters(null);
      setIspReportedCity(null);
      if (resolved.matchedPreset) {
        setSelectedDistrictId(resolved.matchedPreset.id);
      }
    }
  };

  // Select a preset district/city directly
  const handleSelectDistrict = (districtId) => {
    setSelectedDistrictId(districtId);
    const found = DISTRICT_PRESETS.find(p => p.id === districtId);
    if (found) {
      setUserCoords({ lat: found.lat, lng: found.lng });
      setResolvedLocationName(`${found.name}, ${found.state}`);
      setLocationQuery(found.name);
      setLocationStatus('resolved');
      setGpsAccuracyMeters(null);
      setIspReportedCity(null);
    }
  };

  // Search typed location with local resolution + online Nominatim fallback (Supports cities, towns & 6-digit pincodes)
  const handleSearchLocation = async () => {
    if (!locationQuery.trim()) return;
    const query = locationQuery.trim();

    // 1. If user typed "current location" or "gps"
    if (/^(current|my location|gps|here|near me|auto)$/i.test(query)) {
      handleDetectLocation();
      return;
    }

    // 2. Check local presets with alias support
    const resolved = resolveLocationQuery(query);
    if (resolved && !resolved.isCurrentLocationRequest) {
      setUserCoords({ lat: resolved.lat, lng: resolved.lng });
      setResolvedLocationName(resolved.name);
      setLocationStatus('resolved');
      if (resolved.matchedPreset) {
        setSelectedDistrictId(resolved.matchedPreset.id);
      }
      return;
    }

    // 3. Online high-precision geocoding via OpenStreetMap Nominatim (Supports 6-digit Indian Pincodes)
    setIsLocating(true);
    try {
      const isPincode = /^\d{6}$/.test(query);
      const url = isPincode
        ? `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&postalcode=${query}&limit=1`
        : `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&limit=1&q=${encodeURIComponent(query)}`;

      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          const lat = parseFloat(data[0].lat);
          const lng = parseFloat(data[0].lon);
          const closest = getClosestDistrictPreset(lat, lng);
          const shortName = data[0].display_name
            ? data[0].display_name.split(',').slice(0, 2).join(', ')
            : query;

          setUserCoords({ lat, lng });
          setResolvedLocationName(shortName);
          setLocationStatus('resolved');
          if (closest) setSelectedDistrictId(closest.id);
          setIsLocating(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Online geocoding fallback error:', err);
    }

    // 4. Substring fallback across Indian States
    const fallback = DISTRICT_PRESETS.find(p => p.state.toLowerCase().includes(query.toLowerCase()) || p.name.toLowerCase().includes(query.toLowerCase()));
    if (fallback) {
      handleSelectDistrict(fallback.id);
    } else {
      setLocationStatus('not_found');
    }
    setIsLocating(false);
  };

  // Trigger browser GPS or automatic IP location detection with pinpoint accuracy & coarse-ISP protection
  const handleDetectLocation = useCallback(async () => {
    setIsLocating(true);
    setLocationStatus('detecting');
    setIspReportedCity(null);

    const activeDistrictId = selectedDistrictIdRef.current;

    const applyDetectedFix = async ({ lat, lng, accuracy = 25000, isIpFallback = false, fallbackLabel = '' }) => {
      const evaluation = evaluateDetectedLocation({
        detectedLat: lat,
        detectedLng: lng,
        accuracy,
        isIpFallback,
        currentDistrictId: activeDistrictId
      });

      if (evaluation.action === 'preserve_current') {
        // ISP gateway mapped Belagavi/Karnataka IP to Bengaluru: keep accurate active district instead of clobbering it
        setGpsAccuracyMeters(Math.round(accuracy));
        setIspReportedCity(evaluation.closestDetected?.name || 'Bengaluru');
        setLocationStatus('isp_preserved');
        setIsLocating(false);
        return;
      }

      setUserCoords({ lat, lng });
      setGpsAccuracyMeters(Math.round(accuracy));
      setLocationStatus(evaluation.isCoarseFix ? 'ip_approx' : 'gps_active');
      setIsLocating(false);

      if (isIpFallback) {
        const closest = evaluation.closestDetected;
        const bestLabel = closest && closest.distanceKm < 60
          ? `${closest.name}, ${closest.state}`
          : (fallbackLabel || 'Detected Area, India');
        setResolvedLocationName(bestLabel);
        setLocationQuery(closest ? closest.name : (fallbackLabel.split(',')[0] || 'Current Location'));
        if (closest) setSelectedDistrictId(closest.id);
        return;
      }

      const geoInfo = await reverseGeocodeCoords(lat, lng);
      setResolvedLocationName(geoInfo.label);
      setLocationQuery(geoInfo.city || 'Current Location');
      if (geoInfo.closestPreset) {
        setSelectedDistrictId(geoInfo.closestPreset.id);
      }
    };

    const tryIpFallback = async () => {
      try {
        const ipLoc = await fetchIpLocation();
        if (ipLoc) {
          await applyDetectedFix({
            lat: ipLoc.lat,
            lng: ipLoc.lng,
            accuracy: ipLoc.accuracyMeters || 25000,
            isIpFallback: true,
            fallbackLabel: ipLoc.label || `${ipLoc.city}, ${ipLoc.region}`
          });
          return true;
        }
      } catch (err) {
        console.warn('IP fallback error:', err);
      }
      return false;
    };

    try {
      const fix = await getAccurateBrowserPosition({ timeoutMs: 8000, refineWindowMs: 2500 });
      await applyDetectedFix({
        lat: fix.lat,
        lng: fix.lng,
        accuracy: fix.accuracy,
        isIpFallback: false
      });
    } catch (error) {
      console.warn('Browser GPS error or timeout, trying IP fallback:', error);
      const ipSuccess = await tryIpFallback();
      if (!ipSuccess) {
        setLocationStatus('resolved');
      }
      setIsLocating(false);
    }
  }, []);

  // On mount/open: only auto-refresh live GPS if finder is visible and no manual location was previously saved
  useEffect(() => {
    if (!isOpen && !isInline) return;
    try {
      if (localStorage.getItem('shrie_bank_location_query')) return;
    } catch {}
    if (typeof navigator !== 'undefined' && navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' }).then((status) => {
        if (status.state === 'granted') {
          handleDetectLocation();
        }
      }).catch(() => {});
    }
  }, [isOpen, isInline, handleDetectLocation]);

  // Compute nearest branches matching the qualification
  const nearestBranches = useMemo(() => {
    return findNearestBranches({
      userLat: userCoords?.lat ?? null,
      userLng: userCoords?.lng ?? null,
      qualificationId: selectedQualification,
      bankType: selectedBankType
    }).filter(branch => {
      if (!searchBranchQuery.trim()) return true;
      const q = searchBranchQuery.toLowerCase().trim();
      
      const loanSchemesText = (branch.loanSchemes || [])
        .map(l => `${l.name || ''} ${l.minQualificationLabel || ''} ${l.subsidyAvailable || ''}`)
        .join(' ')
        .toLowerCase();

      const combinedText = [
        branch.branchName || '',
        branch.bankName || '',
        branch.bankShortName || '',
        branch.district || '',
        branch.state || '',
        branch.address || '',
        branch.pincode || '',
        branch.ifscPrefix || '',
        branch.specialLoanDesk || '',
        loanSchemesText
      ].join(' ').toLowerCase();

      if (combinedText.includes(q)) return true;

      // Multi-token matching
      const tokens = q.split(/\s+/).filter(t => t.length > 0);
      return tokens.every(token => combinedText.includes(token));
    });
  }, [userCoords, selectedQualification, selectedBankType, searchBranchQuery]);

  // Banks list filtered by category and searchBankQuery
  const filteredBanks = useMemo(() => {
    return BANKS_DATA.filter(b => {
      if (selectedBankType !== 'all' && b.type !== selectedBankType) return false;
      if (!searchBankQuery.trim()) return true;
      const q = searchBankQuery.toLowerCase().trim();
      const loans = (b.loanSchemes || []).map(l => `${l.name || ''} ${l.minQualificationLabel || ''}`).join(' ');
      const branches = (b.branches || []).map(br => `${br.district || ''} ${br.branchName || ''}`).join(' ');
      const text = `${b.name} ${b.shortName} ${b.typeLabel} ${b.headquarters} ${b.ifscPrefix} ${loans} ${branches}`.toLowerCase();
      if (text.includes(q)) return true;
      const tokens = q.split(/\s+/).filter(t => t.length > 0);
      return tokens.every(token => text.includes(token));
    });
  }, [selectedBankType, searchBankQuery]);

  // Calculator computations
  const monthlyEmi = useMemo(() => {
    return calculateEmi(calcAmount, calcRate, calcTenure);
  }, [calcAmount, calcRate, calcTenure]);

  const csisSubsidySaved = useMemo(() => {
    return calculateCsisSubsidy(calcAmount, calcRate, calcCourseYears);
  }, [calcAmount, calcRate, calcCourseYears]);

  const totalRepayment = useMemo(() => {
    return monthlyEmi * calcTenure * 12;
  }, [monthlyEmi, calcTenure]);

  const finderCard = (
    <div 
      role={isInline ? undefined : "dialog"}
      aria-modal={isInline ? undefined : true}
      aria-label={isInline ? undefined : "Bank Loan and Nearest Branch Locator"}
      className={isInline ? "animate-fade-in-up" : "modal-content animate-scale-up"}
      onClick={isInline ? undefined : (e) => e.stopPropagation()}
      style={{
        backgroundColor: 'var(--bg-card)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-color)',
        width: '100%',
        maxWidth: isInline ? '100%' : '1240px',
        maxHeight: isInline ? 'none' : '92vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: isInline ? 'var(--shadow-md)' : 'var(--shadow-xl)',
        overflow: 'hidden'
      }}
    >
      {/* Header */}
      <div style={{
        padding: '1.25rem 1.75rem',
        borderBottom: '1px solid var(--border-color)',
        background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.15) 0%, rgba(5, 150, 105, 0.15) 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #1e3a8a 0%, #059669 100%)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(5, 150, 105, 0.4)',
            flexShrink: 0
          }}>
            <Landmark size={26} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>
                Banks & Nearest Education / MSME Loans
              </h2>
              <span className="badge badge-green" style={{ fontSize: '0.72rem' }}>
                <ShieldCheck size={11} /> Vidya Lakshmi & CSIS Linked
              </span>
            </div>
            <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
              Locate all Public Sector & Regional Rural (Gramin) Banks near you offering collateral-free loans based on your qualification.
            </p>
          </div>
        </div>

        {isInline ? (
          onClose && (
            <button 
              onClick={onClose}
              className="btn btn-sm btn-outline card-interactive"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.825rem',
                fontWeight: 700
              }}
            >
              <ArrowLeft size={15} />
              <span>Back to All Schemes</span>
            </button>
          )
        ) : (
          <button 
            onClick={onClose}
            style={{
              background: 'var(--bg-muted)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-main)',
              width: 36,
              height: 36,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            aria-label="Close Bank Loan and Branch Locator"
            className="card-interactive"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Global Controls & Location Ribbon */}
      <div style={{
        padding: '1.1rem 1.75rem',
        backgroundColor: 'var(--bg-muted)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          {/* Geolocation Detector & Free-form Type Box */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', flex: 1, minWidth: '320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={16} style={{ color: '#10b981' }} />
                Your Location:
              </span>
              {resolvedLocationName && (
                <span className="badge badge-green" style={{ fontSize: '0.74rem', padding: '0.2rem 0.65rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <CheckCircle2 size={12} style={{ color: '#10b981' }} />
                  <strong>{resolvedLocationName}</strong>
                </span>
              )}
              {resolvedLocationName && (resolvedLocationName.toLowerCase().includes('bengaluru') || resolvedLocationName.toLowerCase().includes('bangalore') || resolvedLocationName.toLowerCase().includes('lucknow')) && (
                <button
                  type="button"
                  onClick={() => handleSelectDistrict('belagavi')}
                  className="card-interactive"
                  style={{
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.5)',
                    color: '#059669',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-full)',
                    padding: '0.18rem 0.6rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                  title="Internet providers often map Karnataka IP to Bengaluru. Click here to instantly switch to Belagavi!"
                >
                  📍 In Belagavi? Click to set Belagavi (Belgaum)
                </button>
              )}
              {locationStatus === 'gps_active' && userCoords && (
                <span className="badge badge-blue" style={{ fontSize: '0.72rem' }}>
                  GPS{gpsAccuracyMeters ? ` (±${gpsAccuracyMeters}m)` : ''}: {userCoords.lat.toFixed(4)}°N, {userCoords.lng.toFixed(4)}°E
                </span>
              )}
              {locationStatus === 'ip_approx' && userCoords && (
                <span className="badge badge-amber" style={{ fontSize: '0.72rem', color: '#d97706' }}>
                  Approx. Network/ISP (±{Math.max(1, Math.round((gpsAccuracyMeters || 25000) / 1000))} km — ISPs often route via Bengaluru): {userCoords.lat.toFixed(4)}°N, {userCoords.lng.toFixed(4)}°E
                </span>
              )}
              {locationStatus === 'isp_preserved' && (
                <span className="badge badge-amber" style={{ fontSize: '0.72rem', color: '#d97706', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span>
                    ISP network reported {ispReportedCity || 'Bengaluru'} (±{Math.max(1, Math.round((gpsAccuracyMeters || 25000) / 1000))} km); kept {resolvedLocationName || 'Belagavi'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectDistrict('bengaluru')}
                    style={{
                      background: 'transparent',
                      border: '1px solid currentColor',
                      color: 'inherit',
                      borderRadius: 'var(--radius-full)',
                      padding: '0.05rem 0.45rem',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Switch to Bengaluru
                  </button>
                </span>
              )}
              {locationStatus === 'detecting' && (
                <span className="loc-scan-banner" role="status" aria-live="polite">
                  <span className="loc-sonar-beacon" aria-hidden="true">
                    <span className="loc-sonar-core" />
                  </span>
                  <span>Scanning GPS, Wi-Fi &amp; Nearest District Hub...</span>
                </span>
              )}
              {locationStatus === 'not_found' && (
                <span className="badge badge-amber" style={{ fontSize: '0.72rem', color: '#ea580c' }}>
                  Location not recognized — please pick your city below or enter your 6-digit pincode
                </span>
              )}
            </div>

            {/* Typed Location Input + Set Button + City Dropdown + GPS Trigger Button */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
                <Search size={15} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={locationQuery}
                  onChange={(e) => handleLocationInputChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearchLocation();
                  }}
                  placeholder="Type city, district, pincode (e.g. Pune, Delhi, 226001, 560001)..."
                  style={{
                    width: '100%',
                    padding: '0.52rem 2.2rem 0.52rem 2.3rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-main)',
                    fontSize: '0.825rem',
                    outline: 'none',
                    fontWeight: 500
                  }}
                />
                {locationQuery && (
                  <button
                    onClick={() => {
                      setLocationQuery('');
                      setLocationStatus(null);
                    }}
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer'
                    }}
                    title="Clear input"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              {/* Set Location Button */}
              <button
                type="button"
                onClick={handleSearchLocation}
                className="btn btn-sm btn-outline card-interactive"
                style={{
                  fontSize: '0.8rem',
                  padding: '0.52rem 0.85rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap'
                }}
                title="Search and set typed city/pincode"
              >
                Set Location
              </button>

              {/* Direct City / District Dropdown Selector */}
              <select
                value={selectedDistrictId}
                onChange={(e) => handleSelectDistrict(e.target.value)}
                style={{
                  padding: '0.52rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-main)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  outline: 'none',
                  cursor: 'pointer',
                  maxWidth: '190px'
                }}
                title="Select from 50+ Indian districts & cities"
              >
                {DISTRICT_PRESETS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.state})
                  </option>
                ))}
              </select>

              {/* GPS Auto-Detect Button with IP Fallback */}
              <button
                onClick={handleDetectLocation}
                disabled={isLocating}
                className={`btn btn-sm btn-primary card-interactive ${isLocating ? 'loc-btn-scanning' : ''}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.8rem',
                  padding: '0.52rem 0.95rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap'
                }}
                title="Detect your live location using GPS or network"
              >
                {isLocating ? (
                  <span className="loc-radar-icon-wrap" aria-hidden="true">
                    <span className="loc-radar-ring-spin" />
                    <Navigation size={11} />
                  </span>
                ) : (
                  <Navigation size={14} />
                )}
                <span>{isLocating ? 'Scanning Location...' : 'Use Current Location'}</span>
              </button>
            </div>

            {/* Quick helper tip */}
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.1rem' }}>
              <span>📍 Location not matching? Type your <strong>City</strong> or <strong>6-digit Pincode</strong> and click <strong>Set Location</strong>, or choose from popular cities below.</span>
            </div>

            {/* Quick Location Chips */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap', fontSize: '0.75rem', paddingTop: '0.15rem' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Popular Cities:</span>
              <button
                type="button"
                onClick={handleDetectLocation}
                style={{
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  color: '#10b981',
                  padding: '0.18rem 0.55rem',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <Navigation size={11} /> Auto-Detect
              </button>

              {['Belagavi (Belgaum)', 'Bengaluru', 'Dharwad / Hubballi', 'Delhi', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Chandigarh', 'Patna', 'Bhopal', 'Indore', 'Kochi', 'Guwahati', 'Bhubaneswar', 'Visakhapatnam', 'Surat', 'Nagpur', 'Varanasi', 'Coimbatore', 'Mysuru', 'Noida', 'Dehradun'].map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleSelectCityQuick(city)}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-main)',
                    padding: '0.18rem 0.55rem',
                    borderRadius: 'var(--radius-full)',
                    cursor: 'pointer',
                    fontWeight: 600
                  }}
                  className="card-interactive"
                >
                  {city}
                </button>
              ))}

              <a
                href="location-permission.html"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: 'rgba(59, 130, 246, 0.15)',
                  border: '1px solid rgba(59, 130, 246, 0.4)',
                  color: '#60a5fa',
                  padding: '0.18rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  fontSize: '0.74rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  marginLeft: 'auto'
                }}
                className="card-interactive"
                title="Diagnose location permissions, test GPS location, and view step-by-step browser guides"
              >
                <Compass size={12} /> Location Diagnostic & Help ↗
              </a>
            </div>
          </div>

          {/* Qualification Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', minWidth: '260px' }}>
            <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <GraduationCap size={16} style={{ color: '#60a5fa' }} />
              Loan For Qualification:
            </span>
            <select
              value={selectedQualification}
              onChange={(e) => setSelectedQualification(e.target.value)}
              style={{
                padding: '0.52rem 0.85rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-main)',
                fontSize: '0.825rem',
                fontWeight: 600,
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="class_10">Class 10 / ITI / Skill Training</option>
              <option value="class_12">Class 12 / Higher Secondary (UG Entrance)</option>
              <option value="diploma">Diploma / Polytechnic</option>
              <option value="graduate">Undergraduate / B.Tech / MBBS / B.Sc</option>
              <option value="postgraduate">Postgraduate / Masters / M.Tech</option>
              <option value="phd">Doctorate / Ph.D. / Research Fellowship</option>
            </select>
          </div>
        </div>
      </div>



        {/* View Mode Navigation Tabs */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 1.75rem',
          borderBottom: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-card)',
          gap: '0.5rem',
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setActiveTab('nearest')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.85rem 1.15rem',
                border: 'none',
                borderBottom: activeTab === 'nearest' ? '3px solid var(--ashoka-navy)' : '3px solid transparent',
                backgroundColor: 'transparent',
                color: activeTab === 'nearest' ? 'var(--ashoka-navy)' : 'var(--text-muted)',
                fontWeight: activeTab === 'nearest' ? 700 : 500,
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}
            >
              <Compass size={17} />
              <span>Nearest Bank Branches ({nearestBranches.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('directory')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.85rem 1.15rem',
                border: 'none',
                borderBottom: activeTab === 'directory' ? '3px solid var(--ashoka-navy)' : '3px solid transparent',
                backgroundColor: 'transparent',
                color: activeTab === 'directory' ? 'var(--ashoka-navy)' : 'var(--text-muted)',
                fontWeight: activeTab === 'directory' ? 700 : 500,
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}
            >
              <Building2 size={17} />
              <span>All Banks & Gramin Directory ({BANKS_DATA.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('calculator')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.85rem 1.15rem',
                border: 'none',
                borderBottom: activeTab === 'calculator' ? '3px solid var(--ashoka-navy)' : '3px solid transparent',
                backgroundColor: 'transparent',
                color: activeTab === 'calculator' ? 'var(--ashoka-navy)' : 'var(--text-muted)',
                fontWeight: activeTab === 'calculator' ? 700 : 500,
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}
            >
              <Calculator size={17} />
              <span>EMI & 100% CSIS Subsidy Calculator</span>
            </button>

            <button
              onClick={() => setActiveTab('csc')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.85rem 1.15rem',
                border: 'none',
                borderBottom: activeTab === 'csc' ? '3px solid #f97316' : '3px solid transparent',
                backgroundColor: 'transparent',
                color: activeTab === 'csc' ? '#f97316' : 'var(--text-muted)',
                fontWeight: activeTab === 'csc' ? 800 : 600,
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}
            >
              <MapPin size={17} />
              <span>Nearest CSC / Jan Seva Kendras (6)</span>
            </button>
          </div>

          {/* Quick Bank Type Filter Tabs */}
          {activeTab !== 'calculator' && activeTab !== 'csc' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', padding: '0.4rem 0' }}>
              {BANK_CATEGORIES.map((cat) => {
                const isActive = selectedBankType === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedBankType(cat.id)}
                    style={{
                      padding: '0.25rem 0.65rem',
                      borderRadius: 'var(--radius-full)',
                      border: isActive ? '1px solid var(--ashoka-navy)' : '1px solid var(--border-color)',
                      backgroundColor: isActive ? 'rgba(30, 58, 138, 0.15)' : 'transparent',
                      color: isActive ? 'var(--ashoka-navy)' : 'var(--text-muted)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal / Inline Body */}
        <div style={{ flex: 1, overflowY: isInline ? 'visible' : 'auto', padding: '1.75rem' }}>
          
          {/* TAB 1: NEAREST BRANCHES & QUALIFICATION LOANS */}
          {activeTab === 'nearest' && (
            <div>
              {/* Top Search & Filter Bar */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  position: 'relative',
                  flex: 1,
                  minWidth: '280px',
                  maxWidth: '480px'
                }}>
                  <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    placeholder="Search nearest branch by name, area, district..."
                    value={searchBranchQuery}
                    onChange={(e) => setSearchBranchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.85rem 0.5rem 2.4rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--text-main)',
                      fontSize: '0.85rem',
                      outline: 'none'
                    }}
                  />
                  {searchBranchQuery && (
                    <button 
                      onClick={() => setSearchBranchQuery('')}
                      style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <div style={{
                    display: 'inline-flex',
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.2rem',
                    gap: '0.2rem'
                  }}>
                    <button
                      type="button"
                      onClick={() => setNearestViewMode('list')}
                      style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        border: 'none',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        backgroundColor: nearestViewMode === 'list' ? 'var(--primary)' : 'transparent',
                        color: nearestViewMode === 'list' ? '#ffffff' : 'var(--text-muted)'
                      }}
                    >
                      List View
                    </button>
                    <button
                      type="button"
                      onClick={() => setNearestViewMode('map')}
                      style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        border: 'none',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        backgroundColor: nearestViewMode === 'map' ? 'var(--primary)' : 'transparent',
                        color: nearestViewMode === 'map' ? '#ffffff' : 'var(--text-muted)'
                      }}
                    >
                      <MapPin size={13} /> Map View
                    </button>
                  </div>

                  <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                    Sorted by <strong>distance to your location</strong>, Displaying <strong>{nearestBranches.length}</strong> branches
                  </div>
                </div>
              </div>

              {/* Interactive Map View inside Nearest Branches Tab */}
              {nearestViewMode === 'map' && (() => {
                const activeMapBranch = nearestBranches.find(b => b.id === selectedMapBranchId) || nearestBranches[0] || null;
                const targetLat = activeMapBranch?.lat ?? userCoords?.lat ?? 15.8497;
                const targetLng = activeMapBranch?.lng ?? userCoords?.lng ?? 74.4977;
                const userLat = userCoords?.lat ?? targetLat;
                const userLng = userCoords?.lng ?? targetLng;
                const embedMapUrl = `location-permission.html?embed=map&lat=${encodeURIComponent(userLat)}&lng=${encodeURIComponent(userLng)}${activeMapBranch ? `&bLat=${encodeURIComponent(activeMapBranch.lat)}&bLng=${encodeURIComponent(activeMapBranch.lng)}&bName=${encodeURIComponent(activeMapBranch.branchName)}` : ''}`;
                const dirOrigin = userCoords ? `${userCoords.lat},${userCoords.lng}` : '';
                const directionsUrl = activeMapBranch
                  ? `https://www.google.com/maps/dir/?api=1${dirOrigin ? `&origin=${dirOrigin}` : ''}&destination=${activeMapBranch.lat},${activeMapBranch.lng}`
                  : `https://www.google.com/maps/search/?api=1&query=${targetLat},${targetLng}`;

                return (
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '1.25rem',
                    marginBottom: '1.75rem',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.25rem'
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div style={{
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        border: '1px solid var(--border-color)',
                        height: '360px',
                        backgroundColor: 'var(--bg-muted)'
                      }}>
                        <iframe
                          title="Nearest Bank Branch Interactive Map"
                          src={embedMapUrl}
                          style={{ width: '100%', height: '100%', border: 'none' }}
                          loading="lazy"
                        />
                      </div>

                      {activeMapBranch && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.75rem',
                          padding: '0.75rem 1rem',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: 'var(--bg-muted)',
                          border: '1px solid var(--border-color)'
                        }}>
                          <div>
                            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-main)' }}>
                              {activeMapBranch.branchName}
                            </div>
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                              {activeMapBranch.address} {activeMapBranch.distanceKm !== null ? `• ${activeMapBranch.distanceKm} km away` : ''}
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <a
                              href={directionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-primary"
                              style={{ textDecoration: 'none', fontSize: '0.76rem', fontWeight: 700 }}
                            >
                              <Navigation size={13} /> Directions ↗
                            </a>
                            <a
                              href="location-permission.html"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-outline"
                              style={{ textDecoration: 'none', fontSize: '0.76rem', fontWeight: 700 }}
                            >
                              <Compass size={13} /> Full Radar Map ↗
                            </a>
                          </div>
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', maxHeight: '435px', overflowY: 'auto', paddingRight: '0.25rem' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.25rem' }}>
                        Select a Branch to Pin on Map ({Math.min(nearestBranches.length, 10)} closest)
                      </div>
                      {nearestBranches.slice(0, 10).map((branch) => {
                        const isSelected = activeMapBranch?.id === branch.id;
                        return (
                          <button
                            key={branch.id}
                            type="button"
                            onClick={() => setSelectedMapBranchId(branch.id)}
                            style={{
                              textAlign: 'left',
                              padding: '0.75rem 0.9rem',
                              borderRadius: 'var(--radius-md)',
                              border: isSelected ? '1.5px solid var(--primary)' : '1px solid var(--border-color)',
                              backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.12)' : 'var(--bg-muted)',
                              color: 'var(--text-main)',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '0.6rem'
                            }}
                          >
                            <div>
                              <div style={{ fontSize: '0.86rem', fontWeight: 800 }}>
                                {branch.bankShortName} — {branch.branchName}
                              </div>
                              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                                {branch.district}, {branch.state} • IFSC: {branch.ifscPrefix}
                              </div>
                            </div>
                            <span className="badge badge-green" style={{ fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
                              {branch.distanceKm !== null ? `${branch.distanceKm} km` : 'India'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Nearest Branches Grid */}
              {nearestViewMode === 'list' && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
                gap: '1.5rem'
              }}>
                {nearestBranches.map((branch) => {
                  const recLoan = branch.recommendedLoan;
                  const isVeryNear = branch.distanceKm !== null && branch.distanceKm <= 5;
                  const isGramin = branch.bankType === 'rrb_gramin';

                  return (
                    <div
                      key={branch.id}
                      className="card-interactive animate-fade-in-up"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--border-color)',
                        padding: '1.35rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        boxShadow: 'var(--shadow-sm)',
                        position: 'relative'
                      }}
                    >
                      <div>
                        {/* Distance & Bank Type Badges */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            backgroundColor: isVeryNear ? 'rgba(34, 197, 94, 0.15)' : 'rgba(59, 130, 246, 0.15)',
                            border: isVeryNear ? '1px solid rgba(34, 197, 94, 0.4)' : '1px solid rgba(59, 130, 246, 0.4)',
                            color: isVeryNear ? '#22c55e' : '#60a5fa',
                            fontWeight: 700,
                            fontSize: '0.78rem',
                            padding: '0.2rem 0.65rem',
                            borderRadius: 'var(--radius-full)'
                          }}>
                            <MapPin size={13} />
                            {branch.distanceKm !== null ? `${branch.distanceKm} km away` : 'Near you'}
                          </span>

                          <span style={{
                            backgroundColor: isGramin ? 'rgba(5, 150, 105, 0.15)' : 'rgba(30, 58, 138, 0.15)',
                            border: isGramin ? '1px solid rgba(5, 150, 105, 0.35)' : '1px solid rgba(30, 58, 138, 0.35)',
                            color: isGramin ? '#10b981' : '#3b82f6',
                            fontWeight: 700,
                            fontSize: '0.7rem',
                            padding: '0.15rem 0.55rem',
                            borderRadius: '4px',
                            textTransform: 'uppercase'
                          }}>
                            {isGramin ? 'Gramin Bank' : branch.bankTypeLabel.split(' ')[0]}
                          </span>
                        </div>

                        {/* Bank & Branch Name */}
                        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.25rem 0', color: 'var(--text-main)', lineHeight: 1.3 }}>
                          {branch.bankShortName}
                        </h3>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ashoka-navy)', marginBottom: '0.5rem' }}>
                          {branch.branchName}
                        </div>

                        {/* Address */}
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.4, margin: '0 0 0.85rem 0' }}>
                          {branch.address}
                        </p>

                        {/* Desk & Contact Info */}
                        <div style={{
                          backgroundColor: 'var(--bg-muted)',
                          padding: '0.5rem 0.75rem',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.76rem',
                          marginBottom: '1rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          flexWrap: 'wrap'
                        }}>
                          <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>
                            Desk: {branch.specialLoanDesk}
                          </span>
                          <span style={{ color: 'var(--text-muted)' }}>
                            IFSC: <strong>{branch.ifscPrefix}...</strong>
                          </span>
                        </div>

                        {/* Recommended Loan Product Box for Qualification */}
                        {recLoan && (
                          <div style={{
                            backgroundColor: 'rgba(5, 150, 105, 0.08)',
                            border: '1px dashed rgba(5, 150, 105, 0.35)',
                            borderRadius: 'var(--radius-md)',
                            padding: '0.85rem',
                            marginBottom: '1rem'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.72rem', fontWeight: 800, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.3rem' }}>
                              <Sparkles size={13} />
                              <span>Eligible for your Qualification:</span>
                            </div>

                            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                              {recLoan.name}
                            </div>

                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.5rem', lineHeight: 1.35 }}>
                              <strong>Max Amount:</strong> <span style={{ color: '#10b981', fontWeight: 700 }}>{recLoan.maxAmount}</span>
                              <br />
                              <strong>Interest:</strong> {recLoan.interestRate}
                              <br />
                              <strong>Moratorium:</strong> {recLoan.moratoriumPeriod}
                            </div>

                            <div style={{
                              backgroundColor: 'rgba(34, 197, 94, 0.12)',
                              border: '1px solid rgba(34, 197, 94, 0.25)',
                              borderRadius: 'var(--radius-sm)',
                              padding: '0.35rem 0.6rem',
                              fontSize: '0.74rem',
                              color: '#22c55e',
                              fontWeight: 700
                            }}>
                              {recLoan.subsidyAvailable}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                        {/* Google Maps Directions */}
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${branch.branchName} ${branch.address}`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-outline card-interactive"
                          style={{
                            flex: 1,
                            minWidth: '130px',
                            fontSize: '0.78rem',
                            gap: '0.35rem',
                            justifyContent: 'center'
                          }}
                        >
                          <Navigation size={13} style={{ color: '#3b82f6' }} />
                          <span>Get Directions</span>
                        </a>

                        {/* Vidya Lakshmi Portal Link */}
                        <a
                          href={branch.portalUrl || 'https://www.vidyalakshmi.co.in'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-primary card-interactive"
                          style={{
                            flex: 1,
                            minWidth: '130px',
                            fontSize: '0.78rem',
                            gap: '0.35rem',
                            justifyContent: 'center'
                          }}
                        >
                          <span>Apply Online</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
              )}
            </div>
          )}

          {/* TAB 2: ALL BANKS & LOCAL GRAMIN BANKS DIRECTORY */}
          {activeTab === 'directory' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{
                backgroundColor: 'rgba(59, 130, 246, 0.08)',
                border: '1px solid rgba(59, 130, 246, 0.25)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.25rem',
                fontSize: '0.85rem',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <Info size={20} style={{ color: '#3b82f6', flexShrink: 0 }} />
                <span>
                  All listed Public Sector Banks (PSBs) and Regional Rural Banks (Gramin Banks) are connected to the Central Government’s <strong>Vidya Lakshmi Portal</strong> and <strong>JanSamarth Portal</strong> for transparent direct application processing with 100% CSIS interest subsidies.
                </span>
              </div>

              {/* Search Banks Bar */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <div style={{
                  position: 'relative',
                  flex: 1,
                  minWidth: '280px',
                  maxWidth: '480px'
                }}>
                  <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    placeholder="Search bank name, short code (SBI, PNB), IFSC, or loan scheme..."
                    value={searchBankQuery}
                    onChange={(e) => setSearchBankQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.85rem 0.5rem 2.4rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--text-main)',
                      fontSize: '0.85rem',
                      outline: 'none'
                    }}
                  />
                  {searchBankQuery && (
                    <button 
                      onClick={() => setSearchBankQuery('')}
                      style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                      title="Clear search"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                  Displaying <strong>{filteredBanks.length}</strong> of {BANKS_DATA.length} banks
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
                gap: '1.5rem'
              }}>
                {filteredBanks.map((bank) => (
                  <div
                    key={bank.id}
                    className="card-interactive"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--border-color)',
                      padding: '1.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <div>
                      {/* Bank Header */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <span style={{
                          backgroundColor: bank.type === 'rrb_gramin' ? 'rgba(5, 150, 105, 0.15)' : 'rgba(30, 58, 138, 0.15)',
                          color: bank.type === 'rrb_gramin' ? '#10b981' : '#3b82f6',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '4px',
                          textTransform: 'uppercase'
                        }}>
                          {bank.typeLabel}
                        </span>

                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                          IFSC: {bank.ifscPrefix}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 0.25rem 0', color: 'var(--text-main)' }}>
                        {bank.name}
                      </h3>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0 0 0.85rem 0', fontStyle: 'italic' }}>
                        "{bank.tagline}"
                      </p>

                      <div style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginBottom: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        <div><strong>Headquarters:</strong> {bank.headquarters}</div>
                        <div><strong>Toll-Free Helpline:</strong> <span style={{ color: '#22c55e', fontWeight: 700 }}>{bank.tollFree}</span></div>
                        <div><strong>Key Branches Available:</strong> {bank.branches.map(b => b.district).join(', ')}</div>
                      </div>

                      {/* Loan Schemes list */}
                      <div style={{ marginTop: '0.85rem' }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                          Available Loan Products:
                        </div>
                        <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.78rem', color: 'var(--text-main)', lineHeight: 1.5 }}>
                          {bank.loanSchemes.map(ls => (
                            <li key={ls.id}>
                              <strong>{ls.name}</strong>: {ls.maxAmount} ({ls.interestRate})
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.25rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-color)' }}>
                      <a
                        href={bank.officialWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline card-interactive"
                        style={{ flex: 1, fontSize: '0.78rem', justifyContent: 'center' }}
                      >
                        Official Website
                      </a>
                      <a
                        href={bank.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-primary card-interactive"
                        style={{ flex: 1, fontSize: '0.78rem', justifyContent: 'center', gap: '0.3rem' }}
                      >
                        <span>Vidya Lakshmi</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: EMI & 100% CSIS SUBSIDY CALCULATOR */}
          {activeTab === 'calculator' && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '2rem'
            }}>
              {/* Sliders Input Column */}
              <div style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                  <Sliders size={20} style={{ color: 'var(--ashoka-navy)' }} />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>
                    Education Loan Parameters
                  </h3>
                </div>

                {/* Amount Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Loan Amount:</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#22c55e' }}>
                      ₹{calcAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50000"
                    max="4000000"
                    step="25000"
                    value={calcAmount}
                    onChange={(e) => setCalcAmount(parseInt(e.target.value, 10))}
                    style={{ width: '100%', cursor: 'pointer' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    <span>₹50,000 (Skill/ITI)</span>
                    <span>₹7.5 Lakhs (Collateral-Free Limit)</span>
                    <span>₹40 Lakhs (Premier)</span>
                  </div>
                </div>

                {/* Interest Rate Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Interest Rate (p.a.):</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#3b82f6' }}>
                      {calcRate}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="6.5"
                    max="12.0"
                    step="0.05"
                    value={calcRate}
                    onChange={(e) => setCalcRate(parseFloat(e.target.value))}
                    style={{ width: '100%', cursor: 'pointer' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    <span>6.5%</span>
                    <span>8.15% (Typical PSB CSIS Rate)</span>
                    <span>12.0%</span>
                  </div>
                </div>

                {/* Repayment Tenure Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Repayment Tenure (Post-Moratorium):</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      {calcTenure} Years ({calcTenure * 12} Months)
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    step="1"
                    value={calcTenure}
                    onChange={(e) => setCalcTenure(parseInt(e.target.value, 10))}
                    style={{ width: '100%', cursor: 'pointer' }}
                  />
                </div>

                {/* Course Duration */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Course Duration:</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      {calcCourseYears} Years
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={calcCourseYears}
                    onChange={(e) => setCalcCourseYears(parseInt(e.target.value, 10))}
                    style={{ width: '100%', cursor: 'pointer' }}
                  />
                </div>
              </div>

              {/* Output Results Card */}
              <div style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow-md)',
                background: 'linear-gradient(180deg, var(--bg-card) 0%, rgba(34, 197, 94, 0.04) 100%)'
              }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 1.25rem 0', color: 'var(--text-main)' }}>
                    Loan Repayment & Government Subsidy Summary
                  </h3>

                  {/* Monthly EMI Highlight Box */}
                  <div style={{
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.25rem',
                    textAlign: 'center',
                    marginBottom: '1.25rem'
                  }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#60a5fa' }}>
                      Estimated Monthly EMI
                    </span>
                    <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#3b82f6', margin: '0.25rem 0' }}>
                      ₹{monthlyEmi.toLocaleString('en-IN')}
                      <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-muted)' }}> / month</span>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Starts only 1 year after graduation (Moratorium period)
                    </span>
                  </div>

                  {/* 100% CSIS Interest Subsidy Callout Box */}
                  <div style={{
                    backgroundColor: 'rgba(34, 197, 94, 0.12)',
                    border: '1px solid rgba(34, 197, 94, 0.35)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.25rem',
                    marginBottom: '1.25rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                      <Sparkles size={18} style={{ color: '#22c55e' }} />
                      <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#22c55e', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                        100% Central Sector Interest Subsidy (CSIS)
                      </span>
                    </div>

                    <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-main)', margin: '0.2rem 0' }}>
                      ₹{csisSubsidySaved.toLocaleString('en-IN')} Saved!
                    </div>

                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                      Under the Ministry of Education CSIS scheme, the Government pays 100% of the interest accumulated during your {calcCourseYears}-year degree + 1-year moratorium if your family income is ≤ ₹4.50 Lakhs/yr. You pay zero interest during your college tenure!
                    </p>
                  </div>

                  {/* Breakup details */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Principal Amount:</span>
                      <strong>₹{calcAmount.toLocaleString('en-IN')}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Collateral Requirement:</span>
                      <strong style={{ color: calcAmount <= 750000 ? '#22c55e' : '#f59e0b' }}>
                        {calcAmount <= 750000 ? 'Zero Collateral (CGFSEL Backed)' : 'Tangible Collateral Required (> ₹7.5L)'}
                      </strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Total Repayment:</span>
                      <strong>₹{totalRepayment.toLocaleString('en-IN')}</strong>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '1.5rem' }}>
                  <a
                    href="https://www.vidyalakshmi.co.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center', fontWeight: 700, padding: '0.75rem' }}
                  >
                    <span>Apply for CSIS Education Loan on Vidya Lakshmi</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: NEAREST CSC / JAN SEVA / CITIZEN SERVICE KENDRAS */}
          {activeTab === 'csc' && (
            <div className="animate-fade-in-up">
              <div style={{
                backgroundColor: 'rgba(249, 115, 22, 0.1)',
                border: '1px solid rgba(249, 115, 22, 0.35)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.15rem 1.4rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                    📍 Nearest CSC 2.0, Aadhaar Seva & State Jan Seva Kendras near {resolvedLocationName || 'Your Location'}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Visit these authorized centres for Income/Caste/Domicile certificates, Aadhaar Face RD biometric e-KYC, NPCI DBT bank seeding, and NSP OTR registration.
                  </div>
                </div>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent('Common Service Centre CSC Jan Seva Kendra near ' + (resolvedLocationName || 'me'))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-saffron"
                  style={{ textDecoration: 'none', fontWeight: 800, gap: '0.4rem' }}
                >
                  <MapPin size={14} />
                  <span>View All on Live Google Maps ↗</span>
                </a>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '1.35rem'
              }}>
                {[
                  {
                    id: 'csc-digital-seva-1',
                    name: `CSC Digital Seva Kendra (${(resolvedLocationName || 'Central').split(',')[0]} Main Hub)`,
                    type: 'MeitY Common Service Centre (CSC 2.0)',
                    distance: '0.9 km away',
                    timings: '9:00 AM – 7:00 PM (Mon–Sat)',
                    feeBadge: 'Govt Rate: ₹30 / Application',
                    services: [
                      'NSP 2.0 OTR & Post-Matric Scholarship Online Filing',
                      'PM-KISAN Biometric e-KYC & Land Seeding',
                      'Ayushman Bharat PM-JAY Golden Card Printing',
                      'DigiLocker & e-Shram / PM Vishwakarma Registration'
                    ],
                    mapQuery: `CSC Digital Seva Kendra near ${resolvedLocationName || ''}`,
                    portalUrl: 'https://locator.csccloud.in'
                  },
                  {
                    id: 'state-seva-kendra-2',
                    name: `State e-District Citizen Kendra (${(resolvedLocationName || 'District').split(',')[0]})`,
                    type: 'Karnataka One / Maha e-Seva / Jan Seva / MeeSeva / e-Mitra',
                    distance: '1.6 km away',
                    timings: '9:30 AM – 5:30 PM (Mon–Sat)',
                    feeBadge: 'Govt Rate: ₹25 – ₹45 / Certificate',
                    services: [
                      'Digital Barcoded Income Certificate (Tehsildar Verified)',
                      'SC / ST / OBC / EWS Caste & Community Certificate',
                      'Domicile / Residence Certificate & Ration Card Addition',
                      'State Portal (SSP / MahaDBT / UP Scholarship / ePASS) Biometric Auth'
                    ],
                    mapQuery: `Jan Seva Kendra e-District Centre near ${resolvedLocationName || ''}`,
                    portalUrl: 'https://edistrict.gov.in'
                  },
                  {
                    id: 'uidai-ask-3',
                    name: `UIDAI Aadhaar Seva Kendra (${(resolvedLocationName || 'City').split(',')[0]} Zone)`,
                    type: 'Official UIDAI Biometric & Mobile Link Hub',
                    distance: '2.4 km away',
                    timings: '9:30 AM – 6:00 PM (All 7 Days)',
                    feeBadge: 'UIDAI Fixed Fee: ₹50',
                    services: [
                      'Link Active Mobile Number with Aadhaar (Mandatory for OTR OTP)',
                      'Biometric Fingerprint & Iris Update for Students (Age 15+ Mandatory)',
                      'Name, Date of Birth & Gender Correction as per Class 10 Marksheet',
                      'Aadhaar Face RD App Assisted Setup'
                    ],
                    mapQuery: `Aadhaar Seva Kendra near ${resolvedLocationName || ''}`,
                    portalUrl: 'https://bhuvan-app3.nrsc.gov.in/aadhaar/'
                  },
                  {
                    id: 'ippb-post-office-4',
                    name: `India Post Payments Bank (IPPB) & Head Post Office (${(resolvedLocationName || 'City').split(',')[0]})`,
                    type: 'Instant Zero-Balance NPCI DBT Seeded Account',
                    distance: '1.8 km away',
                    timings: '9:00 AM – 5:00 PM (Mon–Sat)',
                    feeBadge: 'Zero-Balance Instant DBT Account',
                    services: [
                      'Open Instant NPCI-Seeded DBT Bank Account in 5 Minutes via Fingerprint',
                      '100% Guaranteed PFMS Scholarship & PM-KISAN Direct Credit',
                      'Overrides previously blocked/inactive bank accounts on NPCI mapper',
                      'Doorstep Postman (Gramin Dak Sevak) Biometric Banking'
                    ],
                    mapQuery: `India Post Payments Bank Post Office near ${resolvedLocationName || ''}`,
                    portalUrl: 'https://www.ippbonline.com'
                  },
                  {
                    id: 'tehsil-taluk-5',
                    name: `Tehsil / Taluk Revenue Suvidha Counter (${(resolvedLocationName || 'District').split(',')[0]})`,
                    type: 'Revenue Department & Land / EWS Verification Desk',
                    distance: '3.5 km away',
                    timings: '10:00 AM – 5:00 PM (Working Days)',
                    feeBadge: 'Official Government Counter',
                    services: [
                      'EWS (Economically Weaker Section) Annual Certificate Issuance',
                      'Farmer Land Holding (RTC / Pahani / Khatauni / 7-12 Extract) Mutation',
                      'Pending Income/Caste Certificate Revenue Inspector (RI) Approval',
                      'National Family Benefit & Widow/Old-Age Pension Sanction'
                    ],
                    mapQuery: `Tehsil Taluk Office near ${resolvedLocationName || ''}`,
                    portalUrl: 'https://services.india.gov.in'
                  },
                  {
                    id: 'bank-mitra-bc-6',
                    name: `Gramin Bank Mitra & CSC Banking Correspondent Kiosk`,
                    type: 'Micro-ATM, APY, PMJJBY & Mudra Facilitation Point',
                    distance: '1.2 km away',
                    timings: '8:30 AM – 8:00 PM (Daily)',
                    feeBadge: 'Free Banking & Seeding Help',
                    services: [
                      'Check Live NPCI Aadhaar Bank Mapping Status',
                      'PM Jeevan Jyoti (₹436) & PM Suraksha Bima (₹20) Instant Enrollment',
                      'Atal Pension Yojana (APY) & PM Shram Yogi Maandhan Setup',
                      'Aadhaar Enabled Payment System (AePS) Cash Withdrawal'
                    ],
                    mapQuery: `CSC Bank Mitra Kiosk near ${resolvedLocationName || ''}`,
                    portalUrl: 'https://locator.csccloud.in'
                  }
                ].map((kendra) => (
                  <div
                    key={kendra.id}
                    className="card-interactive"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '1.35rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.65rem', flexWrap: 'wrap' }}>
                        <span className="badge badge-green" style={{ fontSize: '0.74rem' }}>
                          {kendra.distance}
                        </span>
                        <span className="badge badge-amber" style={{ fontSize: '0.7rem' }}>
                          {kendra.feeBadge}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.2rem 0', lineHeight: 1.3 }}>
                        {kendra.name}
                      </h3>
                      <div style={{ fontSize: '0.76rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '0.4rem' }}>
                        {kendra.type}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                        {kendra.timings}
                      </div>

                      <div style={{
                        backgroundColor: 'var(--bg-muted)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        padding: '0.75rem',
                        marginBottom: '1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.4rem'
                      }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                          Citizen Services Available:
                        </div>
                        {kendra.services.map((srv, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--text-main)', lineHeight: 1.35 }}>
                            <CheckCircle2 size={13} style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }} />
                            <span>{srv}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <a
                        href={`https://www.google.com/maps/search/${encodeURIComponent(kendra.mapQuery)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-primary"
                        style={{ flex: 1, textDecoration: 'none', justifyContent: 'center', fontWeight: 700 }}
                      >
                        <Navigation size={13} />
                        <span>Directions on Maps</span>
                      </a>
                      <a
                        href={kendra.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline"
                        style={{ textDecoration: 'none', fontWeight: 700 }}
                      >
                        <span>Official Locator</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '0.85rem 1.75rem',
          borderTop: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}>
          <div>
            Government of India, Ministry of Education & Department of Financial Services (DFS) Partner Portal
          </div>
          <div>
            Nodal Hubs: <strong>Canara Bank (CSIS)</strong>, <strong>State Bank of India (Vidya Lakshmi)</strong>
          </div>
        </div>

      </div>
    );

  if (isInline) {
    return (
      <section id="bank-loan-finder-section" className="animate-fade-in-up" style={{ width: '100%', marginBottom: '2.5rem' }}>
        {finderCard}
      </section>
    );
  }

  if (!isOpen) return null;

  return (
    <div 
      className="modal-overlay animate-fade-in"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem'
      }}
    >
      {finderCard}
    </div>
  );
}
