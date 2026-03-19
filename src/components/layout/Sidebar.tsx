import React, { useState, useEffect } from 'react';
import { 
  Home, 
  LayoutGrid, 
  LineChart, 
  Briefcase, 
  Target, 
  DollarSign, 
  Mail, 
  ExternalLink,
  BookOpen,
  Quote,
  HelpCircle,
  Menu,
  X
} from 'lucide-react';

interface SidebarItem {
  id: string;
  icon: any; // Lucide icon type
  label: string;
  type: 'section' | 'page';
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: 'hero', icon: Home, label: 'Home', type: 'section' },
  { id: 'features', icon: LayoutGrid, label: 'Features', type: 'section' },
  { id: 'how-it-works', icon: Target, label: 'Workflow', type: 'section' },
  { id: 'metrics', icon: LineChart, label: 'Performance', type: 'section' },
  { id: 'use-cases', icon: Briefcase, label: 'Use Cases', type: 'section' },
  { id: 'blog', icon: BookOpen, label: 'Insights', type: 'section' },
  { id: 'testimonials', icon: Quote, label: 'Testimonials', type: 'section' },
  { id: 'cta', icon: DollarSign, label: 'Pricing', type: 'section' },
  { id: 'faq', icon: HelpCircle, label: 'Support', type: 'section' },
  { id: 'contact', icon: Mail, label: 'Contact', type: 'section' },
  { id: 'strivex', icon: ExternalLink, label: 'Strivex', type: 'page' },
];

interface SidebarProps {
  page: string;
  setPage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ page, setPage }) => {
  const [activeItem, setActiveItem] = useState<string>('hero');
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 1366);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const isNavigating = React.useRef(false);

  // Body Scroll Lock when menu is open
  useEffect(() => {
    if (!isMobile) return;

    if (menuOpen) {
      // Save scroll position
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
    } else {
      // Restore scroll position ONLY if we aren't intentionally navigating elsewhere
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      
      if (scrollY && !isNavigating.current) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
      isNavigating.current = false; // Reset for next time
    }
  }, [menuOpen, isMobile]);

  useEffect(() => {
    if (page !== 'home') {
      setActiveItem('strivex');
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Focus on the middle of the screen
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          
          // Map secondary section IDs to primary sidebar items
          if (id === 'problems' || id === 'solution') {
            setActiveItem('hero');
          } else if (id === 'dashboard' || id === 'ai') {
            setActiveItem('metrics');
          } else {
            setActiveItem(id);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const observeSections = () => {
      const allIds = [
        ...SIDEBAR_ITEMS.map(item => item.id),
        'problems', 'solution', 'dashboard', 'ai' // account for intermediary sections
      ];

      allIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.observe(element);
      });
    };

    // Initial check
    observeSections();

    // Use MutationObserver to catch sections when they are lazy-loaded and mounted
    const mutationObserver = new MutationObserver(() => {
      observeSections();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [page]);

  const handleNav = (item: SidebarItem) => {
    isNavigating.current = true;
    setMenuOpen(false);

    if (item.type === 'page') {
      setPage(item.id);
      setActiveItem(item.id);
      window.scrollTo(0, 0);
    } else {
      if (page !== 'home') {
        setPage('home');
        setTimeout(() => scrollToSection(item.id), 100);
      } else {
        // Need a small timeout on mobile to wait for body "un-fixing"
        if (isMobile) {
          setTimeout(() => scrollToSection(item.id), 50);
        } else {
          scrollToSection(item.id);
        }
      }
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveItem(id);
    }
  };

  /* ── MOBILE NAVBAR ── */
  if (isMobile) {
    return (
      <>
        {/* Top Navbar Bar */}
        <nav style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          height: '60px',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          background: 'rgba(11, 14, 19, 0.85)',
          backdropFilter: 'blur(16px) saturate(180%)',
          WebkitBackdropFilter: 'blur(16px) saturate(180%)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.6)',
        } as React.CSSProperties}>
          {/* Logo / Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img 
              src="/striventailogo.svg" 
              alt="StriventAI Logo" 
              style={{ 
                height: '32px', 
                width: 'auto',
                filter: 'drop-shadow(0 0 10px rgba(255, 122, 0, 0.5))'
              }} 
            />
            <div style={{
              fontFamily: "'Sora', sans-serif",
              fontWeight: 800,
              fontSize: '1.1rem',
              color: '#fff',
              letterSpacing: '0.02em',
            }}>
              STRIVENT<span style={{ color: '#FF7A00' }}>AI</span>
            </div>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              width: 42, height: 42,
              borderRadius: '12px',
              background: menuOpen ? 'rgba(255,122,0,0.15)' : 'rgba(255,255,255,0.06)',
              border: `1px solid ${menuOpen ? 'rgba(255,122,0,0.4)' : 'rgba(255,255,255,0.1)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              color: menuOpen ? '#FF7A00' : '#fff',
              transition: 'all 0.3s ease',
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Full-screen Menu Overlay */}
        {menuOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1999,
              background: 'rgba(5, 6, 8, 0.97)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              flexDirection: 'column',
              padding: '80px 24px 40px',
              animation: 'menuSlideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              overflowY: 'auto',
            } as React.CSSProperties}
          >
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              width: '100%',
              maxWidth: '420px',
              margin: '0 auto',
            } as React.CSSProperties}>
              {SIDEBAR_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeItem === item.id;
                const isStrivex = item.type === 'page';
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      width: '100%',
                      padding: '16px 20px',
                      borderRadius: '16px',
                      border: isStrivex
                        ? '1px solid rgba(255,122,0,0.4)'
                        : `1px solid ${isActive ? 'rgba(255,122,0,0.3)' : 'rgba(255,255,255,0.06)'}`,
                      background: isStrivex
                        ? 'rgba(255,122,0,0.08)'
                        : isActive
                        ? 'rgba(255,122,0,0.08)'
                        : 'rgba(255,255,255,0.03)',
                      cursor: 'pointer',
                      color: isActive || isStrivex ? '#FF7A00' : '#94A3B8',
                      textAlign: 'left',
                      transition: 'all 0.25s ease',
                      animation: `menuItemFade 0.4s ease ${idx * 0.04}s both`,
                      marginTop: isStrivex ? '16px' : 0,
                    } as React.CSSProperties}
                  >
                    <div style={{
                      width: 40, height: 40,
                      borderRadius: '12px',
                      background: isActive || isStrivex ? 'rgba(255,122,0,0.15)' : 'rgba(255,255,255,0.05)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    } as React.CSSProperties}>
                      <Icon size={18} color={isActive || isStrivex ? '#FF7A00' : '#94A3B8'} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    <span style={{
                      fontFamily: "'Sora', sans-serif",
                      fontWeight: isActive ? 700 : 500,
                      fontSize: '1rem',
                    }}>
                      {item.label}
                    </span>
                    {isActive && (
                      <div style={{
                        marginLeft: 'auto',
                        width: 6, height: 6,
                        borderRadius: '50%',
                        background: '#FF7A00',
                        boxShadow: '0 0 8px #FF7A00',
                      }} />
                    )}
                    {isStrivex && (
                      <ExternalLink size={14} style={{ marginLeft: 'auto', opacity: 0.6 }} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Footer in menu */}
            <div style={{
              marginTop: 'auto',
              paddingTop: '32px',
              textAlign: 'center',
              color: '#4A5568',
              fontSize: '0.75rem',
            } as React.CSSProperties}>
              STRIVENTAI © 2026
            </div>
          </div>
        )}

        <style>{`
          @keyframes menuSlideDown {
            from { opacity: 0; transform: translateY(-12px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes menuItemFade {
            from { opacity: 0; transform: translateX(-16px); }
            to { opacity: 1; transform: translateX(0); }
          }
        `}</style>
      </>
    );
  }

  /* ── DESKTOP SIDEBAR ── */
  return (
    <aside style={{
      position: 'fixed',
      left: '24px',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '24px 12px 14px',
      background: 'rgba(23, 25, 30, 0.4)',
      backdropFilter: 'blur(16px) saturate(180%)',
      WebkitBackdropFilter: 'blur(16px) saturate(180%)',
      borderRadius: '24px',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.8)',
      gap: '4px',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    } as React.CSSProperties}>
      {/* Sidebar Logo */}
      <button 
        onClick={() => handleNav({ id: 'hero', icon: Home, label: 'Home', type: 'section' })}
        style={{ marginBottom: '20px', padding: '0 4px', border: 'none', background: 'none', cursor: 'pointer' }}
      >
        <img 
          src="/striventailogo.svg" 
          alt="StriventAI Logo" 
          style={{ width: '38px', height: 'auto', filter: 'drop-shadow(0 0 15px rgba(255, 122, 0, 0.6))' }} 
        />
      </button>

      <div style={{ 
        width: '100%', 
        height: '1px', 
        background: 'linear-gradient(90deg, transparent, rgba(255,122,0,0.2), transparent)',
        marginBottom: '10px'
      }} />
      {SIDEBAR_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeItem === item.id;

        return (
          <button
            key={item.id}
            onClick={() => handleNav(item)}
            onMouseEnter={(e) => {
              if (!isActive) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }}
            onMouseLeave={(e) => {
              if (!isActive) e.currentTarget.style.background = 'transparent';
            }}
            style={{
              position: 'relative',
              width: '56px',
              height: '46px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '12px',
              background: isActive ? 'rgba(255, 122, 0, 0.1)' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: isActive ? '#FF7A00' : '#8A8F98',
              transition: 'all 0.3s ease',
              outline: 'none',
              padding: 0,
              margin: '2px 0',
            } as React.CSSProperties}
            title={item.label}
          >
            <Icon 
              size={20} 
              strokeWidth={isActive ? 2.5 : 2}
              style={{
                filter: isActive ? 'drop-shadow(0 0 8px rgba(255, 122, 0, 0.4))' : 'none',
                transition: 'all 0.3s ease',
              }}
            />
            
            {/* Active Indicator Bar */}
            {isActive && (
              <div style={{
                position: 'absolute',
                right: '-8px',
                width: '3px',
                height: '14px',
                background: '#FF7A00',
                borderRadius: '2px',
                boxShadow: '0 0 10px #FF7A00',
                animation: 'indicatorSlide 0.3s ease-out forwards',
              } as React.CSSProperties} />
            )}

            {/* Tooltip */}
            <div style={{
              position: 'absolute',
              left: '72px',
              padding: '6px 12px',
              background: 'rgba(23, 25, 30, 0.9)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 500,
              pointerEvents: 'none',
              opacity: 0,
              transform: 'translateX(-10px)',
              transition: 'all 0.3s ease',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
            } as React.CSSProperties} className="sidebar-tooltip">
              {item.label}
            </div>

            <style>{`
              button:hover .sidebar-tooltip {
                opacity: 1 !important;
                transform: translateX(0) !important;
              }
              @keyframes indicatorSlide {
                from { opacity: 0; transform: scaleY(0); }
                to { opacity: 1; transform: scaleY(1); }
              }
            `}</style>
          </button>
        );
      })}
    </aside>
  );
}

export default Sidebar;
