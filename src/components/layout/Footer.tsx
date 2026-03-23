import React, { useState, useEffect } from 'react';
import { ArrowRight, Facebook, Twitter, Youtube, Linkedin, Check } from 'lucide-react';

interface FooterLink {
  label: string;
  id: string;
  type: 'section' | 'page' | 'link';
}



interface FooterProps {
  page: string;
  setPage: (page: string) => void;
}

export default function Footer({ page, setPage }: FooterProps) {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const hasSubscribed = localStorage.getItem('striventai_newsletter_subscribed');
    if (hasSubscribed === 'true') {
      setSubscribed(true);
    }
  }, []);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('https://formspree.io/f/mwvrwvbw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      if (response.ok) {
        setSubscribed(true);
        localStorage.setItem('striventai_newsletter_subscribed', 'true');
      }
    } catch (error) {
      console.error('Newsletter error:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleNav = (item: FooterLink) => {
    if (item.id === '#') return;

    if (item.type === 'page') {
      setPage(item.id);
      window.scrollTo(0, 0);
    } else if (item.type === 'section') {
      if (page !== 'home') {
        setPage('home');
        setTimeout(() => scrollToSection(item.id), 100);
      } else {
        scrollToSection(item.id);
      }
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{
      backgroundImage: `linear-gradient(to bottom, 
        rgba(5, 6, 8, 1) 0%, 
        rgba(5, 6, 8, 0.95) 20%, 
        rgba(5, 6, 8, 0.85) 100%), 
        url('/images/footer_bg.png')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      padding: '120px 0 60px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* TOP SECTION: Heading & Bullet Points in a Liquid Capsule */}
        <div style={{
          position: 'relative',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 122, 0, 0.15)',
          borderRadius: '1000px',
          padding: '80px 100px',
          overflow: 'hidden',
          marginBottom: 100,
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
        }} className="footer-capsule">
          
          {/* Liquid Fill 50% */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '50%',
            background: 'linear-gradient(to bottom, #FF7A00, #E66000)',
            zIndex: 0,
            opacity: 0.9,
          }}>
            {/* Animated Wave Surface */}
            <div style={{
              position: 'absolute',
              top: -40,
              left: 0,
              width: '200%',
              height: 44,
              zIndex: 1,
            }}>
              <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                animation: 'waveMove 10s linear infinite',
              }}>
                <path 
                  d="M0,60 C300,0 300,120 600,60 C900,0 900,120 1200,60 L1200,120 L0,120 Z" 
                  fill="#FF7A00" 
                  opacity="1" 
                />
              </svg>
              <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{
                position: 'absolute',
                top: 5,
                left: 0,
                width: '100%',
                height: '100%',
                animation: 'waveMove 15s linear infinite reverse',
                opacity: 0.4
              }}>
                <path 
                  d="M0,60 C300,120 300,0 600,60 C900,120 900,0 1200,60 L1200,120 L0,120 Z" 
                  fill="#FF9A2A" 
                />
              </svg>
            </div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative',
            zIndex: 2,
            gap: 40,
          }} className="footer-top">
            
            <div style={{ maxWidth: 550 }}>
              <h2 style={{
                fontFamily: "'Sora', sans-serif",
                fontSize: 'clamp(2.4rem, 6vw, 4rem)',
                color: '#fff',
                fontWeight: 800,
                lineHeight: 1.05,
                margin: 0,
                letterSpacing: '-0.04em'
              }}>
                Every beat <br />
                counts towards <br />
                <span style={{ 
                  color: '#fff',
                  textShadow: '0 0 30px rgba(255,122,0,0.8), 0 0 10px rgba(0,0,0,0.5)',
                }}>your peak</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', marginLeft: 20 }}>
                  <ArrowRight size={40} strokeWidth={2.5} color="#fff" />
                </span>
              </h2>
            </div>

            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-end' }}>
              <ul style={{ 
                listStyle: 'none', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: 16, 
                color: '#fff',
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.1rem',
                fontWeight: 500,
                textAlign: 'right'
              }}>
                <li><span style={{ color: '#FFD700', fontWeight: 800, textShadow: '0 0 10px rgba(0,0,0,0.3)' }}>Live</span> biometric data streaming</li>
                <li><span style={{ color: '#FFD700', fontWeight: 800, textShadow: '0 0 10px rgba(0,0,0,0.3)' }}>94%</span> injury prediction accuracy</li>
                <li><span style={{ color: '#FFD700', fontWeight: 800, textShadow: '0 0 10px rgba(0,0,0,0.3)' }}>Pro Level</span> analytics for everyone</li>
              </ul>
              
              <button style={{
                marginTop: 12,
                padding: '16px 40px',
                background: '#000',
                color: '#fff',
                border: '1px solid #FF7A00',
                borderRadius: 100,
                fontFamily: "'Sora', sans-serif",
                fontWeight: 700,
                fontSize: '1.10rem',
                cursor: 'pointer',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
                transition: 'all 0.3s ease',
                position: 'relative',
                zIndex: 10,
              }}
              onClick={() => handleNav({label: 'Contact', id: 'contact', type: 'section'})}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.background = '#FF7A00';
                e.currentTarget.style.color = '#000';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = '#000';
                e.currentTarget.style.color = '#fff';
              }}
              >
                Start tracking today
              </button>
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: Newsletter Bar */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 24,
          padding: '24px 40px',
          display: 'flex',
          justifyContent: subscribed ? 'center' : 'space-between',
          alignItems: 'center',
          marginBottom: 80,
          gap: 32,
          minHeight: 104,
        }} className="footer-newsletter">
          {subscribed ? (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 12, 
              color: '#4CAF50',
              fontFamily: "'Sora', sans-serif",
              fontWeight: 700,
              fontSize: '1.2rem',
              animation: 'fadeIn 0.5s ease forwards'
            }}>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'rgba(76, 175, 80, 0.1)',
                border: '2px solid #4CAF50',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Check size={20} strokeWidth={3} />
              </div>
              Thanks for subscribing!
            </div>
          ) : (
            <>
              <p style={{ color: '#A3AAB4', fontSize: '1.1rem', margin: 0, fontWeight: 400 }}>
                Pro performance insights once a week on how to peak.
              </p>
              <form 
                onSubmit={handleNewsletterSubmit}
                className="newsletter-form-group" 
                style={{ display: 'flex', gap: 12, flex: 1, maxWidth: 500 }}
              >
                <input 
                  type="email" 
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address" 
                  style={{
                    background: 'rgba(5, 6, 8, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 12,
                    padding: '14px 20px',
                    color: '#fff',
                    fontSize: '0.95rem',
                    flex: 1,
                    outline: 'none',
                    fontFamily: "'Inter', sans-serif"
                  }} 
                />
                <button 
                  type="submit"
                  disabled={loading}
                  style={{
                    background: 'transparent',
                    color: '#fff',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: 12,
                    padding: '14px 28px',
                    fontWeight: 600,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    opacity: loading ? 0.7 : 1
                  }}
                  onMouseEnter={e => { if(!loading) e.currentTarget.style.borderColor = '#FF7A00' }}
                  onMouseLeave={e => { if(!loading) e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)' }}
                >
                  {loading ? 'Sending...' : 'Sign up!'}
                </button>
              </form>
            </>
          )}
        </div>

        {/* BOTTOM SECTION: Links Matrix in Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 24,
          marginBottom: 50,
        }} className="footer-links-grid">
          
          {/* Box 1: Logo & Description */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: 24,
            padding: '32px',
            backdropFilter: 'blur(10px)',
            gridColumn: 'span 1',
          }}>
            <img 
              src="/striventailogo.svg" 
              alt="StriventAI" 
              style={{ 
                height: '64px', 
                marginBottom: '24px',
                filter: 'drop-shadow(0 0 15px rgba(255, 122, 0, 0.45))' 
              }} 
            />
            <p style={{ 
              color: '#A3AAB4', 
              fontSize: '0.9rem', 
              lineHeight: 1.6,
              margin: 0 
            }}>
              Transforming biometrics into actionable insights. Neural optimization and predictive analytics for elite athletic performance.
            </p>
          </div>

          {[
            {
              category: 'Platform',
              links: [
                { label: 'Features', id: 'features', type: 'section' },
                { label: 'Workflow', id: 'how-it-works', type: 'section' },
                { label: 'Dashboard', id: 'dashboard', type: 'section' },
                { label: 'Performance', id: 'metrics', type: 'section' },
              ] as FooterLink[]
            },
            {
              category: 'Product',
              links: [
                { label: 'AI Solution', id: 'solution', type: 'section' },
                { label: 'Intelligence', id: 'ai', type: 'section' },
                { label: 'Use Cases', id: 'use-cases', type: 'section' },
                { label: 'Strivex', id: 'strivex', type: 'page' },
              ] as FooterLink[]
            },
            {
              category: 'Resources',
              links: [
                { label: 'Insights', id: 'blog', type: 'section' },
                { label: 'Pricing', id: 'cta', type: 'section' },
                { label: 'Support FAQ', id: 'faq', type: 'section' },
                { label: 'Contact Us', id: 'contact', type: 'section' },
              ] as FooterLink[]
            }
          ].map((group) => (
            <div key={group.category} style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: 24,
              padding: '32px',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
              e.currentTarget.style.borderColor = 'rgba(255, 122, 0, 0.2)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
            }}>
              <h4 style={{
                fontFamily: "'Sora', sans-serif", fontSize: '1rem',
                color: '#fff', fontWeight: 600, marginBottom: 24
              }}>
                {group.category}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
                {group.links.map(link => (
                  <li key={link.label}>
                    <button 
                      onClick={() => handleNav(link)}
                      style={{
                        color: '#A3AAB4', fontSize: '0.92rem', textDecoration: 'none',
                        transition: 'color 0.2s ease', fontWeight: 400,
                        textAlign: 'left', padding: 0, border: 'none', background: 'none',
                        cursor: link.id === '#' ? 'default' : 'pointer'
                      }}
                      onMouseEnter={e => { if(link.id !== '#') e.currentTarget.style.color = '#FF7A00' }}
                      onMouseLeave={e => { if(link.id !== '#') e.currentTarget.style.color = '#A3AAB4' }}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* SOCIAL MEDIA SECTION */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '24px',
          marginBottom: '40px',
        }} className="footer-socials">
          {[
            { icon: Facebook, label: 'Facebook', url: 'https://www.facebook.com/striventai/' },
            { 
              icon: (props: any) => (
                <svg 
                  width={props.size || 20} 
                  height={props.size || 20} 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M4 2h4l4.5 6L16.5 2h4L13 11l8 11h-4l-5.5-8L7.5 22h-4l7-10L4 2z" />
                </svg>
              ), 
              label: 'X',
              url: 'https://x.com/striventai'
            },
            { icon: Youtube, label: 'Youtube', url: 'https://www.youtube.com/@Striventai' },
            { 
              icon: (props: any) => (
                <svg 
                  width={props.size || 20} 
                  height={props.size || 20} 
                  viewBox="0 0 24 24" 
                  fill="currentColor"
                >
                  <path d="M12.017 0C5.385 0 0 5.385 0 12.017c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.162 0 7.398 2.966 7.398 6.93 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.631 0 12.017-5.385 12.017-12.017C24.034 5.385 18.648 0 12.017 0z"/>
                </svg>
              ), 
              label: 'Pinterest',
              url: 'https://www.pinterest.com/Striventai/'
            },
            { icon: Linkedin, label: 'Linked in', url: 'https://www.linkedin.com/company/strivent-ai-labs/' },
          ].map((social, i) => {
            const Icon = social.icon;
            return (
              <a 
                key={i}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="social-icon-link"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                }}
              >
                <Icon size={20} />
              </a>
            );
          })}
        </div>

        {/* COPYRIGHT SECTION */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: '8px',
          position: 'relative',
          zIndex: 10,
        }}>
          <img 
            src="/striventailogo.svg" 
            alt="StriventAI Logo" 
            style={{ 
              height: '52px', 
              width: 'auto', 
              marginBottom: '8px',
              filter: 'drop-shadow(0 0 12px rgba(255, 122, 0, 0.45))'
            }} 
          />
          <p style={{
            color: '#8A8F98',
            fontSize: '0.85rem',
            margin: 0,
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            letterSpacing: '0.02em'
          }}>
            &copy; {new Date().getFullYear()} <span style={{ color: '#fff', fontWeight: 600 }}>STRIVENTAI</span>. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[
              { label: 'Privacy Policy', id: 'privacy' },
              { label: 'Terms of Service', id: 'terms' },
              { label: 'Cookie Policy', id: 'cookies' }
            ].map(item => (
              <button 
                key={item.label} 
                onClick={() => {
                  if (item.id !== '#') {
                    setPage(item.id);
                    window.scrollTo(0, 0);
                  }
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: item.id === '#' ? 'default' : 'pointer',
                  color: '#525866',
                  fontSize: '0.75rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  fontFamily: "'Inter', sans-serif"
                }}
                onMouseEnter={e => { if(item.id !== '#') e.currentTarget.style.color = '#FF7A00' }}
                onMouseLeave={e => { if(item.id !== '#') e.currentTarget.style.color = '#525866' }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

      {/* 5. Massive Background Logo */}
      <div style={{
        position: 'absolute',
        bottom: -30,
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: 'clamp(5rem, 18vw, 15rem)',
        fontFamily: "'Sora', sans-serif",
        fontWeight: 900,
        color: 'transparent',
        WebkitTextStroke: '1px rgba(255, 122, 0, 0.05)',
        letterSpacing: '0.05em',
        pointerEvents: 'none',
        zIndex: 0,
        textTransform: 'uppercase',
        whiteSpace: 'nowrap'
      }}>
        STRIVENTAI
      </div>

      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes waveMove {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @media (max-width: 1024px) {
          footer { padding-top: 20px !important; }
          .footer-capsule { padding: 60px 40px !important; border-radius: 40px !important; }
          .footer-top { flex-direction: column !important; gap: 40px !important; text-align: left !important; }
          .footer-top > div:nth-child(2) { text-align: left !important; align-items: flex-start !important; }
          .footer-newsletter { flex-direction: column !important; align-items: stretch !important; padding: 30px !important; text-align: center; }
          .newsletter-form-group { flex-direction: column !important; }
          .footer-links-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .footer-capsule { padding: 40px 24px !important; border-radius: 24px !important; }
          .footer-newsletter { padding: 24px 16px !important; border-radius: 16px !important; }
          .footer-links-grid { grid-template-columns: 1fr !important; }
        }

        .social-icon-link {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #A3AAB4;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .social-icon-link:hover {
          color: #FF7A00;
          background: rgba(255, 122, 0, 0.1);
          border-color: rgba(255, 122, 0, 0.4);
          transform: translateY(-8px) scale(1.1);
          box-shadow: 0 15px 30px rgba(255, 122, 0, 0.15), 
                      0 0 15px rgba(255, 122, 0, 0.1);
        }

        .social-icon-link:active {
          transform: translateY(-2px) scale(0.95);
        }
      `}</style>
    </footer>
  );
}
