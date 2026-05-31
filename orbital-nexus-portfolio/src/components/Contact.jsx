import React from 'react';
import { motion } from 'framer-motion';

const Contact = ({ data }) => {
  const basics = data?.basics || {};
  const hasEmail = !!basics.email;
  const hasProfiles = basics.profiles?.length > 0;

  if (!hasEmail && !hasProfiles) return null;

  return (
    <section id="contact" className="nexus-section" style={{ paddingBottom: '12vh' }}>
      <div className="container">

        <motion.div
          style={{ textAlign: 'center', position: 'relative' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative orbital behind contact */}
          <div style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            border: '1px solid var(--hud-border)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 0.1,
            pointerEvents: 'none',
          }} />

          <div className="hud-label" style={{ marginBottom: '32px' }}>Open Channel</div>

          <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: '24px', lineHeight: 1 }}>
            <span style={{ background: 'linear-gradient(135deg, var(--text-primary) 40%, var(--nexus-cyan) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Initiate Contact
            </span>
          </h2>

          <p className="body-lg" style={{ maxWidth: '550px', margin: '0 auto 48px auto' }}>
            Ready to collaborate on the next breakthrough? Open a transmission.
          </p>

          {hasEmail && (
            <a
              href={`mailto:${basics.email}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '18px 36px',
                background: 'var(--nexus-cyan)',
                color: 'var(--void)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                borderRadius: '999px',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                boxShadow: '0 0 30px rgba(92,224,216,0.15)',
              }}
            >
              ◈ Send Transmission
            </a>
          )}

          {hasProfiles && (
            <div style={{ marginTop: '64px', display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap' }}>
              {basics.profiles.map((profile, i) => (
                <a
                  key={i}
                  href={profile.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    transition: 'color 0.3s ease',
                  }}
                  onMouseOver={e => e.target.style.color = 'var(--nexus-cyan)'}
                  onMouseOut={e => e.target.style.color = 'var(--text-muted)'}
                >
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
