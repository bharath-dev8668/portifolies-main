import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

const Hero = ({ data }) => {
  const basics = data?.basics || {};

  return (
    <section id="hero" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', paddingTop: '80px', paddingBottom: '0' }}>
      <div className="container" style={{ position: 'relative', width: '100%' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '64px', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {basics.availableForHire && (
              <div className="pill" style={{ marginBottom: '32px', border: '1px solid var(--border-color)', background: 'var(--card-bg)' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34c759', marginRight: '8px' }}></span>
                Available for new opportunities
              </div>
            )}
            
            <h1 className="display-xl" style={{ marginBottom: '24px' }}>
              {basics.name || 'Creative Professional'}
            </h1>
            
            {basics.label && (
              <h2 className="display-md" style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontWeight: 500 }}>
                {basics.label}
              </h2>
            )}
            
            {basics.summary && (
              <p className="body-lg" style={{ marginBottom: '48px', maxWidth: '600px' }}>
                {basics.summary}
              </p>
            )}
            
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn-primary">
                View Work <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </a>
              <a href="#about" className="btn-secondary">
                Learn More
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hero-visual"
            style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
          >
            {/* Apple-style Product Card Showcase */}
            <div className="modular-card" style={{ width: '100%', maxWidth: '400px', height: '500px', padding: '0', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
              
              <div style={{ flex: 1, background: 'linear-gradient(135deg, #f0f0f5, #e0e0ea)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                {/* Abstract shape representing a product/device */}
                <div style={{ width: '200px', height: '200px', borderRadius: '40px', background: 'var(--card-bg)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-color), #5ac8fa)', opacity: 0.8 }}></div>
                </div>
              </div>
              
              <div style={{ padding: '32px', background: 'var(--card-bg)' }}>
                {basics.location?.city && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.9375rem' }}>
                    <MapPin size={18} /> {basics.location.city}{basics.location.region ? `, ${basics.location.region}` : ''}
                  </div>
                )}
                {basics.label && (
                  <div style={{ marginTop: '8px', fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                    Building the future of interfaces.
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
