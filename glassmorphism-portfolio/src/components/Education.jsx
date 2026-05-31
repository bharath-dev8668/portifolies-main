import React from 'react';
import { motion } from 'framer-motion';

const Education = ({ data }) => {
  const education = data?.education || [];

  if (education.length === 0) return null;

  return (
    <section id="education">
      <div className="container">
        <motion.h2 
          className="display-lg"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Education
        </motion.h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {education.map((edu, index) => (
            <motion.div 
              key={index}
              className="glass-panel"
              style={{ padding: '32px' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 500, marginBottom: '12px' }}>
                {edu.startDate} - {edu.endDate || 'Present'}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{edu.studyType} {edu.area}</h3>
              <div style={{ color: 'var(--text-secondary)' }}>{edu.institution}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
