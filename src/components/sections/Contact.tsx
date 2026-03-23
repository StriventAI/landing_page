import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Instagram, Youtube, Twitter, Facebook, Globe, Check, Linkedin } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

export default function Contact() {
  const [selectedInterests, setSelectedInterests] = useState(['Performance Analytics']);
  const [selectedBudget, setSelectedBudget] = useState('$5k-$10k');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [sliderValue, setSliderValue] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    organization: '',
    email: '',
    message: ''
  });

  const interests = ['Performance Analytics', 'Injury Prevention', 'Team Management', 'Wearable Integration', 'Custom AI Models'];
  const budgets = ['$5k-$10k', '$10k-$25k', '$25k-$50k', '$50k-$100k', '$100k+'];

  useEffect(() => {
    // We want the form to be available on reload now, instead of persisting the thank you message
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isVerified) return;
    setLoading(true);

    try {
      const response = await fetch('https://formspree.io/f/mwvrwvpw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          interests: selectedInterests.join(', '),
          budget: selectedBudget
        })
      });

      if (response.ok) {
        setSubmitted(true);
        
        // Return to form after 5 seconds and reset fields
        setTimeout(() => {
          setSubmitted(false);
          setFormData({
            name: '',
            phone: '',
            organization: '',
            email: '',
            message: ''
          });
          setIsVerified(false);
          setSliderValue(0);
        }, 5000);
      }
    } catch (error) {
      console.error('Contact error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="scroll-section" style={{
      background: '#050608',
      position: 'relative',
      zIndex: 15,
      padding: '120px 0',
      display: 'block', // Overriding flex from scroll-section for custom layout
      height: 'auto',
      minHeight: '100vh',
    }}>
      
      {/* Background radial glows */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '120%', height: 600,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(255, 122, 0, 0.08) 0%, transparent 70%)',
        zIndex: 0, pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Header */}
        <SectionHeading
          label="Get In Touch"
          title={<>Ready <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>to Lead?</span></>}
          subtitle="Connect With Our Performance Experts"
          align="center"
          marginBottom={80}
        />

        {/* Main Form Area */}
        {submitted ? (
          <div style={{
            background: 'rgba(76, 175, 80, 0.05)',
            border: '1px solid rgba(76, 175, 80, 0.2)',
            borderRadius: 32,
            padding: '80px 40px',
            textAlign: 'center',
            marginBottom: 120,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            animation: 'fadeIn 0.6s ease'
          }}>
            <div style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'rgba(76, 175, 80, 0.1)',
              border: '3px solid #4CAF50',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#4CAF50',
              marginBottom: 16
            }}>
              <Check size={40} strokeWidth={3} />
            </div>
            <h3 style={{ 
              fontFamily: "'Sora', sans-serif", 
              fontSize: '2rem', 
              fontWeight: 800, 
              color: '#fff', 
              margin: 0 
            }}>Request Received!</h3>
            <p style={{ 
              color: '#A3AAB4', 
              fontSize: '1.1rem', 
              maxWidth: 500, 
              lineHeight: 1.6 
            }}>
              Thanks for reaching out! Our performance experts will review your overview and get back to you within 24 hours.
            </p>
          </div>
        ) : (
          <form 
            onSubmit={handleSubmit}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.5fr 1fr',
              gap: 60,
              marginBottom: 120,
            }} 
            className="contact-main-grid"
          >
            
            {/* Left: Input Fields */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                <div className="input-field">
                  <label style={labelStyle}>Name <span style={reqStyle}>Required</span></label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your name" style={inputStyle} />
                </div>
                <div className="input-field">
                  <label style={labelStyle}>Phone Number <span style={reqStyle}>Required</span></label>
                  <input type="text" name="phone" required value={formData.phone} onChange={handleChange} placeholder="Enter your phone number" style={inputStyle} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                <div className="input-field">
                  <label style={labelStyle}>Organization Name <span style={reqStyle}>Required</span></label>
                  <input type="text" name="organization" required value={formData.organization} onChange={handleChange} placeholder="Enter your organization" style={inputStyle} />
                </div>
                <div className="input-field">
                  <label style={labelStyle}>Your Email <span style={reqStyle}>Required</span></label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="Enter your email address" style={inputStyle} />
                </div>
              </div>

              <div className="input-field">
                <label style={labelStyle}>Brief Project Overview <span style={reqStyle}>Required</span></label>
                <textarea name="message" required value={formData.message} onChange={handleChange} placeholder="Enter your message or project overview..." style={{ ...inputStyle, height: 160, resize: 'none', paddingTop: 16 }} />
              </div>

              <button 
                type="submit"
                disabled={loading || !isVerified}
                style={{
                  background: isVerified ? '#FF7A00' : 'rgba(255, 122, 0, 0.3)',
                  color: isVerified ? '#000' : 'rgba(255, 255, 255, 0.3)',
                  border: 'none',
                  borderRadius: 100,
                  padding: '20px 0',
                  fontFamily: "'Sora', sans-serif",
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  cursor: (loading || !isVerified) ? 'not-allowed' : 'pointer',
                  boxShadow: isVerified ? '0 10px 30px rgba(255, 122, 0, 0.3)' : 'none',
                  transition: 'all 0.3s ease',
                  opacity: loading ? 0.7 : 1
                }}
                onMouseEnter={e => {
                  if (!loading && isVerified) {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 122, 0, 0.4)';
                    e.currentTarget.style.background = '#FF8C20';
                  }
                }}
                onMouseLeave={e => {
                  if (!loading && isVerified) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 122, 0, 0.3)';
                    e.currentTarget.style.background = '#FF7A00';
                  }
                }}
              >
                {!isVerified ? 'Complete Verification to Proceed' : (loading ? 'Submitting...' : 'Submit The Request')}
              </button>
            </div>

            {/* Right: Selectors */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
              <div>
                <h4 style={subHeaderStyle}>I'm Interested In...</h4>
                <div style={tagGridStyle}>
                  {interests.map(item => (
                    <button 
                      key={item}
                      type="button"
                      onClick={() => setSelectedInterests(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item])}
                      style={selectedInterests.includes(item) ? activeTagStyle : tagStyle}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={subHeaderStyle}>Project Budget (USD)</h4>
                <div style={tagGridStyle}>
                  {budgets.map(item => (
                    <button 
                      key={item}
                      type="button"
                      onClick={() => setSelectedBudget(item)}
                      style={selectedBudget === item ? activeTagStyle : tagStyle}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* UNIQUE NEURAL VERIFICATION */}
              <div style={{ marginTop: 'auto' }}>
                <div style={{ 
                  background: 'rgba(255, 122, 0, 0.03)', 
                  border: '1px solid rgba(255, 122, 0, 0.15)', 
                  borderRadius: '24px', 
                  padding: '24px',
                  boxShadow: isVerified ? '0 0 30px rgba(76, 175, 80, 0.1)' : 'none',
                  transition: 'all 0.5s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      fontWeight: 800, 
                      color: isVerified ? '#4CAF50' : '#A3AAB4',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase'
                    }}>
                      {isVerified ? 'Neural Sync Confirmed' : 'Slide to Sync Neural Link'}
                    </span>
                    {isVerified ? (
                      <Check size={16} color="#4CAF50" strokeWidth={3} />
                    ) : (
                      <span style={{ fontSize: '0.7rem', color: '#FF7A00', fontWeight: 700 }}>{sliderValue}%</span>
                    )}
                  </div>

                  <div style={{ 
                    height: '48px', 
                    background: 'rgba(5, 6, 8, 0.6)', 
                    borderRadius: '24px', 
                    position: 'relative',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 4px'
                  }}>
                    {/* Track Background Text */}
                    {!isVerified && (
                      <div style={{ 
                        position: 'absolute', width: '100%', textAlign: 'center', 
                        fontSize: '0.7rem', color: 'rgba(255,255,255,0.1)', fontWeight: 800,
                        pointerEvents: 'none'
                      }}>
                        &gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;
                      </div>
                    )}
                    
                    {/* Progress Fill */}
                    <div style={{ 
                      height: '40px', 
                      borderRadius: '20px',
                      background: isVerified ? 'rgba(76, 175, 80, 0.2)' : 'linear-gradient(90deg, #FF7A00, #FF9A2A)',
                      width: isVerified ? '100%' : `${Math.max(sliderValue, 8)}%`,
                      transition: isVerified ? 'width 0.5s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
                      boxShadow: isVerified ? 'none' : '0 0 20px rgba(255, 122, 0, 0.2)'
                    }} />

                    {/* Hidden Range Input */}
                    <input 
                      type="range" 
                      min="0" max="100" 
                      value={sliderValue} 
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        if (!isVerified) {
                          setSliderValue(val);
                          if (val >= 100) {
                            setIsVerified(true);
                            setSliderValue(100);
                          }
                        }
                      }}
                      onMouseUp={() => {
                        if (!isVerified) setSliderValue(0);
                      }}
                      onTouchEnd={() => {
                        if (!isVerified) setSliderValue(0);
                      }}
                      style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        opacity: 0, cursor: isVerified ? 'default' : 'grab',
                        zIndex: 10
                      }}
                    />

                    {/* Draggable Handle Visual */}
                    {!isVerified && (
                      <div style={{ 
                        position: 'absolute', 
                        left: `calc(${sliderValue}% - 18px)`, 
                        marginLeft: sliderValue < 10 ? '22px' : '0',
                        width: '36px', height: '36px', borderRadius: '50%',
                        background: '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 4px 15px rgba(0,0,0,1)',
                        pointerEvents: 'none',
                        transition: 'left 0.1s ease',
                        zIndex: 5
                      }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FF7A00' }} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* Bottom Info Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(350px, 1fr) 2fr',
          gap: 40,
          background: 'rgba(28, 32, 39, 0.4)',
          borderRadius: 32,
          padding: 40,
          border: '1px solid rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
        }} className="contact-info-section">
          
          {/* Info Card */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: '1.2rem', fontWeight: 600, color: '#fff', marginBottom: 32 }}>Contact Information</h3>
              
              <div style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: "'Sora', sans-serif", letterSpacing: '0.1em', color: '#fff', marginBottom: 40 }}>
                Strivent AI Labs Inc<span style={{ color: '#FF7A00' }}>.</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div style={infoRowStyle}><div style={iconBoxStyle}><Phone size={18} /></div> +15672692937</div>
                <div style={infoRowStyle}><div style={iconBoxStyle}><Mail size={18} /></div> hello@striventai.com</div>
                <div style={infoRowStyle}><div style={iconBoxStyle}><MapPin size={18} /></div> 611 Wilshire Blvd, Suite 900, LA, CA 90017, USA</div>
                <div style={infoRowStyle}><div style={iconBoxStyle}><Globe size={18} /></div> Est. 2023 August 22</div>
              </div>
            </div>

            <div style={{ marginTop: 60 }}>
              <p style={{ color: '#A3AAB4', fontSize: '0.9rem', marginBottom: 24 }}>Optimize Your Potential with AI-Driven<br />Performance Solutions</p>
              <div style={{ display: 'flex', gap: 16 }}>
                <a href="https://www.facebook.com/striventai/" target="_blank" rel="noopener noreferrer" style={socialIconStyle}><Facebook size={18} /></a>
                <a href="https://x.com/striventai" target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 2h4l4.5 6L16.5 2h4L13 11l8 11h-4l-5.5-8L7.5 22h-4l7-10L4 2z" /></svg>
                </a>
                <a href="https://www.youtube.com/@Striventai" target="_blank" rel="noopener noreferrer" style={socialIconStyle}><Youtube size={18} /></a>
                <a href="https://www.pinterest.com/Striventai/" target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.017 0C5.385 0 0 5.385 0 12.017c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.162 0 7.398 2.966 7.398 6.93 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.631 0 12.017-5.385 12.017-12.017C24.034 5.385 18.648 0 12.017 0z"/></svg>
                </a>
                <a href="https://www.linkedin.com/company/strivent-ai-labs/" target="_blank" rel="noopener noreferrer" style={socialIconStyle}><Linkedin size={18} /></a>
              </div>
            </div>
          </div>

          {/* Interactive Map */}
          <div style={{ 
            borderRadius: 24, 
            overflow: 'hidden', 
            height: 500,
            border: '1px solid rgba(255, 122, 0, 0.2)',
            background: '#141a24',
            position: 'relative',
          }} className="contact-image-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101408.2330101648!2d-122.151307!3d37.4116245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb0a833c690d1%3A0x6b3f7955fa983144!2sSilicon%20Valley%2C%20CA!5e0!3m2!1sen!2sus!4v1710123456789!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ 
                border: 0, 
                filter: 'invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)', // Cinematic dark theme filter
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="STRIVENTAI HQ Location"
            ></iframe>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 1024px) {
          #contact { padding: 40px 0 10px !important; min-height: auto !important; }
          .contact-main-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
            margin-bottom: 32px !important;
          }
          .contact-info-section {
            grid-template-columns: 1fr !important;
            padding: 24px !important;
            gap: 32px !important;
          }
          .contact-image-container {
            height: 300px !important;
          }
        }
        @media (max-width: 600px) {
          #contact { padding: 30px 0 5px !important; }
          .contact-main-grid {
             margin-bottom: 24px !important;
          }
          .contact-main-grid .input-field div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

// Styling Constants
const labelStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontFamily: "'Inter', sans-serif",
  fontSize: '0.85rem',
  color: '#A3AAB4',
  marginBottom: 10,
};

const reqStyle: React.CSSProperties = {
  color: '#FF7A00',
  fontSize: '0.7rem',
  textTransform: 'uppercase',
  fontWeight: 700,
  letterSpacing: '0.05em'
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(20, 26, 36, 0.8)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: 12,
  padding: '16px 20px',
  color: '#fff',
  fontFamily: "'Inter', sans-serif",
  outline: 'none',
  transition: 'all 0.3s ease',
  fontSize: '0.95rem'
};

const subHeaderStyle: React.CSSProperties = {
  fontFamily: "'Sora', sans-serif",
  fontSize: '1rem',
  fontWeight: 600,
  color: '#fff',
  marginBottom: 24
};

const tagGridStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 12
};

const tagStyle: React.CSSProperties = {
  padding: '12px 24px',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: 100,
  color: '#A3AAB4',
  fontSize: '0.9rem',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
};

const activeTagStyle = {
  ...tagStyle,
  background: 'rgba(255, 122, 0, 0.15)',
  border: '1px solid #FF7A00',
  color: '#FF7A00',
  boxShadow: '0 0 15px rgba(255, 122, 0, 0.2)'
};

const infoRowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  color: '#E6EDF3',
  fontSize: '0.95rem',
  fontFamily: "'Inter', sans-serif"
};

const iconBoxStyle: React.CSSProperties = {
  width: 40, height: 40,
  borderRadius: 10,
  background: 'rgba(255, 122, 0, 0.1)',
  border: '1px solid rgba(255, 122, 0, 0.2)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: '#FF7A00'
};

const socialIconStyle: React.CSSProperties = {
  width: 38, height: 38,
  borderRadius: '50%',
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: '#A3AAB4',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
};
