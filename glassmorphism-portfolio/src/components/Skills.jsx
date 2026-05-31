import React from 'react';
import { motion } from 'framer-motion';

const Skills = ({ data }) => {
  const skills = data?.skills || [];

  if (skills.length === 0) return null;

  return (
    <section id="skills">
      <div className="container">
        <motion.h2 
          className="display-lg"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Capabilities
        </motion.h2>

        <div className="bento-grid">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              className="glass-panel col-span-4"
              style={{ padding: '32px' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 style={{ fontSize: '1.25rem', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>
                {skillGroup.name}
              </h3>
              {skillGroup.keywords && skillGroup.keywords.length > 0 && (
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {skillGroup.keywords.map((item, idx) => (
                    <li key={idx} style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-color)' }}></span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
