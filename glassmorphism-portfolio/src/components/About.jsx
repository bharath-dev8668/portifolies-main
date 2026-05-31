import React from 'react';
import { motion } from 'framer-motion';

const About = ({ data }) => {
  const basics = data?.basics || {};

  return (
    <section id="about">
      <div className="container">
        <div className="bento-grid">
          
          <motion.div 
            className="glass-panel col-span-8"
            style={{ padding: '48px' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '24px' }}>
              About
            </h3>
            <p className="body-lg" style={{ color: 'var(--text-primary)' }}>
              {basics.summary}
            </p>
          </motion.div>
          
          <motion.div 
            className="glass-panel col-span-4"
            style={{ padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
              {basics.email && (
                <a href={`mailto:${basics.email}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: 'var(--text-tertiary)' }}>Email</span> {basics.email}
                </a>
              )}
              {basics.profiles?.map((profile, index) => (
                <a key={index} href={profile.url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: 'var(--text-tertiary)' }}>{profile.network}</span> {profile.url.replace(/^https?:\/\//, '')}
                </a>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
