import React from 'react';
import { motion } from 'framer-motion';

const Projects = ({ data }) => {
  const projects = data?.projects || [];

  if (projects.length === 0) return null;

  return (
    <section id="projects">
      <div className="container">
        <h2 className="sans-label" style={{ marginBottom: '64px' }}>Selected Case Studies</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12vh' }}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="image-canvas" style={{ width: '100%', height: '60vh', borderRadius: '4px' }}>
                <div style={{
                  position: 'absolute',
                  width: '150%',
                  height: '150%',
                  background: index % 2 === 0 
                    ? 'radial-gradient(circle at 50% 50%, rgba(216,210,196,0.02) 0%, transparent 50%)'
                    : 'radial-gradient(circle at 50% 50%, rgba(216,210,196,0.015) 0%, transparent 60%)',
                }}></div>
                <h3 className="display-lg" style={{ zIndex: 1, textShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                  {project.name}
                </h3>
              </div>
              
              <div className="asym-row">
                <div>
                  <div className="sans-label" style={{ marginBottom: '16px' }}>{project.type || 'Project'}</div>
                  {project.url && (
                    <a href={project.url} className="spotlight-btn" target="_blank" rel="noreferrer">
                      View Project
                    </a>
                  )}
                </div>
                <div>
                  <p className="body-lg" style={{ marginBottom: '32px' }}>
                    {project.description}
                  </p>
                  {project.keywords && project.keywords.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {project.keywords.map((tag, idx) => (
                        <span key={idx} className="pill-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
