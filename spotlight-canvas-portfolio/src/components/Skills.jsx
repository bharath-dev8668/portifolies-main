import React from 'react';
import { motion } from 'framer-motion';

const Skills = ({ data }) => {
  const skills = data?.skills || [];

  if (skills.length === 0) return null;

  return (
    <section id="skills">
      <div className="container">
        <div className="asym-row">
          <div className="sticky-col">
            <h2 className="sans-label">Capabilities</h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '64px' }}>
            {skills.map((skillGroup, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', marginBottom: '24px', borderBottom: '1px solid var(--border)', paddingBottom: '16px' }}>
                  {skillGroup.name}
                </h3>
                {skillGroup.keywords && skillGroup.keywords.length > 0 && (
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {skillGroup.keywords.map((item, idx) => (
                      <li key={idx} className="body-md" style={{ color: 'var(--text-primary)' }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
