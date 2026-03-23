import React, { useState, useEffect, useRef } from 'react';
import Button from '../ui/Button';
import SectionLabel from '../ui/SectionLabel';
import DemoModal from '../ui/DemoModal';
import { ArrowRight, Play } from 'lucide-react';

/* Mini animated dashboard card */
function DashCard({ title, value, change, color = '#FF7A00', delay = 0 }) {
  return (
    <div style={{
      background: 'rgba(28,32,39,0.85)',
      border: '1px solid rgba(255,122,0,0.15)',
      borderRadius: '12px',
      padding: '14px 18px',
      backdropFilter: 'blur(10px)',
      animation: `fadeUp 0.6s ease ${delay}s both`,
    }}>
      <div style={{ fontSize: '0.7rem', color: '#A3AAB4', marginBottom: '4px', fontWeight: 500 }}>{title}</div>
      <div style={{ fontSize: '1.3rem', fontWeight: 700, color, fontFamily: "'Sora', sans-serif" }}>{value}</div>
      {change && (
        <div style={{ fontSize: '0.7rem', color: '#4CAF50', marginTop: '2px' }}>{change}</div>
      )}
    </div>
  );
}

/* Animated athlete silhouette / abstract visual */
function HeroVisual() {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      maxWidth: 560,
      height: 480,
      margin: '0 auto',
    }}>
      {/* Central glow orb */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 280, height: 280,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,122,0,0.15) 0%, transparent 70%)',
        animation: 'float 4s ease-in-out infinite',
      }} />

      {/* Outer ring */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 320, height: 320,
        borderRadius: '50%',
        border: '1px solid rgba(255,122,0,0.2)',
        animation: 'spin-slow 20s linear infinite',
      }}>
        {/* Orbiting dot */}
        <div style={{
          position: 'absolute',
          top: 4, left: '50%',
          transform: 'translateX(-50%)',
          width: 8, height: 8,
          borderRadius: '50%',
          background: '#FF7A00',
          boxShadow: '0 0 12px #FF7A00',
        }} />
      </div>

      {/* Inner ring */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 220, height: 220,
        borderRadius: '50%',
        border: '1px solid rgba(255,122,0,0.12)',
        animation: 'spin-slow 12s linear infinite reverse',
      }}>
        <div style={{
          position: 'absolute',
          bottom: 4, left: '50%',
          transform: 'translateX(-50%)',
          width: 6, height: 6,
          borderRadius: '50%',
          background: '#FF9A2A',
          boxShadow: '0 0 8px #FF9A2A',
        }} />
      </div>

      {/* Central figure: abstract AI athlete icon */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 80, height: 80,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #FF7A00, #E66000)',
        boxShadow: '0 0 40px rgba(255,122,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'pulse-glow 3s ease-in-out infinite',
      }}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          {/* Running athlete silhouette */}
          <circle cx="22" cy="6" r="4" fill="white" opacity="0.9"/>
          <path d="M18 10 L14 20 L10 30" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9"/>
          <path d="M18 10 L22 20 L28 26" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9"/>
          <path d="M14 16 L22 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9"/>
        </svg>
      </div>

      {/* Data cards floating around */}
      <div style={{ position: 'absolute', top: '5%', left: '0%', animation: 'float 3.5s ease-in-out infinite 0.5s' }}>
        <DashCard title="Heart Rate" value="172 bpm" change="↑ Optimal Zone" delay={0.2} />
      </div>
      <div style={{ position: 'absolute', top: '10%', right: '0%', animation: 'float 4.5s ease-in-out infinite 1s' }}>
        <DashCard title="VO₂ Max" value="68.4" change="↑ +3.2 this month" color="#FF9A2A" delay={0.4} />
      </div>
      <div style={{ position: 'absolute', bottom: '15%', left: '0%', animation: 'float 4s ease-in-out infinite 0.2s' }}>
        <DashCard title="Recovery Score" value="94%" change="↑ Peak Ready" delay={0.6} />
      </div>
      <div style={{ position: 'absolute', bottom: '8%', right: '0%', animation: 'float 3.8s ease-in-out infinite 0.8s' }}>
        <DashCard title="Training Load" value="742 AU" change="↓ Well Managed" color="#FF9A2A" delay={0.8} />
      </div>

      {/* Connection lines SVG */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <line x1="50%" y1="50%" x2="15%" y2="18%" stroke="rgba(255,122,0,0.15)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="50%" y1="50%" x2="85%" y2="22%" stroke="rgba(255,122,0,0.15)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="50%" y1="50%" x2="10%" y2="80%" stroke="rgba(255,122,0,0.15)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="50%" y1="50%" x2="90%" y2="85%" stroke="rgba(255,122,0,0.15)" strokeWidth="1" strokeDasharray="4 4" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <section id="hero" className="scroll-section" style={{
      background: '#050608',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '80px',
      position: 'relative',
      overflow: 'hidden',
      zIndex: 1,
    }}>
      <img 
        src="/images/Hero Section.svg"
        alt="StriventAI Performance Dashboard Illustration"
        style={{
          position: 'absolute', inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.45,
          filter: 'grayscale(30%) contrast(110%)',
          zIndex: 0,
        }} 
      />

      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(255,122,0,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,122,0,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        zIndex: 1,
      }} />

      {/* Gradient blobs */}
      <div style={{
        position: 'absolute', top: '20%', left: '-10%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,122,0,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '-5%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,154,42,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="hero-container container" style={{
        display: 'grid',
        gridTemplateColumns: '1.25fr 0.75fr',
        gap: '60px',
        alignItems: 'center',
        padding: '80px 24px 60px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Left content */}
        <div className="hero-content" style={{ animation: 'fadeUp 0.8s ease 0.1s both' }}>
          <SectionLabel style={{ marginBottom: '16px' }}>AI-Powered Performance</SectionLabel>

          <h1 className="hero-heading" style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: 'clamp(2rem, 6vw, 3.8rem)',
            fontWeight: 800,
            color: '#E6EDF3',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '20px',
          }}>
            The Future
            <br />
            <span style={{
              background: 'linear-gradient(90deg, #FF7A00, #FF9A2A)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              AI-Driven
            </span>
            <br />
            Athletic Performance
          </h1>

          <p className="hero-subtitle" style={{
            color: '#A3AAB4',
            fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
            lineHeight: 1.75,
            marginBottom: '40px',
            maxWidth: '480px',
          }}>
            Powered by StriventAI MotionIQ Engine V3.2, the platform analyzes performance data, training patterns, and recovery cycles to deliver intelligent athlete optimization insights.
          </p>

          <div className="hero-btns" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '48px', justifyContent: 'inherit' }}>
            <Button variant="primary" size="lg" href="#strivex">
              Strivex
              <ArrowRight size={18} />
            </Button>
            <Button variant="outline" size="lg" onClick={() => setIsDemoModalOpen(true)}>
              <Play size={16} fill="currentColor" /> 
              See How It Works
            </Button>
          </div>

          {/* Trust badges */}
          <div className="hero-badges" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'inherit' }}>
            {['No credit card', 'HIPAA Compliant', '14-day free trial'].map(badge => (
              <div key={badge} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{
                  width: 16, height: 16, borderRadius: '50%',
                  background: 'rgba(76,175,80,0.15)',
                  border: '1px solid rgba(76,175,80,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <svg width="8" height="8" viewBox="0 0 8 8"><path d="M1 4L3 6L7 2" stroke="#4CAF50" strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg>
                </div>
                <span style={{ fontSize: '0.82rem', color: '#A3AAB4' }}>{badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="hero-visual-wrapper" style={{ animation: 'fadeUp 0.8s ease 0.3s both' }}>
          <HeroVisual />
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '32px', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        color: '#A3AAB4', fontSize: '0.75rem',
        animation: 'float 2s ease-in-out infinite',
      }} className="scroll-hint">
        <span>Scroll to explore</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4v12M5 11l5 5 5-5" stroke="#FF7A00" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>

      <style>{`
        /* Hero Responsive */
        .hero-container {
          grid-template-columns: 1.25fr 0.75fr;
        }

        /* Tablet: stack content, show visual scaled */
        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr !important;
            text-align: center;
            padding: 100px 32px 40px !important;
            gap: 0 !important;
          }
          .hero-content {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-content p, .hero-subtitle {
            max-width: 560px !important;
          }
          .hero-visual-wrapper {
            transform: scale(0.75);
            margin-top: -60px;
            margin-bottom: -60px;
          }
          .scroll-hint { display: none; }
        }

        /* Mobile: hide visual, optimize text */
        @media (max-width: 640px) {
          .hero-container {
            padding: 80px 20px 40px !important;
          }
          .hero-visual-wrapper {
            transform: scale(0.6);
            margin-top: -80px;
            margin-bottom: -80px;
            pointer-events: none;
          }
          .hero-heading {
            font-size: clamp(2rem, 9vw, 2.6rem) !important;
          }
          .hero-btns {
            justify-content: center !important;
            gap: 12px !important;
          }
          .hero-badges {
            justify-content: center !important;
            gap: 12px !important;
          }
        }

        /* Very small phones: hide the visual entirely */
        @media (max-width: 400px) {
          .hero-visual-wrapper {
            display: none !important;
          }
          .hero-container {
            padding: 80px 16px 32px !important;
          }
        }
      `}</style>
      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </section>
  );
}
