import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { Database, Cpu, Dumbbell, TrendingUp, ArrowRight } from 'lucide-react';

const FLOW = [
  { icon: Database, label: 'Athlete Data', sublabel: 'Biometrics, GPS, HRV, Sleep' },
  { icon: Cpu,      label: 'AI Analysis',  sublabel: 'Neural pattern recognition' },
  { icon: Dumbbell, label: 'Smart Training', sublabel: 'Adaptive personalized plans' },
  { icon: TrendingUp, label: 'Peak Performance', sublabel: 'Measurable results' },
];

export default function AISolution() {
  return (
    <section id="solution" className="scroll-section" style={{
      background: '#0B0E13',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      zIndex: 4,
      overflow: 'hidden',
    }}>
      {/* Cinematic Mesh Gradient Background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(circle at 20% 30%, rgba(255, 122, 0, 0.04) 0%, transparent 40%),
          radial-gradient(circle at 80% 70%, rgba(255, 154, 42, 0.05) 0%, transparent 40%),
          radial-gradient(circle at 50% 50%, rgba(11, 14, 19, 1) 0%, transparent 100%)
        `,
        zIndex: 0,
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px' }}>
        <SectionHeading
          label="The AI Solution"
          title={<>The Intelligence Layer for <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Athletic Performance</span></>}
          subtitle="StriventAI uses intelligent data analysis to help athletes and teams train smarter, monitor recovery, and continuously improve physical performance.
"
        />

        {/* Workflow */}
        <div className="flow-container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '64px',
        }}>
          <style>{`
            @media (max-width: 768px) {
              .flow-container {
                flex-direction: column !important;
                gap: 20px !important;
              }
              .flow-arrow {
                transform: rotate(90deg);
                margin: 4px 0;
              }
              .flow-card {
                width: 100% !important;
                max-width: 320px;
              }
            }
          `}</style>
          {FLOW.map((step, i) => (
            <React.Fragment key={i}>
              <GlassCard className="flow-card" style={{ textAlign: 'center', minWidth: 160 }} padding="24px 20px">
                <div style={{
                  width: 52, height: 52, borderRadius: '14px', margin: '0 auto 14px',
                  background: 'linear-gradient(135deg, rgba(255,122,0,0.15), rgba(255,122,0,0.05))',
                  border: '1px solid rgba(255,122,0,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#FF7A00',
                }}>
                  <step.icon size={22} />
                </div>
                <div style={{
                  fontFamily: "'Sora', sans-serif",
                  fontSize: '0.95rem', fontWeight: 600,
                  color: '#E6EDF3', marginBottom: '4px',
                }}>
                  {step.label}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#A3AAB4' }}>{step.sublabel}</div>
              </GlassCard>
              {i < FLOW.length - 1 && (
                <ArrowRight className="flow-arrow" size={18} color="rgba(255,122,0,0.4)" style={{ flexShrink: 0 }} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Two-col value props */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
          gap: '24px',
        }}>
          {[
            {
              num: '01',
              title: 'Connect Performance Data',
              desc: 'Import athlete metrics from wearables.',
            },
            {
              num: '02',
              title: 'Analyze Training Patterns',
              desc: 'Every recommendation comes with clear reasoning — coaches and athletes understand exactly why a change is suggested.',
            },
            {
              num: '03',
              title: 'Proactive Intelligence',
              desc: 'Instead of reacting to problems, our AI forecasts them days in advance, giving you time to prevent issues before they happen.',
            },
            {
              num: '04',
              title: 'Team & Individual',
              desc: 'Unified intelligence that works at both the team level for load management and the individual level for personal optimization.',
            },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', gap: '16px', alignItems: 'flex-start',
              padding: '24px',
              background: 'rgba(28,32,39,0.5)',
              border: '1px solid #2E3440',
              borderRadius: '12px',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,122,0,0.25)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#2E3440'}
            >
              <span style={{
                fontFamily: "'Sora', sans-serif",
                fontSize: '2rem', fontWeight: 800,
                color: 'rgba(255,122,0,0.15)',
                lineHeight: 1, flexShrink: 0,
              }}>
                {item.num}
              </span>
              <div>
                <h4 style={{
                  fontFamily: "'Sora', sans-serif",
                  fontWeight: 600, fontSize: '1rem',
                  color: '#E6EDF3', marginBottom: '8px',
                }}>
                  {item.title}
                </h4>
                <p style={{ color: '#A3AAB4', fontSize: '0.875rem', lineHeight: 1.65 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
