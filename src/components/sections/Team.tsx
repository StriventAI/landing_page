import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const COACHES = [
  {
    name: 'James Anderson',
    role: 'Nutrition & Wellness Coach',
    plan: 'FUELING PERFORMANCE',
    desc: 'Optimize your cellular energy with AI-driven nutritional protocols tailored to your metabolic rate.',
    img: '/team/james.png',
    color: '#FF4646'
  },
  {
    name: 'Sarah Miller',
    role: 'Elite Performance Coach',
    plan: 'PEAK CONDITIONING',
    desc: 'Master your anaerobic thresholds and VO2 max with Sarah\'s high-intensity metabolic conditioning.',
    img: '/team/sarah.png',
    color: '#FF4646'
  },
  {
    name: 'Noah Brooks',
    role: 'Recovery Specialist',
    plan: 'RECOVERY MASTERY',
    desc: 'Advanced biomechanical recovery strategies to minimize downtime and prevent overtraining.',
    img: '/team/noah.png',
    color: '#FF4646'
  },
  {
    name: 'Ava Roberts',
    role: 'Strength & Conditioning Coach',
    plan: 'STRENGTH & POWER',
    desc: 'Build explosive power and functional strength through biomechanically optimized weight training.',
    img: '/team/ava.png',
    color: '#FF4646'
  }
];

export default function Team() {
  return (
    <section id="team" className="scroll-section" style={{
      background: '#050608',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      zIndex: 11,
    }}>
      <div className="container" style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1.5fr', 
        gap: '60px', 
        padding: '80px 24px',
        alignItems: 'center'
      }}>
        
        {/* Left Content */}
        <div>
          <div style={{
            display: 'inline-block',
            background: 'rgba(255, 70, 70, 0.15)',
            color: '#FF4646',
            padding: '6px 16px',
            borderRadius: '100px',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '24px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Our team
          </div>
          
          <h2 style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            color: '#E6EDF3',
            marginBottom: '24px',
            letterSpacing: '-0.02em'
          }}>
            Meet the Expert Coaches Guiding Your Journey
          </h2>
          
          <p style={{
            color: '#A3AAB4',
            fontSize: '1.05rem',
            lineHeight: 1.6,
            marginBottom: '40px',
            maxWidth: '500px'
          }}>
            Combine elite human expertise with our AI intelligence. Our coaches personalize every protocol, ensuring you reach your peak performance dreams.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              'Qualified High-Performance Coaches',
              'Specialized Nutritionists & Biomechanists',
              'Former Pro Athletes & Sports Scientists',
              'Proven records with over 5,000 elite athletes'
            ].map((text, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={20} color="#FF4646" />
                <span style={{ color: '#E6EDF3', fontWeight: 500, fontSize: '0.95rem' }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px'
        }}>
          {COACHES.map((coach, i) => (
            <div key={i} style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              background: '#0B0E13',
              border: '1px solid #2E3440',
              transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                <img src={coach.img} alt={coach.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                
                {/* Overlay with text following the style */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to bottom, rgba(5,6,8,0.2) 0%, rgba(5,6,8,0.8) 100%)',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start'
                }}>
                  <div style={{
                    color: '#FF4646',
                    fontFamily: "'Sora', sans-serif",
                    fontWeight: 900,
                    fontSize: '1.2rem',
                    letterSpacing: '0.05em',
                    lineHeight: 1,
                    marginBottom: '8px'
                  }}>
                    {coach.plan}
                  </div>
                  <a href="#cta" style={{
                    color: '#E6EDF3',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    marginBottom: '16px',
                    opacity: 0.9
                  }}>
                    Click To See Our Expert Plans
                  </a>
                  
                  <p style={{
                    color: '#A3AAB4',
                    fontSize: '0.75rem',
                    lineHeight: 1.4,
                    maxWidth: '80%',
                    marginTop: 'auto'
                  }}>
                    {coach.desc}
                  </p>
                </div>
              </div>
              
              <div style={{
                background: '#0D1018',
                padding: '16px 20px',
                textAlign: 'center',
                borderTop: '1px solid #2E3440'
              }}>
                <div style={{ color: '#E6EDF3', fontWeight: 700, fontSize: '1rem', marginBottom: '2px' }}>{coach.name}</div>
                <div style={{ color: '#A3AAB4', fontSize: '0.75rem' }}>{coach.role}</div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          #team .container { grid-template-columns: 1fr ! Powershell not found! }
          #team .container { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          #team .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
