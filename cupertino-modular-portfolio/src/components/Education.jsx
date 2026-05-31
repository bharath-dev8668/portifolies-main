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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Education
        </motion.h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {education.map((edu, index) => (
            <motion.div 
              key={index}
              className="modular-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {edu.startDate} - {edu.endDate || 'Present'}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', fontWeight: 600 }}>{edu.studyType} {edu.area}</h3>
              <div style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>{edu.institution}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
