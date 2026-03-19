import React from 'react';
import SectionHeading from '../ui/SectionHeading';

export default function Dashboard() {
  return (
    <section id="dashboard" className="scroll-section" style={{
      background: '#050608',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      zIndex: 7,
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px' }}>
        <SectionHeading
          label="Platform Preview"
          title={<>Your Performance <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Intelligence Hub</span></>}
          subtitle="A single command center for all athlete data — real-time monitoring, historical trends, and AI-generated alerts in one powerful interface."
        />

        {/* Dashboard Image */}
        <div style={{
          position: 'relative',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 60px rgba(255,122,0,0.05)',
          animation: 'fadeUp 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) both',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          background: '#0B0E13'
        }}>
          <img 
            src="/images/striventdashboard.png" 
            alt="StriventAI Dashboard Interface" 
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: '24px',
            }}
          />
          
          {/* Subtle overlay to match site aesthetic if needed */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, transparent 60%, rgba(5,6,8,0.2))',
            pointerEvents: 'none'
          }} />
        </div>
      </div>
    </section>
  );
}
