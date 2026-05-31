import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects = ({ data }) => {
  const projects = data?.projects || [];

  if (projects.length === 0) return null;

  return (
    <section id="projects">
      <div className="container">
        <motion.h2 
          className="display-lg"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Selected Works
        </motion.h2>

        <div className="bento-grid">
          {projects.map((project, index) => {
            // Make the first item span more columns for a varied bento look
            const spanClass = index === 0 ? 'col-span-8' : (index === 1 ? 'col-span-4' : 'col-span-6');
            
            return (
              <motion.div
                key={index}
                className={`glass-panel ${spanClass}`}
                style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '400px' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div style={{ 
                  flex: 1, 
                  background: index % 2 === 0 ? 'linear-gradient(135deg, rgba(167, 139, 250, 0.2), transparent)' : 'linear-gradient(135deg, rgba(96, 165, 250, 0.2), transparent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderBottom: '1px solid var(--glass-border)',
                  position: 'relative',
                  overflow: 'hidden',
                  padding: '40px'
                }}>
                  {/* Premium Abstract Visual for Project */}
                  <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '16px',
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    boxShadow: '0 20px 40px -20px rgba(0,0,0,0.5)',
                  }}>
                    {/* Abstract shapes inside the project card image area */}
                    <div style={{
                      position: 'absolute',
                      top: index === 0 ? '-20%' : 'auto',
                      bottom: index === 0 ? 'auto' : '-20%',
                      left: index === 1 ? '-20%' : 'auto',
                      right: index === 1 ? 'auto' : '-20%',
                      width: '150%',
                      height: '150%',
                      background: index === 0 
                        ? 'radial-gradient(circle at 50% 50%, rgba(167, 139, 250, 0.4) 0%, transparent 60%)' 
                        : 'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.4) 0%, transparent 60%)',
                      filter: 'blur(30px)',
                      opacity: 0.8
                    }}></div>
                    <div style={{
                      position: 'absolute',
                      inset: '20px',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '8px',
                      backdropFilter: 'blur(10px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <div style={{
                        width: '40%',
                        height: '4px',
                        background: 'rgba(255, 255, 255, 0.2)',
                        borderRadius: '2px',
                        position: 'absolute',
                        top: '20px'
                      }}></div>
                      <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center' }}>
                        {project.name} Core
                      </span>
                    </div>
                  </div>
                </div>
                
                <div style={{ padding: '32px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div>
                      {project.type && (
                        <div style={{ color: 'var(--accent-color)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {project.type}
                        </div>
                      )}
                      <h3 style={{ fontSize: '1.5rem' }}>{project.name}</h3>
                    </div>
                    {project.url && (
                      <a href={project.url} style={{ color: 'var(--text-secondary)', padding: '8px', background: 'var(--glass-bg)', borderRadius: '50%', border: '1px solid var(--glass-border)' }}>
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                  
                  {project.description && (
                    <p className="body-md" style={{ marginBottom: '24px' }}>
                      {project.description}
                    </p>
                  )}
                  
                  {project.keywords && project.keywords.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {project.keywords.map((tag, idx) => (
                        <span key={idx} className="pill" style={{ fontSize: '0.75rem', padding: '4px 12px' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
