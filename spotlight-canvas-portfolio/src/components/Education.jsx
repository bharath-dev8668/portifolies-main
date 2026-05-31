import React from 'react';
import { motion } from 'framer-motion';

const Education = ({ data }) => {
  const education = data?.education || [];

  if (education.length === 0) return null;

  return (
    <section id="education">
      <div className="container">
        <div className="asym-row">
          <div className="sticky-col">
            <h2 className="sans-label">Education</h2>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {education.map((edu, index) => (
              <motion.div 
                key={index}
                className="story-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '16px', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)' }}>{edu.studyType} {edu.area}</h3>
                  <div style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)', fontSize: '0.875rem' }}>
                    {edu.startDate} — {edu.endDate || 'Present'}
                  </div>
                </div>
                <div className="body-md" style={{ color: 'var(--text-primary)' }}>{edu.institution}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
