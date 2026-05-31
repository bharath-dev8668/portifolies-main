import React from 'react';
import { motion } from 'framer-motion';

const Projects = ({ data }) => {
  const projects = data?.projects || [];
  if (projects.length === 0) return null;

  const gradients = [
    'linear-gradient(135deg, rgba(92,224,216,0.06) 0%, rgba(123,108,246,0.03) 100%)',
    'linear-gradient(135deg, rgba(123,108,246,0.06) 0%, rgba(167,139,250,0.03) 100%)',
    'linear-gradient(135deg, rgba(167,139,250,0.06) 0%, rgba(92,224,216,0.03) 100%)',
  ];

  return (
    <section id="projects" className="nexus-section">
      <div className="container">
        <div className="section-header">
          <span className="hud-label">Projects</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className="hud-panel"
              style={{ padding: 0, overflow: 'hidden' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
            >
              {/* Project Visual Canvas */}
              <div style={{
                height: '280px',
                background: gradients[i % gradients.length],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                borderBottom: '1px solid var(--hud-border)',
              }}>
                {/* Orbital decoration inside canvas */}
                <div style={{
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  border: '1px solid var(--hud-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: `float-orbital ${5 + i}s ease-in-out infinite`,
                }}>
                  <div style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    border: '1px solid var(--hud-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--nexus-cyan)' }}>
                      {project.name ? project.name.charAt(0).toUpperCase() : '◈'}
                    </span>
                  </div>
                </div>

                {/* Corner HUD label */}
                <div style={{ position: 'absolute', top: '20px', left: '24px' }}>
                  <span className="hud-label">{project.type || 'Project'}</span>
                </div>
              </div>

              {/* Project Info */}
              <div style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: 500 }}>{project.name}</h3>
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noreferrer" className="nexus-btn" style={{ fontSize: '0.625rem', padding: '8px 16px' }}>
                      Launch ↗
                    </a>
                  )}
                </div>

                {project.description && (
                  <p className="body-lg" style={{ marginBottom: '24px', maxWidth: '700px' }}>{project.description}</p>
                )}

                {project.keywords?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {project.keywords.map((tag, idx) => (
                      <span key={idx} className="skill-tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
