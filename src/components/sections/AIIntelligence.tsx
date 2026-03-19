import React from 'react';
import { AI_CAPABILITIES } from '../../data/siteData';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { 
  CheckCircle2, 
  Cpu, 
  Zap, 
  Activity, 
  Moon, 
  BarChart3, 
  Navigation, 
  Heart, 
  Wind 
} from 'lucide-react';

/* AI network visualization */
function AINetwork() {
  interface NodeInfo {
    x: number;
    y: number;
    size: number;
    label: string;
    main?: boolean;
    icon: any;
    color: string;
  }

  const nodes: NodeInfo[] = [
    { x: 50, y: 50, size: 28, label: 'Core AI', main: true, icon: Cpu, color: '#FF7A00' },
    { x: 50, y: 10, size: 16, label: 'GPS', icon: Navigation, color: '#FF7A00' },
    { x: 80, y: 22, size: 16, label: 'HRV', icon: Activity, color: '#4CAF50' },
    { x: 95, y: 50, size: 16, label: 'O₂', icon: Wind, color: '#4CAF50' },
    { x: 80, y: 78, size: 16, label: 'Load', icon: BarChart3, color: '#4CAF50' },
    { x: 50, y: 90, size: 16, label: 'EMG', icon: Cpu, color: '#FF7A00' },
    { x: 20, y: 78, size: 16, label: 'Sleep', icon: Moon, color: '#4CAF50' },
    { x: 5,  y: 50, size: 16, label: 'HR', icon: Heart, color: '#4CAF50' },
    { x: 20, y: 22, size: 16, label: 'Speed', icon: Zap, color: '#FF7A00' },
  ];

  return (
    <div style={{ position: 'relative', width: '100%', paddingTop: '100%' }}>
      <svg
        viewBox="0 0 100 100"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
      >
        {/* Definition for glow filters */}
        <defs>
          <filter id="glow-orange" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-green" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Orbit Rings */}
        <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,122,0,0.1)" strokeWidth="0.5" strokeDasharray="1 2" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(76,175,80,0.1)" strokeWidth="0.5" strokeDasharray="1 2" />

        {/* Core Node */}
        <g>
          <circle
            cx="50" cy="50" r="10"
            fill="#FF7A00"
            style={{ filter: 'url(#glow-orange)' }}
          />
          <foreignObject x="44" y="44" width="12" height="12">
            <Cpu size={12} color="white" />
          </foreignObject>
        </g>

        {/* Rotating Group */}
        <g className="orbit-group">
          {nodes.slice(1).map((n, i) => (
            <g key={i}>
              {/* Connection Line */}
              <line
                x1="50" y1="50" x2={n.x} y2={n.y}
                stroke={n.color}
                strokeWidth="0.4"
                strokeOpacity="0.2"
                strokeDasharray="2 2"
              />

              {/* Satellite Node */}
              <g transform={`translate(${n.x}, ${n.y})`} className="satellite-node">
                <g className="counter-rotate" style={{ '--node-color': n.color } as React.CSSProperties}>
                  {/* Circle background */}
                  <circle
                    r={n.size / 2.5}
                    className="node-circle"
                    style={{ 
                      filter: n.color === '#FF7A00' ? 'url(#glow-orange)' : 'url(#glow-green)',
                      stroke: n.color
                    }}
                  />
                  
                  {/* Icon */}
                  <g className="node-icon-container">
                    <foreignObject 
                      x={-n.size / 5} 
                      y={-n.size / 5} 
                      width={n.size / 2.5} 
                      height={n.size / 2.5}
                      className="node-icon"
                      style={{ overflow: 'visible' }}
                    >
                      <n.icon size={n.size / 2.5} color={n.color} strokeWidth={2.5} />
                    </foreignObject>
                  </g>

                  {/* Label */}
                  <text
                    x="0"
                    y="1.2"
                    textAnchor="middle"
                    fontSize="3.8"
                    fontWeight="700"
                    className="node-label"
                    fontFamily="'Sora', sans-serif"
                  >
                    {n.label}
                  </text>
                </g>
              </g>
            </g>
          ))}
        </g>
      </svg>

      <style>{`
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes counter-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .orbit-group {
          animation: orbit 60s linear infinite;
          transform-origin: 50% 50%;
        }
        .counter-rotate {
          animation: counter-rotate 60s linear infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        
        svg:hover .orbit-group,
        svg:hover .counter-rotate {
          animation-play-state: paused;
        }

        .satellite-node {
          cursor: pointer;
        }
        
        .node-circle {
          fill: rgba(15, 18, 24, 0.9);
          stroke-width: 0.6;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .node-icon-container {
          transition: all 0.3s ease;
          opacity: 1;
        }

        .node-label {
          fill: white;
          opacity: 0;
          transition: all 0.3s ease;
          pointer-events: none;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Hover State */
        .satellite-node:hover .node-circle {
          fill: var(--node-color);
          r: 8.5;
          stroke-width: 0;
          filter: brightness(1.2) contrast(1.1);
        }

        .satellite-node:hover .node-icon-container {
          opacity: 0;
          transform: scale(0.5);
        }

        .satellite-node:hover .node-label {
          opacity: 1;
          font-size: 3.2px;
        }

        .satellite-node:hover {
          filter: drop-shadow(0 0 8px var(--node-color));
        }
      `}</style>
    </div>
  );
}

export default function AIIntelligence() {
  return (
    <section id="ai" className="scroll-section" style={{
      background: '#050608',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      zIndex: 9,
    }}>
      <img 
        src="/images/ai_biometrics.png"
        alt="Neural network biometrics visualization"
        loading="lazy"
        style={{
          position: 'absolute', inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.15,
          filter: 'blur(4px) saturate(1.2)',
          zIndex: 0,
        }} 
      />

        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px' }}>
        <SectionHeading
          label="AI Intelligence"
          title={<>Neural Intelligence <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>That Never Sleeps</span></>}
          subtitle="Our deep learning models are trained on millions of athlete data points — continuously refined to deliver unmatched predictive accuracy."
        />

        <div className="ai-main-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '56px',
          alignItems: 'center',
        }}>
          {/* Network viz */}
          <div className="ai-network-wrap" style={{ maxWidth: 540, margin: '0 auto', width: '100%' }}>
            <AINetwork />
          </div>

          {/* Capabilities list */}
          <div className="ai-caps-list">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {AI_CAPABILITIES.map((cap, i) => (
                <GlassCard key={i} padding="20px 24px" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ color: '#FF7A00', flexShrink: 0, marginTop: '2px' }}>
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 style={{
                      fontFamily: "'Sora', sans-serif",
                      fontWeight: 600, fontSize: '1rem',
                      color: '#E6EDF3', marginBottom: '6px',
                    }}>
                      {cap.title}
                    </h4>
                    <p style={{ color: '#A3AAB4', fontSize: '0.875rem', lineHeight: 1.65 }}>
                      {cap.desc}
                    </p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .ai-main-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .ai-network-wrap {
            max-width: 420px !important;
          }
        }
        @media (max-width: 600px) {
          .ai-main-grid {
            gap: 28px !important;
          }
          .ai-network-wrap {
            max-width: min(340px, 85vw) !important;
          }
          .ai-caps-list .glass-card,
          .ai-caps-list > div > div {
            padding: 16px !important;
            gap: 12px !important;
          }
        }
        @media (max-width: 400px) {
          .ai-network-wrap {
            max-width: 90vw !important;
          }
          #ai .container {
            padding: 60px 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
