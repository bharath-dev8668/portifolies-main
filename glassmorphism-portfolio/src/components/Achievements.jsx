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
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Recognition
        </motion.h2>

        <div className="bento-grid">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              className="glass-panel col-span-4"
              style={{ padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div style={{ padding: '12px', background: 'var(--glass-hover-bg)', borderRadius: '50%', marginBottom: '24px' }}>
                <Award size={24} color="var(--accent-color)" />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{achievement.title}</h3>
              {achievement.awarder && (
                <p className="body-md" style={{ marginBottom: '16px' }}>{achievement.awarder}</p>
              )}
              {achievement.date && (
                <div style={{ marginTop: 'auto', color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>{achievement.date}</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
