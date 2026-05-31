import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function CharReveal({ text, stagger = 0.015, margin = '-20%' }) {
  const chars = text.split('');
  return (
    <span style={{ display: 'inline', lineHeight: 1.7 }}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin }}
          transition={{ duration: 0.4, delay: i * stagger, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'inline', whiteSpace: char === ' ' ? 'pre' : undefined }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

function MarqueeText({ text }) {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  const content = text + ' \u2022 ' + text + ' \u2022 ';
  return (
    <div style={{ overflow: 'hidden', width: '100%', padding: '20px 0' }}>
      <motion.div
        style={{ x, whiteSpace: 'nowrap' }}
        className="display-lg"
      >
        {content}
      </motion.div>
    </div>
  );
}

const About = ({ data }) => {
  const basics = data?.basics || {};
  const interests = data?.interests || [];
  const labels = data?.meta?.labels || {};
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const marqueeY = useTransform(scrollYProgress, [0, 1], ['30%', '-30%']);

  if (!basics.summary && interests.length === 0) return null;

  return (
    <section id="about" ref={sectionRef} style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '1em' }}
        >
          <span className="label">{labels.about || 'About'}</span>
        </motion.div>

        <div style={{ maxWidth: '90%' }}>
          <h2 className="display-xl" style={{ marginBottom: '0.5em' }}>
            <CharReveal text={labels.about || 'About'} />
          </h2>
        </div>

        {basics.summary && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5vw',
            marginTop: '3em',
          }}>
            <div className="body-lg" style={{ fontSize: 'clamp(1.25rem, 2vw, 1.75rem)', color: 'var(--text)', fontWeight: 500, lineHeight: 1.4 }}>
              <CharReveal text={basics.summary.split('.')[0] + '.'} stagger={0.008} margin="-15%" />
            </div>
            <div className="body-lg">
              <CharReveal
                text={basics.summary.split('.').slice(1).join('.').trim()}
                stagger={0.006}
                margin="-15%"
              />
            </div>
          </div>
        )}

        {interests.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5em',
              marginTop: basics.summary ? '3em' : '2em',
            }}
          >
            {interests.map((interest, i) => (
              <span key={i} style={{
                fontSize: '0.8rem',
                letterSpacing: '0.05em',
                color: 'var(--text-tertiary)',
                border: '1px solid var(--border)',
                padding: '6px 16px',
                borderRadius: '2px',
              }}>
                {interest.name}
              </span>
            ))}
          </motion.div>
        )}
      </div>

      {(basics.label || basics.name) && (
        <motion.div style={{ y: marqueeY, marginTop: '8vh', opacity: 0.15 }}>
          <div className="display-hero" style={{ whiteSpace: 'nowrap', color: 'var(--text)' }}>
            <MarqueeText text={(basics.label || basics.name || '').toUpperCase()} />
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default About;
