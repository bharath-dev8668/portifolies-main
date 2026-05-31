import React from 'react';
import { motion } from 'framer-motion';

const Education = ({ data }) => {
  const education = data?.education || [];
  const labels = data?.meta?.labels || {};

  if (education.length === 0) return null;

  return (
    <section id="education">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '3em' }}
        >
          <span className="label">{labels.education || 'Education'}</span>
        </motion.div>

        <div style={{ position: 'relative', paddingLeft: '32px' }}>
          <div style={{
            position: 'absolute',
            left: '7px',
            top: 0,
            bottom: 0,
            width: '1px',
            background: 'var(--border)',
          }} />

          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-20%' }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'relative',
                padding: '0 0 2.5em 2em',
              }}
            >
              <div style={{
                position: 'absolute',
                left: '-22px',
                top: '0.3em',
                width: '11px',
                height: '11px',
                borderRadius: '50%',
                background: 'var(--border)',
                border: '1px solid var(--text-tertiary)',
              }} />

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '2vw',
                alignItems: 'baseline',
              }}>
                <div>
                  <div className="display-md" style={{ color: 'var(--text)', marginBottom: '0.15em' }}>
                    {edu.institution}
                  </div>
                  <div className="body-md" style={{ color: 'var(--text-secondary)' }}>
                    {edu.studyType} in {edu.area}
                  </div>
                </div>
                <div className="label" style={{ color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>
                  {edu.startDate} — {edu.endDate || 'Present'}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
