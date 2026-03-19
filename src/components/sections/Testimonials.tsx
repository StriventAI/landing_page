import React, { useState, useEffect } from 'react';
import SectionHeading from '../ui/SectionHeading';


// Using realistic Unsplash portrait images for a premium feel
const TESTIMONIAL_DATA = [
  {
    id: 1,
    name: 'Michael Carter',
    role: 'Performance Coach',
    quoteHeading: 'AI Insights That Changed How I Structure Athlete Training',
    quoteSub: 'StriventAI provides powerful analytics that help me understand athlete performance patterns more clearly. The AI recommendations make it easier to adjust training intensity, balance workloads, and ensure athletes improve performance without unnecessary fatigue.',
    img: '/images/Testimonials/Michael Carter.svg',
    top: 140, // Base top offset
  },
  {
    id: 2,
    name: 'Tendai Moyo',
    role: 'Strength & Conditioning Coach',
    quoteHeading: "Intelligent Analytics for Smarter Training and Peak Performance",
    quoteSub: "The platform converts complex training metrics into clear insights that help athletes focus on the right improvements. It allows me to monitor performance trends and optimize training programs based on real performance data.",
    img: '/images/Testimonials/Tendai Moyo.svg',
    top: 40,
  },
  {
    id: 3,
    name: 'Kasun Perera',
    role: 'Fitness Coach',
    quoteHeading: "AI That Simplifies Athlete Performance Insights",
    quoteSub: "StriventAI transforms complicated performance data into easy-to-follow insights. This helps both athletes and coaches make smarter decisions about training intensity, recovery timing, and long-term performance improvement strategies.",
    img: '/images/Testimonials/Kasun Perera.svg',
    top: 180,
  },
  {
    id: 4,
    name: 'tun min aung',
    role: 'Professional Athlete',
    quoteHeading: "AI-Driven Guidance That Helps Me Maintain Training Progress",
    quoteSub: "Using StriventAI has helped me improve the way I approach my training schedule. The system highlights important performance patterns and suggests adjustments that keep my training balanced and effective.",
    img: '/images/Testimonials/tun min aung.svg',
    top: 60,
  },
  {
    id: 5,
    name: 'Liam van Dijk',
    role: 'Sports Performance Analyst',
    quoteHeading: "Turning Raw Athlete Data Into Actionable Insights",
    quoteSub: "The platform delivers powerful analytics tools that reveal performance patterns I couldn’t easily see before. It helps identify improvement opportunities and supports better training strategies for athletes.",
    img: '/images/Testimonials/Liam van Dijk.svg',
    top: 200,
  },
  {
    id: 6,
    name: 'Lukas Gruber',
    role: 'Athletic Trainer',
    quoteHeading: "Performance Intelligence for Modern Athlete Training",
    quoteSub: "StriventAI provides valuable insights into athlete workload, movement patterns, and recovery cycles. These analytics help coaches create training strategies that improve performance while reducing unnecessary stress on athletes.",
    img: '/images/Testimonials/Lukas Gruber.svg',
    top: 30,
  },
  {
    id: 7,
    name: 'James Walker',
    role: 'Personal Trainer',
    quoteHeading: "AI Training Intelligence with a Digital Performance Assistant",
    quoteSub: "The platform constantly analyzes athlete performance and provides recommendations that improve training efficiency. It makes performance monitoring easier and allows me to make quick adjustments when necessary.",
    img: '/images/Testimonials/James Walker.svg',
    top: 150,
  },
  {
    id: 8,
    name: 'Thabo Nkosi',
    role: 'Sports Rehabilitation Specialist',
    quoteHeading: "Recovery and Performance Insights for Injury Prevention",
    quoteSub: "StriventAI highlights important recovery signals that athletes often overlook. These insights help maintain the right balance between training intensity and rest, leading to more sustainable long-term performance improvement.",
    img: '/images/Testimonials/Thabo Nkosi.svg',
    top: 80,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  // Auto-rotate the testimonials if the user isn't actively clicking
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIAL_DATA.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const activeT = TESTIMONIAL_DATA[active];

  return (
    <section id="testimonials" className="scroll-section" style={{
      background: '#040608',
      position: 'relative',
      zIndex: 10,
      overflow: 'hidden',
      padding: '80px 0 160px',
      minHeight: '900px',
    }}>
      
      {/* Container holding the background columns */}
      <div className="container" style={{ position: 'relative', maxWidth: 1400, margin: '0 auto', height: '100%' }}>
        
        {/* Section Header */}
        <SectionHeading
          label="Testimonials"
          title={<>Stories of <span style={{ color: '#FF7A00' }}>Smarter-Performance Gains</span></>}
        />
        {/* Faint Vertical Grid Lines Behind Everything */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', pointerEvents: 'none', zIndex: 0
        }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} style={{
              flex: 1,
              borderRight: i < 7 ? '1px dashed rgba(255,255,255,0.06)' : 'none',
              borderLeft: i === 0 ? '1px dashed rgba(255,255,255,0.06)' : 'none',
            }} />
          ))}
        </div>

        {/* Central Radial Glow Behind Text */}
        <div style={{
          position: 'absolute',
          top: '600px',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '400px',
          background: 'radial-gradient(ellipse at center, rgba(255,122,0,0.08) 0%, transparent 60%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
          zIndex: 1,
        }} />

        {/* TOP LAYOUT: The 8 Floating Photos */}
        <div className="testimonial-photos" style={{ position: 'relative', height: '420px', display: 'flex', zIndex: 10 }}>
          {TESTIMONIAL_DATA.map((t, i) => {
            const isActive = active === i;
            return (
              <div key={i} style={{
                flex: 1,
                display: 'flex',
                justifyContent: 'center',
                position: 'relative',
              }}>
                <img 
                  src={t.img} 
                  onClick={() => setActive(i)}
                  alt={`Portrait of ${t.name}`}
                  loading="lazy"
                  style={{
                    position: 'absolute',
                    top: t.top,
                    width: '75%', // scales with container width
                    maxWidth: 130, // max bounds
                    aspectRatio: '1 / 1.15',
                    objectFit: 'cover',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    
                    // State Styling
                    opacity: isActive ? 1 : 0.4,
                    filter: isActive ? 'none' : 'grayscale(100%) brightness(0.7)',
                    transform: isActive ? 'scale(1.05) translateY(-5px)' : 'scale(0.95)',
                    boxShadow: isActive 
                      ? '0 20px 40px rgba(255,122,0,0.3)' 
                      : '0 10px 20px rgba(0,0,0,0.5)',
                    border: isActive 
                      ? '2px solid #FF7A00' 
                      : '1px solid rgba(255,255,255,0.1)',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLImageElement).style.opacity = '0.8';
                      (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(30%) brightness(0.9)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLImageElement).style.opacity = '0.4';
                      (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(100%) brightness(0.7)';
                    }
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* BOTTOM LAYOUT: Testimonial Text & Button */}
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 10, padding: '0 24px' }}>
          <div style={{ minHeight: '220px' }} className="testimonial-text">
            {/* The Quote Heading */}
            <h2 key={`h-${active}`} className="fade-in-up" style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: 'clamp(1.6rem, 4vw, 3.2rem)',
              fontWeight: 700,
              color: '#fff',
              maxWidth: '900px',
              margin: '0 auto',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              textShadow: '0 0 40px rgba(255,255,255,0.1)',
            }}>
              "{activeT.quoteHeading}"
            </h2>

            {/* The Quote Subtitle */}
            <p key={`p-${active}`} className="fade-in-up" style={{
              color: '#94A3B8',
              fontSize: 'clamp(0.95rem, 2vw, 1.25rem)',
              maxWidth: '700px',
              margin: '24px auto 40px',
              lineHeight: 1.6,
              animationDelay: '0.1s',
            }}>
              {activeT.quoteSub}
            </p>
          </div>

          {/* User Identify (Button logic placed here as requested) */}
          <button key={`b-${active}`} className="fade-in-up" style={{
            background: 'transparent',
            color: '#fff',
            padding: '12px 32px',
            borderRadius: '40px',
            border: '1px solid rgba(255,122,0,0.5)',
            boxShadow: '0 0 20px rgba(255,122,0,0.1), inset 0 0 10px rgba(255,122,0,0.05)',
            fontSize: '1rem',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'default',
            animationDelay: '0.2s',
          }}>
            {activeT.name}
            <span style={{
              color: '#FF7A00',
              fontWeight: 500,
              fontSize: '0.85rem',
            }}>
              / {activeT.role}
            </span>
          </button>

        </div>
      </div>

      <style>{`
        .fade-in-up {
          animation: fadeInUp 0.5s ease forwards;
          opacity: 0;
          transform: translateY(15px);
        }
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .testimonial-photos {
            height: 180px !important;
            overflow-x: auto !important;
            overflow-y: hidden !important;
            flex-wrap: nowrap !important;
            justify-content: flex-start !important;
            padding: 20px 0 !important;
            scrollbar-width: none;
          }
          .testimonial-photos::-webkit-scrollbar { display: none; }
          
          .testimonial-photos > div {
            min-width: 100px !important;
            flex: 0 0 auto !important;
          }
          .testimonial-photos img {
            width: 80px !important;
            height: 96px !important;
            top: 0px !important;
            position: relative !important;
          }
          .testimonial-text {
             min-height: auto !important;
             margin-bottom: 20px;
          }
        }
      `}</style>
    </section>
  );
}
