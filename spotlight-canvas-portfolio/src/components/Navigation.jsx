import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navigation = ({ data }) => {
  const [activeSection, setActiveSection] = useState('');
  
  const links = [];
  if (data?.basics?.summary || data?.basics?.email || (data?.basics?.profiles?.length > 0)) links.push('About');
  if (data?.work?.length > 0) links.push('Experience');
  if (data?.projects?.length > 0) links.push('Projects');
  if (data?.skills?.length > 0) links.push('Skills');
  if (data?.education?.length > 0) links.push('Education');
  if (data?.awards?.length > 0) links.push('Achievements');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', ...links.map(l => l.toLowerCase()), 'contact'];
      let current = '';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [links]);

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: '32px',
        left: 0,
        right: 0,
        margin: '0 auto',
        width: 'max-content',
        maxWidth: '90vw',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        padding: '8px',
        background: 'rgba(5, 5, 5, 0.7)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '999px',
        border: '1px solid var(--border)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <div style={{ display: 'none' }} className="mobile-only">
        {/* Mobile could just have a simple menu button or scroll snap, for now keeping it hidden on very small screens or scrollable */}
      </div>

      <nav style={{ display: 'flex', gap: '4px', overflowX: 'auto', padding: '0 8px' }} className="nav-container">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              position: 'relative',
              padding: '8px 16px',
              color: activeSection === link.toLowerCase() ? 'var(--bg-color)' : 'var(--text-secondary)',
              fontSize: '0.8125rem',
              fontWeight: 500,
              textDecoration: 'none',
              transition: 'color 0.3s ease',
              borderRadius: '999px',
              zIndex: 1
            }}
          >
            {activeSection === link.toLowerCase() && (
              <motion.div
                layoutId="active-nav-pill"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'var(--accent)',
                  borderRadius: '999px',
                  zIndex: -1
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            {link}
          </a>
        ))}
        
        {(data?.basics?.email || (data?.basics?.profiles && data.basics.profiles.length > 0)) && (
           <a
             href="#contact"
             style={{
               marginLeft: '8px',
               padding: '8px 20px',
               color: 'var(--bg-color)',
               background: 'var(--accent)',
               fontSize: '0.8125rem',
               fontWeight: 600,
               textDecoration: 'none',
               borderRadius: '999px',
             }}
           >
             Contact
           </a>
        )}
      </nav>
      
      <style>{`
        .nav-container::-webkit-scrollbar { display: none; }
        @media (max-width: 768px) {
          .nav-container { justify-content: flex-start; }
        }
      `}</style>
    </motion.div>
  );
};

export default Navigation;
