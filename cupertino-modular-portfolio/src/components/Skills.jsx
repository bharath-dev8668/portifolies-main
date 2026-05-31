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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Capabilities
        </motion.h2>

        <div className="bento-grid">
          {skills.map((skillGroup, index) => {
            let spanClass = 'col-span-4'; // Default for 3 items
            if (skills.length === 1) {
              spanClass = 'col-span-12';
            } else if (skills.length === 2) {
              spanClass = 'col-span-6';
            } else if (skills.length === 4) {
              spanClass = 'col-span-6';
            } else if (skills.length > 3) {
              // If there are leftovers, expand them to avoid empty spaces
              const itemsInLastRow = skills.length % 3;
              if (index >= skills.length - itemsInLastRow) {
                spanClass = itemsInLastRow === 1 ? 'col-span-12' : 'col-span-6';
              }
            }

            return (
              <motion.div
                key={index}
                className={`modular-card ${spanClass}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3 style={{ fontSize: '1.25rem', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
                  {skillGroup.name}
                </h3>
                {skillGroup.keywords && skillGroup.keywords.length > 0 && (
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {skillGroup.keywords.map((item, idx) => (
                      <li key={idx} style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 500 }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-color)' }}></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
