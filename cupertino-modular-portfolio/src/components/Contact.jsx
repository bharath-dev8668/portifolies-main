import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

const Contact = ({ data }) => {
  const basics = data?.basics || {};

  return (
    <section id="contact" style={{ paddingBottom: '0' }}>
      <div className="container">
        <motion.div 
          className="modular-card"
          style={{ 
            padding: '80px 40px', 
            textAlign: 'center',
            background: 'linear-gradient(180deg, #ffffff 0%, #f5f5f7 100%)',
            border: 'none',
            boxShadow: '0 20px 60px rgba(0,0,0,0.05)'
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="display-lg" style={{ marginBottom: '24px' }}>
            Let's build something extraordinary.
          </h2>
          <p className="body-lg" style={{ margin: '0 auto 48px auto', maxWidth: '600px', fontSize: '1.25rem' }}>
            I'm currently open for new opportunities or freelance projects. If you have a project in mind, let's talk.
          </p>
          
          {basics.email && (
            <a href={`mailto:${basics.email}`} className="btn-primary" style={{ padding: '20px 40px', fontSize: '1.125rem' }}>
              <Mail style={{ marginRight: '12px' }} />
              Get in touch via Email
            </a>
          )}
          
          {basics.profiles && basics.profiles.length > 0 && (
            <div style={{ marginTop: '64px', display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
              {basics.profiles.map((profile, index) => (
                <a key={index} href={profile.url} target="_blank" rel="noreferrer" className="body-md" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, fontSize: '1.125rem', transition: 'color 0.2s' }}
                   onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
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
