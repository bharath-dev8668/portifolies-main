import React from 'react';
import { motion } from 'framer-motion';

const Experience = ({ data }) => {
  const work = data?.work || [];

  if (work.length === 0) return null;

  return (
    <section id="experience">
      <div className="container">
        <motion.h2 
          className="display-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Experience
        </motion.h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {work.map((exp, index) => (
            <motion.div 
              key={index}
              className="modular-card"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', justifyContent: 'space-between', alignItems: 'flex-start', padding: '40px' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div style={{ flex: '1 1 300px' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{exp.position}</h3>
                <div style={{ color: 'var(--accent-color)', fontWeight: 600, marginBottom: '24px', fontSize: '1.125rem' }}>{exp.company}</div>
                <p className="body-md" style={{ color: 'var(--text-secondary)' }}>{exp.summary}</p>
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', fontWeight: 500, background: 'rgba(0,0,0,0.03)', padding: '8px 16px', borderRadius: '999px' }}>
                {exp.startDate} - {exp.endDate || 'Present'}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
