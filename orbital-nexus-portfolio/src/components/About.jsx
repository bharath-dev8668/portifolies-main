import React from 'react';
import { motion } from 'framer-motion';

const About = ({ data }) => {
  const basics = data?.basics || {};
  if (!basics.summary) return null;

  return (
    <section id="about" className="nexus-section">
      <div className="container">
        <div className="section-header">
          <span className="hud-label">About</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: basics.profiles?.length > 0 ? '1fr 320px' : '1fr', gap: '64px', alignItems: 'start' }}>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)', fontWeight: 300, lineHeight: 1.4, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
              {basics.summary}
            </p>
          </motion.div>

          {basics.profiles?.length > 0 && (
            <motion.div
              className="hud-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="hud-label" style={{ marginBottom: '20px' }}>Signal Links</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {basics.email && (
                  <a href={`mailto:${basics.email}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                    onMouseOver={e => e.target.style.color = 'var(--nexus-cyan)'}
                    onMouseOut={e => e.target.style.color = 'var(--text-primary)'}>
                    ↗ {basics.email}
                  </a>
                )}
                {basics.profiles.map((p, i) => (
                  <a key={i} href={p.url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                    onMouseOver={e => e.target.style.color = 'var(--nexus-cyan)'}
                    onMouseOut={e => e.target.style.color = 'var(--text-secondary)'}>
                    ↗ {p.network}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default About;
