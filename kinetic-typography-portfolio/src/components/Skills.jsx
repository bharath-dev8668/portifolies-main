import React from 'react';
import { motion } from 'framer-motion';

const Skills = ({ data }) => {
  const skills = data?.skills || [];
  const languages = data?.languages || [];
  const labels = data?.meta?.labels || {};

  const allCategories = [
    ...skills,
    ...(languages.length > 0
      ? [{
          name: 'Languages',
          keywords: languages.map((l) => `${l.language}${l.fluency ? ` (${l.fluency})` : ''}`),
        }]
      : []),
  ];

  if (allCategories.length === 0) return null;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="skills">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '3em' }}
        >
          <span className="label">{labels.skills || 'Skills'}</span>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '3em',
          }}
        >
          {allCategories.map((category, ci) => (
            <motion.div key={ci} variants={itemVariants} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '2em' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '200px 1fr',
                gap: '3vw',
                alignItems: 'start',
              }}>
                <div className="label" style={{ paddingTop: '0.3em' }}>
                  {category.name}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5em' }}>
                  {category.keywords?.map((skill, si) => (
                    <motion.span
                      key={si}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-30%' }}
                      transition={{ duration: 0.4, delay: si * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                        fontWeight: 500,
                        color: 'var(--text-secondary)',
                        letterSpacing: '-0.01em',
                        border: '1px solid var(--border)',
                        padding: '6px 16px',
                        borderRadius: '2px',
                        transition: 'all 0.3s ease',
                        cursor: 'default',
                      }}
                      whileHover={{
                        color: 'var(--text)',
                        borderColor: 'var(--text-tertiary)',
                        background: 'rgba(240,239,237,0.03)',
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
