import React from 'react';
import { motion } from 'framer-motion';

const Education = ({ data }) => {
  const education = data?.education || [];
  if (education.length === 0) return null;

  return (
    <section id="education" className="nexus-section">
      <div className="container">
        <div className="section-header">
          <span className="hud-label">Education</span>
        </div>
        <div className="section-line" />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {education.map((edu, i) => (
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
                padding: '32px 0',
                borderBottom: i < education.length - 1 ? '1px solid var(--hud-border)' : 'none',
                alignItems: 'start',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {edu.startDate} — {edu.endDate || 'NOW'}
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: '4px' }}>{edu.studyType} {edu.area}</h3>
                <div style={{ color: 'var(--nexus-cyan)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  {edu.institution}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #education div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>
    </section>
  );
};

export default Education;
