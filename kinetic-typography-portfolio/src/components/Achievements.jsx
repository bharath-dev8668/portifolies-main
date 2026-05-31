import React from 'react';
import { motion } from 'framer-motion';

const Achievements = ({ data }) => {
  const awards = data?.awards || [];
  const certificates = data?.certificates || [];
  const labels = data?.meta?.labels || {};

  const allItems = [
    ...awards.map((item) => ({
      date: item.date,
      title: item.title,
      subtitle: item.awarder,
    })),
    ...certificates.map((item) => ({
      date: item.date,
      title: item.name,
      subtitle: item.issuer,
    })),
  ];

  if (allItems.length === 0) return null;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="achievements">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '3em' }}
        >
          <span className="label">{labels.achievements || 'Achievements'}</span>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          style={{ display: 'flex', flexDirection: 'column', gap: 0 }}
        >
          {allItems.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr auto',
                gap: '2vw',
                alignItems: 'center',
                padding: '1.5em 0',
                borderTop: '1px solid var(--border)',
              }}
            >
              {item.date && (
                <div style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                  fontWeight: 800,
                  color: 'var(--text-tertiary)',
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  opacity: 0.4,
                }}>
                  {item.date}
                </div>
              )}

              <div>
                <div className="display-md" style={{ color: 'var(--text)', fontWeight: 600, marginBottom: '0.15em' }}>
                  {item.title}
                </div>
                {item.subtitle && (
                  <div className="body-md" style={{ color: 'var(--text-tertiary)' }}>
                    {item.subtitle}
                  </div>
                )}
              </div>

              <div style={{
                fontSize: '1.5rem',
                fontWeight: 300,
                color: 'var(--text-tertiary)',
                opacity: 0.2,
              }}>
                {String(index + 1).padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
