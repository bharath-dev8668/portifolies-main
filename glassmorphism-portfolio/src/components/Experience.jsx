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
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Experience
        </motion.h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {work.map((exp, index) => (
            <motion.div 
              key={index}
              className="glass-panel"
              style={{ padding: '32px', display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'space-between', alignItems: 'flex-start' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div style={{ flex: '1 1 300px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{exp.position}</h3>
                <div style={{ color: 'var(--accent-color)', fontWeight: 500, marginBottom: '16px' }}>{exp.company}</div>
                <p className="body-md">{exp.summary}</p>
              </div>
              <div style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 500, border: '1px solid var(--glass-border)', padding: '4px 12px', borderRadius: '999px' }}>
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
