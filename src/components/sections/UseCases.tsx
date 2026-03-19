import React from 'react';
import { USE_CASES } from '../../data/siteData';
import SectionHeading from '../ui/SectionHeading';

/* Map existing images to use cases for the gallery */
const CASE_IMAGES = [
  '/images/Usecases/Professional Athletes.svg',
  '/images/Usecases/Sports Teams.svg',
  '/images/Usecases/Coaches & Trainers.svg',
  '/images/Usecases/FitnessEnthusuasts.svg',
  '/images/Usecases/Rehabilitation Centers.svg',
  '/images/Usecases/Youth Academies.svg',
];

export default function UseCases() {
  return (
    <section id="use-cases" className="scroll-section" style={{
      background: '#050608', // Dark theme matching website
      padding: '100px 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Gradient Blobs */}
      <div style={{
        position: 'absolute', top: '10%', right: '-10%',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,122,0,0.03) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* ── Section Header (Dark Theme) ── */}
        <SectionHeading
          label="Who it's for"
          title={<>Curious How We <br /> <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Transform Athletes?</span></>}
          subtitle="Explore how professional squads and individual elite performers leverage our AI to redefine their physical limits."
        />

        {/* ── Curved Fisheye Gallery (More Compact) ── */}
        <div className="gallery-perspective-wrapper" style={{
          perspective: '1200px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          minHeight: '400px' // Slightly more compact
        }}>
          <div className="gallery-container" style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            transformStyle: 'preserve-3d'
          }}>
            {USE_CASES.map((uc, i) => {
              const center = (USE_CASES.length - 1) / 2;
              const dist = i - center;
              const rotation = dist * -10; 
              const translateY = Math.abs(dist) * 20; 
              const skewY = dist * -1.5; 
              
              return (
                <div 
                  key={i} 
                  className="gallery-item-wrapper"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '16px',
                    transform: `rotateY(${rotation}deg) translateY(${translateY}px) skewY(${skewY}deg)`,
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  <div className="gallery-card" style={{
                    width: i === 0 || i === 5 ? '220px' : i === 1 || i === 4 ? '160px' : '130px',
                    height: i === 0 || i === 5 ? '340px' : i === 1 || i === 4 ? '260px' : '220px',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 15px 40px rgba(0,0,0,0.6)',
                    position: 'relative',
                    background: '#13151A',
                    border: '1px solid rgba(255,255,255,0.05)'
                  }}>
                    <img 
                      src={CASE_IMAGES[i]} 
                      alt={`Illustration for ${uc.title} use case`}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        opacity: 0.85,
                        transition: 'all 0.6s ease'
                      }}
                    />
                    <div className="card-overlay" style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to bottom, transparent 40%, rgba(255,122,0,0.2))',
                      opacity: 0.4,
                      transition: 'opacity 0.3s'
                    }} />
                  </div>

                  {/* Caption (Visible for all items) */}
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                      color: '#FF7A00', 
                      fontWeight: 800, 
                      fontSize: '0.75rem',
                      marginBottom: '2px',
                      textTransform: 'uppercase'
                    }}>
                      #{String(i + 1).padStart(2, '0')}
                    </div>
                    <div style={{ 
                      color: '#E6EDF3', 
                      fontWeight: 700, 
                      fontSize: '0.85rem',
                      fontFamily: "'Sora', sans-serif"
                    }}>
                      {uc.title}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .see-more-btn:hover {
          border-color: rgba(255,122,0,0.4);
          background: rgba(255,255,255,0.05) !important;
          box-shadow: 0 4px 15px rgba(255,122,0,0.1);
        }
        
        .gallery-item-wrapper:hover {
          transform: rotateY(0) translateY(0) skewY(0) scale(1.08) !important;
          z-index: 100 !important;
        }
        
        .gallery-item-wrapper:hover .gallery-card {
          box-shadow: 0 25px 50px rgba(255,122,0,0.15);
          border-color: rgba(255,122,0,0.3);
        }

        .gallery-item-wrapper:hover img {
          opacity: 1;
        }

        @media (max-width: 1024px) {
          .gallery-container {
            flex-wrap: wrap;
            justify-content: center;
            perspective: none;
            gap: 24px;
          }
          .gallery-item-wrapper {
            transform: none !important;
          }
          .gallery-card {
            width: 180px !important;
            height: 240px !important;
          }
        }
        
        @media (max-width: 640px) {
          .gallery-card {
            width: 140px !important;
            height: 180px !important;
          }
          .gallery-container {
            gap: 16px;
          }
          .gallery-item-wrapper {
            gap: 8px !important;
          }
        }

        @media (max-width: 480px) {
          .gallery-card {
            width: min(130px, 42vw) !important;
            height: min(170px, 55vw) !important;
          }
          .gallery-container {
            gap: 12px;
          }
        }
      `}</style>
    </section>
  );
}