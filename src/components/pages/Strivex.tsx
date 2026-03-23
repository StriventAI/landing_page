import React, { useState } from 'react';
import DemoModal from '../ui/DemoModal';

import { 
  Zap, Activity, ShieldAlert, LineChart, Play, ArrowRight, 
  Cpu, Database, BrainCircuit, Globe, TrendingUp, Gauge,
  Users, CheckCircle, Target, Layers
} from 'lucide-react';

const StriventProductPage: React.FC = () => {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <div style={{ background: '#050608', color: '#E6EDF3', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
      
      {/* --- HERO SECTION --- */}
      <section className="scroll-section" style={{ 
        padding: '80px 0', 
        position: 'relative',
        minHeight: 'auto',
        display: 'flex',
        alignItems: 'center',
        background: 'radial-gradient(circle at 70% 20%, rgba(255, 122, 0, 0.08) 0%, transparent 50%)'
      }}>
        <div className="container hero-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.2fr 0.8fr', 
          gap: '80px', 
          alignItems: 'center',
          position: 'relative',
          zIndex: 2
        }}>
          <div>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '10px', 
              padding: '6px 16px', 
              borderRadius: '20px', 
              border: '1px solid rgba(255, 122, 0, 0.2)', 
              background: 'rgba(255, 122, 0, 0.05)', 
              color: '#FF7A00', 
              fontSize: '0.75rem', 
              fontWeight: 700, 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em',
              marginBottom: '24px'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FF7A00', boxShadow: '0 0 10px #FF7A00' }} />
              AI-Powered Performance
            </div>
            
            <h1 style={{ 
              fontFamily: "'Sora', sans-serif", 
              fontSize: 'clamp(3rem, 8vw, 5rem)', 
              fontWeight: 800, 
              lineHeight: 1, 
              color: '#fff', 
              marginBottom: '24px',
              letterSpacing: '-0.04em'
            }}>
              Optimize <br/>
              <span style={{ 
                background: 'linear-gradient(to bottom, #FF9A2A, #FF7A00)', 
                WebkitBackgroundClip: 'text', 
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>Athletic Insights</span>
            </h1>
            
            <p style={{ 
              color: '#A3AAB4', 
              fontSize: '1.25rem', 
              lineHeight: 1.6, 
              marginBottom: '40px', 
              maxWidth: '540px' 
            }}>
              The world’s most advanced AI platform analyzes biometric data in real-time—delivering personalized training, injury prevention, and recovery.
            </p>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <button 
               onClick={() => window.open("https://app.striventai.com", "_blank")}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                background: '#FF7A00', 
                color: '#000', 
                fontWeight: 800, 
                padding: '18px 36px', 
                borderRadius: '16px', 
                fontSize: '1rem',
                border: 'none',
                boxShadow: '0 10px 20px rgba(255, 122, 0, 0.2)',
                cursor: 'pointer'
              }}>
                Start Free Trial <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => setIsDemoModalOpen(true)}
                style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                background: 'rgba(255, 255, 255, 0.05)', 
                color: '#fff', 
                fontWeight: 700, 
                padding: '18px 36px', 
                borderRadius: '16px', 
                fontSize: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                cursor: 'pointer'
              }}>
                <Play size={20} fill="#FF7A00" color="#FF7A00" /> Watch Demo
              </button>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div className="hero-dashboard-widget" style={{ 
              background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 100%)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '40px',
              padding: '40px',
              backdropFilter: 'blur(30px)',
              boxShadow: '0 40px 100px rgba(0,0,0,0.5)'
            }}>
              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
                  <div>
                    <div style={{ fontSize: '0.65rem', color: '#7A8694', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '4px' }}>Biomechanical Efficiency</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#FF7A00', fontFamily: "'Sora', sans-serif" }}>94.2%</div>
                  </div>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,122,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,122,0,0.2)' }}>
                    <Activity color="#FF7A00" size={24} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ fontSize: '0.6rem', color: '#7A8694', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>Heart Rate</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', fontFamily: "'Sora', sans-serif" }}>172 <span style={{ fontSize: '0.75rem', color: '#7A8694', fontWeight: 500 }}>bpm</span></div>
                    <div style={{ color: '#4CAF50', fontSize: '0.65rem', fontWeight: 800, marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <TrendingUp size={12} /> OPTIMAL
                    </div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ fontSize: '0.6rem', color: '#7A8694', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>Recovery</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FF9A2A', fontFamily: "'Sora', sans-serif" }}>98%</div>
                    <div style={{ color: '#FF7A00', fontSize: '0.65rem', fontWeight: 800, marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircle size={12} /> PEAK READY
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ background: 'rgba(255,122,0,0.05)', border: '1px solid rgba(255,122,0,0.1)', padding: '20px', borderRadius: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#FF7A00', letterSpacing: '0.05em' }}>VO2 MAX FORECAST</span>
                  <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#fff' }}>68.4</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', background: '#FF7A00', width: '85%', boxShadow: '0 0 10px #FF7A00' }} />
                </div>
              </div>
            </div>
            
            {/* Background orbs */}
            <div style={{ 
              position: 'absolute', 
              top: '-20px', left: '-20px', 
              width: '100px', height: '100px', 
              background: '#FF7A00', filter: 'blur(80px)', 
              opacity: 0.2, zIndex: -1 
            }} />
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID --- */}
      <section className="scroll-section" style={{ padding: '60px 0', minHeight: 'auto' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
          <FeatureCard 
            icon={<ShieldAlert size={32} />}
            title="Injury Prevention"
            desc="Predictive modeling through NVIDIA-accelerated pose estimation detects micro-deviations in form before they lead to injury."
          />
          <FeatureCard 
            icon={<Gauge size={32} />}
            title="Biomechanical Analysis"
            desc="High-resolution motion capture feed processing using NVIDIA DeepStream for real-time posture and alignment correction."
          />
          <FeatureCard 
            icon={<BrainCircuit size={32} />}
            title="Performance Forecasting"
            desc="Triton Inference Server optimizes deep learning models to predict endurance peaks and reaction time improvements."
          />
        </div>
      </section>

      {/* --- COACHING INTELLIGENCE SECTION --- */}
      <section className="scroll-section" style={{ padding: '80px 0', background: 'rgba(255,255,255,0.01)', minHeight: 'auto' }}>
        <div className="container coaching-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { name: "Marcus J.", speed: "32.4 km/h", status: "Peak", color: "#FF7A00" },
                { name: "Elena R.", speed: "28.1 km/h", status: "Fatigue Risk", color: "#FFB020" },
                { name: "David K.", speed: "30.9 km/h", status: "Optimal", color: "#4CAF50" }
              ].map((athlete, i) => (
                <div key={i} style={{ 
                  background: 'rgba(255,255,255,0.03)', 
                  border: '1px solid rgba(255,255,255,0.08)', 
                  padding: '24px', 
                  borderRadius: '20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backdropFilter: 'blur(10px)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: athlete.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 800, fontSize: '0.9rem' }}>{athlete.name[0]}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: '#fff' }}>{athlete.name}</div>
                      <div style={{ fontSize: '0.65rem', color: '#7A8694', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{athlete.speed}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.65rem', fontWeight: 900, color: '#FF7A00', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>{athlete.status}</div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {[1,2,3,4,5].map(dot => <div key={dot} style={{ width: '12px', height: '4px', borderRadius: '2px', background: dot <= 4 ? '#FF7A00' : 'rgba(255,255,255,0.1)' }} />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ position: 'absolute', top: '-40px', left: '-40px', width: '200px', height: '200px', background: 'rgba(255,122,0,0.05)', borderRadius: '50%', filter: 'blur(100px)', zIndex: -1 }} />
          </div>

          <div>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(255,122,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px', border: '1px solid rgba(255,122,0,0.2)' }}>
              <Users color="#FF7A00" size={28} />
            </div>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: '3rem', fontWeight: 800, lineHeight: 1.1, color: '#fff', marginBottom: '24px', letterSpacing: '-0.02em' }}>
              The Coaching <br/> <span style={{ color: '#FF7A00' }}>Command Center</span>
            </h2>
            <p style={{ color: '#A3AAB4', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '32px' }}>
              Bridge the gap between raw data and coaching intuition. StriventAI provides institutional-grade tools to manage entire rosters and distribute personalized training at scale.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {['Roster-wide Fatigue Monitoring', 'Custom Recovery Protocols', 'Technique Comparison Analytics'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem', fontWeight: 700, color: '#E2E8F0' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#FF7A00', boxShadow: '0 0 8px #FF7A00' }} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- MOTION CAPTURE ENGINE SECTION --- */}
      <section className="scroll-section" style={{ padding: '80px 0', background: 'linear-gradient(to bottom, transparent, rgba(255,122,0,0.02))', minHeight: 'auto' }}>
        <div className="container">
          <div className="motion-grid" style={{ 
            background: '#0B0E13', 
            borderRadius: '48px', 
            overflow: 'hidden', 
            border: '1px solid rgba(255,255,255,0.05)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr'
          }}>
            <div style={{ padding: '64px' }}>
              <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: '3rem', fontWeight: 800, lineHeight: 1.1, color: '#fff', marginBottom: '24px', letterSpacing: '-0.02em' }}>
                Real-Time <br/> Biomechanical Analysis
              </h2>
              <p style={{ color: '#A3AAB4', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '40px' }}>
                Using <span style={{ color: '#fff', fontWeight: 700 }}>NVIDIA DeepStream</span>, our engine interprets skeletal movement from any video source. Identify inconsistencies and inefficiencies in milliseconds.
              </p>
              <div style={{ display: 'flex', gap: '48px' }}>
                <div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#FF7A00', fontFamily: "'Sora', sans-serif" }}>0.02s</div>
                  <div style={{ fontSize: '0.65rem', color: '#7A8694', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Inference Latency</div>
                </div>
                <div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#FF7A00', fontFamily: "'Sora', sans-serif" }}>18</div>
                  <div style={{ fontSize: '0.65rem', color: '#7A8694', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Skeletal Keypoints</div>
                </div>
              </div>
            </div>
            <div style={{ background: '#000', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              {/* Abstract Skeletal Visual */}
              <div style={{ 
                width: '240px', 
                height: '320px', 
                border: '2px solid rgba(255,122,0,0.1)', 
                borderRadius: '120px', 
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: '40px'
              }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#FF7A00', boxShadow: '0 0 20px #FF7A00', animation: 'pulse-glow 2s infinite' }} />
                <div style={{ width: '4px', height: '140px', background: 'linear-gradient(to bottom, #FF7A00, transparent)', opacity: 0.5, marginTop: '10px' }} />
                <div style={{ position: 'absolute', top: '80px', width: '140px', height: '2px', background: 'rgba(255,122,0,0.3)', transform: 'rotate(-15deg)' }} />
                <div style={{ position: 'absolute', top: '160px', width: '160px', height: '2px', background: 'rgba(255,122,0,0.3)', transform: 'rotate(20deg)' }} />
                
                <div style={{ position: 'absolute', top: '100px', right: '-20px', background: 'rgba(0,0,0,0.8)', border: '1px solid #FF7A00', padding: '6px 12px', borderRadius: '8px', fontSize: '0.6rem', color: '#FF7A00', fontFamily: 'monospace' }}>
                  ANG_ELBOW: 164.2°
                </div>
              </div>
              
              {/* Scanline Animation */}
              <div className="scan-line" style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '2px', 
                background: 'linear-gradient(to right, transparent, #FF7A00, transparent)', 
                opacity: 0.3,
                boxShadow: '0 0 20px #FF7A00'
              }} />
            </div>
          </div>
        </div>
      </section>

      {/* --- NVIDIA TECH STACK --- */}
      <section className="scroll-section" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', minHeight: 'auto' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: '0.8rem', fontWeight: 800, color: '#FF7A00', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: '16px' }}>NVIDIA Intelligence Layer</h2>
            <p style={{ color: '#7A8694', maxWidth: '600px', margin: '0 auto', fontSize: '0.95rem' }}>Hardware-accelerated processing for institutional-grade sports intelligence.</p>
          </div>
          <div className="tech-nodes-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <TechNode icon={<Cpu size={24}/>} title="TensorRT" desc="Inference Opt" />
            <TechNode icon={<Database size={24}/>} title="DeepStream" desc="Video Intelligence" />
            <TechNode icon={<Layers size={24}/>} title="CUDA" desc="Parallel Compute" />
            <TechNode icon={<Target size={24}/>} title="Triton" desc="Model Serving" />
          </div>
        </div>
      </section>

      <style>{`
        .scan-line {
          animation: scan 4s linear infinite;
        }
        @keyframes scan {
          0% { top: -10%; }
          100% { top: 110%; }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        @media (max-width: 1024px) {
          .hero-grid, .coaching-grid, .motion-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          
          .motion-grid div[style*="padding: 64px"] {
            padding: 40px !important;
          }

          .hero-grid h1 {
            font-size: 3.5rem !important;
          }

          .hero-dashboard-widget {
            padding: 30px !important;
            border-radius: 24px !important;
          }
        }

        @media (max-width: 768px) {
          .hero-grid {
            text-align: center;
          }
          
          .hero-grid p {
            margin-left: auto !important;
            margin-right: auto !important;
          }

          .hero-grid div[style*="display: flex"] {
            justify-content: center;
          }

          .coaching-grid {
            display: flex !important;
            flex-direction: column-reverse;
          }

          .hero-grid h1 {
            font-size: 2.8rem !important;
          }

          .tech-nodes-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }

        @media (max-width: 480px) {
          .hero-grid h1 {
            font-size: 2.2rem !important;
          }
          
          .motion-grid div[style*="padding: 40px"] {
            padding: 24px !important;
          }

          .hero-grid div[style*="gap: 20px"] {
            flex-direction: column !important;
            width: 100%;
          }

          .hero-grid button {
            width: 100%;
            justify-content: center;
          }

          .hero-dashboard-widget {
            padding: 20px !important;
            border-radius: 20px !important;
          }

          .hero-dashboard-widget div[style*="font-size: 2.5rem"] {
            font-size: 2rem !important;
          }

          .tech-nodes-grid {
            grid-template-columns: 1fr !important;
          }

          .coaching-grid h2 {
            font-size: 2.2rem !important;
          }

          .motion-grid h2 {
            font-size: 2.2rem !important;
          }
        }
      `}</style>
      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </div>
  );
};

// --- SUB-COMPONENTS ---

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div style={{ 
    padding: '48px', 
    borderRadius: '32px', 
    background: 'rgba(255,255,255,0.02)', 
    border: '1px solid rgba(255,255,255,0.05)',
    transition: 'all 0.3s ease',
    cursor: 'default'
  }} onMouseEnter={(e) => {
    e.currentTarget.style.border = '1px solid rgba(255,122,0,0.3)';
    e.currentTarget.style.transform = 'translateY(-10px)';
  }} onMouseLeave={(e) => {
    e.currentTarget.style.border = '1px solid rgba(255,255,255,0.05)';
    e.currentTarget.style.transform = 'translateY(0)';
  }}>
    <div style={{ color: '#FF7A00', marginBottom: '24px' }}>{icon}</div>
    <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: '1.5rem', fontWeight: 700, marginBottom: '16px', color: '#fff', letterSpacing: '-0.02em' }}>{title}</h3>
    <p style={{ color: '#A3AAB4', fontSize: '0.95rem', lineHeight: 1.6 }}>{desc}</p>
  </div>
);

const TechNode = ({ icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div style={{ 
    background: 'rgba(255,255,255,0.01)', 
    border: '1px solid rgba(255,255,255,0.05)', 
    padding: '32px 24px', 
    borderRadius: '24px', 
    textAlign: 'center',
    transition: 'all 0.3s ease'
  }} onMouseEnter={(e) => {
    e.currentTarget.style.background = 'rgba(255,122,0,0.05)';
    e.currentTarget.style.border = '1px solid rgba(255,122,0,0.2)';
  }} onMouseLeave={(e) => {
    e.currentTarget.style.background = 'rgba(255,255,255,0.01)';
    e.currentTarget.style.border = '1px solid rgba(255,255,255,0.05)';
  }}>
    <div style={{ color: 'rgba(255,122,0,0.5)', marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>{icon}</div>
    <div style={{ fontFamily: "'Sora', sans-serif", fontSize: '1rem', fontWeight: 700, color: '#fff' }}>{title}</div>
    <div style={{ fontSize: '0.65rem', color: '#7A8694', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>{desc}</div>
  </div>
);

export default StriventProductPage;
