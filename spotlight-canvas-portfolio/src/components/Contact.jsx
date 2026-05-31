import React from 'react';
import { motion } from 'framer-motion';

const Contact = ({ data }) => {
  const basics = data?.basics || {};

  return (
    <section id="contact" style={{ padding: '20vh 0', borderBottom: 'none' }}>
      <div className="container">
        <motion.div 
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="display-lg" style={{ marginBottom: '40px' }}>
            Let's create something<br/>memorable.
          </h2>
          
          {basics.email && (
            <a href={`mailto:${basics.email}`} className="spotlight-btn" style={{ fontSize: '1rem', padding: '20px 40px', background: 'var(--accent)', color: 'var(--bg-color)', border: 'none' }}>
              Start a Conversation
            </a>
          )}
          
          {basics.profiles && basics.profiles.length > 0 && (
            <div style={{ marginTop: '10vh', display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
              {basics.profiles.map((profile, index) => (
                <a key={index} href={profile.url} target="_blank" rel="noreferrer" style={{ 
                  color: 'var(--text-secondary)', 
                  textDecoration: 'none', 
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.875rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  transition: 'color 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.color = 'var(--accent)'}
                onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                  {profile.network}
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
