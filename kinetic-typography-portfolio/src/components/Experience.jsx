import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Experience = ({ data }) => {
  const work = data?.work || [];
  const volunteer = data?.volunteer || [];
  const labels = data?.meta?.labels || {};
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  const allItems = [
    ...work.map((item) => ({ ...item, _type: 'work' })),
    ...volunteer.map((item) => ({ ...item, _type: 'volunteer', company: item.organization, position: item.position })),
  ];

  if (allItems.length === 0) return null;

  return (
    <section id="experience" ref={sectionRef} style={{ position: 'relative' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '3em' }}
        >
          <span className="label">{labels.experience || 'Experience'}</span>
        </motion.div>

        <div style={{ position: 'relative', paddingLeft: '32px' }}>
          <motion.div
            style={{
              position: 'absolute',
              left: '7px',
              top: 0,
              bottom: 0,
              width: '1px',
              background: 'var(--border)',
              scaleY: lineScale,
              transformOrigin: 'top',
            }}
          />

          {allItems.map((exp, index) => (
            <ExperienceRow key={`${exp._type}-${index}`} exp={exp} index={index} total={allItems.length} />
          ))}
        </div>
      </div>
    </section>
  );
};

function ExperienceRow({ exp, index, total }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start bottom', 'end center'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.div
      ref={rowRef}
      style={{ x, opacity, position: 'relative', padding: '2em 0 2em 2em' }}
    >
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          left: '-22px',
          top: '2.5em',
          width: '15px',
          height: '15px',
          borderRadius: '50%',
          background: 'var(--bg)',
          border: '1.5px solid var(--text-tertiary)',
        }}
      />

      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 3fr 1fr',
        gap: '2vw',
        alignItems: 'start',
      }}>
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-20%' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="display-md"
            style={{ color: 'var(--text)', fontWeight: 700 }}
          >
            {exp.company || exp.organization}
          </motion.div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20%' }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginBottom: '0.5em' }}
          >
            <span style={{ fontWeight: 600, color: 'var(--text)' }}>{exp.position}</span>
          </motion.div>

          {exp.summary && (
            <motion.p
              className="body-md"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20%' }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {exp.summary}
            </motion.p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="label"
          style={{ textAlign: 'right', whiteSpace: 'nowrap', color: 'var(--text-tertiary)' }}
        >
          {exp.startDate} — {exp.endDate || 'Present'}
        </motion.div>
      </div>

      {index < total - 1 && <div className="divider" style={{ marginTop: '1em' }} />}
    </motion.div>
  );
}

export default Experience;
