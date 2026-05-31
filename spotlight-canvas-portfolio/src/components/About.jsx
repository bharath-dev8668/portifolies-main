import React from 'react';
import { motion } from 'framer-motion';

const About = ({ data }) => {
  const basics = data?.basics || {};

  return (
    <section id="about">
      <div className="container">
        <div className="asym-row">
          <div className="sticky-col">
            <h2 className="sans-label" style={{ marginBottom: '24px' }}>Introduction</h2>
            <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
              {basics.email && (
                <a href={`mailto:${basics.email}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Email —</span> {basics.email}
                </a>
              )}
              {basics.profiles?.map((profile, index) => (
                <a key={index} href={profile.url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{profile.network} —</span> {profile.url.replace(/^https?:\/\//, '')}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            {basics.summary && (
              <motion.p 
                className="display-md" 
                style={{ color: 'var(--text-primary)', lineHeight: 1.2 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                {basics.summary}
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
