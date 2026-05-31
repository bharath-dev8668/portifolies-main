import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const Achievements = ({ data }) => {
  const achievements = data?.awards || [];

  if (achievements.length === 0) return null;

  return (
    <section id="achievements">
      <div className="container">
        <motion.h2 
          className="display-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Recognition
        </motion.h2>

        <div className="bento-grid">
          {achievements.map((achievement, index) => {
            let spanClass = 'col-span-4'; // Default for 3 items
            if (achievements.length === 1) {
              spanClass = 'col-span-12';
            } else if (achievements.length === 2) {
              spanClass = 'col-span-6';
            } else if (achievements.length === 4) {
              spanClass = 'col-span-6';
            } else if (achievements.length > 3) {
              const itemsInLastRow = achievements.length % 3;
              if (index >= achievements.length - itemsInLastRow) {
                spanClass = itemsInLastRow === 1 ? 'col-span-12' : 'col-span-6';
              }
            }

            return (
              <motion.div
                key={index}
                className={`modular-card ${spanClass}`}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div style={{ padding: '16px', background: '#f5f5f7', borderRadius: '50%', marginBottom: '24px' }}>
                  <Award size={28} color="var(--accent-color)" />
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', fontWeight: 600 }}>{achievement.title}</h3>
                {achievement.awarder && (
                  <p className="body-md" style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>{achievement.awarder}</p>
                )}
                {achievement.date && (
                  <div style={{ marginTop: 'auto', color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 500 }}>{achievement.date}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
