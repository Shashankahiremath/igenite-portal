import React, { useState, useEffect } from 'react';
import { 
  ExternalLink, 
  BookOpen, 
  GraduationCap, 
  Sparkles, 
  ShieldCheck, 
  ArrowLeft,
  Maximize2,
  Download,
  X,
  CheckCircle
} from 'lucide-react';
import { RELIGIONS_FAITHS_DATA, NATIONAL_UNITY_STATEMENT } from '../../data/religionsData';
import religionsMasterPanoramaImg from '../../assets/religions-heritage-8-panels.jpg';

const PANORAMA_FAITHS_ORDER = [
  'hinduism',
  'islam',
  'christianity',
  'sikhism',
  'buddhism',
  'jainism',
  'zoroastrianism',
  'maratha'
];

// Exact pixel-measured interior bounds for each of the 8 panels (1344x756)
// so selection borders sit strictly inside each panel's vertical dividers.
const PANORAMA_HOTSPOTS = [
  { id: 'hinduism', left: '0.22%', width: '11.90%' },
  { id: 'islam', left: '12.57%', width: '12.05%' },
  { id: 'christianity', left: '25.15%', width: '11.98%' },
  { id: 'sikhism', left: '37.65%', width: '12.05%' },
  { id: 'buddhism', left: '50.22%', width: '12.05%' },
  { id: 'jainism', left: '62.80%', width: '11.98%' },
  { id: 'zoroastrianism', left: '75.30%', width: '12.05%' },
  { id: 'maratha', left: '87.80%', width: '11.98%' }
];

const FAITH_ARCHITECTURE_SNIPPETS = {
  hinduism: 'Vedic Mandir & Gopuram',
  islam: 'Grand Minarets & Domes',
  christianity: 'Gothic Spires & Cathedrals',
  sikhism: 'Golden Gurdwara Pavilions',
  buddhism: 'Stupa & Rock-Cut Chaitya',
  jainism: 'Carved Marble Mandapa',
  zoroastrianism: 'Sacred Fire Agiary',
  maratha: 'Sahyadri Mountain Forts'
};

/**
 * Renders a distinct, font-independent custom SVG emblem for each of the 8 faiths
 * so every card shares the same crisp geometric line/fill quality.
 */
function FaithSymbolGlyph({ faith, size = 24, color = 'currentColor' }) {
  if (!faith) return null;

  const svgProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: '1.75',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    style: { display: 'block', flexShrink: 0 }
  };

  switch (faith.id) {
    case 'hinduism':
      // Sacred Lotus (Padma) with glowing center
      return (
        <svg {...svgProps}>
          <path d="M12 3.5c2 2.8 2.6 5.5 2.2 8.2-.7.4-1.5.6-2.2.6s-1.5-.2-2.2-.6C9.4 9 10 6.3 12 3.5Z" fill={color} fillOpacity="0.22" />
          <path d="M9.6 11.4C7 9.6 5.5 7.4 5.2 5.2c2.4.7 4 2.3 4.8 4.6" />
          <path d="M14.4 11.4c2.6-1.8 4.1-4 4.4-6.2-2.4.7-4 2.3-4.8 4.6" />
          <path d="M8.5 13.8c-3-.3-5-1.5-6-3.3 2.5-.5 4.8.1 6.7 1.7" />
          <path d="M15.5 13.8c3-.3 5-1.5 6-3.3-2.5-.5-4.8.1-6.7 1.7" />
          <path d="M6.5 16.5c3.5 1.8 7.5 1.8 11 0" />
          <path d="M8.5 19.3h7" />
        </svg>
      );

    case 'islam':
      // Hilal Crescent Moon & 5-Pointed Star
      return (
        <svg {...svgProps}>
          <path
            d="M15.6 18.2A6.8 6.8 0 0 1 11 5.6a7.2 7.2 0 1 0 7.7 11.2 6.8 6.8 0 0 1-3.1 1.4Z"
            fill={color}
            fillOpacity="0.25"
          />
          <path
            d="M16.5 6.8l.7 1.6 1.7.2-1.3 1.1.4 1.7-1.5-.9-1.5.9.4-1.7-1.3-1.1 1.7-.2.7-1.6Z"
            fill={color}
            strokeWidth="1.2"
          />
        </svg>
      );

    case 'christianity':
      // Radiant Latin Cross with subtle corner rays
      return (
        <svg {...svgProps}>
          <path d="M10.3 3.2h3.4v5.3h5v3.4h-5v8.9h-3.4v-8.9h-5V8.5h5V3.2Z" fill={color} fillOpacity="0.24" />
          <path d="M7.2 5.2L8.4 6.4M16.8 5.2L15.6 6.4M7.2 15.2l1.2-1.2M16.8 15.2l-1.2-1.2" strokeWidth="1.35" />
        </svg>
      );

    case 'sikhism':
      // Khanda (Double-edged sword, Chakkar circle, crossed Kirpans)
      return (
        <svg {...svgProps}>
          <path d="M12 2.8v16.5" strokeWidth="2.1" />
          <path d="M10.4 5.5L12 2.6l1.6 2.9" />
          <circle cx="12" cy="11.2" r="4.1" />
          <path d="M5.2 18.8C4.4 15.6 5.6 11.4 8 8.6" />
          <path d="M18.8 18.8c.8-3.2-.4-7.4-2.8-10.2" />
          <path d="M4.5 18.5l2.5 1.3M19.5 18.5L17 19.8" />
        </svg>
      );

    case 'buddhism':
      // Dharmachakra (8-Spoked Wheel of Dharma)
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="7.2" />
          <circle cx="12" cy="12" r="2.1" fill={color} fillOpacity="0.25" />
          <path d="M12 2.8v7.1M12 14.1v7.1M2.8 12h7.1M14.1 12h7.1" strokeWidth="1.5" />
          <path d="M5.5 5.5l5 5M13.5 13.5l5 5M18.5 5.5l-5 5M10.5 13.5l-5 5" strokeWidth="1.5" />
        </svg>
      );

    case 'jainism':
      // Ahimsa Hand with Dharmachakra on the palm
      return (
        <svg {...svgProps}>
          <path d="M7.5 12.5V6.2a1 1 0 0 1 2 0V11" />
          <path d="M9.5 11V4.8a1 1 0 0 1 2 0V11" />
          <path d="M11.5 11V5.3a1 1 0 0 1 2 0V11.2" />
          <path d="M13.5 11.2V7a1 1 0 0 1 2 0v6.2" />
          <path d="M7.5 12.5l-1.3-1.4a1.05 1.05 0 0 0-1.5 1.45L7.6 17.6A4.5 4.5 0 0 0 11.6 20h1.6a4.3 4.3 0 0 0 4.3-4.3V13.2" />
          <circle cx="11.5" cy="15.2" r="2.2" fill={color} fillOpacity="0.2" />
          <path d="M11.5 13v4.4M9.3 15.2h4.4" strokeWidth="1.2" />
        </svg>
      );

    case 'zoroastrianism':
      // Atashdan (Sacred Fire Chalice with triple flame)
      return (
        <svg {...svgProps}>
          <path d="M12 3.2c1.8 2 2.4 3.8 1.6 5.6-.3.7-.9 1.1-1.6 1.1s-1.3-.4-1.6-1.1c-.8-1.8-.2-3.6 1.6-5.6Z" fill={color} fillOpacity="0.3" />
          <path d="M8.6 9.9c-.8-1.3-.4-2.8.8-3.8M15.4 9.9c.8-1.3.4-2.8-.8-3.8" strokeWidth="1.4" />
          <path d="M6.8 11.8h10.4l-1.8 3.2H8.6l-1.8-3.2Z" fill={color} fillOpacity="0.22" />
          <path d="M10.4 15v2.7M13.6 15v2.7" />
          <path d="M7.5 20.2h9l-1.2-2.5H8.7l-1.2 2.5Z" fill={color} fillOpacity="0.2" />
        </svg>
      );

    case 'maratha':
      // Bhagwa Dhwaj (Swallow-tail banner flag on spear staff)
      return (
        <svg {...svgProps}>
          <path d="M6 21V3.5" />
          <path d="M4.7 5L6 2.5 7.3 5" />
          <path d="M6 5.5h13l-3.4 3.7 3.4 3.8H6Z" fill={color} fillOpacity="0.26" />
          <circle cx="10.4" cy="9.2" r="1.15" />
        </svg>
      );

    default:
      return (
        <span style={{ fontSize: size, lineHeight: 1, color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          {faith.symbol}
        </span>
      );
  }
}

export function ReligionsPage({ onNavigatePage, onOpenClassification, theme = 'galaxy' }) {
  const isGalaxy = theme === 'galaxy';
  const isCyber = theme === 'cyber';
  const isLight = theme === 'light';
  const [selectedFaithId, setSelectedFaithId] = useState(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [hoveredHotspot, setHoveredHotspot] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabInModal, setActiveTabInModal] = useState('schemes'); // 'schemes', 'philosophy'
  const [selectedSpotlightFaithId, setSelectedSpotlightFaithId] = useState('hinduism');
  const [panoramaSrc] = useState(religionsMasterPanoramaImg);

  // Close faith detail modal or lightbox on Escape
  useEffect(() => {
    if (!selectedFaithId && !lightboxOpen) return;
    const handler = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) setLightboxOpen(false);
        else setSelectedFaithId(null);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedFaithId, lightboxOpen]);

  const activeFaith = selectedFaithId 
    ? RELIGIONS_FAITHS_DATA.find(f => f.id === selectedFaithId) 
    : null;

  const spotlightFaith = RELIGIONS_FAITHS_DATA.find(f => f.id === selectedSpotlightFaithId) || RELIGIONS_FAITHS_DATA[0];

  const handleOpenFaithModal = (faithId) => {
    setSelectedFaithId(faithId);
    setActiveTabInModal('schemes');
  };

  const handleCloseModal = () => {
    setSelectedFaithId(null);
  };

  const handleOpenLightbox = () => {
    setLightboxOpen(true);
  };

  // Unified exhibition sequence matching the panoramic master artwork
  const panoramaFaiths = PANORAMA_FAITHS_ORDER
    .map(id => RELIGIONS_FAITHS_DATA.find(f => f.id === id))
    .filter(Boolean);

  // Unified monochrome 3D emblems across all 8 faiths
  const renderFaithEmblem = (faith, size = 'md') => {
    const sizeMap = {
      sm: { box: 36, glyph: 19 },
      md: { box: 54, glyph: 28 },
      lg: { box: 74, glyph: 38 },
      xl: { box: 92, glyph: 46 }
    };
    const s = sizeMap[size] || sizeMap.md;

    return (
      <div 
        style={{
          width: s.box,
          height: s.box,
          borderRadius: '50%',
          background: `radial-gradient(circle at 35% 30%, ${faith.secondaryColor || faith.themeColor} 0%, ${faith.themeColor} 72%, #0f172a 100%)`,
          border: '2px solid rgba(255, 255, 255, 0.72)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 4px 16px ${faith.themeColor}66`,
          color: '#ffffff',
          filter: 'drop-shadow(0 2px 6px rgba(0, 0, 0, 0.45))'
        }}
        title={faith.id === 'maratha' ? '॥ जय भवानी जय शिवाजी ॥ (Rajmudra & Bhagwa Dhwaj)' : faith.symbolName}
      >
        <FaithSymbolGlyph faith={faith} size={s.glyph} color="#ffffff" />
      </div>
    );
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-main)', minHeight: '100vh', paddingBottom: '4rem', transition: 'background-color 0.25s ease, color 0.25s ease' }}>
      
      {/* 1. Ornate Grand Hero Banner */}
      <section 
        className="religions-page-hero"
        style={{
          background: isGalaxy
            ? 'linear-gradient(135deg, #190930 0%, #290f4d 50%, #0e041e 100%)'
            : isCyber
            ? 'linear-gradient(135deg, #041226 0%, #092244 50%, #020c1a 100%)'
            : 'linear-gradient(135deg, #eff6ff 0%, #fff7ed 55%, #f0fdf4 100%)',
          color: isLight ? '#0f172a' : '#ffffff',
          borderBottom: isGalaxy ? '1px solid rgba(168, 85, 247, 0.4)' : isCyber ? '1px solid rgba(0, 242, 254, 0.4)' : '1px solid var(--border-color)',
          padding: '2.5rem 1.25rem 2.25rem 1.25rem',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center'
        }}
      >
        <div className="hero-starfield-overlay" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1240px', margin: '0 auto' }}>
          
          {/* Top Breadcrumb & Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <button
              onClick={() => onNavigatePage && onNavigatePage('all')}
              style={{
                background: isLight ? '#ffffff' : 'rgba(255, 255, 255, 0.08)',
                border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.45)' : isCyber ? '1px solid rgba(0, 242, 254, 0.45)' : isLight ? '1px solid var(--border-color)' : '1px solid rgba(255, 255, 255, 0.2)',
                color: isLight ? 'var(--text-main)' : '#ffffff',
                padding: '0.4rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: 'var(--shadow-sm)'
              }}
              className="card-interactive"
            >
              <ArrowLeft size={14} />
              <span>Back to All Schemes</span>
            </button>

            {/* Quick Badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-saffron" style={{ fontSize: '0.75rem', fontWeight: 700, border: '1px solid #ea580c' }}>
                🇮🇳 Unity in Diversity
              </span>
              <span className="badge badge-green" style={{ fontSize: '0.75rem', fontWeight: 700, border: '1px solid #16a34a' }}>
                Vasudhaiva Kutumbakam
              </span>
            </div>
          </div>

          {/* Subtitle */}
          <div style={{ marginBottom: '0.4rem' }}>
            <span style={{ 
              letterSpacing: '0.28em', 
              fontSize: '0.82rem', 
              fontWeight: 800, 
              textTransform: 'uppercase', 
              color: isGalaxy ? '#d8b4fe' : isCyber ? '#00f2fe' : isLight ? '#c2410c' : '#f59e0b'
            }}>
              National Heritage & Communal Harmony of Bharat
            </span>
          </div>

          <h1 style={{ 
            fontSize: 'clamp(2.2rem, 5vw, 4rem)', 
            fontWeight: 900, 
            letterSpacing: '0.06em',
            lineHeight: 1.1,
            margin: '0 auto 0.35rem auto',
            fontFamily: 'serif, Georgia, "Times New Roman"',
            backgroundImage: isGalaxy
              ? 'linear-gradient(120deg, #c084fc 0%, #f472b6 35%, #38bdf8 70%, #e9d5ff 100%)'
              : isCyber
              ? 'linear-gradient(90deg, #00f2fe 0%, #38bdf8 50%, #00ff87 100%)'
              : isLight
              ? 'linear-gradient(135deg, #1e3a8a 0%, #ea580c 55%, #15803d 100%)'
              : 'linear-gradient(180deg, #ffffff 0%, #fef08a 45%, #f59e0b 80%, #b45309 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
            textTransform: 'uppercase'
          }}>
            8 RELIGIONS / FAITHS IN INDIA
          </h1>

          {/* Golden Filigree Swirl Divider */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div style={{ width: 80, height: 2, background: isGalaxy ? 'linear-gradient(90deg, transparent, #c084fc)' : isCyber ? 'linear-gradient(90deg, transparent, #00f2fe)' : 'linear-gradient(90deg, transparent, #f59e0b)' }} />
            <span style={{ color: isGalaxy ? '#f472b6' : isCyber ? '#00f2fe' : '#f59e0b', fontSize: '1.2rem' }}>❦ ✦ ❦</span>
            <div style={{ width: 80, height: 2, background: isGalaxy ? 'linear-gradient(-90deg, transparent, #38bdf8)' : isCyber ? 'linear-gradient(-90deg, transparent, #00f2fe)' : 'linear-gradient(-90deg, transparent, #f59e0b)' }} />
          </div>

          <p style={{
            fontSize: '1rem',
            color: isLight ? '#475569' : '#cbd5e1',
            maxWidth: '860px',
            margin: '0 auto 1.5rem auto',
            lineHeight: 1.6,
            fontWeight: 400
          }}>
            India is a sacred homeland of spiritual wisdom, selfless humanitarian service, and timeless heroism. 
            Explore the master artwork and discover verified Government of India welfare schemes and scholarships for each faith below.
          </p>

          {/* National Unity Vasudhaiva Kutumbakam Banner */}
          <div style={{
            backgroundColor: isGalaxy ? 'rgba(12, 11, 36, 0.85)' : isCyber ? 'rgba(8, 17, 32, 0.85)' : isLight ? '#ffffff' : 'rgba(15, 23, 42, 0.75)',
            border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.4)' : isCyber ? '1px solid rgba(0, 242, 254, 0.5)' : isLight ? '1.5px solid #cbd5e1' : '1.5px solid rgba(245, 158, 11, 0.45)',
            borderRadius: 'var(--radius-lg)',
            padding: '0.75rem 1.25rem',
            maxWidth: '920px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.85rem',
            boxShadow: isGalaxy ? '0 10px 30px rgba(0, 0, 0, 0.65), 0 0 20px rgba(168, 85, 247, 0.2)' : isCyber ? '0 0 18px rgba(0, 242, 254, 0.2)' : 'var(--shadow-md)'
          }}>
            <Sparkles size={20} style={{ color: isGalaxy ? '#c084fc' : isCyber ? '#00f2fe' : '#f59e0b', flexShrink: 0 }} />
            <div style={{ fontSize: '0.92rem', color: isLight ? '#0f172a' : '#f8fafc', fontWeight: 600, fontStyle: 'italic' }}>
              "{NATIONAL_UNITY_STATEMENT.quote}"
            </div>
          </div>

        </div>
      </section>

      {/* 2. THE GRAND BHARAT HERITAGE PAVILION (Unified Luxury Master Stage) */}
      <section style={{ padding: '1.5rem 1rem 3rem 1rem' }}>
        <div className="container" style={{ width: '100%', maxWidth: '1060px', margin: '0 auto' }}>
          
          {/* Main Exhibition Pavilion Frame */}
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.35)' : isCyber ? '1px solid rgba(0, 242, 254, 0.45)' : '1.5px solid var(--border-color)',
            borderRadius: '20px',
            boxShadow: isGalaxy ? '0 20px 55px rgba(0, 0, 0, 0.85), 0 0 32px rgba(168, 85, 247, 0.22)' : isCyber ? '0 20px 50px rgba(0, 0, 0, 0.85), 0 0 28px rgba(0, 242, 254, 0.18)' : 'var(--shadow-xl)',
            overflow: 'hidden',
            position: 'relative'
          }}>

            {/* Pavilion Crown: Integrated Luxury Gilded Header Plaque */}
            <div style={{
              padding: '1.15rem 1.5rem',
              background: isGalaxy
                ? 'linear-gradient(90deg, #120926 0%, #241046 50%, #120926 100%)'
                : isCyber
                ? 'linear-gradient(90deg, #040c1a 0%, #0b2242 50%, #040c1a 100%)'
                : 'linear-gradient(90deg, #eff6ff 0%, #fff7ed 50%, #f0fdf4 100%)',
              borderBottom: isGalaxy ? '1px solid rgba(168, 85, 247, 0.35)' : isCyber ? '1px solid rgba(0, 242, 254, 0.4)' : '1.5px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.85rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.5rem' }}>🏛️</span>
                <div>
                  <div style={{
                    fontSize: '1.05rem',
                    fontWeight: 900,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: isGalaxy ? '#e9d5ff' : isCyber ? '#00f2fe' : '#1e3a8a'
                  }}>
                    The Grand Bharat Heritage Pavilion
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    8 Sacred Arches of Spiritual Heritage, Humanitarian Ideals & Constitutional Welfare
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="badge badge-saffron" style={{ fontSize: '0.72rem', fontWeight: 800 }}>
                  8 Sacred Arches
                </span>
                <span className="badge badge-green" style={{ fontSize: '0.72rem', fontWeight: 800 }}>
                  Live Schemes Synchronized
                </span>
              </div>
            </div>

            {/* Stage Controls: Segmented Exhibition Switcher & HD Zoom */}
            <div style={{
              padding: '0.85rem 1.25rem',
              backgroundColor: 'var(--bg-muted)',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.85rem'
            }}>
              {/* Exhibition Title & Instructions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.86rem', fontWeight: 900, color: isGalaxy ? '#c084fc' : isCyber ? '#00f2fe' : '#b45309', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  🌟 8 Sacred Pillars of Bharat
                </span>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  • Click any arch or 3D pedestal to discover verified welfare schemes, history & teachings
                </span>
              </div>

              {/* HD Zoom & Download Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  onClick={handleOpenLightbox}
                  className="btn btn-sm btn-primary"
                  style={{
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    gap: '0.35rem'
                  }}
                  title="Fullscreen HD Lightbox"
                >
                  <Maximize2 size={13} />
                  <span>Fullscreen HD</span>
                </button>

                <a
                  href={panoramaSrc}
                  download="8-Religions-Master-Panorama.jpg"
                  className="btn btn-sm btn-outline"
                  style={{
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    gap: '0.35rem'
                  }}
                >
                  <Download size={13} />
                  <span>Download HD</span>
                </a>
              </div>
            </div>

            {/* The Artwork Arena */}
            <div style={{ padding: '1.25rem 1.25rem 0.5rem 1.25rem', backgroundColor: 'var(--bg-page)' }}>
              
              {/* 8-Panel Master Panoramic Artwork (1344x756 HD, exact panel-locked borders) */}
              <div style={{
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-lg)',
                backgroundColor: '#18181b',
                aspectRatio: '16 / 9'
              }}>
                <img 
                  src={panoramaSrc} 
                  alt="8 Religions and Faiths in India — Hinduism, Islam, Christianity, Sikhism, Buddhism, Jainism, Zoroastrianism, and Maratha Heritage"
                  decoding="async" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', userSelect: 'none' }}
                />
                {/* Interactive Hotspots locked strictly inside each panel's vertical divider */}
                <div style={{ position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none' }}>
                  {PANORAMA_HOTSPOTS.map((h) => {
                    const faith = RELIGIONS_FAITHS_DATA.find(f => f.id === h.id);
                    if (!faith) return null;
                    const isHovered = hoveredHotspot === faith.id;
                    const isSelected = selectedSpotlightFaithId === faith.id;

                    return (
                      <button
                        type="button"
                        key={faith.id}
                        onClick={() => setSelectedSpotlightFaithId(faith.id)}
                        onDoubleClick={() => handleOpenFaithModal(faith.id)}
                        onMouseEnter={() => setHoveredHotspot(faith.id)}
                        onMouseLeave={() => setHoveredHotspot(null)}
                        aria-label={`Select ${faith.title} panel (${faith.tag})`}
                        aria-pressed={isSelected}
                        style={{
                          position: 'absolute',
                          left: h.left,
                          width: h.width,
                          top: 0,
                          bottom: 0,
                          padding: 0,
                          margin: 0,
                          boxSizing: 'border-box',
                          cursor: 'pointer',
                          pointerEvents: 'auto',
                          transition: 'box-shadow 0.2s ease, background-color 0.2s ease',
                          border: 'none',
                          backgroundColor: isSelected ? `${faith.themeColor}18` : isHovered ? `${faith.themeColor}12` : 'transparent',
                          boxShadow: isSelected
                            ? `inset 0 0 0 3px ${faith.themeColor}`
                            : isHovered
                            ? `inset 0 0 0 2px ${faith.themeColor}b3`
                            : 'none',
                          borderRadius: 0
                        }}
                        title={`Click to select ${faith.title} • Double-click for full history & schemes`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Integrated Realistic 3D Architectural Pedestal Plinths directly under the artwork */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))',
                gap: '0.55rem',
                marginTop: '1rem',
                padding: '0 0.25rem'
              }}>
                {panoramaFaiths.map((faith) => {
                  const isSelected = selectedSpotlightFaithId === faith.id;
                  const isHovered = hoveredHotspot === faith.id;

                  return (
                    <button
                      key={faith.id}
                      onClick={() => setSelectedSpotlightFaithId(faith.id)}
                      onMouseEnter={() => setHoveredHotspot(faith.id)}
                      onMouseLeave={() => setHoveredHotspot(null)}
                      style={{
                        position: 'relative',
                        backgroundColor: 'var(--bg-card)',
                        background: isLight
                          ? (isSelected ? `${faith.themeColor}14` : isHovered ? '#f8fafc' : '#ffffff')
                          : isGalaxy
                          ? (isSelected
                              ? 'linear-gradient(180deg, #1b194d 0%, #0c0b24 100%)'
                              : 'linear-gradient(180deg, #14133b 0%, #0c0b24 100%)')
                          : (isSelected
                              ? 'linear-gradient(180deg, #0d223d 0%, #081529 100%)'
                              : 'linear-gradient(180deg, #0b162a 0%, #060e1c 100%)'),
                        border: isSelected
                          ? `2px solid ${faith.themeColor}`
                          : isGalaxy
                            ? '1px solid rgba(168, 85, 247, 0.35)'
                            : isHovered
                              ? `1.5px solid ${faith.themeColor}99`
                              : '1px solid var(--border-color)',
                        borderRadius: '12px',
                        padding: '0.85rem 0.6rem 0.75rem',
                        cursor: 'pointer',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.3rem',
                        transform: isSelected || isHovered ? 'translateY(-3px)' : 'translateY(0)',
                        transition: 'all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
                        boxShadow: isGalaxy
                          ? (isSelected ? `0 12px 28px rgba(0, 0, 0, 0.75), 0 0 20px ${faith.themeColor}44` : '0 4px 16px rgba(0, 0, 0, 0.5)')
                          : isSelected
                            ? `0 10px 24px -4px ${faith.themeColor}44`
                            : 'var(--shadow-sm)'
                      }}
                    >
                      {/* Top Metallic Coping Strip */}
                      <div style={{
                        position: 'absolute',
                        top: 0,
                        left: '6%',
                        right: '6%',
                        height: '2.5px',
                        background: isSelected
                          ? `linear-gradient(90deg, transparent, ${faith.themeColor}, #ffffff, ${faith.themeColor}, transparent)`
                          : isHovered
                            ? `linear-gradient(90deg, transparent, ${faith.themeColor}cc, transparent)`
                            : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)',
                        borderRadius: '2px',
                        boxShadow: isSelected ? `0 0 8px ${faith.themeColor}` : 'none'
                      }} />

                      {/* Upward Architectural Beacon Chevron connecting to Pillar Above */}
                      {isSelected && (
                        <div style={{
                          position: 'absolute',
                          top: -8,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: 0,
                          height: 0,
                          borderLeft: '7px solid transparent',
                          borderRight: '7px solid transparent',
                          borderBottom: `8px solid ${faith.themeColor}`,
                          filter: `drop-shadow(0 0 6px ${faith.themeColor}) drop-shadow(0 -2px 4px ${faith.themeColor})`
                        }} />
                      )}

                      {/* 3D Embossed Emblem Medallion Coin */}
                      <div style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        background: isSelected
                          ? `radial-gradient(circle at 35% 30%, ${faith.themeColor}55 0%, #151f32 70%, #080d18 100%)`
                          : isHovered
                            ? `radial-gradient(circle at 35% 30%, ${faith.themeColor}33 0%, #101726 70%, #060912 100%)`
                            : 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.1) 0%, #0e1524 70%, #070a12 100%)',
                        border: isSelected
                          ? `1.5px solid ${faith.themeColor}`
                          : isHovered
                            ? `1px solid ${faith.themeColor}aa`
                            : '1px solid rgba(255, 255, 255, 0.16)',
                        boxShadow: isSelected
                          ? `inset 0 1px 2px rgba(255, 255, 255, 0.45), inset 0 -2px 3px rgba(0, 0, 0, 0.85), 0 4px 10px rgba(0, 0, 0, 0.7), 0 0 14px ${faith.themeColor}66`
                          : `inset 0 1px 2px rgba(255, 255, 255, 0.18), inset 0 -2px 3px rgba(0, 0, 0, 0.7), 0 3px 6px rgba(0, 0, 0, 0.5)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '0.1rem',
                        transition: 'all 0.25s ease'
                      }}>
                        <span style={{
                          filter: 'drop-shadow(0 2px 3px rgba(0, 0, 0, 0.9))',
                          transform: isSelected ? 'scale(1.08)' : 'scale(1)',
                          transition: 'transform 0.2s ease',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#ffffff'
                        }}>
                          <FaithSymbolGlyph faith={faith} size={20} color="#ffffff" />
                        </span>
                      </div>

                      {/* 3D Chiseled Titanium Title */}
                      <div style={{
                        fontSize: '0.8rem',
                        fontWeight: 900,
                        color: 'var(--text-main)',
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase'
                      }}>
                        {faith.id === 'zoroastrianism' ? 'Parsi' : faith.id === 'maratha' ? 'Maratha' : faith.title}
                      </div>

                      {/* Engraved Metallic Classification Tag */}
                      <div style={{
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        color: isLight ? faith.themeColor : (isSelected ? '#ffffff' : faith.secondaryColor),
                        backgroundColor: isSelected
                          ? `${faith.themeColor}28`
                          : 'var(--bg-muted)',
                        border: isSelected
                          ? `1px solid ${faith.themeColor}aa`
                          : `1px solid ${faith.secondaryColor}44`,
                        padding: '0.15rem 0.55rem',
                        borderRadius: '4px',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase'
                      }}>
                        {faith.tag}
                      </div>

                      {/* Architectural Marvel Heritage Foundation Hint */}
                      <div style={{
                        fontSize: '0.65rem',
                        color: 'var(--text-muted)',
                        fontWeight: 600,
                        fontStyle: 'italic',
                        lineHeight: 1.2,
                        marginTop: '0.1rem',
                        letterSpacing: '0.01em',
                        opacity: 0.95
                      }}>
                        {FAITH_ARCHITECTURE_SNIPPETS[faith.id] || 'Sacred Architecture'}
                      </div>

                      {/* 3D Luminous Schemes Counter Jewel */}
                      <div style={{
                        marginTop: '0.2rem',
                        fontSize: '0.64rem',
                        backgroundColor: isLight ? 'var(--bg-muted)' : (isSelected ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.35)'),
                        color: isLight ? (isSelected ? faith.themeColor : 'var(--text-main)') : (isSelected ? '#fef08a' : '#cbd5e1'),
                        padding: '0.18rem 0.5rem',
                        borderRadius: 'var(--radius-full)',
                        fontWeight: 800,
                        border: isSelected
                          ? `1px solid ${faith.themeColor}bb`
                          : '1px solid var(--border-color)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.3rem',
                        maxWidth: '100%',
                        whiteSpace: 'nowrap'
                      }}>
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: isSelected ? (isLight ? faith.themeColor : '#fef08a') : faith.themeColor,
                          boxShadow: `0 0 6px ${faith.themeColor}`,
                          display: 'inline-block',
                          flexShrink: 0
                        }} />
                        <span>{faith.schemesAndWelfare.length} Schemes</span>
                      </div>
                    </button>
                  );
                })}
              </div>

            </div>

            {/* Connected Spotlight Drawer: Real-time Schemes & Teaching */}
            <div style={{
              margin: '1.25rem',
              backgroundColor: 'var(--bg-elevated)',
              border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.35)' : isCyber ? '1px solid rgba(0, 242, 254, 0.45)' : `1.5px solid ${spotlightFaith.borderTint}`,
              borderRadius: '14px',
              padding: '1.5rem',
              boxShadow: isGalaxy ? '0 10px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(168, 85, 247, 0.16)' : 'var(--shadow-md)',
              position: 'relative'
            }}>
              
              {/* Spotlight Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  {renderFaithEmblem(spotlightFaith, 'md')}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 900, color: spotlightFaith.themeColor, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        {spotlightFaith.tag}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>• {spotlightFaith.populationNote}</span>
                    </div>
                    <h3 style={{ margin: '0.15rem 0 0 0', fontSize: '1.4rem', fontWeight: 900, color: 'var(--text-main)', textTransform: 'uppercase' }}>
                      {spotlightFaith.title} ({spotlightFaith.nativeTitle})
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenFaithModal(spotlightFaith.id)}
                  className="btn btn-sm btn-outline"
                  style={{
                    fontWeight: 700,
                    gap: '0.4rem',
                    fontSize: '0.8rem'
                  }}
                >
                  <BookOpen size={14} style={{ color: spotlightFaith.secondaryColor }} />
                  <span>Full History & Philosophy Matrix →</span>
                </button>
              </div>

              {/* Core Teaching Quote */}
              <div style={{
                backgroundColor: 'var(--bg-muted)',
                borderLeft: `4px solid ${spotlightFaith.themeColor}`,
                padding: '0.85rem 1.15rem',
                borderRadius: '0 8px 8px 0',
                marginBottom: '1.25rem'
              }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: spotlightFaith.themeColor, marginBottom: '0.25rem' }}>
                  Core Teaching from Sacred Artwork:
                </div>
                <div style={{ fontSize: '0.92rem', color: 'var(--text-main)', fontStyle: 'italic', lineHeight: 1.5 }}>
                  "{spotlightFaith.coreTeaching}"
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  🏛️ <strong>Sacred Architecture:</strong> {spotlightFaith.architecture}
                </div>
              </div>

              {/* Verified Government Schemes for this Faith */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: isGalaxy ? '#c084fc' : isCyber ? '#00f2fe' : '#b45309' }}>
                    ✦ Verified Government Welfare & Development Schemes ({spotlightFaith.schemesAndWelfare.length}):
                  </div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Direct official portal links
                  </span>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '0.85rem'
                }}>
                  {spotlightFaith.schemesAndWelfare.map((scheme, sIdx) => (
                    <div
                      key={sIdx}
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.28)' : '1px solid var(--border-color)',
                        borderRadius: '10px',
                        padding: '0.85rem 1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.65rem',
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.3 }}>
                          {scheme.name}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.45, marginTop: '0.35rem' }}>
                          {scheme.desc}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.45rem', borderTop: '1px solid var(--border-color)' }}>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          {scheme.portal.replace('https://', '').split('/')[0]}
                        </span>
                        <a
                          href={scheme.portal}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: spotlightFaith.themeColor,
                            fontWeight: 800,
                            fontSize: '0.76rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}
                        >
                          <span>Apply Official</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Clean Theme-Aware Symbols & Unity Footer Strip */}
            <div style={{
              borderTop: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-muted)',
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.85rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                {panoramaFaiths.map((f) => {
                  const isActive = selectedSpotlightFaithId === f.id;
                  return (
                    <button
                      type="button"
                      key={f.id}
                      onClick={() => setSelectedSpotlightFaithId(f.id)}
                      title={f.title}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: '0.3rem 0.6rem',
                        borderRadius: 'var(--radius-full)',
                        border: isActive ? `1.5px solid ${f.themeColor}` : '1px solid var(--border-color)',
                        backgroundColor: isActive ? `${f.themeColor}18` : 'var(--bg-card)',
                        color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                        fontSize: '0.72rem',
                        fontWeight: isActive ? 700 : 500,
                        cursor: 'pointer',
                        transition: 'border-color 0.15s ease, background-color 0.15s ease'
                      }}
                    >
                      <FaithSymbolGlyph faith={f} size={13} color={f.themeColor} />
                      <span>{f.id === 'zoroastrianism' ? 'Parsi' : f.id === 'maratha' ? 'Maratha' : f.title}</span>
                    </button>
                  );
                })}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                {NATIONAL_UNITY_STATEMENT.sanskrit} — &ldquo;The world is one family&rdquo;
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. COMPLETE WELFARE SCHEMES DIRECTORY (Search & Filter Across All 8 Faiths) */}
      <section style={{ padding: '1rem 1rem 3rem 1rem' }}>
        <div className="container" style={{ width: '100%', maxWidth: '1060px', margin: '0 auto' }}>
          
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.32)' : '1px solid var(--border-color)',
            borderRadius: '16px',
            padding: '1.75rem',
            boxShadow: 'var(--card-glow)'
          }}>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>
                  <GraduationCap size={14} />
                  <span>Verified National Directory</span>
                </div>
                <h3 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-main)' }}>
                  All 8 Traditions Government Schemes Finder
                </h3>
              </div>
            </div>

            {/* Filter Pills */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
              {[
                { id: 'all', label: 'All Traditions' },
                { id: 'indic', label: '🕉️ Indic (4)' },
                { id: 'abrahamic', label: '🕊️ Abrahamic (2)' },
                { id: 'zoroastrian', label: '🔥 Parsi (1)' },
                { id: 'heritage', label: '⚔️ Maratha Spirit (1)' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategoryFilter(tab.id)}
                  className={`status-pill-btn ${activeCategoryFilter === tab.id ? 'active' : ''}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Schemes List */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '0.85rem'
            }}>
              {RELIGIONS_FAITHS_DATA
                .filter(faith => activeCategoryFilter === 'all' || faith.category === activeCategoryFilter)
                .flatMap(faith => 
                  faith.schemesAndWelfare
                    .map((scheme, idx) => ({ ...scheme, faith, key: `${faith.id}-${idx}` }))
                )
                .map(item => (
                  <div
                    key={item.key}
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.28)' : '1px solid var(--border-color)',
                      borderLeft: `4px solid ${item.faith.themeColor}`,
                      borderRadius: '10px',
                      padding: '0.85rem 1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 800, color: item.faith.themeColor, textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                          <FaithSymbolGlyph faith={item.faith} size={13} color={item.faith.themeColor} />
                          <span>{item.faith.title}</span>
                        </span>
                        <span style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>
                          {item.faith.tag}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.3 }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.4, marginTop: '0.35rem' }}>
                        {item.desc}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.45rem', borderTop: '1px solid var(--border-color)' }}>
                      <button
                        onClick={() => handleOpenFaithModal(item.faith.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-main)',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          padding: 0
                        }}
                      >
                        Faith Overview →
                      </button>

                      <a
                        href={item.portal}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: item.faith.themeColor,
                          fontWeight: 800,
                          fontSize: '0.74rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <span>Official Portal</span>
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  </div>
                ))}
            </div>

          </div>

        </div>
      </section>

      {/* 5. Constitutional Safeguards & Minority Rights Section */}
      <section style={{ padding: '2.5rem 1rem 1rem 1rem' }}>
        <div className="container" style={{ width: '100%', maxWidth: '1240px', margin: '0 auto' }}>
          
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.32)' : '1px solid var(--border-color)',
            borderRadius: '14px',
            padding: '2rem 1.75rem',
            boxShadow: 'var(--card-glow)'
          }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                backgroundColor: isGalaxy ? '#241046' : isCyber ? '#0d1a33' : '#1e3a8a',
                color: isGalaxy ? '#d8b4fe' : isCyber ? '#00f2fe' : '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                border: '1px solid var(--primary)'
              }}>
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>
                  Constitutional Freedom & Minority Rights in India
                </h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Sovereign guarantees enshrined in the Constitution of India for all citizens
                </span>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              {NATIONAL_UNITY_STATEMENT.constitutionalSafeguards.map((item, idx) => (
                <div 
                  key={idx}
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.15rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-blue" style={{ fontWeight: 800, whiteSpace: 'nowrap', flexShrink: 0 }}>
                      {item.article}
                    </span>
                    <span style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--text-main)' }}>
                      {item.title}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button
                onClick={onOpenClassification}
                className="btn btn-primary"
                style={{ gap: '0.5rem' }}
              >
                <BookOpen size={16} />
                <span>View Full Minority Quota Taxonomy & Matrix</span>
              </button>

              <button
                onClick={() => onNavigatePage && onNavigatePage('scholarships')}
                className="btn btn-outline"
                style={{ gap: '0.5rem' }}
              >
                <GraduationCap size={16} />
                <span>Explore All Minority Scholarships</span>
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 6. Comprehensive Faith & Government Schemes Modal */}
      {activeFaith && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={handleCloseModal}
        >
          <div 
            className="modal-content"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: isGalaxy ? '1px solid rgba(168, 85, 247, 0.4)' : `2px solid ${activeFaith.borderTint}`,
              borderRadius: '16px',
              maxWidth: '740px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: 'var(--shadow-xl)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{
              background: activeFaith.gradient,
              padding: '1.5rem',
              color: '#ffffff',
              position: 'relative',
              borderBottom: '2px solid rgba(255, 255, 255, 0.2)'
            }}>
              <button
                onClick={handleCloseModal}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: 'none',
                  color: '#ffffff',
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {renderFaithEmblem(activeFaith, 'lg')}
                <div>
                  <div style={{
                    display: 'inline-block',
                    backgroundColor: 'rgba(0, 0, 0, 0.4)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.7rem',
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    marginBottom: '0.35rem'
                  }}>
                    {activeFaith.tag}
                  </div>
                  <h2 style={{ fontSize: '1.85rem', fontWeight: 900, margin: 0, textTransform: 'uppercase' }}>
                    {activeFaith.title}
                  </h2>
                  <div style={{ fontSize: '0.85rem', opacity: 0.9, fontWeight: 600 }}>
                    {activeFaith.nativeTitle}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Navigation Tabs */}
            <div style={{
              display: 'flex',
              backgroundColor: 'var(--bg-muted)',
              borderBottom: '1px solid var(--border-color)',
              padding: '0.5rem 1rem',
              gap: '0.5rem'
            }}>
              <button
                onClick={() => setActiveTabInModal('schemes')}
                style={{
                  background: activeTabInModal === 'schemes' ? activeFaith.themeColor : 'transparent',
                  color: activeTabInModal === 'schemes' ? '#ffffff' : 'var(--text-main)',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.4rem 0.85rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Govt Welfare & Scholarships ({activeFaith.schemesAndWelfare.length})
              </button>
              <button
                onClick={() => setActiveTabInModal('philosophy')}
                style={{
                  background: activeTabInModal === 'philosophy' ? activeFaith.themeColor : 'transparent',
                  color: activeTabInModal === 'philosophy' ? '#ffffff' : 'var(--text-main)',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.4rem 0.85rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Heritage, Pilgrimages & Texts
              </button>
            </div>

            {/* Modal Body Content */}
            <div style={{ padding: '1.5rem' }}>
              
              {/* Tab 1: Govt Schemes */}
              {activeTabInModal === 'schemes' && (
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    Verified schemes, affirmative funding, and concessions under Central Ministries and State Corporations:
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {activeFaith.schemesAndWelfare.map((scheme, sIdx) => (
                      <div
                        key={sIdx}
                        style={{
                          backgroundColor: 'var(--bg-muted)',
                          border: `1px solid ${activeFaith.borderTint}`,
                          borderRadius: '10px',
                          padding: '1rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.4rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-main)' }}>
                            {scheme.name}
                          </div>
                          <a
                            href={scheme.portal}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm"
                            style={{
                              backgroundColor: activeFaith.themeColor,
                              color: '#ffffff',
                              fontSize: '0.72rem',
                              padding: '0.25rem 0.65rem',
                              gap: '0.25rem'
                            }}
                          >
                            <span>Apply</span>
                            <ExternalLink size={12} />
                          </a>
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                          {scheme.desc}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
                          <CheckCircle size={12} style={{ color: '#10b981' }} />
                          <span>Official Portal: {scheme.portal}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Philosophy & Heritage */}
              {activeTabInModal === 'philosophy' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                  
                  {/* History & Journey */}
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                      Historical Journey in India:
                    </div>
                    <div style={{ color: 'var(--text-main)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                      {activeFaith.historyOverview}
                    </div>
                  </div>

                  {/* Core Teaching Quote */}
                  <div style={{
                    backgroundColor: 'var(--bg-muted)',
                    borderLeft: `4px solid ${activeFaith.themeColor}`,
                    padding: '1rem',
                    borderRadius: '0 8px 8px 0'
                  }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: activeFaith.themeColor, marginBottom: '0.35rem' }}>
                      Core Teaching & Moral Foundation:
                    </div>
                    <div style={{ fontSize: '0.95rem', color: 'var(--text-main)', fontStyle: 'italic', lineHeight: 1.5 }}>
                      "{activeFaith.coreTeaching}"
                    </div>
                  </div>

                  {/* Prominent Pilgrimages */}
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                      Prominent Pilgrimage Shrines:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {activeFaith.prominentSites.map((site, sIdx) => (
                        <div key={sIdx} style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                          <strong style={{ color: 'var(--text-main)' }}>• {site.name}</strong> ({site.location}) — {site.highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sacred Texts */}
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                      Foundational Scriptures & Texts:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {activeFaith.sacredTexts.map((text, idx) => (
                        <span 
                          key={idx}
                          style={{
                            backgroundColor: 'var(--bg-muted)',
                            color: 'var(--text-main)',
                            border: '1px solid var(--border-color)',
                            padding: '0.25rem 0.65rem',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '0.78rem',
                            fontWeight: 600
                          }}
                        >
                          {text}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Festivals */}
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                      Celebrated Festivals:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {activeFaith.keyFestivals.map((fest, idx) => (
                        <span 
                          key={idx}
                          style={{
                            backgroundColor: activeFaith.bgTint,
                            border: `1px solid ${activeFaith.borderTint}`,
                            color: activeFaith.themeColor,
                            padding: '0.25rem 0.65rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.78rem',
                            fontWeight: 700
                          }}
                        >
                          {fest}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div style={{
              padding: '1rem 1.5rem',
              backgroundColor: 'var(--bg-muted)',
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Demographics: {activeFaith.populationNote}
              </span>

              <button
                onClick={handleCloseModal}
                className="btn btn-sm btn-outline"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 7. Fullscreen Lightbox for Original Poster */}
      {lightboxOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            zIndex: 10000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setLightboxOpen(false)}
        >
          {/* Lightbox Top Switcher & Controls */}
          <div style={{
            position: 'absolute',
            top: '1rem',
            left: '1.5rem',
            right: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
            zIndex: 10
          }}
          onClick={(e) => e.stopPropagation()}
          >
            {/* Title in Lightbox */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#fef08a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                🌟 8 Sacred Pillars of Bharat • Master Panorama HD
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <a
                href={panoramaSrc}
                download="8-Religions-Master-Panorama.jpg"
                className="btn btn-sm"
                style={{ backgroundColor: '#d97706', color: '#ffffff', gap: '0.35rem', fontWeight: 800 }}
              >
                <Download size={14} />
                <span>Download Master HD</span>
              </a>

              <button
                onClick={() => setLightboxOpen(false)}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  color: '#ffffff',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <img
            src={panoramaSrc}
            alt="Religions and Faiths of India Original HD Artwork"
            decoding="async"
            style={{
              maxWidth: '96vw',
              maxHeight: '84vh',
              objectFit: 'contain',
              borderRadius: '8px',
              border: '2px solid #d97706',
              boxShadow: '0 0 50px rgba(217, 119, 6, 0.5)',
              marginTop: '3.5rem'
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </div>
  );
}

export default ReligionsPage;
