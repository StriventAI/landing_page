import React, { useState } from 'react';
import { HOW_IT_WORKS } from '../../data/siteData';
import GlassCard from '../ui/GlassCard';
import SectionHeading from '../ui/SectionHeading';

/* Math Helpers for Exact Radial Layout */
const polarToCartesian = (cx, cy, r, angleDeg) => {
  const angleRad = (angleDeg * Math.PI) / 180.0;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad)
  };
};

const describeArcWedge = (cx, cy, rIn, rOut, startAngle, endAngle) => {
  const startIn  = polarToCartesian(cx, cy, rIn,  startAngle);
  const endIn    = polarToCartesian(cx, cy, rIn,  endAngle);
  const startOut = polarToCartesian(cx, cy, rOut, startAngle);
  const endOut   = polarToCartesian(cx, cy, rOut, endAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

  return [
    'M', startIn.x,  startIn.y,
    'L', startOut.x, startOut.y,
    'A', rOut, rOut, 0, largeArcFlag, 1, endOut.x, endOut.y,
    'L', endIn.x,   endIn.y,
    'A', rIn,  rIn,  0, largeArcFlag, 0, startIn.x, startIn.y,
    'Z'
  ].join(' ');
};

/* Color Theme per Step (Red-Orange through Yellow-Orange HUD) */
const STEP_COLORS = [
  '#FF2A00',
  '#FF5500',
  '#FF7F00',
  '#FFAA00',
  '#FFCD00',
  '#FFF000',
];

export default function HowItWorks() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const cx = 210;
  const cy = 350; // Pulled up more
  const rIn = 140;
  const rOut = 270;
  const startAngleOffset = -70;
  const wedgeThicknessDeg = 140 / Math.max(1, HOW_IT_WORKS.length);

  const arcData = HOW_IT_WORKS.map((step, i) => {
    const arcStart  = startAngleOffset + i * wedgeThicknessDeg + 1.5;
    const arcEnd    = startAngleOffset + (i + 1) * wedgeThicknessDeg - 1.5;
    const arcMid    = (arcStart + arcEnd) / 2;
    const arcMidRad = arcMid * (Math.PI / 180);
    const color     = STEP_COLORS[i] || '#FF7A00';

    const wedgeDotCx = cx + (rOut + 15) * Math.cos(arcMidRad);
    const wedgeDotCy = cy + (rOut + 15) * Math.sin(arcMidRad);

    const pillCx = 720;
    const pillCy = 60 + i * 104; // Pulled up more

    const textRadius = (rIn + rOut) / 2;
    const arcTextCx  = cx + textRadius * Math.cos(arcMidRad);
    const arcTextCy  = cy + textRadius * Math.sin(arcMidRad);

    return {
      ...step, arcStart, arcEnd, arcMid, color,
      wedgeDotCx, wedgeDotCy, pillCx, pillCy,
      arcTextCx, arcTextCy
    };
  });

  return (
    <section id="how-it-works" className="scroll-section" style={{
      background: '#0B0E13',
      position: 'relative',
      zIndex: 6,
      overflow: 'hidden',
    }}>

      {/* ===== DESKTOP LAYOUT ===== */}
      <div className="desktop-layout" style={{ width: '1200px', margin: '0 auto', padding: '60px 0 100px' }}>
        
        {/* Section Heading */}
        <SectionHeading
          label="How It Works"
          title={<>Your Path to <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Peak Performance</span></>}
        />

        <div style={{ position: 'relative', height: '800px' }}>
          {/* Central Circle Hub */}
          <div style={{
            position: 'absolute',
            left: cx - 130,
            top:  cy - 130,
            width: 260,
            height: 260,
            borderRadius: '50%',
            zIndex: 10,
            background: 'radial-gradient(circle at 35% 35%, rgba(255,122,0,0.12) 0%, rgba(11,14,19,0.97) 65%)',
            boxShadow: `
              0 0 0 2px rgba(255,122,0,0.25),
              0 0 40px rgba(255,122,0,0.15),
              inset 0 0 30px rgba(0,0,0,0.6)
            `,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '20px',
          }}>
            {/* Spinning gradient ring */}
            <div style={{
              position: 'absolute', inset: -3, borderRadius: '50%',
              background: 'conic-gradient(from 0deg, #FF7A00, #FFB800, transparent 55%, transparent 90%, #FF7A00)',
              animation: 'spinRing 6s linear infinite',
              zIndex: -1,
            }} />
            {/* Inner mask */}
            <div style={{
              position: 'absolute', inset: 3, borderRadius: '50%',
              background: '#0B0E13', zIndex: -1,
            }} />
            <h2 style={{
              fontFamily: "'Sora', sans-serif", fontSize: '1.4rem', fontWeight: 800,
              color: '#fff', lineHeight: 1.25, margin: 0,
              textShadow: '0 0 20px rgba(255,122,0,0.4)',
            }}>
              How It<br />Works
            </h2>
            <div style={{
              width: 40, height: 2,
              background: 'linear-gradient(to right, transparent, #FF7A00, transparent)',
              margin: '10px auto 0', borderRadius: 2,
            }} />
          </div>

          {/* SVG Drawing Layer — arcs react to hoveredIndex */}
          <svg
            width="1200" height="800"
            style={{ position: 'absolute', inset: 0, zIndex: 1 }}
          >
            {/* Background SVG Grid / Circles */}
            <circle cx={cx} cy={cy} r={rIn} fill="none" stroke="rgba(255,122,0,0.15)" strokeWidth="1" style={{ pointerEvents: 'none' }} />
            <circle cx={cx} cy={cy} r={rOut} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" style={{ pointerEvents: 'none' }} />
            
            {/* Invisible hit-area rects for each wedge so SVG can receive mouse events */}
            {arcData.map((d, i) => {
              const midX = (d.wedgeDotCx + d.pillCx) / 2;
              const isHov = hoveredIndex === i;

              return (
                <g
                  key={`svg-${i}`}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Arc Wedge Block — fills with color on hover */}
                  <path
                    d={describeArcWedge(cx, cy, rIn, rOut, d.arcStart, d.arcEnd)}
                    fill={isHov ? `${d.color}cc` : `rgba(20,24,30,0.8)`}
                    stroke={d.color}
                    strokeWidth={isHov ? '3' : '2'}
                    style={{ transition: 'fill 0.35s ease, stroke-width 0.35s ease' }}
                  />

                  {/* Liquid-fill overlay */}
                  <path
                    d={describeArcWedge(cx, cy, rIn, rOut, d.arcStart, d.arcEnd)}
                    fill={`${d.color}55`}
                    style={{
                      opacity: isHov ? 1 : 0,
                      transition: 'opacity 0.4s ease',
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Glow pulse on hover */}
                  {isHov && (
                    <path
                      d={describeArcWedge(cx, cy, rIn, rOut, d.arcStart, d.arcEnd)}
                      fill="none"
                      stroke={d.color}
                      strokeWidth="8"
                      opacity="0.25"
                      filter="url(#wedge-glow)"
                      style={{ pointerEvents: 'none' }}
                    />
                  )}

                  {/* Step number text */}
                  <text
                    x={d.arcTextCx} y={d.arcTextCy}
                    fill={isHov ? '#0B0E13' : '#fff'}
                    fontSize="18" fontWeight="bold" fontFamily="'Sora', sans-serif"
                    textAnchor="middle" dominantBaseline="middle"
                    transform={`rotate(${d.arcMid}, ${d.arcTextCx}, ${d.arcTextCy})`}
                    style={{ transition: 'fill 0.3s ease', pointerEvents: 'none' }}
                  >
                    Step {i + 1}
                  </text>

                  {/* Wedge dot */}
                  <circle
                    cx={d.wedgeDotCx} cy={d.wedgeDotCy} r={isHov ? '7' : '5'}
                    fill={isHov ? d.color : '#14181E'} stroke={d.color} strokeWidth="2"
                    style={{ transition: 'all 0.3s ease', pointerEvents: 'none' }}
                  />

                  {/* S-curve connector — brighter on hover */}
                  <path
                    d={`M ${d.wedgeDotCx} ${d.wedgeDotCy}
                        C ${midX} ${d.wedgeDotCy},
                          ${midX} ${d.pillCy},
                          ${d.pillCx} ${d.pillCy}`}
                    fill="none" stroke={d.color}
                    strokeWidth={isHov ? '2.5' : '2'}
                    strokeDasharray="3 4"
                    opacity={isHov ? '1' : '0.6'}
                    style={{ transition: 'all 0.3s ease', pointerEvents: 'none' }}
                  />

                  {/* Pill dot */}
                  <circle
                    cx={d.pillCx - 10} cy={d.pillCy} r={isHov ? '7' : '5'}
                    fill={isHov ? d.color : '#14181E'} stroke={d.color} strokeWidth="2"
                    style={{ transition: 'all 0.3s ease', pointerEvents: 'none' }}
                  />
                </g>
              );
            })}

            <defs>
              <filter id="wedge-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" />
              </filter>
            </defs>
          </svg>

          {/* Pill Cards — share hoveredIndex state */}
          {arcData.map((d, i) => (
            <PillCard
              key={`pill-${i}`}
              d={d} i={i}
              hovered={hoveredIndex === i}
              onEnter={() => setHoveredIndex(i)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>
      </div>

      {/* ===== MOBILE LAYOUT ===== */}
      <div className="mobile-layout" style={{ maxWidth: 860, margin: '0 auto', padding: '60px 24px 80px' }}>
        <SectionHeading
          label="How It Works"
          title={<>Your Path to <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Peak Performance</span></>}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {HOW_IT_WORKS.map((d, i) => (
            <GlassCard key={i} padding="24px" style={{ borderLeft: `4px solid ${STEP_COLORS[i] || '#FF7A00'}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', background: STEP_COLORS[i],
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#000', fontWeight: 'bold', flexShrink: 0
                }}>
                  {i + 1}
                </div>
                <div>
                  <h4 style={{ color: '#fff', margin: 0, marginBottom: 4, fontFamily: "'Sora', sans-serif" }}>{d.title}</h4>
                  <p style={{ color: '#A3AAB4', fontSize: '0.87rem', margin: 0, lineHeight: 1.4 }}>{d.desc}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1200px) {
           .desktop-layout { display: none !important; }
           .mobile-layout  { display: block !important; }
        }
        @media (min-width: 1201px) {
           .desktop-layout { display: block !important; }
           .mobile-layout  { display: none !important; }
        }

        @keyframes spinRing {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes liquidRise {
          0%   { clip-path: inset(100% 0 0 0 round 42px); }
          100% { clip-path: inset(0%   0 0 0 round 42px); }
        }
        @keyframes liquidRecede {
          0%   { clip-path: inset(0%   0 0 0 round 42px); }
          100% { clip-path: inset(100% 0 0 0 round 42px); }
        }
      `}</style>
    </section>
  );
}

/* ─── Pill Card — receives shared hovered state from parent ─── */
function PillCard({ d, i, hovered, onEnter, onLeave }) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        position: 'absolute',
        left: d.pillCx,
        top: d.pillCy,
        transform: 'translateY(-50%)',
        width: 380,
        borderRadius: 42,
        border: `1px solid ${d.color}`,
        boxShadow: hovered
          ? `0 8px 30px rgba(0,0,0,0.5), 0 0 25px ${d.color}66`
          : `0 8px 20px rgba(0,0,0,0.4), inset 0 0 15px ${d.color}33`,
        display: 'flex', alignItems: 'center', gap: '16px',
        zIndex: 10,
        cursor: 'pointer',
        overflow: 'hidden',
        transition: 'box-shadow 0.4s ease',
      }}
    >
      {/* Base dark background */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 42,
        background: 'linear-gradient(90deg, rgba(20,24,30,0.98), rgba(11,14,19,0.98))',
        zIndex: 0,
      }} />

      {/* Liquid fill layer */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 42,
        background: `linear-gradient(180deg, ${d.color}cc 0%, ${d.color}ff 100%)`,
        zIndex: 1,
        animation: hovered
          ? 'liquidRise 0.5s cubic-bezier(0.4,0,0.2,1) forwards'
          : 'liquidRecede 0.4s cubic-bezier(0.4,0,0.2,1) forwards',
        clipPath: hovered ? undefined : 'inset(100% 0 0 0 round 42px)',
      }} />

      {/* Wave ripple */}
      {hovered && (
        <div style={{
          position: 'absolute', top: 0, left: '-10%', width: '120%',
          height: 12, borderRadius: '50%',
          background: `radial-gradient(ellipse at 50% 0%, ${d.color}99 0%, transparent 70%)`,
          zIndex: 2,
          animation: 'liquidRise 0.5s ease forwards',
          filter: 'blur(3px)',
        }} />
      )}

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 3,
        display: 'flex', alignItems: 'center', gap: '16px',
        padding: '16px 20px', width: '100%',
      }}>
        {/* Numbered Circle */}
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: hovered ? 'rgba(0,0,0,0.3)' : d.color,
          border: hovered ? `2px solid rgba(0,0,0,0.4)` : 'none',
          boxShadow: `0 0 15px ${d.color}80`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: hovered ? '#fff' : '#0B0E13',
          fontWeight: 'bold', fontSize: '1.2rem', flexShrink: 0,
          transition: 'all 0.3s ease',
        }}>
          {i + 1}
        </div>

        {/* Text */}
        <div>
          <h4 style={{
            fontFamily: "'Sora', sans-serif", fontSize: '0.95rem',
            fontWeight: 700,
            color: hovered ? '#0B0E13' : '#fff',
            marginBottom: 2,
            transition: 'color 0.3s ease',
          }}>
            {d.title}
          </h4>
          <p style={{
            fontSize: '0.75rem',
            color: hovered ? 'rgba(0,0,0,0.7)' : '#A3AAB4',
            lineHeight: 1.4, margin: 0,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
            transition: 'color 0.3s ease',
          }}>
            {d.desc}
          </p>
        </div>
      </div>
    </div>
  );
}
