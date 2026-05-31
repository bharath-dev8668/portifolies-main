import React from 'react';
import { motion } from 'framer-motion';

const Experience = ({ data }) => {
  const work = data?.work || [];
  if (work.length === 0) return null;

  return (
    <section id="experience" className="nexus-section">
      <div className="container">
        <div className="section-header">
          <span className="hud-label">Experience</span>
        </div>
        <div className="section-line" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {work.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '160px 1fr',
                gap: '40px',
                padding: '40px 0',
                borderBottom: i < work.length - 1 ? '1px solid var(--hud-border)' : 'none',
                alignItems: 'start',
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {exp.startDate} — {exp.endDate || 'NOW'}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: '6px' }}>{exp.position}</h3>
                <div style={{ color: 'var(--nexus-cyan)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px' }}>
                  {exp.company}
                </div>
                <p className="body-md">{exp.summary}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #experience div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>
    </section>
  );
};

export default Experience;
