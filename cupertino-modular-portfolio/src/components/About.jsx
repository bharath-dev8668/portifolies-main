import React from 'react';
import { motion } from 'framer-motion';

const About = ({ data }) => {
  const basics = data?.basics || {};
  
  const hasContactInfo = !!basics.email || (basics.profiles && basics.profiles.length > 0);
  const summarySpan = hasContactInfo ? 'col-span-8' : 'col-span-12';

  return (
    <section id="about">
      <div className="container">
        <div className="bento-grid">
          
          <motion.div 
            className={`modular-card ${summarySpan}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '32px', fontWeight: 600 }}>
              About
            </h3>
            <p className="body-lg" style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 400 }}>
              {basics.summary}
            </p>
          </motion.div>
          
          {hasContactInfo && (
            <motion.div 
              className="modular-card col-span-4"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div style={{ display: 'flex', gap: '24px', flexDirection: 'column' }}>
                {basics.email && (
                  <a href={`mailto:${basics.email}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '16px', fontWeight: 500 }}>
                    <span style={{ color: 'var(--text-tertiary)', width: '60px' }}>Email</span> {basics.email}
                  </a>
                )}
                {basics.profiles?.map((profile, index) => (
                  <a key={index} href={profile.url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '16px', fontWeight: 500 }}>
                    <span style={{ color: 'var(--text-tertiary)', width: '60px' }}>{profile.network}</span> {profile.url.replace(/^https?:\/\//, '')}
                  </a>
                ))}
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </section>
  );
};

export default About;
