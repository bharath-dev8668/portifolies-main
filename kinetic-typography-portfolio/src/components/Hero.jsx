import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

function WordReveal({ text }) {
  const words = text.split(' ');
  return (
    <span style={{ display: 'inline-flex', flexWrap: 'wrap' }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40, rotateX: 15 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{
            duration: 0.7,
            delay: 0.6 + i * 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ display: 'inline-block', marginRight: '0.2em' }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

const Hero = ({ data }) => {
  const basics = data?.basics || {};
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const nameX = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);
  const nameScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.7]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 0.6]);

  const hasLabel = !!basics.label;
  const hasSummary = !!basics.summary;

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative gradient overlay */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 30%, rgba(240,239,237,0.03) 0%, transparent 60%)',
          pointerEvents: 'none',
          opacity: overlayOpacity,
        }}
      />

      {/* Background moving text strips */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {basics.label?.split(' ').slice(0, 3).map((word, i) => (
          <MarqueeStrip key={i} text={word.toUpperCase()} speed={[0.3, -0.2, 0.25][i]} y={[15, 30, 50][i]} />
        ))}
      </div>

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 2, padding: '0 5vw' }}>
        <motion.div style={{ x: nameX, scale: nameScale, opacity: nameOpacity }}>
          <h1 className="display-hero" style={{ marginBottom: hasLabel ? '0.15em' : 0 }}>
            {basics.name}
          </h1>
        </motion.div>

        {hasLabel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              style={{
                fontSize: 'clamp(1.2rem, 2.5vw, 2rem)',
                fontWeight: 300,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--text-secondary)',
                marginBottom: hasSummary ? '2em' : 0,
              }}
            >
              <WordReveal text={basics.label} />
            </h2>
          </motion.div>
        )}

        {hasSummary && (
          <motion.p
            className="body-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {basics.summary}
          </motion.p>
        )}
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '5vh',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
        }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <span style={{
          fontSize: '0.65rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--text-tertiary)',
        }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} color="var(--text-tertiary)" />
        </motion.div>
      </motion.div>
    </section>
  );
};

function MarqueeStrip({ text, speed, y }) {
  const { scrollYProgress } = useScroll();
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [speed > 0 ? '20%' : '-20%', speed > 0 ? '-20%' : '20%']
  );

  return (
    <motion.div
      style={{
        position: 'absolute',
        top: `${y}%`,
        left: 0,
        x,
        fontSize: 'clamp(6rem, 15vw, 10rem)',
        fontWeight: 900,
        color: 'rgba(240, 239, 237, 0.03)',
        letterSpacing: '-0.04em',
        whiteSpace: 'nowrap',
        lineHeight: 1,
        userSelect: 'none',
        textTransform: 'uppercase',
      }}
    >
      {text} &nbsp;&nbsp;&nbsp; {text} &nbsp;&nbsp;&nbsp; {text}
    </motion.div>
  );
}

export default Hero;
