import React from 'react';
import { motion } from 'framer-motion';

const Experience = ({ data }) => {
  const work = data?.work || [];

  if (work.length === 0) return null;

  return (
    <section id="experience">
      <div className="container">
        <div className="asym-row">
          <div className="sticky-col">
            <h2 className="sans-label">Experience</h2>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {work.map((exp, index) => (
              <motion.div 
                key={index}
                className="story-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)' }}>{exp.position}</h3>
                  <div style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)', fontSize: '0.875rem' }}>
                    {exp.startDate} — {exp.endDate || 'Present'}
                  </div>
                </div>
                
                <div style={{ color: 'var(--text-primary)', fontWeight: 500, marginBottom: '24px', fontSize: '1.125rem' }}>
                  {exp.company}
                </div>
                
                <p className="body-lg" style={{ maxWidth: '800px' }}>
                  {exp.summary}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
