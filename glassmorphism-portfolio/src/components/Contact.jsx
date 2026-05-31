import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

const Contact = ({ data }) => {
  const basics = data?.basics || {};

  return (
    <section id="contact" style={{ paddingBottom: '0' }}>
      <div className="container">
        <motion.div 
          className="glass-panel"
          style={{ 
            padding: '64px', 
            textAlign: 'center',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(167, 139, 250, 0.05) 100%)'
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="display-lg" style={{ marginBottom: '16px' }}>
            Let's build something extraordinary.
          </h2>
          <p className="body-lg" style={{ margin: '0 auto 48px auto', maxWidth: '500px' }}>
            I'm currently open for new opportunities or freelance projects. If you have a project in mind, let's talk.
          </p>
          
          {basics.email && (
            <a href={`mailto:${basics.email}`} className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
              <Mail style={{ marginRight: '12px' }} />
              Send me an email
            </a>
          )}
          
          {basics.profiles && basics.profiles.length > 0 && (
            <div style={{ marginTop: '64px', display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap' }}>
              {basics.profiles.map((profile, index) => (
                <a key={index} href={profile.url} target="_blank" rel="noreferrer" className="body-md" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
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
