import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

/* ─── Local Feature Data from Screenshot ─── */
const DISPLAY_FEATURES = [
  { 
    title: 'AI Recovery', 
    icon: 'Zap', 
    color: '#FF7A00',
    image: '/images/feat_recovery.png',
    description: 'Smart recovery protocols tailored to your intensity.'
  },
  { 
    title: 'Injury Shield', 
    icon: 'ShieldCheck', 
    color: '#FF9A2A',
    image: '/images/feat_shield.png',
    description: 'Predictive analytics to prevent injuries before they happen.'
  },
  { 
    title: 'Live Biometrics', 
    icon: 'Activity', 
    color: '#FF7A00',
    image: '/images/feat_biometrics.png',
    description: 'Real-time physiological tracking for peak output.'
  },
  { 
    title: 'Pro Dashboard', 
    icon: 'Layout', 
    color: '#FF9A2A',
    image: '/images/feat_dashboard.png',
    description: 'Centralized hub for all your performance metrics.'
  },
  { 
    title: 'Team Sync', 
    icon: 'Users', 
    color: '#FF7A00',
    image: '/images/feat_teamsync.png',
    description: 'Unified coordination for professional athletic squads.'
  },
  { 
    title: 'Expert Support', 
    icon: 'Headset', 
    color: '#FF9A2A',
    image: '/images/feat_support.png',
    description: '24/7 access to AI-driven tactical and medical expertise.'
  },
];

interface Feature {
  title: string;
  icon: string;
  color: string;
  image: string;
  description: string;
}

/* ─── Hex Card ─── */
function HexCard({ feature, side }: { feature: Feature, side?: string }) {
  const [hovered, setHovered] = useState(false);
  const IconComp = (Icons as any)[feature.icon];
  console.log(side); // use side or remove if not needed

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        width: 190,
        height: 190,
        cursor: 'pointer',
        transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        transform: hovered ? 'scale(1.08)' : 'scale(1)',
        filter: 'drop-shadow(0px 8px 16px rgba(0,0,0,0.5))',
        borderRadius: '16px',
        overflow: 'hidden',
      }}
    >
      <img 
        src={feature.image} 
        alt={`Visual representation of ${feature.title}`}
        loading="lazy"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'all 0.5s ease',
          transform: hovered ? 'scale(1.1) rotate(2deg)' : 'scale(1)',
          opacity: hovered ? 0.3 : 1,
          zIndex: 0,
        }} 
      />

      {/* Hover Overlay Gradient */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: hovered 
          ? 'linear-gradient(135deg, rgba(5,6,8,0.95) 0%, rgba(255,122,0,0.1) 100%)' 
          : 'linear-gradient(180deg, rgba(5,6,8,0) 0%, rgba(5,6,8,0.6) 100%)',
        transition: 'all 0.4s ease',
      }} />

      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Outer glowing border */}
        <rect x="2" y="2" width="186" height="186" rx="12" fill="none" stroke="#FF7A00" strokeWidth={hovered ? "2" : "1"} filter="url(#glow)" opacity={hovered ? "1" : "0.5"} style={{ transition: 'all 0.3s ease' }} />
        
        {/* Inner border */}
        <rect x="14" y="14" width="162" height="162" rx="6" fill="none" stroke="rgba(255,122,0,0.3)" strokeWidth="1" />
        
        {/* Inner Corner accents - Always visible but brighter on hover */}
        <path d="M 14 30 L 14 14 L 30 14" fill="none" stroke="#FF9A2A" strokeWidth="2" opacity={hovered ? 1 : 0.6} />
        <path d="M 176 30 L 176 14 L 160 14" fill="none" stroke="#FF9A2A" strokeWidth="2" opacity={hovered ? 1 : 0.6} />
        <path d="M 14 160 L 14 176 L 30 176" fill="none" stroke="#FF9A2A" strokeWidth="2" opacity={hovered ? 1 : 0.6} />
        <path d="M 176 160 L 176 176 L 160 176" fill="none" stroke="#FF9A2A" strokeWidth="2" opacity={hovered ? 1 : 0.6} />
      </svg>
      
      {/* Content Container */}
      <div style={{ 
        position: 'absolute', 
        inset: 0, 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: hovered ? 'center' : 'flex-end', 
        padding: '24px',
        zIndex: 3,
        transition: 'all 0.4s ease'
      }}>
        {/* Icon - Visible mainly on hover or small at bottom? User said "show details when hover" */}
        <div style={{
          marginBottom: hovered ? '12px' : '4px',
          filter: hovered ? 'drop-shadow(0 0 10px #FF7A00)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          transform: hovered ? 'translateY(0) scale(1.1)' : 'translateY(10px) scale(0.8)',
          opacity: hovered ? 1 : 0,
        }}>
          {IconComp && <IconComp size={32} color="#FF9A2A" strokeWidth={1.5} />}
        </div>

        <h4 style={{
          fontFamily: "'Inter', sans-serif", 
          fontWeight: 700,
          fontSize: hovered ? '0.9rem' : '0.75rem', 
          color: '#fff',
          textAlign: 'center',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          textShadow: '0 2px 4px rgba(0,0,0,0.8)',
          transition: 'all 0.4s ease',
          lineHeight: 1.2,
          marginBottom: hovered ? '8px' : '0',
          background: !hovered ? 'rgba(5,6,8,0.6)' : 'transparent',
          padding: !hovered ? '4px 8px' : '0',
          borderRadius: '4px'
        }}>
          {feature.title}
        </h4>

        {/* Description - Only on hover */}
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.7rem',
          color: 'rgba(255,255,255,0.8)',
          textAlign: 'center',
          margin: 0,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(10px)',
          transition: 'all 0.4s ease 0.1s',
          maxWidth: '140px',
          lineHeight: 1.4
        }}>
          {feature.description}
        </p>
      </div>
    </div>
  );
}

export default function Features() {
  const left  = DISPLAY_FEATURES.slice(0, 3);
  const right = DISPLAY_FEATURES.slice(3, 6);

  /* Compact honeycomb stagger */
  const leftStagger  = [20, -120, 20];
  const rightStagger = [-20, 120, -20];

  const pills = [
    { icon: 'Lock', label: 'GDPR Secure', topOffset: 30 },
    { icon: 'BarChart3', label: 'Pro Analytics', topOffset: 0 },
    { icon: 'Smartphone', label: 'Mobile Sync', topOffset: 30 },
  ];

  return (
    <section id="features" className="scroll-section" style={{
      background: '#050608', // Deep dark theme background
      display: 'flex', alignItems: 'center',
      position: 'relative', zIndex: 5, overflow: 'hidden',
      padding: '40px 0',
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '0 24px', width: '100%' }}>

        {/* Section Header */}
        <SectionHeading
          label="Features"
          title={<>Built for <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Peak Performance</span></>}
          marginBottom="48px"
        />

        {/* Main Interface Wrapper */}
        <div className="feat-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(200px, auto) auto minmax(200px, auto)',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          maxWidth: 1100,
          margin: '0 auto',
          overflow: 'hidden',
        }}>

          <div className="hex-col" style={{
             display: 'flex', flexDirection: 'column',
             gap: '15px', alignItems: 'flex-end',
          }}>
            {left.map((f, i) => (
              <div key={i} className="hex-wrapper" style={{
                transform: `translateX(${leftStagger[i]}px)`,
              }}>
                <HexCard feature={f} side="left" />
              </div>
            ))}
          </div>

          {/* ── CENTER COLUMN (ORBITAL TARGET) ── */}
          <div className="orbital-center" style={{
             position: 'relative',
             width: 420, height: 400,
             display: 'flex', flexDirection: 'column',
             alignItems: 'center',
          }}>
            
            {/* 3 Pills at the top */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              display: 'flex', justifyContent: 'space-between',
              padding: '0 20px',
              zIndex: 10,
            }}>
              {pills.map((p, i) => {
                const IC = (Icons as any)[p.icon];
                return (
                  <div key={i} style={{
                    position: 'relative',
                    transform: `translateY(${p.topOffset}px)`,
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center',
                  }}>
                    {/* Badge */}
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      padding: '8px 14px',
                      background: 'rgba(28,32,39,0.9)',
                      border: '1px solid rgba(255,122,0,0.3)',
                      borderRadius: '10px',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.5), inset 0 0 10px rgba(255,122,0,0.1)',
                      zIndex: 2,
                    }}>
                      <div style={{
                        width: 20, height: 20, borderRadius: '6px',
                        background: 'radial-gradient(circle, #FF9A2A, #FF7A00)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {IC && <IC size={12} color="#fff" />}
                      </div>
                      <span style={{
                        fontSize: '0.8rem', fontWeight: 600,
                        color: '#f8fafc', fontFamily: "'Inter',sans-serif",
                      }} className="pill-label">{p.label}</span>
                    </div>

                    {/* Plumb Line Downwards */}
                    <div style={{
                      position: 'absolute', top: '100%',
                      width: 2, height: i === 1 ? 150 : 90, 
                      background: i === 1 
                        ? 'linear-gradient(to bottom, rgba(255,122,0,0.8), rgba(255,122,0,0.2))'
                        : 'linear-gradient(to bottom, rgba(255,122,0,0.5), rgba(255,122,0,0))',
                      zIndex: 1,
                    }}>
                      {/* Diamond endpoint */}
                      <div style={{
                        position: 'absolute', bottom: -4, left: -3,
                        width: 8, height: 8,
                        background: '#FF7A00', transform: 'rotate(45deg)',
                        boxShadow: '0 0 8px rgba(255,122,0,0.8)',
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Faded dashed line structure in background */}
             <div style={{
              position: 'absolute', top: 140, left: 25,
              width: 1, height: 50,
              background: 'repeating-linear-gradient(to bottom, rgba(255,122,0,0.2) 0px, rgba(255,122,0,0.2) 6px, transparent 6px, transparent 12px)',
              zIndex: 0,
            }} />
             <div style={{
              position: 'absolute', top: 140, right: 25,
              width: 1, height: 50,
              background: 'repeating-linear-gradient(to bottom, rgba(255,122,0,0.2) 0px, rgba(255,122,0,0.2) 6px, transparent 6px, transparent 12px)',
              zIndex: 0,
            }} />
             <div style={{
              position: 'absolute', top: 190, left: 15, right: 15,
              height: 1,
              background: 'repeating-linear-gradient(to right, rgba(255,122,0,0.2) 0px, rgba(255,122,0,0.2) 6px, transparent 6px, transparent 12px)',
              zIndex: 0,
            }} />

            {/* Central Orbits */}
            <div style={{
              position: 'absolute', top: 110, left: '50%',
              transform: 'translateX(-50%)',
              width: 160, height: 160,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              
              {/* Outer Orbit */}
              <div style={{
                position: 'absolute', inset: -5,
                borderRadius: '50%',
                border: '2px solid rgba(255,122,0,0.3)',
                boxShadow: '0 0 15px rgba(255,122,0,0.2)',
                animation: 'rotateOrbit 12s linear infinite',
              }}>
                <div style={{
                  position: 'absolute', top: -4, left: '50%', transform: 'translateX(-50%)',
                  width: 8, height: 8, borderRadius: '50%', background: '#FF7A00',
                  boxShadow: '0 0 10px #FF7A00'
                }} />
              </div>

               {/* Second Outer Orbit */}
               <div style={{
                position: 'absolute', inset: 20,
                borderRadius: '50%',
                border: '1px solid rgba(255,122,0,0.25)',
                boxShadow: '0 0 10px rgba(255,122,0,0.1)',
                animation: 'rotateOrbit 8s linear infinite reverse',
              }}>
                <div style={{
                  position: 'absolute', bottom: -3, left: '50%', transform: 'translateX(-50%)',
                  width: 6, height: 6, borderRadius: '50%', background: '#FF9A2A',
                  boxShadow: '0 0 8px #FF9A2A'
                }} />
              </div>

              {/* Inner Orbit */}
              <div style={{
                position: 'absolute', inset: 50,
                borderRadius: '50%',
                border: '2px solid rgba(255,122,0,0.4)',
                boxShadow: '0 0 20px rgba(255,122,0,0.3)',
                animation: 'rotateOrbit 5s linear infinite',
              }}>
                 <div style={{
                  position: 'absolute', right: -3, top: '50%', transform: 'translateY(-50%)',
                  width: 5, height: 5, borderRadius: '50%', background: '#FFC107',
                  boxShadow: '0 0 6px #FFC107'
                }} />
              </div>
            </div>

            {/* Shinny bottom tokens positioned around outer ring */}
            <div style={{
              position: 'absolute', bottom: 70, left: 35,
              width: 38, height: 38, borderRadius: '50%',
              background: 'radial-gradient(circle at 30% 30%, #FF9A2A, #d94e00)',
              border: '2px solid #FF7A00',
              boxShadow: '0 0 12px rgba(255,122,0,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
               <Icons.HeartPulse size={18} color="#fff" />
            </div>

            <div style={{
              position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)',
              width: 44, height: 44, borderRadius: '50%',
              background: 'radial-gradient(circle at 30% 30%, #FF9A2A, #E66000)',
              border: '2px solid #FF7A00',
              boxShadow: '0 0 12px rgba(255,122,0,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 10,
            }}>
               <Icons.Zap size={20} color="#fff" />
            </div>

            <div style={{
              position: 'absolute', bottom: 70, right: 35,
              width: 38, height: 38, borderRadius: '50%',
              background: 'radial-gradient(circle at 30% 30%, #FF9A2A, #d94e00)',
              border: '2px solid #FF7A00',
              boxShadow: '0 0 12px rgba(255,122,0,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
               <Icons.Headset size={18} color="#fff" />
            </div>

          </div>

          {/* ── RIGHT HEX COLUMN ── */}
          <div className="hex-col" style={{
             display: 'flex', flexDirection: 'column',
             gap: '15px', alignItems: 'flex-start',
          }}>
            {right.map((f, i) => (
              <div key={i} className="hex-wrapper" style={{
                transform: `translateX(${rightStagger[i]}px)`,
              }}>
                <HexCard feature={f} side="right" />
              </div>
            ))}
          </div>

        </div>
      </div>

      <style>{`
        @keyframes rotateOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 1100px) {
          .feat-grid {
             transform: scale(0.9);
          }
        }
        @media (max-width: 1024px) {
          .feat-grid {
            grid-template-columns: 1fr 1fr !important;
            transform: none !important;
            gap: 40px !important;
          }
          .feat-grid > div:nth-child(2) {
            grid-column: 1 / -1;
            order: -1;
            margin-bottom: 30px;
          }
          .hex-wrapper {
            transform: none !important;
          }
          .hex-col {
            align-items: center !important;
          }
        }
        @media (max-width: 768px) {
          .feat-grid {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
            padding: 0 12px !important;
            overflow: hidden !important;
          }
          .orbital-center {
            display: none !important;
          }
          .hex-wrapper {
            transform: none !important;
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
          }
          .hex-col {
            display: contents !important;
          }
          /* Cards fill the column width — approx half the screen */
          .hex-wrapper > div {
            width: 100% !important;
            max-width: 100% !important;
            height: calc(50vw - 30px) !important;
            min-height: 160px !important;
            max-height: 220px !important;
          }
        }
        @media (max-width: 480px) {
          .feat-grid {
            gap: 10px !important;
            padding: 0 10px !important;
          }
          .hex-col {
            gap: 10px !important;
          }
          .hex-wrapper > div {
            height: calc(50vw - 25px) !important;
            min-height: 140px !important;
            max-height: 200px !important;
          }
          .pill-label { display: none; }
        }
      `}</style>
    </section>
  );
}
