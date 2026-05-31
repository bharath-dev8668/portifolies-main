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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Selected Works
        </motion.h2>

        <div className="bento-grid">
          {projects.map((project, index) => {
            // Adaptive spanning logic for 12-column grid to avoid holes
            let spanClass = 'col-span-6'; // Default for 2 or even items
            
            if (projects.length === 1) {
              spanClass = 'col-span-12';
            } else if (projects.length === 3) {
              spanClass = index === 0 ? 'col-span-12' : 'col-span-6';
            } else if (projects.length > 3) {
              // 8 and 4 pattern for first row, then 6s
              if (index === 0) spanClass = 'col-span-8';
              else if (index === 1) spanClass = 'col-span-4';
              else spanClass = 'col-span-6';
              
              // If we have an odd number of items left after the first two, make the last one full width
              if (index === projects.length - 1 && projects.length % 2 !== 0) {
                 spanClass = 'col-span-12';
              }
            }
            
            return (
              <motion.div
                key={index}
                className={`modular-card ${spanClass}`}
                style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '450px', padding: 0 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div style={{ 
                  flex: 1, 
                  background: index % 2 === 0 ? 'linear-gradient(135deg, #f5f5f7, #e8e8ed)' : 'linear-gradient(135deg, #ffffff, #f0f0f5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderBottom: '1px solid var(--border-color)',
                  position: 'relative',
                  overflow: 'hidden',
                  padding: '40px'
                }}>
                  {/* Apple-style abstract product representation */}
                  <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '16px',
                    position: 'relative',
                    background: '#ffffff',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: '60%',
                      height: '60%',
                      borderRadius: '12px',
                      background: index % 2 === 0 ? 'linear-gradient(135deg, var(--accent-color), #5ac8fa)' : 'linear-gradient(135deg, #ff9500, #ffcc00)',
                      opacity: 0.15
                    }}></div>
                    <div style={{ position: 'absolute', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', fontSize: '1.125rem' }}>
                      {project.name}
                    </div>
                  </div>
                </div>
                
                <div style={{ padding: '32px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div>
                      {project.type && (
                        <div style={{ color: 'var(--text-tertiary)', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {project.type}
                        </div>
                      )}
                      <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{project.name}</h3>
                    </div>
                    {project.url && (
                      <a href={project.url} style={{ color: 'var(--text-secondary)', padding: '8px', background: 'var(--bg-color)', borderRadius: '50%', border: '1px solid var(--border-color)' }}>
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
                        <span key={idx} className="pill" style={{ fontSize: '0.75rem', padding: '6px 12px', background: 'var(--bg-color)' }}>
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
