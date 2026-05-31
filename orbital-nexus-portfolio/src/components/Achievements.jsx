import React from 'react';
import { motion } from 'framer-motion';

const Achievements = ({ data }) => {
  const awards = data?.awards || [];
  if (awards.length === 0) return null;

  return (
    <section id="achievements" className="nexus-section">
      <div className="container">
        <div className="section-header">
          <span className="hud-label">Awards</span>
        </div>
        <div className="section-line" />

        <div style={{
          display: 'grid',
          gridTemplateColumns: awards.length === 1 ? '1fr' : awards.length === 2 ? '1fr 1fr' : 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
        }}>
          {awards.map((award, i) => (
            <motion.div
              key={i}
              className="hud-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                border: '1px solid var(--hud-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--nexus-cyan)',
                background: 'rgba(92,224,216,0.04)',
              }}>
                ★
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 500 }}>{award.title}</h3>
              {award.awarder && <p className="body-md">{award.awarder}</p>}
              {award.date && (
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: 'auto' }}>
                  {award.date}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
