import React, { useState } from 'react';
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
import religionsFooterSymbolsImg from '../../assets/religions-footer-symbols.jpg';
import religionsMasterPanoramaImg from '../../assets/religions-master-panoramic.png';

const PANORAMA_FAITHS_ORDER = [
  'hinduism',
  'buddhism',
  'christianity',
  'islam',
  'sikhism',
  'jainism',
  'maratha',
  'zoroastrianism'
];

const PANORAMA_HOTSPOTS = [
  { id: 'hinduism', left: '0%', width: '12.5%' },
  { id: 'buddhism', left: '12.5%', width: '12.5%' },
  { id: 'christianity', left: '25.0%', width: '12.5%' },
  { id: 'islam', left: '37.5%', width: '12.5%' },
  { id: 'sikhism', left: '50.0%', width: '12.5%' },
  { id: 'jainism', left: '62.5%', width: '12.5%' },
  { id: 'maratha', left: '75.0%', width: '12.5%' },
  { id: 'zoroastrianism', left: '87.5%', width: '12.5%' }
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

export function ReligionsPage({ onNavigatePage, onOpenClassification }) {
  const [selectedFaithId, setSelectedFaithId] = useState(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [hoveredHotspot, setHoveredHotspot] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabInModal, setActiveTabInModal] = useState('schemes'); // 'schemes', 'philosophy'
  const [selectedSpotlightFaithId, setSelectedSpotlightFaithId] = useState('hinduism');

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

  // 3D-styled custom icons and emblems matching the user's poster
  const renderFaithEmblem = (faith, size = 'md') => {
    const sizeMap = {
      sm: { box: 36, font: '1.25rem' },
      md: { box: 54, font: '1.85rem' },
      lg: { box: 74, font: '2.4rem' },
      xl: { box: 92, font: '3rem' }
    };
    const s = sizeMap[size] || sizeMap.md;

    if (faith.id === 'zoroastrianism') {
      return (
        <div 
          style={{
            width: s.box,
            height: s.box,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #fef08a 0%, #b45309 85%, #78350f 100%)',
            border: '2px solid #fde047',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(180, 83, 9, 0.45)'
          }}
          title={faith.symbolName}
        >
          <span style={{ fontSize: s.font, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}>🔥</span>
        </div>
      );
    }

    if (faith.id === 'maratha') {
      return (
        <div 
          style={{
            width: s.box,
            height: s.box,
            borderRadius: '16%',
            background: 'linear-gradient(135deg, #ea580c 0%, #9a3412 100%)',
            border: '2px solid #fdba74',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(194, 65, 12, 0.45)'
          }}
          title="॥ जय भवानी जय शिवाजी ॥ (Rajmudra Seal)"
        >
          <span style={{ fontSize: s.font, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}>🚩</span>
        </div>
      );
    }

    return (
      <div 
        style={{
          width: s.box,
          height: s.box,
          borderRadius: '50%',
          background: `radial-gradient(circle, #ffffff 0%, ${faith.themeColor} 75%, #0f172a 100%)`,
          border: '2px solid rgba(255, 255, 255, 0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 4px 16px ${faith.themeColor}66`,
          color: '#ffffff',
          fontSize: s.font,
          textShadow: '0 2px 8px rgba(0, 0, 0, 0.7)'
        }}
        title={faith.symbolName}
      >
        {faith.symbol}
      </div>
    );
  };

  return (
    <div style={{ backgroundColor: '#090d16', color: '#f8fafc', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* 1. Ornate Grand Hero Banner */}
      <section 
        className="religions-page-hero"
        style={{
          background: 'linear-gradient(180deg, #050811 0%, #0d1527 50%, #090d16 100%)',
          color: '#ffffff',
          borderBottom: '1px solid rgba(217, 119, 6, 0.35)',
          padding: '2.5rem 1.25rem 2.25rem 1.25rem',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center'
        }}
      >
        {/* Top Left Indian Tricolour Ribbon Accent */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 'clamp(140px, 18vw, 240px)',
          height: 'clamp(35px, 5vw, 60px)',
          background: 'linear-gradient(135deg, #ff9933 33.3%, #ffffff 33.3%, #ffffff 66.6%, #138808 66.6%)',
          opacity: 0.85,
          clipPath: 'polygon(0 0, 100% 0, 75% 100%, 0% 100%)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)'
        }} />

        {/* Top Right Indian Tricolour Ribbon Accent */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 'clamp(140px, 18vw, 240px)',
          height: 'clamp(35px, 5vw, 60px)',
          background: 'linear-gradient(-135deg, #ff9933 33.3%, #ffffff 33.3%, #ffffff 66.6%, #138808 66.6%)',
          opacity: 0.85,
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 25% 100%)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1240px', margin: '0 auto' }}>
          
          {/* Top Breadcrumb & Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <button
              onClick={() => onNavigatePage && onNavigatePage('all')}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                padding: '0.4rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backdropFilter: 'blur(8px)'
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
              color: '#f59e0b',
              textShadow: '0 2px 10px rgba(245, 158, 11, 0.4)'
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
            background: 'linear-gradient(180deg, #ffffff 0%, #fef08a 45%, #f59e0b 80%, #b45309 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 4px 24px rgba(217, 119, 6, 0.45)',
            textTransform: 'uppercase'
          }}>
            8 RELIGIONS / FAITHS IN INDIA
          </h1>

          {/* Golden Filigree Swirl Divider */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div style={{ width: 80, height: 2, background: 'linear-gradient(90deg, transparent, #f59e0b)' }} />
            <span style={{ color: '#f59e0b', fontSize: '1.2rem', textShadow: '0 0 10px #f59e0b' }}>❦ ✦ ❦</span>
            <div style={{ width: 80, height: 2, background: 'linear-gradient(-90deg, transparent, #f59e0b)' }} />
          </div>

          <p style={{
            fontSize: '1rem',
            color: '#cbd5e1',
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
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            border: '1.5px solid rgba(245, 158, 11, 0.45)',
            borderRadius: 'var(--radius-lg)',
            padding: '0.75rem 1.25rem',
            maxWidth: '920px',
            margin: '0 auto',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.85rem',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)'
          }}>
            <Sparkles size={20} style={{ color: '#f59e0b', flexShrink: 0 }} />
            <div style={{ fontSize: '0.92rem', color: '#f8fafc', fontWeight: 600, fontStyle: 'italic' }}>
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
            backgroundColor: '#070b14',
            border: '2px solid rgba(217, 119, 6, 0.65)',
            borderRadius: '20px',
            boxShadow: '0 25px 70px rgba(0, 0, 0, 0.9), 0 0 45px rgba(217, 119, 6, 0.28)',
            overflow: 'hidden',
            position: 'relative'
          }}>

            {/* Pavilion Crown: Integrated Luxury Gilded Header Plaque */}
            <div style={{
              padding: '1.15rem 1.5rem',
              background: 'linear-gradient(90deg, #060913 0%, #151f32 30%, #1e293b 50%, #151f32 70%, #060913 100%)',
              borderBottom: '2px solid rgba(245, 158, 11, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.85rem',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.15)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.5rem', filter: 'drop-shadow(0 0 10px #f59e0b)' }}>🏛️</span>
                <div>
                  <div style={{
                    fontSize: '1.05rem',
                    fontWeight: 900,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#fef08a',
                    textShadow: '0 2px 8px rgba(245, 158, 11, 0.5)'
                  }}>
                    The Grand Bharat Heritage Pavilion
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#cbd5e1', fontWeight: 600 }}>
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
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.85rem',
              backdropFilter: 'blur(10px)'
            }}>
              {/* Exhibition Title & Instructions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.86rem', fontWeight: 900, color: '#fef08a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  🌟 8 Sacred Pillars of Bharat
                </span>
                <span style={{ fontSize: '0.74rem', color: '#94a3b8', fontWeight: 600 }}>
                  • Click any arch or 3D pedestal to discover verified welfare schemes, history & teachings
                </span>
              </div>

              {/* HD Zoom & Download Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  onClick={handleOpenLightbox}
                  className="btn btn-sm"
                  style={{
                    backgroundColor: 'rgba(217, 119, 6, 0.2)',
                    border: '1px solid #d97706',
                    color: '#fef08a',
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
                  href={religionsMasterPanoramaImg}
                  download="8-Religions-Master-Panorama.png"
                  className="btn btn-sm btn-outline"
                  style={{
                    borderColor: 'rgba(255, 255, 255, 0.25)',
                    color: '#ffffff',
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
            <div style={{ padding: '1.25rem 1.25rem 0.5rem 1.25rem', backgroundColor: '#05070e' }}>
              
              {/* 8-Pillar Master Panoramic Artwork */}
              <div style={{
                position: 'relative',
                borderRadius: '14px',
                overflow: 'hidden',
                border: '2px solid rgba(245, 158, 11, 0.65)',
                boxShadow: '0 18px 50px rgba(0, 0, 0, 0.9), 0 0 35px rgba(245, 158, 11, 0.25)'
              }}>
                <img 
                  src={religionsMasterPanoramaImg} 
                  alt="8 Religions and Faiths in India Master Panoramic Artwork" 
                  style={{ width: '100%', height: 'auto', display: 'block', userSelect: 'none' }}
                />
                {/* Interactive Hotspots for the 8 Arches */}
                <div style={{ position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none' }}>
                  {PANORAMA_HOTSPOTS.map((h) => {
                    const faith = RELIGIONS_FAITHS_DATA.find(f => f.id === h.id);
                    if (!faith) return null;
                    const isHovered = hoveredHotspot === faith.id;
                    const isSelected = selectedSpotlightFaithId === faith.id;

                    return (
                      <div
                        key={faith.id}
                        onClick={() => setSelectedSpotlightFaithId(faith.id)}
                        onDoubleClick={() => handleOpenFaithModal(faith.id)}
                        onMouseEnter={() => setHoveredHotspot(faith.id)}
                        onMouseLeave={() => setHoveredHotspot(null)}
                        style={{
                          position: 'absolute',
                          left: h.left,
                          width: h.width,
                          top: 0,
                          bottom: 0,
                          cursor: 'pointer',
                          pointerEvents: 'auto',
                          transition: 'all 0.22s ease',
                          border: isSelected ? `2.5px solid ${faith.themeColor}` : isHovered ? `2px solid ${faith.themeColor}cc` : '1.5px solid transparent',
                          backgroundColor: isSelected ? `${faith.themeColor}33` : isHovered ? `${faith.themeColor}22` : 'transparent',
                          boxShadow: isSelected ? `inset 0 0 30px ${faith.themeColor}66, 0 0 18px ${faith.themeColor}88` : isHovered ? `inset 0 0 15px ${faith.themeColor}44` : 'none',
                          borderRadius: '6px'
                        }}
                        title={`Click to select ${faith.title} schemes and teachings • Double-click for full history modal`}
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
                        backgroundColor: '#0c1322',
                        background: isSelected
                          ? 'linear-gradient(180deg, #1e293b 0%, #151f32 30%, #0d1526 70%, #060913 100%)'
                          : isHovered
                            ? 'linear-gradient(180deg, #192336 0%, #111a2a 45%, #080d17 100%)'
                            : 'linear-gradient(180deg, #131b29 0%, #0d1421 50%, #070a12 100%)',
                        border: isSelected
                          ? `1.5px solid ${faith.themeColor}`
                          : isHovered
                            ? `1.5px solid ${faith.themeColor}99`
                            : '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: '12px',
                        padding: '0.85rem 0.6rem 0.75rem',
                        cursor: 'pointer',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.3rem',
                        transform: isSelected ? 'translateY(-3px)' : isHovered ? 'translateY(-3px)' : 'translateY(0)',
                        transition: 'all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)',
                        boxShadow: isSelected
                          ? `inset 0 1px 1px rgba(255, 255, 255, 0.4), inset 0 -3px 5px rgba(0, 0, 0, 0.85), 0 14px 30px -4px rgba(0, 0, 0, 0.85), 0 0 24px ${faith.themeColor}45, 0 0 0 1px ${faith.themeColor}88`
                          : isHovered
                            ? `inset 0 1px 1px rgba(255, 255, 255, 0.22), inset 0 -3px 4px rgba(0, 0, 0, 0.75), 0 10px 22px rgba(0, 0, 0, 0.75), 0 0 16px ${faith.themeColor}30`
                            : 'inset 0 1px 1px rgba(255, 255, 255, 0.12), inset 0 -3px 4px rgba(0, 0, 0, 0.65), 0 6px 16px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.04)'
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
                          fontSize: '1.25rem',
                          filter: 'drop-shadow(0 2px 3px rgba(0, 0, 0, 0.9))',
                          transform: isSelected ? 'scale(1.08)' : 'scale(1)',
                          transition: 'transform 0.2s ease',
                          lineHeight: 1
                        }}>
                          {faith.symbol}
                        </span>
                      </div>

                      {/* 3D Chiseled Titanium Title */}
                      <div style={{
                        fontSize: '0.86rem',
                        fontWeight: 900,
                        color: isSelected ? '#ffffff' : '#f1f5f9',
                        letterSpacing: '0.07em',
                        textTransform: 'uppercase',
                        textShadow: isSelected
                          ? `0 1px 2px rgba(0, 0, 0, 0.95), 0 0 14px ${faith.themeColor}77`
                          : '0 1px 2px rgba(0, 0, 0, 0.9)'
                      }}>
                        {faith.id === 'zoroastrianism' ? 'Parsi' : faith.id === 'maratha' ? 'Maratha' : faith.title}
                      </div>

                      {/* Engraved Metallic Classification Tag */}
                      <div style={{
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        color: isSelected ? '#ffffff' : faith.secondaryColor,
                        backgroundColor: isSelected
                          ? `${faith.themeColor}33`
                          : 'rgba(255, 255, 255, 0.04)',
                        border: isSelected
                          ? `1px solid ${faith.themeColor}aa`
                          : `1px solid ${faith.secondaryColor}44`,
                        boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 1px 2px rgba(0, 0, 0, 0.5)',
                        padding: '0.15rem 0.55rem',
                        borderRadius: '4px',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        textShadow: '0 1px 2px rgba(0, 0, 0, 0.9)'
                      }}>
                        {faith.tag}
                      </div>

                      {/* Architectural Marvel Heritage Foundation Hint */}
                      <div style={{
                        fontSize: '0.65rem',
                        color: isSelected ? '#e2e8f0' : '#94a3b8',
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
                        fontSize: '0.67rem',
                        backgroundColor: isSelected
                          ? 'rgba(0, 0, 0, 0.5)'
                          : 'rgba(0, 0, 0, 0.35)',
                        color: isSelected ? '#fef08a' : '#cbd5e1',
                        padding: '0.2rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        fontWeight: 800,
                        border: isSelected
                          ? `1px solid ${faith.themeColor}bb`
                          : '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: isSelected
                          ? `inset 0 1px 1px rgba(255, 255, 255, 0.22), 0 0 12px ${faith.themeColor}44`
                          : 'inset 0 1px 1px rgba(255, 255, 255, 0.08)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}>
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: isSelected ? '#fef08a' : faith.themeColor,
                          boxShadow: `0 0 6px ${isSelected ? '#fef08a' : faith.themeColor}`,
                          display: 'inline-block'
                        }} />
                        <span>{faith.schemesAndWelfare.length} Schemes Available</span>
                      </div>
                    </button>
                  );
                })}
              </div>

            </div>

            {/* Connected Spotlight Drawer: Real-time Schemes & Teaching */}
            <div style={{
              margin: '1.25rem',
              backgroundColor: '#0d1526',
              border: `1.5px solid ${spotlightFaith.borderTint}`,
              borderRadius: '14px',
              padding: '1.5rem',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
              position: 'relative'
            }}>
              
              {/* Spotlight Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem', paddingBottom: '0.85rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  {renderFaithEmblem(spotlightFaith, 'md')}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 900, color: spotlightFaith.secondaryColor, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        {spotlightFaith.tag}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>• {spotlightFaith.populationNote}</span>
                    </div>
                    <h3 style={{ margin: '0.15rem 0 0 0', fontSize: '1.4rem', fontWeight: 900, color: '#ffffff', textTransform: 'uppercase' }}>
                      {spotlightFaith.title} ({spotlightFaith.nativeTitle})
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenFaithModal(spotlightFaith.id)}
                  className="btn btn-sm"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#f8fafc',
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
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                borderLeft: `4px solid ${spotlightFaith.themeColor}`,
                padding: '0.85rem 1.15rem',
                borderRadius: '0 8px 8px 0',
                marginBottom: '1.25rem'
              }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: spotlightFaith.secondaryColor, marginBottom: '0.25rem' }}>
                  Core Teaching from Sacred Artwork:
                </div>
                <div style={{ fontSize: '0.92rem', color: '#e2e8f0', fontStyle: 'italic', lineHeight: 1.5 }}>
                  "{spotlightFaith.coreTeaching}"
                </div>
                <div style={{ fontSize: '0.76rem', color: '#94a3b8', marginTop: '0.35rem' }}>
                  🏛️ <strong>Sacred Architecture:</strong> {spotlightFaith.architecture}
                </div>
              </div>

              {/* Verified Government Schemes for this Faith */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#fef08a' }}>
                    ✦ Verified Government Welfare & Development Schemes ({spotlightFaith.schemesAndWelfare.length}):
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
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
                        backgroundColor: '#111827',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '10px',
                        padding: '0.85rem 1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.65rem',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)'
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.3 }}>
                          {scheme.name}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: '#cbd5e1', lineHeight: 1.45, marginTop: '0.35rem' }}>
                          {scheme.desc}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.45rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                        <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                          {scheme.portal.replace('https://', '').split('/')[0]}
                        </span>
                        <a
                          href={scheme.portal}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: spotlightFaith.secondaryColor,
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

            {/* Authentic Footer Plaque: Symbols at a Glance & Unity */}
            <div style={{
              borderTop: '2px solid rgba(217, 119, 6, 0.5)',
              background: '#04060b',
              position: 'relative'
            }}>
              <img 
                src={religionsFooterSymbolsImg} 
                alt="Symbols at a Glance - All 8 Faiths of India and Vasudhaiva Kutumbakam Statement" 
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  userSelect: 'none'
                }}
              />
            </div>

          </div>

        </div>
      </section>

      {/* 3. COMPLETE WELFARE SCHEMES DIRECTORY (Search & Filter Across All 8 Faiths) */}
      <section style={{ padding: '1rem 1rem 3rem 1rem' }}>
        <div className="container" style={{ width: '100%', maxWidth: '1060px', margin: '0 auto' }}>
          
          <div style={{
            backgroundColor: '#0a101d',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '16px',
            padding: '1.75rem',
            boxShadow: '0 12px 35px rgba(0, 0, 0, 0.45)'
          }}>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#f59e0b', fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>
                  <GraduationCap size={14} />
                  <span>Verified National Directory</span>
                </div>
                <h3 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>
                  All 8 Traditions Government Schemes Finder
                </h3>
              </div>
            </div>

            {/* Filter Pills */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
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
                  style={{
                    backgroundColor: activeCategoryFilter === tab.id ? '#d97706' : 'rgba(255, 255, 255, 0.05)',
                    color: activeCategoryFilter === tab.id ? '#ffffff' : '#94a3b8',
                    border: activeCategoryFilter === tab.id ? '1px solid #f59e0b' : '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 'var(--radius-full)',
                    padding: '0.3rem 0.75rem',
                    fontSize: '0.75rem',
                    fontWeight: activeCategoryFilter === tab.id ? 800 : 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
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
                      backgroundColor: '#111827',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderLeft: `3px solid ${item.faith.themeColor}`,
                      borderRadius: '8px',
                      padding: '0.85rem 1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.5rem'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 800, color: item.faith.secondaryColor, textTransform: 'uppercase' }}>
                          {item.faith.symbol} {item.faith.title}
                        </span>
                        <span style={{ fontSize: '0.66rem', color: '#94a3b8' }}>
                          {item.faith.tag}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#f8fafc', lineHeight: 1.3 }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#94a3b8', lineHeight: 1.4, marginTop: '0.35rem' }}>
                        {item.desc}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.45rem', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
                      <button
                        onClick={() => handleOpenFaithModal(item.faith.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#cbd5e1',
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
                          color: item.faith.secondaryColor,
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
            backgroundColor: '#0f172a',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '14px',
            padding: '2rem 1.75rem',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)'
          }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                backgroundColor: '#1e3a8a',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                border: '1px solid #3b82f6'
              }}>
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                  Constitutional Freedom & Minority Rights in India
                </h3>
                <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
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
                    backgroundColor: '#1e293b',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.15rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <span className="badge badge-blue" style={{ fontWeight: 800, backgroundColor: '#2563eb', color: '#ffffff' }}>
                      {item.article}
                    </span>
                    <span style={{ fontWeight: 800, fontSize: '0.92rem', color: '#ffffff' }}>
                      {item.title}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.5, margin: 0 }}>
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
                style={{ gap: '0.5rem', borderColor: 'rgba(255, 255, 255, 0.3)', color: '#ffffff' }}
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
            style={{
              backgroundColor: '#0f172a',
              border: `2px solid ${activeFaith.borderTint}`,
              borderRadius: '16px',
              maxWidth: '740px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.75)',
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
              backgroundColor: '#1e293b',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '0.5rem 1rem',
              gap: '0.5rem'
            }}>
              <button
                onClick={() => setActiveTabInModal('schemes')}
                style={{
                  background: activeTabInModal === 'schemes' ? activeFaith.themeColor : 'transparent',
                  color: '#ffffff',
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
                  color: '#ffffff',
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
                  <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '1rem' }}>
                    Verified schemes, affirmative funding, and concessions under Central Ministries and State Corporations:
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {activeFaith.schemesAndWelfare.map((scheme, sIdx) => (
                      <div
                        key={sIdx}
                        style={{
                          backgroundColor: '#1e293b',
                          border: `1px solid ${activeFaith.borderTint}`,
                          borderRadius: '10px',
                          padding: '1rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.4rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#ffffff' }}>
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
                        <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.45 }}>
                          {scheme.desc}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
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
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.35rem' }}>
                      Historical Journey in India:
                    </div>
                    <div style={{ color: '#e2e8f0', fontSize: '0.88rem', lineHeight: 1.6 }}>
                      {activeFaith.historyOverview}
                    </div>
                  </div>

                  {/* Core Teaching Quote */}
                  <div style={{
                    backgroundColor: '#1e293b',
                    borderLeft: `4px solid ${activeFaith.themeColor}`,
                    padding: '1rem',
                    borderRadius: '0 8px 8px 0'
                  }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: activeFaith.secondaryColor, marginBottom: '0.35rem' }}>
                      Core Teaching & Moral Foundation:
                    </div>
                    <div style={{ fontSize: '0.95rem', color: '#ffffff', fontStyle: 'italic', lineHeight: 1.5 }}>
                      "{activeFaith.coreTeaching}"
                    </div>
                  </div>

                  {/* Prominent Pilgrimages */}
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.45rem' }}>
                      Prominent Pilgrimage Shrines:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {activeFaith.prominentSites.map((site, sIdx) => (
                        <div key={sIdx} style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>
                          <strong style={{ color: '#ffffff' }}>• {site.name}</strong> ({site.location}) — {site.highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sacred Texts */}
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.45rem' }}>
                      Foundational Scriptures & Texts:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {activeFaith.sacredTexts.map((text, idx) => (
                        <span 
                          key={idx}
                          style={{
                            backgroundColor: '#334155',
                            color: '#ffffff',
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
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.45rem' }}>
                      Celebrated Festivals:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {activeFaith.keyFestivals.map((fest, idx) => (
                        <span 
                          key={idx}
                          style={{
                            backgroundColor: activeFaith.bgTint,
                            border: `1px solid ${activeFaith.borderTint}`,
                            color: activeFaith.secondaryColor,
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
              backgroundColor: '#0b1120',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <span style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                Demographics: {activeFaith.populationNote}
              </span>

              <button
                onClick={handleCloseModal}
                className="btn btn-sm btn-outline"
                style={{ borderColor: 'rgba(255, 255, 255, 0.25)', color: '#ffffff' }}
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
                href={religionsMasterPanoramaImg}
                download="8-Religions-Master-Panorama.png"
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
            src={religionsMasterPanoramaImg}
            alt="Religions and Faiths of India Original HD Artwork"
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
