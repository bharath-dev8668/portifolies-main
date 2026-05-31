import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Navigation = ({ data }) => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ['rgba(245, 245, 247, 0)', 'rgba(245, 245, 247, 0.8)']
  );
  
  const navBorder = useTransform(
    scrollY,
    [0, 50],
    ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.05)']
  );

  const blur = useTransform(
    scrollY,
    [0, 50],
    ['blur(0px)', 'blur(20px)']
  );

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [];
  if (data?.basics?.summary || data?.basics?.email || (data?.basics?.profiles?.length > 0)) links.push('About');
  if (data?.work?.length > 0) links.push('Experience');
  if (data?.projects?.length > 0) links.push('Projects');
  if (data?.skills?.length > 0) links.push('Skills');
  if (data?.education?.length > 0) links.push('Education');
  if (data?.awards?.length > 0) links.push('Achievements');

  return (
    <>
      <motion.header
        style={{
          background: navBackground,
          borderBottom: '1px solid',
          borderBottomColor: navBorder,
          backdropFilter: blur,
          WebkitBackdropFilter: blur,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 32px',
        }}
        className="transition-all duration-300"
      >
        <div style={{ fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
          {data?.basics?.name ? data.basics.name.split(' ').map(n => n[0]).join('.') + '.' : 'M.C.'}
        </div>
        
        {/* Desktop Nav */}
        <nav className="desktop-nav" style={{ display: 'flex', gap: '32px' }}>
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                fontSize: '0.9375rem',
                fontWeight: 500,
                transition: 'color 0.2s'
              }}
              onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="desktop-nav">
          <a href="#contact" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.9375rem' }}>
            Get in touch
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: '8px' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isMobileMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </>
            )}
          </svg>
        </button>
      </motion.header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '64px',
          left: 0,
          right: 0,
          background: 'rgba(245, 245, 247, 0.95)',
          backdropFilter: 'blur(24px)',
          zIndex: 99,
          padding: '24px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          borderBottom: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-md)'
        }}>
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                color: 'var(--text-primary)',
                textDecoration: 'none',
                fontSize: '1.25rem',
                fontWeight: 500,
                padding: '12px 0',
                borderBottom: '1px solid var(--border-color)'
              }}
            >
              {link}
            </a>
          ))}
          <a href="#contact" className="btn-primary" style={{ marginTop: '24px', textAlign: 'center', padding: '16px' }} onClick={() => setIsMobileMenuOpen(false)}>
            Get in touch
          </a>
        </div>
      )}

      <style>{`
        .mobile-toggle { display: none; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block; }
        }
      `}</style>
    </>
  );
};

export default Navigation;
