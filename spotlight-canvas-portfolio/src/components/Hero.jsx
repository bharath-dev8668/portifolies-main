import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = ({ data }) => {
  const basics = data?.basics || {};
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section id="hero" ref={ref} style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px', paddingBottom: '0', overflow: 'hidden' }}>
      
      {/* Dynamic Background Spotlight */}
      <motion.div 
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          width: '60vw',
          height: '60vw',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(216,210,196,0.03) 0%, transparent 60%)',
          filter: 'blur(60px)',
          zIndex: 0,
          y
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', width: '100%' }}>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ y, opacity }}
        >
          {basics.label && (
            <div className="sans-label" style={{ marginBottom: '24px' }}>
              {basics.label}
            </div>
          )}
          
          <h1 className="display-xl" style={{ margin: '0 auto 32px auto', maxWidth: '1200px' }}>
            {basics.name || 'Creative Professional'}
          </h1>
          
          {basics.location?.city && (
             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)', fontSize: '0.875rem' }}>
               <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)' }}></div>
               Based in {basics.location.city}{basics.location.region ? `, ${basics.location.region}` : ''}
             </div>
          )}
          
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
