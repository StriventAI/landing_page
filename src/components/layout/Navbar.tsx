import React, { useEffect, useState } from 'react';
import Button from '../ui/Button';
import { NAV_LINKS } from '../../data/siteData';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 1000,
      transition: 'all 0.3s ease',
      background: scrolled ? 'rgba(5,6,8,0.9)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(46,52,64,0.6)' : '1px solid transparent',
      padding: scrolled ? '14px 0' : '22px 0',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none' }}>
          <img 
            src="/striventailogo.svg" 
            alt="StriventAI Logo" 
            style={{ 
              height: '44px', 
              width: 'auto',
              filter: 'drop-shadow(0 0 12px rgba(255, 122, 0, 0.6))' 
            }} 
          />
          <span style={{
            fontFamily: "'Sora', sans-serif",
            fontWeight: 700,
            fontSize: '1.25rem',
            color: '#E6EDF3',
            letterSpacing: '-0.02em',
          }}>
            Strivent<span style={{ color: '#FF7A00' }}>AI</span>
          </span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="nav-links">
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} style={{
              color: '#A3AAB4',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'color 0.2s',
              letterSpacing: '0.01em',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#FF9A2A'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#A3AAB4'}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }} className="nav-cta">
          <Button variant="ghost" size="sm" href="#cta">Sign In</Button>
          <Button variant="primary" size="sm" href="#cta">Start Free Trial</Button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: 'none', color: '#E6EDF3', background: 'none', border: 'none' }}
          className="mobile-menu-btn"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: 'rgba(11,14,19,0.98)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid #2E3440',
          padding: '24px',
          display: 'flex', flexDirection: 'column', gap: '20px',
        }}>
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ color: '#A3AAB4', fontSize: '1rem', fontWeight: 500 }}
            >
              {link.label}
            </a>
          ))}
          <Button variant="primary" size="md" href="#cta">Start Free Trial</Button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links, .nav-cta { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
