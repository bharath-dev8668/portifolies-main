import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navigation = ({ data }) => {
  const [activeSection, setActiveSection] = useState('');

  const links = [];
  if (data?.basics?.summary) links.push({ id: 'about', label: 'About' });
  if (data?.work?.length > 0) links.push({ id: 'experience', label: 'Experience' });
  if (data?.projects?.length > 0) links.push({ id: 'projects', label: 'Projects' });
  if (data?.skills?.length > 0) links.push({ id: 'skills', label: 'Skills' });
  if (data?.education?.length > 0) links.push({ id: 'education', label: 'Education' });
  if (data?.awards?.length > 0) links.push({ id: 'achievements', label: 'Awards' });

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', ...links.map(l => l.id), 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [links]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: '24px',
        left: 0,
        right: 0,
        margin: '0 auto',
        width: 'max-content',
        maxWidth: '92vw',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        padding: '6px 8px',
        background: 'rgba(8, 11, 20, 0.6)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderRadius: '999px',
        border: '1px solid var(--hud-border)',
        fontFamily: 'var(--font-mono)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(92,224,216,0.05)',
      }}
    >
      {links.map((link) => {
        const isActive = activeSection === link.id;
        return (
          <a
            key={link.id}
            href={`#${link.id}`}
            style={{
              position: 'relative',
              padding: '8px 14px',
              fontSize: '0.625rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: isActive ? 'var(--void)' : 'var(--text-secondary)',
              textDecoration: 'none',
              borderRadius: '999px',
              transition: 'color 0.3s ease',
              zIndex: 1,
              whiteSpace: 'nowrap',
            }}
          >
            {isActive && (
              <motion.div
                layoutId="orbital-nav-indicator"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'var(--nexus-cyan)',
                  borderRadius: '999px',
                  zIndex: -1,
                }}
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
            {link.label}
          </a>
        );
      })}

      {(data?.basics?.email || data?.basics?.profiles?.length > 0) && (
        <a
          href="#contact"
          style={{
            marginLeft: '4px',
            padding: '8px 16px',
            fontSize: '0.625rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--void)',
            background: 'var(--nexus-cyan)',
            borderRadius: '999px',
            textDecoration: 'none',
            fontWeight: 700,
            whiteSpace: 'nowrap',
          }}
        >
          Transmit
        </a>
      )}

      <style>{`
        @media (max-width: 900px) {
          nav { overflow-x: auto !important; }
          nav::-webkit-scrollbar { display: none; }
        }
      `}</style>
    </motion.nav>
  );
};

export default Navigation;
