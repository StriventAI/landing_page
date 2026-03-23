import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, X, Calendar, Clock, User } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

interface BlogPost {
  id: number;
  title: string;
  desc: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  img: string;
}

const INITIAL_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'The Future of AI in Athletic Recovery Systems',
    desc: 'Smart recovery systems combine real-time monitoring, predictive insights, and intelligent optimization to power the future of athletic performance.',
    content: `Athletic recovery is no longer just about ice baths and rest days. The integration of Artificial Intelligence is transforming how elite athletes bounce back from high-intensity training. By synthesizing data from wearable sensors, sleep trackers, and biochemical markers, our AI systems can now prescribe the exact duration and type of recovery needed for each individual athlete.

The "Neural Recovery Engine" monitors parasympathetic nervous system activity in real-time. If it detects signs of overtraining before the athlete even feels them, it automatically adjusts the next day's training load. This proactive approach has been shown to reduce soft-tissue injury rates by up to 45% in professional football environments.

Beyond simple load management, the STRIVENTAI platform utilizes multi-modal data fusion. By overlaying nutrition logs with deep-sleep stage analysis, we can pinpoint the exact metabolic window for peak protein synthesis. This allows athletes to optimize their caloric intake based on the specific physiological stress of their last session.

Looking ahead, we are exploring the use of AI to optimize hyperbaric and cryotherapy sessions. Conventional wisdom suggests set times for these treatments, but our research indicates that individual response curves vary wildly. By using real-time feedback loops, we can ensure that every minute of recovery is data-driven, hyper-personalized, and mathematically optimized for the next performance peak.

The ultimate goal is a closed-loop system where the environment itself from the smart-mattress temperature to the intensity of the recovery boots dynamically adapts to the athlete's immediate biological needs. We are not just helping athletes recover; we are engineering the perfect state of readiness.`,
    category: 'Recovery',
    date: 'Jan 15, 2026',
    readTime: '7 min read',
    author: 'Dr. Sarah Volkov',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    title: 'Predictive Injury Forecasting for Elite Teams',
    desc: 'How predictive forecasting lets coaching staffs anticipate load capacity, optimize training distribution, and integrate rest seamlessly.',
    content: `Predictive modeling is the new frontier in sports medicine. By analyzing historical injury data alongside current biometric trends, we can now assign a "Risk Score" to every movement an athlete makes. This isn't just about identifying if someone is tired; it's about pinpointing the exact moment their mechanics begin to deviate from their baseline.

Our forecasting algorithms use millions of data points from diverse sports including everything from the high-impact collisions of rugby to the repetitive stress of marathon running. This vast dataset allows the AI to recognize "Pre-Injury Patterns" that human coaches simply cannot see. These patterns often emerge 2-3 days before an actual injury occurs, manifesting as microscopic shifts in gait, force distribution, or heart rate variability.

The technical backbone of this system relies on Recurrent Neural Networks (RNNs) that specialize in time-series data. By treating an athlete's season as a single continuous data stream, we can identify when a specific training block is pushing a player toward a "Failure Point." 

When an athlete enters the 'Red Zone,' the coaching staff receives an instant alert on their mobile devices. These insights have revolutionized rotation strategies, allowing stars to play more minutes while simultaneously decreasing their risk of season-ending setbacks. In our latest pilot study with a top-tier basketball organization, we saw a 30% reduction in non-contact lower-limb injuries over a single season.

This shift from reactive medicine to proactive forecasting is the single greatest competitive advantage in modern sports. It ensures the best players are on the field when it matters most, protected by an invisible shield of data-driven foresight.`,
    category: 'Forecasting',
    date: 'Jan 13, 2026',
    readTime: '6 min read',
    author: 'Marcus Reid',
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 3,
    title: 'Integrating Biometric Data into Enterprise Operations',
    desc: 'A practical guide for sports organizations to adopt wearable data systems while maintaining reliability and maximizing competitive edge.',
    content: `Data is only valuable if it is actionable. For large sports organizations, the challenge isn't collecting biometric data; it's integrating it into daily operations without overwhelming the coaching staff. Our enterprise-grade dashboard acts as a central nervous system for team data, distilling billions of raw signals into high-level tactical advice.

Successful integration requires three pillars: Data Fidelity, Explainable AI, and Workflow Optimization. We ensure that every data point processed by the AI is clean and reliable, filtering out "noise" from poor sensor contact or external interference. More importantly, our 'Explainable AI' module doesn't just give a recommendation; it explains the 'Why' behind it.

For example, instead of just saying "Player X needs rest," the system might explain: "Reduced power output in the final 10% of sprints, coupled with an 8ms drop in HRV, suggests onset of central nervous system fatigue." This level of transparency builds trust between the technology and the coaching staff.

Workflow optimization is the final piece of the puzzle. We've designed our platform to integrate directly with existing coaching software and communication tools. Daily readiness reports are generated 30 minutes before the morning training session, giving the head coach a clear roadmap for the day's intensity levels.

This bridge between data scientists and head coaches is what sets winning organizations apart. By making AI an invisible but omniscient member of the staff, teams can focus on strategy while the technology handles the complex mathematics of physiological optimization. It turns an organization from a collection of athletes into a synchronized, high-performance machine.`,
    category: 'Biometrics',
    date: 'Jan 11, 2026',
    readTime: '6 min read',
    author: 'David Chen',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
  },
];

const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_POSTS);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [mobileIndex, setMobileIndex] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleNext = () => {
    if (isMobile) {
      setMobileIndex((prev) => (prev + 1) % INITIAL_POSTS.length);
    } else {
      setPosts((prev) => {
        const first = prev[0];
        return [...prev.slice(1), first];
      });
    }
  };

  const handlePrev = () => {
    if (isMobile) {
      setMobileIndex((prev) => (prev - 1 + INITIAL_POSTS.length) % INITIAL_POSTS.length);
    } else {
      setPosts((prev) => {
        const last = prev[prev.length - 1];
        return [last, ...prev.slice(0, prev.length - 1)];
      });
    }
  };

  const openModal = (post: BlogPost) => {
    setSelectedPost(post);
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedPost(null);
    document.body.style.overflow = 'auto';
    document.documentElement.style.overflow = 'auto';
  };

  const mobilePost = INITIAL_POSTS[mobileIndex];

  return (
    <section id="blog" className="scroll-section" style={{
      background: '#0B0E13', 
      padding: '120px 0',
      position: 'relative',
      zIndex: selectedPost ? 100000 : 10,
    } as React.CSSProperties}>
      <div className="container" style={{ maxWidth: 1300, margin: '0 auto', padding: isMobile ? '0 20px' : '0 40px', position: 'relative' }}>
        
        {/* Section Header */}
        <SectionHeading
          label="Insights"
          title={<>Latest from the <span style={{ color: '#FF7A00' }}>Lab</span></>}
        />

        {/* Desktop Carousel Navigation Arrows - hidden on mobile */}
        {!isMobile && (
          <button 
            onClick={handlePrev}
            className="blog-nav-btn left"
            style={{
              position: 'absolute',
              top: '55%',
              left: '16px',
              transform: 'translateY(-50%)',
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: '#FF7A00',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 30,
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            } as React.CSSProperties}
          >
            <ChevronLeft size={28} color="#000" strokeWidth={3} />
          </button>
        )}

        {!isMobile && (
          <button 
            onClick={handleNext}
            className="blog-nav-btn right"
            style={{
              position: 'absolute',
              top: '55%',
              right: '16px',
              transform: 'translateY(-50%)',
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: '#FF7A00',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 30,
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            } as React.CSSProperties}
          >
            <ChevronRight size={28} color="#000" strokeWidth={3} />
          </button>
        )}

        {/* Dynamic Card Display — Desktop */}
        {!isMobile && (
          <div 
            className="blog-card-grid" 
            style={{
              display: 'flex',
              gap: '24px',
              justifyContent: 'center',
              alignItems: 'stretch',
              position: 'relative',
              marginTop: '40px',
              transition: 'all 0.5s ease',
              perspective: '1000px',
            } as React.CSSProperties}
          >
            {posts.map((post, index) => {
              const isActive = index === 1;
              const scale = isActive ? 1.05 : 0.9;
              const opacity = isActive ? 1 : 0.6;
              const zIndex = isActive ? 10 : 1;
              
              return (
                <div 
                  key={post.id} 
                  className={`blog-card-swapper ${isActive ? 'card-active' : ''}`}
                  onClick={() => openModal(post)}
                  style={{
                    flex: '1',
                    minWidth: '320px',
                    maxWidth: '400px',
                    background: '#1D2127',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    border: `2px solid ${isActive ? '#FF7A00' : 'transparent'}`,
                    transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: 'pointer',
                    transform: `scale(${scale})`,
                    opacity: opacity,
                    zIndex: zIndex,
                    boxShadow: isActive ? '0 20px 50px rgba(0,0,0,0.6)' : 'none',
                  } as React.CSSProperties}
                >
                  <div style={{ position: 'relative', height: '240px', width: '100%' }}>
                    <img 
                      src={post.img} 
                      alt={`Illustration for ${post.title}`} 
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' } as React.CSSProperties} 
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, transparent 40%, rgba(29,33,39,1) 100%)' } as React.CSSProperties} />
                    <div style={{ position: 'absolute', top: '20px', left: '20px', background: '#FF7A00', color: '#000', padding: '6px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700 } as React.CSSProperties}>
                      {post.category}
                    </div>
                  </div>
                  <div style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: isActive ? '#FF7A00' : '#fff', marginBottom: '16px', lineHeight: 1.4, transition: 'color 0.3s ease' }}>
                      {post.title}
                    </h3>
                    <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 24px 0', flex: 1 }}>
                      {post.desc}
                    </p>
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '20px' }} />
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ color: '#E2E8F0', fontSize: '0.9rem', fontWeight: 600 }}>{post.author}</span>
                        <span style={{ color: '#7A8694', fontSize: '0.75rem' }}>{post.date}</span>
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); openModal(post); }} style={{ background: '#FF7A00', color: '#000', border: 'none', borderRadius: '10px', padding: '8px 14px', fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                        Read <ChevronRight size={14} strokeWidth={3} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Mobile: Single Card View */}
        {isMobile && (
          <div style={{ marginTop: '40px', position: 'relative' }}>
            {/* Card counter */}
            <div style={{ textAlign: 'center', marginBottom: '20px', color: '#94A3B8', fontSize: '0.85rem' }}>
              <span style={{ color: '#FF7A00', fontWeight: 700 }}>{mobileIndex + 1}</span> / {INITIAL_POSTS.length}
            </div>

            {/* Single Card */}
            <div
              key={mobilePost.id}
              onClick={() => openModal(mobilePost)}
              style={{
                background: '#1D2127',
                borderRadius: '24px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                border: '2px solid #FF7A00',
                cursor: 'pointer',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
                animation: 'slideCard 0.35s ease',
              } as React.CSSProperties}
            >
              <div style={{ position: 'relative', height: '200px', width: '100%' }}>
                <img 
                  src={mobilePost.img} 
                  alt={`Illustration for ${mobilePost.title}`} 
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' } as React.CSSProperties} 
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, transparent 40%, rgba(29,33,39,1) 100%)' } as React.CSSProperties} />
                <div style={{ position: 'absolute', top: '16px', left: '16px', background: '#FF7A00', color: '#000', padding: '5px 14px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700 } as React.CSSProperties}>
                  {mobilePost.category}
                </div>
              </div>
              <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontSize: '1.15rem', fontWeight: 700, color: '#FF7A00', marginBottom: '12px', lineHeight: 1.4 }}>
                  {mobilePost.title}
                </h3>
                <p style={{ color: '#94A3B8', fontSize: '0.875rem', lineHeight: 1.6, margin: '0 0 20px 0' }}>
                  {mobilePost.desc}
                </p>
                <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '16px' }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ color: '#E2E8F0', fontSize: '0.875rem', fontWeight: 600 }}>{mobilePost.author}</span>
                    <span style={{ color: '#7A8694', fontSize: '0.72rem' }}>{mobilePost.date}</span>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); openModal(mobilePost); }} style={{ background: '#FF7A00', color: '#000', border: 'none', borderRadius: '10px', padding: '8px 14px', fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                    Read <ChevronRight size={14} strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Arrow Navigation */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '28px' }}>
              <button
                onClick={handlePrev}
                style={{ width: 52, height: 52, borderRadius: '50%', background: '#FF7A00', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 20px rgba(255,122,0,0.4)' } as React.CSSProperties}
              >
                <ChevronLeft size={24} color="#000" strokeWidth={3} />
              </button>
              <button
                onClick={handleNext}
                style={{ width: 52, height: 52, borderRadius: '50%', background: '#FF7A00', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 20px rgba(255,122,0,0.4)' } as React.CSSProperties}
              >
                <ChevronRight size={24} color="#000" strokeWidth={3} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* --- PREMIUM BLOG POPUP MODAL --- */}
      {selectedPost && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          animation: 'fadeIn 0.3s ease forwards',
        } as React.CSSProperties}>
          {/* Backdrop Blur */}
          <div 
            onClick={closeModal}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(5, 6, 8, 0.85)',
              backdropFilter: 'blur(10px)',
            } as React.CSSProperties} 
          />

          {/* Modal Container */}
          <div className="blog-modal-content" style={{
            position: 'relative',
            width: '100%',
            maxWidth: '1000px',
            maxHeight: '90vh',
            background: '#1D2127',
            borderRadius: '32px',
            overflow: 'hidden',
            boxShadow: '0 40px 100px rgba(0,0,0,0.8), 0 0 40px rgba(255,122,0,0.1)',
            border: '1px solid rgba(255,122,0,0.2)',
            display: 'flex',
            flexDirection: 'column',
            animation: 'modalSlideUp 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
          } as React.CSSProperties}>
            {/* Close Button */}
            <button 
              onClick={closeModal}
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.5)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 100,
                transition: 'all 0.3s ease',
              } as React.CSSProperties}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#FF7A00';
                e.currentTarget.style.color = '#000';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(0,0,0,0.5)';
                e.currentTarget.style.color = '#fff';
              }}
            >
              <X size={20} />
            </button>

            {/* Scrollable Content Area */}
            <div style={{ overflowY: 'auto', flex: 1, overscrollBehavior: 'contain' } as React.CSSProperties} className="modal-scroll-area">
              {/* Cover Image */}
              <div style={{ position: 'relative', width: '100%', height: '350px' } as React.CSSProperties} className="blog-cover-img">
                <img 
                  src={selectedPost.img} 
                  alt={`Full illustration for ${selectedPost.title}`}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' } as React.CSSProperties}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to bottom, transparent, #1D2127)',
                } as React.CSSProperties} />
                
                {/* Meta info on image */}
                <div style={{
                  position: 'absolute',
                  bottom: '32px',
                  left: '40px',
                  right: '40px',
                } as React.CSSProperties} className="blog-meta-overlay">
                  <div style={{
                    display: 'inline-block',
                    padding: '6px 16px',
                    borderRadius: '20px',
                    background: '#FF7A00',
                    color: '#000',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    marginBottom: '16px',
                  } as React.CSSProperties}>
                    {selectedPost.category}
                  </div>
                  <h2 style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                    fontWeight: 800,
                    color: '#fff',
                    margin: 0,
                    lineHeight: 1.1,
                  } as React.CSSProperties} className="blog-title">
                    {selectedPost.title}
                  </h2>
                </div>
              </div>

              {/* Main Text Content */}
              <div style={{ padding: '40px', background: '#1D2127' } as React.CSSProperties} className="blog-modal-inner">
                {/* Info Bar */}
                <div style={{ 
                  display: 'flex', 
                  gap: '24px', 
                  flexWrap: 'wrap',
                  paddingBottom: '32px', 
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  marginBottom: '32px',
                  color: '#94A3B8',
                  fontSize: '0.9rem'
                } as React.CSSProperties}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <User size={16} color="#FF7A00" /> {selectedPost.author}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Calendar size={16} color="#FF7A00" /> {selectedPost.date}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Clock size={16} color="#FF7A00" /> {selectedPost.readTime}
                  </div>
                </div>

                {/* Dynamic Content Body */}
                <div style={{
                  color: '#CBD5E1',
                  lineHeight: 1.8,
                  fontSize: '1.1rem',
                  whiteSpace: 'pre-wrap',
                } as React.CSSProperties} className="blog-article">
                  {selectedPost.content}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .blog-nav-btn:hover {
          transform: translateY(-50%) scale(1.1) !important;
          background: #FF9A2A !important;
          box-shadow: 0 0 20px rgba(255,122,0,0.4) !important;
        }

        .blog-card-swapper:hover {
          transform: scale(1.06) !important;
          opacity: 1 !important;
        }

        .modal-scroll-area::-webkit-scrollbar {
          width: 8px;
        }
        .modal-scroll-area::-webkit-scrollbar-track {
          background: #13151A;
        }
        .modal-scroll-area::-webkit-scrollbar-thumb {
          background: #2E3440;
          border-radius: 10px;
        }
        .modal-scroll-area::-webkit-scrollbar-thumb:hover {
          background: #FF7A00;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @media (max-width: 1100px) {
          .blog-card-grid {
            flex-direction: column;
            align-items: center;
          }
          .blog-card-swapper {
            width: 100% !important;
            max-width: 500px !important;
            transform: none !important;
            opacity: 1 !important;
            margin-bottom: 20px;
          }
        }

        @media (max-width: 768px) {
          .blog-modal-content {
            width: 95% !important;
            height: 90vh !important;
            padding: 0 !important;
          }
          .blog-modal-inner {
            padding: 24px 20px !important;
          }
          .blog-cover-img {
            height: 240px !important;
          }
          .blog-meta-overlay {
            left: 20px !important;
            right: 20px !important;
            bottom: 20px !important;
          }
          .blog-title {
            font-size: 1.5rem !important;
          }
          .blog-article {
            font-size: 1rem !important;
            line-height: 1.6 !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Blog;
