import React, { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface CookieBannerProps {
  setPage?: (page: string) => void;
}

const CookieBanner: React.FC<CookieBannerProps> = ({ setPage }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted/declined
    const consent = localStorage.getItem('striventai_cookie_consent');
    if (!consent) {
      // Delay visibility for a smooth cinematic entry
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('striventai_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('striventai_cookie_consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: 24,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 9999,
      width: 'calc(100% - 48px)',
      maxWidth: 600,
      animation: 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
    }}>
      {/* Premium Glass Container */}
      <div style={{
        position: 'relative',
        background: 'rgba(14, 18, 26, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 122, 0, 0.3)',
        borderRadius: 24,
        padding: '24px 32px',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 20px rgba(255, 122, 0, 0.1)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: 20
      }}>
        
        {/* Subtle Orange Glow */}
        <div style={{
          position: 'absolute',
          top: -50,
          right: -50,
          width: 150,
          height: 150,
          background: 'radial-gradient(circle, rgba(255, 122, 0, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'flex-start', gap: 20 }}>
          <div style={{
            flexShrink: 0,
            width: 48,
            height: 48,
            borderRadius: 14,
            background: 'rgba(255, 122, 0, 0.1)',
            border: '1px solid rgba(255, 122, 0, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FF7A00'
          }}>
            <ShieldCheck size={24} />
          </div>

          <div style={{ flex: 1 }}>
            <h4 style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: '1.1rem',
              fontWeight: 700,
              color: '#fff',
              marginBottom: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              Cookie Consent
              <button 
                onClick={() => setIsVisible(false)}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: '#525866', 
                  cursor: 'pointer',
                  padding: 4,
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                onMouseLeave={e => e.currentTarget.style.color = '#525866'}
              >
                <X size={18} />
              </button>
            </h4>
            <p style={{
              color: '#A3AAB4',
              fontSize: '0.9rem',
              lineHeight: 1.6,
              margin: 0,
              fontFamily: "'Inter', sans-serif"
            }}>
              We use premium insights & cookies to optimize your performance analytics experience. 
              By accepting, you contribute to the overall data intelligence of the Strivent network.
              Read our <button 
                onClick={() => setPage?.('cookies')}
                style={{ background: 'none', border: 'none', padding: 0, color: '#FF7A00', textDecoration: 'underline', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit' }}
              >Cookies Policy</button> for more details.
            </p>
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button 
            onClick={handleDecline}
            style={{
              padding: '10px 20px',
              borderRadius: 12,
              background: 'transparent',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#A3AAB4',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontFamily: "'Sora', sans-serif"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#A3AAB4';
            }}
          >
            Essential Only
          </button>
          
          <button 
            onClick={handleAccept}
            style={{
              padding: '10px 24px',
              borderRadius: 12,
              background: 'linear-gradient(90deg, #FF7A00, #FF9A2A)',
              border: 'none',
              color: '#000',
              fontSize: '0.85rem',
              fontWeight: 800,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontFamily: "'Sora', sans-serif",
              boxShadow: '0 4px 15px rgba(255, 122, 0, 0.3)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(255, 122, 0, 0.4)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 122, 0, 0.3)';
            }}
          >
            Accept All insights
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  );
};

export default CookieBanner;
