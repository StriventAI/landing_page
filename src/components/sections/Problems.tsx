import React from 'react';
import { PROBLEMS } from '../../data/siteData';
import GlassCard from '../ui/GlassCard';
import IconWrapper from '../ui/IconWrapper';
import SectionHeading from '../ui/SectionHeading';

export default function Problems() {
  return (
    <section id="problems" className="scroll-section" style={{
      background: '#050608',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      zIndex: 3,
    }}>
      {/* Cinematic Moody Background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(circle at center, transparent 0%, rgba(5,6,8,0.8) 100%), linear-gradient(0deg, #050608 0%, transparent 100%)',
        zIndex: 0,
      }} />

      {/* Noise texture overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.03\'/%3E%3C/svg%3E")',
        pointerEvents: 'none',
        opacity: 0.4,
        zIndex: 1,
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px' }}>
        <SectionHeading
          label="The Challenge"
          title={<>The Challenges <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>in Modern Athletic Training</span></>}
          subtitle="Despite the rise of wearable devices and performance tracking tools, athletes and coaches still struggle to convert raw data into meaningful training decisions and long-term performance improvements.
"
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px',
        }}>
          {PROBLEMS.map((problem, i) => (
            <GlassCard key={i} style={{ position: 'relative', overflow: 'hidden' }}>
              {/* Red danger accent */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0,
                width: '3px', height: '100%',
                background: 'linear-gradient(180deg, rgba(255,70,70,0.6), transparent)',
              }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <IconWrapper
                  name={problem.icon}
                  color="rgba(255,70,70,0.8)"
                  style={{
                    background: 'rgba(255,70,70,0.08)',
                    border: '1px solid rgba(255,70,70,0.15)',
                  }}
                />
                <div>
                  <h3 style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    color: '#E6EDF3',
                    marginBottom: '8px',
                  }}>
                    {problem.title}
                  </h3>
                  <p style={{ color: '#A3AAB4', fontSize: '0.9rem', lineHeight: 1.65 }}>
                    {problem.desc}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
