import React from 'react';
import { STATS } from '../../data/siteData';
import GlassCard from '../ui/GlassCard';
import CountUp from '../ui/CountUp';

/** Helper to parse a string value into numeric target and its prefix/suffix for animation.
    Example: "50K+" -> { number: 50, suffix: "K+" }
    Example: "3,200+" -> { number: 3200, suffix: "+" }
    Example: "94%" -> { number: 94, suffix: "%" }
**/
function parseStatValue(valString) {
  const numStr = valString.replace(/[,K+%$]/g, '');
  const number = parseFloat(numStr);
  const suffix = valString.replace(/[0-9,.-]/g, '');
  return { number, suffix };
}

/* ─── Partner Logos as SVG ─── */
const PARTNERS = [
  {
    name: 'Nike Sports Lab',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        {/* Nike Swoosh */}
        <path d="M8 22C12 14, 28 6, 45 10C55 12, 60 8, 62 6C58 12, 40 24, 20 22C14 21, 10 22, 8 22Z" />
      </svg>
    ),
  },
  {
    name: 'Under Armour',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        {/* UA Logo shape */}
        <text x="4" y="22" fontSize="13" fontWeight="900" fontFamily="Arial Black, sans-serif" letterSpacing="-0.5">UA</text>
        <text x="26" y="22" fontSize="9" fontWeight="700" fontFamily="Arial, sans-serif" letterSpacing="0.5">UNDER</text>
        <text x="26" y="28" fontSize="6.5" fontWeight="600" fontFamily="Arial, sans-serif" letterSpacing="1.5">ARMOUR</text>
      </svg>
    ),
  },
  {
    name: 'Adidas Pro',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        {/* Three Stripes + Trefoil */}
        <rect x="6" y="6" width="4" height="18" rx="1" />
        <rect x="14" y="10" width="4" height="14" rx="1" />
        <rect x="22" y="14" width="4" height="10" rx="1" />
        <text x="32" y="20" fontSize="10" fontWeight="700" fontFamily="Arial, sans-serif" letterSpacing="0.5">adidas</text>
      </svg>
    ),
  },
  {
    name: 'NBA Analytics',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        <circle cx="15" cy="15" r="11" fill="none" stroke="currentColor" strokeWidth="2" />
        <line x1="15" y1="4" x2="15" y2="26" stroke="currentColor" strokeWidth="1.5" />
        <path d="M15 4 Q22 10, 22 15 Q22 20, 15 26" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M15 4 Q8 10, 8 15 Q8 20, 15 26" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="32" y="18" fontSize="10" fontWeight="800" fontFamily="Arial Black, sans-serif">NBA</text>
      </svg>
    ),
  },
  {
    name: 'NFL Performance',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        <ellipse cx="15" cy="15" rx="11" ry="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <line x1="4" y1="15" x2="26" y2="15" stroke="currentColor" strokeWidth="1.5" />
        <line x1="12" y1="8.5" x2="12" y2="21.5" stroke="currentColor" strokeWidth="1" />
        <line x1="18" y1="8.5" x2="18" y2="21.5" stroke="currentColor" strokeWidth="1" />
        <text x="32" y="18" fontSize="10" fontWeight="800" fontFamily="Arial Black, sans-serif">NFL</text>
      </svg>
    ),
  },
  {
    name: 'Olympic Committee',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        {/* Olympic rings simplified */}
        <circle cx="8" cy="15" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="18" cy="15" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="28" cy="15" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="38" y="19" fontSize="7.5" fontWeight="600" fontFamily="Arial, sans-serif" letterSpacing="0.3">Olympic</text>
      </svg>
    ),
  },
  {
    name: 'Puma Athletics',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        {/* Puma-esque leaping cat silhouette */}
        <path d="M6 22 C8 18, 12 12, 16 10 C18 9, 20 10, 20 12 C20 14, 18 15, 16 15 C18 15, 22 16, 22 20 C22 22, 20 23, 18 22" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <text x="28" y="19" fontSize="10" fontWeight="800" fontFamily="Arial, sans-serif" letterSpacing="0.5">PUMA</text>
      </svg>
    ),
  },
  {
    name: 'Garmin Sports',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        {/* Garmin diamond-G */}
        <polygon points="15,4 22,15 15,26 8,15" fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="7" y="18" fontSize="8" fontWeight="800" fontFamily="Arial, sans-serif">G</text>
        <text x="28" y="18" fontSize="9" fontWeight="600" fontFamily="Arial, sans-serif" letterSpacing="0.5">GARMIN</text>
      </svg>
    ),
  },
  {
    name: 'Catapult Sports',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        {/* C mark */}
        <path d="M20 8 A10 10 0 1 0 20 22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <text x="28" y="19" fontSize="8.5" fontWeight="700" fontFamily="Arial, sans-serif" letterSpacing="0.3">CATAPULT</text>
      </svg>
    ),
  },
  {
    name: 'Whoop Inc.',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        <rect x="6" y="9" width="18" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="9" y="12" width="12" height="6" rx="1.5" fill="currentColor" opacity="0.5" />
        <text x="30" y="19" fontSize="10" fontWeight="800" fontFamily="Arial, sans-serif" letterSpacing="0.5">WHOOP</text>
      </svg>
    ),
  },
  {
    name: 'Polar Electro',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        <circle cx="15" cy="15" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M10 15 L13 10 L15 17 L17 8 L20 15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <text x="30" y="19" fontSize="10" fontWeight="700" fontFamily="Arial, sans-serif">POLAR</text>
      </svg>
    ),
  },
  {
    name: 'Arctis Elite',
    svg: (
      <svg viewBox="0 0 80 30" width="80" height="30" fill="currentColor">
        <polygon points="15,4 22,12 19,24 11,24 8,12" fill="none" stroke="currentColor" strokeWidth="2" />
        <line x1="15" y1="8" x2="15" y2="20" stroke="currentColor" strokeWidth="1.5" />
        <text x="30" y="19" fontSize="9.5" fontWeight="700" fontFamily="Arial, sans-serif" letterSpacing="0.5">ARCTIS</text>
      </svg>
    ),
  },
];

/* Row split: 6 top, 6 bottom */
const ROW1 = PARTNERS.slice(0, 6);
const ROW2 = PARTNERS.slice(6, 12);

function PartnerCard({ partner }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: '1 1 140px',
        minWidth: 130,
        maxWidth: 180,
        padding: '18px 20px',
        borderRadius: '14px',
        background: hovered
          ? 'rgba(255,122,0,0.08)'
          : 'rgba(255,255,255,0.03)',
        border: hovered
          ? '1px solid rgba(255,122,0,0.35)'
          : '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        cursor: 'default',
        transition: 'all 0.3s ease',
        boxShadow: hovered
          ? '0 8px 30px rgba(255,122,0,0.12), 0 0 0 1px rgba(255,122,0,0.15)'
          : '0 4px 16px rgba(0,0,0,0.25)',
      }}
    >
      <div style={{
        color: hovered ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.35)',
        transition: 'color 0.3s ease',
        lineHeight: 0,
      }}>
        {partner.svg}
      </div>
      <span style={{
        fontSize: '0.62rem',
        fontWeight: 600,
        color: hovered ? 'rgba(255,122,0,0.9)' : 'rgba(255,255,255,0.2)',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        fontFamily: "'Inter', sans-serif",
        transition: 'color 0.3s ease',
        textAlign: 'center',
      }}>
        {partner.name}
      </span>
    </div>
  );
}

export default function SocialProof() {
  return (
    <section id="social-proof" className="scroll-section" style={{
      background: '#0B0E13',
      padding: '72px 0',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      position: 'relative',
      zIndex: 2,
    }}>
      <div className="container">

        {/* Stats Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '24px',
          marginBottom: '72px',
        }}>
          {STATS.map((stat, i) => (
            <GlassCard key={i} hover={false} glow padding="24px" style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Sora', sans-serif",
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                background: 'linear-gradient(90deg, #FF7A00, #FF9A2A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '6px',
                lineHeight: 1,
              }}>
                {(() => {
                  const data = parseStatValue(stat.value);
                  return <CountUp end={data.number} suffix={data.suffix} />;
                })()}
              </div>
              <div style={{ color: '#A3AAB4', fontSize: '0.875rem', fontWeight: 500 }}>
                {stat.label}
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Trusted By Header */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <p style={{
            color: '#A3AAB4',
            fontSize: '0.75rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            fontWeight: 600,
            margin: 0,
          }}>
            Trusted by world-class organizations
          </p>
          <div style={{
            width: 48, height: 2,
            background: 'linear-gradient(to right, transparent, #FF7A00, transparent)',
            margin: '12px auto 0',
            borderRadius: 2,
          }} />
        </div>

        {/* Partner Cards — Row 1 */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '12px',
        }}>
          {ROW1.map((p, i) => <PartnerCard key={i} partner={p} />)}
        </div>

        {/* Partner Cards — Row 2 */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '12px',
        }}>
          {ROW2.map((p, i) => <PartnerCard key={i} partner={p} />)}
        </div>

      </div>
    </section>
  );
}
