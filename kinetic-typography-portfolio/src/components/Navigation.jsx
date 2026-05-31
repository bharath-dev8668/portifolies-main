import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Navigation = ({ data }) => {
  const basics = data?.basics || {};
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const y = useTransform(scrollY, [0, 300], [0, -20]);

  return (
    <motion.nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '28px 5vw',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        pointerEvents: 'none',
        opacity,
        y,
      }}
    >
      <span style={{
        fontSize: '0.8rem',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: 'var(--text-secondary)',
        fontWeight: 500,
      }}>
        {basics.name}
      </span>
      <span style={{
        fontSize: '0.7rem',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--text-tertiary)',
      }}>
        {basics.label || 'Portfolio'}
      </span>
    </motion.nav>
  );
};

export default Navigation;
