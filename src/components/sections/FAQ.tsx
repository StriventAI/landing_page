import React, { useState } from 'react';
import { FAQS } from '../../data/siteData';
import { Plus, Minus } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        background: isOpen ? 'rgba(255, 122, 0, 0.04)' : 'transparent',
        border: `1px solid ${isOpen ? 'rgba(255, 122, 0, 0.4)' : 'rgba(255, 255, 255, 0.08)'}`,
        borderRadius: 20,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        backdropFilter: 'blur(10px)',
        boxShadow: isOpen 
          ? '0 0 30px rgba(255, 122, 0, 0.15), inset 0 0 15px rgba(255, 122, 0, 0.05)' 
          : 'none',
        transform: isOpen ? 'scale(1.01)' : 'scale(1)',
      }}
      className="faq-item"
    >
      {/* Question Row */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', padding: '24px 28px', gap: 16,
      }}>
        <h3 style={{
          fontFamily: "'Sora', sans-serif",
          fontWeight: 600, fontSize: '1.05rem',
          // Gradient logic
          background: isOpen 
            ? 'linear-gradient(90deg, #FF7A00, #FFAD2F)' 
            : 'none',
          WebkitBackgroundClip: isOpen ? 'text' : 'initial',
          WebkitTextFillColor: isOpen ? 'transparent' : '#E6EDF3',
          backgroundClip: isOpen ? 'text' : 'initial',
          color: isOpen ? 'transparent' : '#E6EDF3',
          transition: 'all 0.4s ease',
          lineHeight: 1.4,
          margin: 0,
        }}>
          {faq.q}
        </h3>

        {/* +/- Icon */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.4s ease',
          color: '#FF7A00',
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          filter: isOpen ? 'drop-shadow(0 0 5px rgba(255, 122, 0, 0.5))' : 'none',
        }}>
          {isOpen
            ? <Minus size={20} strokeWidth={2.5} />
            : <Plus  size={20} strokeWidth={2.5} />
          }
        </div>
      </div>

      {/* Answer Panel */}
      <div style={{
        maxHeight: isOpen ? '500px' : '0',
        overflow: 'hidden',
        transition: 'max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        <div style={{
          padding: '0 28px 24px',
        }}>
          <p style={{
            color: '#A3AAB4', fontSize: '0.93rem',
            lineHeight: 1.7, margin: 0,
            opacity: isOpen ? 1 : 0,
            transform: `translateY(${isOpen ? 0 : 10}px)`,
            transition: 'all 0.5s ease-out',
          }}>
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen(open === i ? null : i);

  // Dynamic split based on total count
  const midpoint = Math.ceil(FAQS.length / 2);
  const left  = FAQS.slice(0, midpoint);
  const right = FAQS.slice(midpoint);

  return (
    <section id="faq" className="scroll-section" style={{
      background: '#050608',
      position: 'relative',
      zIndex: 14,
      overflow: 'hidden',
    }}>

      {/* Background glow effects */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: 1000, height: 800, borderRadius: '50%',
        background: 'radial-gradient(ellipse at center, rgba(255, 122, 0, 0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '120px 24px' }}>

        {/* Header */}
        <SectionHeading
          label="FAQ"
          title={<>Got Questions? <br /> <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>We've Got Answers</span></>}
          align="center"
          marginBottom={64}
        />

        {/* Dynamic 2-Column Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '20px',
          maxWidth: 1100,
          margin: '0 auto 80px',
        }} className="faq-grid">

          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {left.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={open === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {right.map((faq, i) => (
              <FAQItem
                key={i + midpoint}
                faq={faq}
                isOpen={open === i + midpoint}
                onToggle={() => toggle(i + midpoint)}
              />
            ))}
          </div>
        </div>

        {/* Contact Us Button */}
        <div style={{ textAlign: 'center' }}>
          <a href="#contact" style={{ textDecoration: 'none' }}>
            <button style={{
              display: 'inline-flex', alignItems: 'center', gap: 12,
              padding: '18px 48px',
              background: '#FF7A00',
              border: 'none', borderRadius: 100,
              color: '#000', fontFamily: "'Sora', sans-serif",
              fontWeight: 700, fontSize: '1.05rem',
              cursor: 'pointer',
              boxShadow: '0 10px 40px rgba(255, 122, 0, 0.3)',
              transition: 'all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
            }}
            className="contact-btn"
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 15px 50px rgba(255, 122, 0, 0.45)';
              e.currentTarget.style.background = '#FF8C20';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 40px rgba(255, 122, 0, 0.3)';
              e.currentTarget.style.background = '#FF7A00';
            }}>
              Contact Us
            </button>
          </a>
        </div>

      </div>

      <style>{`
        @media (max-width: 991px) {
          .faq-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .faq-grid > div {
             gap: 16px !important;
          }
        }
        
        .faq-item:hover {
          border-color: rgba(255, 122, 0, 0.5) !important;
          background: rgba(255, 122, 0, 0.02) !important;
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
