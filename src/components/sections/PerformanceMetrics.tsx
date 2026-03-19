import React, { useState, useEffect } from 'react';
import { METRICS } from '../../data/siteData';
import SectionHeading from '../ui/SectionHeading';
import AnimatedBar from '../ui/AnimatedBar';
import GlassCard from '../ui/GlassCard';

/* Radial gauge with live animation */
function Gauge({ value, max = 100, label, color = '#FF7A00', size = 110 }) {
  const r = 42;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  const strokeDash = pct * circ;

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ position: 'relative', width: size, height: size, margin: '0 auto 12px' }}>
        <svg width={size} height={size} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
          <circle
            cx="50" cy="50" r={r}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={circ}
            strokeDashoffset={circ - strokeDash}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            style={{ 
              filter: `drop-shadow(0 0 8px ${color}60)`, 
              transition: 'stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
          <text 
            x="50" y="55" 
            textAnchor="middle" 
            fontSize="18" 
            fontWeight="800" 
            fill="#E6EDF3" 
            fontFamily="'Sora', sans-serif"
            style={{ transition: 'all 0.3s ease' }}
          >
            {Math.round(value)}
          </text>
        </svg>
      </div>
      <div style={{ fontSize: '0.8rem', color: '#A3AAB4', fontWeight: 600, letterSpacing: '0.02em' }}>{label}</div>
    </div>
  );
}

export default function PerformanceMetrics() {
  const [liveMetrics, setLiveMetrics] = useState({
    speed: 88,
    hr: 72,
    vo2: 65,
    recovery: 91
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        speed: Math.min(100, Math.max(80, prev.speed + (Math.random() - 0.5) * 2)),
        hr: Math.min(95, Math.max(60, prev.hr + (Math.random() - 0.5) * 3)),
        vo2: Math.min(75, Math.max(60, prev.vo2 + (Math.random() - 0.5) * 0.2)),
        recovery: Math.min(100, Math.max(85, prev.recovery + (Math.random() - 0.5) * 1))
      }));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="metrics" className="scroll-section" style={{
      background: '#0B0E13',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      zIndex: 8,
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px' }}>
        <SectionHeading
          label="Performance Metrics"
          title={<>Every Metric <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>That Matters</span></>}
          subtitle="Comprehensive biometric and performance data transformed into intuitive visualizations that make complex physiology instantly understandable."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '32px',
          alignItems: 'start',
        }}>
          {/* Gauges */}
          <GlassCard style={{ animation: 'fadeUp 0.8s ease-out both' }}>
            <h3 style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: '1.1rem', fontWeight: 600,
              color: '#E6EDF3', marginBottom: '32px',
              display: 'flex', alignItems: 'center', gap: '10px'
            }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF7A00', boxShadow: '0 0 10px #FF7A00' }} />
              Live Biometric Snapshot
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '32px 20px',
            }}>
              <Gauge value={liveMetrics.speed}  label="Top Speed (km/h)"   color="#FF7A00" />
              <Gauge value={liveMetrics.hr}     label="Heart Rate Zone" color="#FF9A2A" />
              <Gauge value={liveMetrics.vo2}    label="VO₂ Max Level"  color="#FF7A00" />
              <Gauge value={liveMetrics.recovery} label="Recovery Index" color="#4CAF50" />
            </div>
          </GlassCard>

          {/* Bars */}
          <GlassCard style={{ animation: 'fadeUp 0.8s ease-out 0.2s both' }}>
            <h3 style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: '1.1rem', fontWeight: 600,
              color: '#E6EDF3', marginBottom: '24px',
            }}>
              Weekly Training Distribution
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {METRICS.map((m, i) => (
                <AnimatedBar key={i} value={m.value} label={m.label} unit={m.unit} color={m.color} />
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #metrics .container > div {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 500px) {
           #metrics .container > div > div:first-child > div:last-child {
             grid-template-columns: 1fr !important;
           }
        }
      `}</style>
    </section>
  );
}

