import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Phone, MapPin } from 'lucide-react';

const Contact = ({ data }) => {
  const basics = data?.basics || {};
  const labels = data?.meta?.labels || {};
  const contactHeading = data?.meta?.contactHeading || 'Let\'s talk';
  const hasEmail = !!basics.email;
  const hasPhone = !!basics.phone;
  const hasLocation = !!basics.location?.city;
  const hasProfiles = basics.profiles?.length > 0;

  if (!hasEmail && !hasPhone && !hasLocation && !hasProfiles) return null;

  return (
    <section id="contact" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '3em' }}
        >
          <span className="label">{labels.contact || 'Contact'}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="display-xl" style={{ marginBottom: '0.15em' }}>
            {contactHeading}
          </h2>
        </motion.div>

        <div style={{ marginTop: '1.5em', marginBottom: '2em', display: 'flex', flexDirection: 'column', gap: '0.75em' }}>
          {hasEmail && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.a
                href={`mailto:${basics.email}`}
                whileHover={{ x: 8 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: 'var(--text)',
                  textDecoration: 'none',
                  fontSize: 'clamp(1.2rem, 2.5vw, 2rem)',
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  borderBottom: '1px solid var(--text)',
                  paddingBottom: '4px',
                  transition: 'all 0.3s ease',
                }}
              >
                {basics.email}
                <ArrowUpRight size={20} style={{ opacity: 0.5 }} />
              </motion.a>
            </motion.div>
          )}

          {hasPhone && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
            >
              <Phone size={16} style={{ color: 'var(--text-tertiary)', opacity: 0.5 }} />
              <span style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{basics.phone}</span>
            </motion.div>
          )}

          {hasLocation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
            >
              <MapPin size={16} style={{ color: 'var(--text-tertiary)', opacity: 0.5 }} />
              <span style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                {basics.location.city}{basics.location.region ? `, ${basics.location.region}` : ''}
              </span>
            </motion.div>
          )}
        </div>

        {hasProfiles && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{ display: 'flex', gap: '2em', flexWrap: 'wrap' }}
          >
            {basics.profiles.map((profile, i) => (
              <motion.a
                key={i}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20%' }}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ x: 4 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  borderBottom: '1px solid transparent',
                  transition: 'all 0.3s ease',
                  paddingBottom: '2px',
                }}
              >
                {profile.network}
                <ArrowUpRight size={12} style={{ opacity: 0.3 }} />
              </motion.a>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Contact;
