import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

const Hero = ({ data }) => {
  const basics = data?.basics || {};

  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
      <div className="container" style={{ position: 'relative' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {basics.availableForHire && (
              <div className="pill" style={{ marginBottom: '24px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', marginRight: '8px' }}></span>
                Available for new opportunities
              </div>
            )}
            
            <h1 className="display-xl" style={{ marginBottom: '16px' }}>
              {basics.name || 'Creative Professional'}
            </h1>
            
            {basics.label && (
              <h2 className="display-md" style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontWeight: 500 }}>
                {basics.label}
              </h2>
            )}
            
            {basics.summary && (
              <p className="body-lg" style={{ marginBottom: '48px' }}>
                {basics.summary}
              </p>
            )}
            
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn-primary">
                View Work <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </a>
              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hero-visual"
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            {/* Abstract 3D shape or creative visual can go here. For now, a subtle glass card */}
            <div className="glass-panel" style={{ width: '100%', maxWidth: '350px', height: '400px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(167, 139, 250, 0.3), transparent)', filter: 'blur(30px)', borderRadius: '50%' }}></div>
              <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '250px', height: '250px', background: 'radial-gradient(circle, rgba(96, 165, 250, 0.2), transparent)', filter: 'blur(40px)', borderRadius: '50%' }}></div>
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                {basics.location?.city && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                    <MapPin size={16} /> {basics.location.city}{basics.location.region ? `, ${basics.location.region}` : ''}
                  </div>
                )}
                {basics.label && (
                  <div style={{ marginTop: '16px', fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
                    Currently building next-gen interfaces.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
        
        <style>{`
          @media (max-width: 1024px) {
            .hero-visual { display: none !important; }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Hero;
