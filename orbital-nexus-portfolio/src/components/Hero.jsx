import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = ({ data }) => {
  const basics = data?.basics || {};
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  // Station icon paths (minimal line icons)
  const stationIcons = {
    Experience: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>,
    Projects: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
    Skills: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    Education: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5"/></svg>,
    Awards: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
  };

  // Gather orbital stations from available data
  const stations = [];
  if (data?.work?.length > 0) stations.push({ label: 'Experience' });
  if (data?.projects?.length > 0) stations.push({ label: 'Projects' });
  if (data?.skills?.length > 0) stations.push({ label: 'Skills' });
  if (data?.education?.length > 0) stations.push({ label: 'Education' });
  if (data?.awards?.length > 0) stations.push({ label: 'Awards' });

  return (
    <section id="hero" ref={ref} style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>

      <motion.div className="container" style={{ y, opacity, scale, textAlign: 'center', position: 'relative', zIndex: 2 }}>

        {/* HUD Status Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={{ marginBottom: '40px' }}
        >
          {basics.availableForHire && (
            <span className="hud-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--nexus-cyan)', boxShadow: '0 0 8px var(--nexus-cyan)' }}></span>
              Status: Available for hire
            </span>
          )}
          {!basics.availableForHire && basics.label && (
            <span className="hud-label">{basics.label}</span>
          )}
        </motion.div>

        {/* Name — Orbital Display */}
        <motion.h1
          className="orbital-display"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '24px' }}
        >
          {basics.name || 'Orbital Nexus'}
        </motion.h1>

        {/* Subtitle */}
        {basics.label && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', fontWeight: 300, marginBottom: '48px', maxWidth: '600px', margin: '0 auto 48px auto' }}
          >
            {basics.label}
          </motion.p>
        )}

        {/* Orbital Station Indicators */}
        {stations.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '16px', marginTop: '24px' }}
          >
            {stations.map((station, i) => (
              <motion.div
                key={station.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + i * 0.15, duration: 0.6 }}
                style={{
                  padding: '16px 24px',
                  border: '1px solid var(--hud-border)',
                  borderRadius: '12px',
                  background: 'var(--hud-surface)',
                  backdropFilter: 'blur(16px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  animation: `float-orbital ${4 + i * 0.5}s ease-in-out infinite`,
                  animationDelay: `${i * 0.3}s`,
                }}
              >
                <span style={{ color: 'var(--nexus-cyan)', display: 'flex' }}>{stationIcons[station.label]}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)' }}>{station.label}</span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.div>

      {/* Orbital Rings */}
      <div className="orbital-ring" style={{ width: '500px', height: '500px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.15 }}></div>
      <div className="orbital-ring" style={{ width: '750px', height: '750px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.08 }}></div>
      <div className="orbital-ring" style={{ width: '1000px', height: '1000px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.04 }}></div>
    </section>
  );
};

export default Hero;
