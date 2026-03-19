import React from 'react';

export default function ECGMarquee({ reverse = false }) {
  // A single heartbeat segment
  const ecgPath = "M0 20 L20 20 L25 5 L30 35 L35 20 L50 20 L55 20 L60 0 L65 40 L70 20 L90 20 L110 20";
  
  return (
    <div style={{
      width: '100%',
      height: '100px',
      background: '#040608',
      overflow: 'hidden',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      borderTop: '1.5px solid rgba(255,122,0,0.12)',
      borderBottom: '1.5px solid rgba(255,122,0,0.12)',
      zIndex: 20,
      margin: '0', 
    }}>
      {/* Background Static Path (Faint) */}
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        opacity: 0.08,
        pointerEvents: 'none',
        justifyContent: 'center',
      }}>
        <div style={{ display: 'flex' }}>
          {Array.from({ length: 40 }).map((_, i) => (
            <svg key={`bg-${i}`} width="110" height="40" viewBox="0 0 110 40" style={{ flexShrink: 0 }}>
              <path d={ecgPath} fill="none" stroke="#FF7A00" strokeWidth="1" />
            </svg>
          ))}
        </div>
      </div>

      {/* The Scanning Pulse */}
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        zIndex: 5,
        justifyContent: 'center',
        /* Conditional mask direction based on reverse prop */
        WebkitMaskImage: `linear-gradient(${reverse ? '270deg' : '90deg'}, transparent 0%, rgba(0,0,0,0.8) 40%, #fff 50%, rgba(0,0,0,0.8) 60%, transparent 100%)`,
        maskImage: `linear-gradient(${reverse ? '270deg' : '90deg'}, transparent 0%, rgba(0,0,0,0.8) 40%, #fff 50%, rgba(0,0,0,0.8) 60%, transparent 100%)`,
        maskSize: '200% 100%',
        WebkitMaskSize: '200% 100%',
        animation: `${reverse ? 'scanPulseReverse' : 'scanPulseForward'} 8s linear infinite`,
      }}>
        <div style={{ display: 'flex' }}>
          {Array.from({ length: 40 }).map((_, i) => (
            <svg key={`pulse-${i}`} width="110" height="40" viewBox="0 0 110 40" style={{ flexShrink: 0 }}>
              <path
                d={ecgPath}
                fill="none"
                stroke="#FF7A00"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: 'drop-shadow(0 0 10px #FF7A00) drop-shadow(0 0 20px rgba(255,122,0,0.7))',
                }}
              />
            </svg>
          ))}
        </div>
      </div>

      {/* Leading Alpha Scan Dot */}
      <div style={{
        position: 'absolute',
        width: '4px',
        height: '40px',
        background: '#FF7A00',
        boxShadow: '0 0 30px 6px #FF7A00',
        animation: `${reverse ? 'scanDotReverse' : 'scanDotForward'} 8s linear infinite`,
        zIndex: 10,
        opacity: 0.9,
      }} />

      <style>{`
        @keyframes scanPulseForward {
          0% { mask-position: 180% 0; -webkit-mask-position: 180% 0; }
          100% { mask-position: -80% 0; -webkit-mask-position: -80% 0; }
        }
        @keyframes scanPulseReverse {
          0% { mask-position: -80% 0; -webkit-mask-position: -80% 0; }
          100% { mask-position: 180% 0; -webkit-mask-position: 180% 0; }
        }
        @keyframes scanDotForward {
          0% { left: -10%; opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { left: 110%; opacity: 0; }
        }
        @keyframes scanDotReverse {
          0% { left: 110%; opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { left: -10%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
