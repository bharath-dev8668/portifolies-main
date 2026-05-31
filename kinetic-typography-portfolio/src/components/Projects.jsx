import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects = ({ data }) => {
  const projects = data?.projects || [];
  const publications = data?.publications || [];
  const labels = data?.meta?.labels || {};
  const projectCta = data?.meta?.projectCta || 'View Project';

  const allItems = [
    ...projects.map((item) => ({ ...item, _type: 'project' })),
    ...publications.map((item) => ({
      _type: 'publication',
      name: item.name,
      type: item.publisher,
      description: item.summary,
      url: item.url,
      keywords: [],
      highlights: [],
    })),
  ];

  if (allItems.length === 0) return null;

  return (
    <section id="projects" style={{ paddingBottom: 0 }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '3em' }}
        >
          <span className="label">{labels.projects || 'Projects'}</span>
        </motion.div>
      </div>

      {allItems.map((item, index) => (
        <ProjectBlock key={`${item._type}-${index}`} project={item} index={index} projectCta={projectCta} />
      ))}
    </section>
  );
};

function ProjectBlock({ project, index, projectCta }) {
  const blockRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: blockRef,
    offset: ['start end', 'end start'],
  });

  const titleX = useTransform(scrollYProgress, [0, 0.5], ['-5%', '0%']);
  const titleXAlt = useTransform(scrollYProgress, [0, 0.5], ['5%', '0%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [40, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const visualY = useTransform(scrollYProgress, [0, 0.5], [30, 0]);

  const isEven = index % 2 === 0;
  const hasImage = !!project.image;

  return (
    <div
      ref={blockRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        borderTop: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{ width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5vw',
          alignItems: 'center',
        }}>
          <div style={{ order: isEven ? 1 : 2 }}>
            <motion.div style={{ x: isEven ? titleX : titleXAlt, opacity: titleOpacity }}>
              <span className="label" style={{ marginBottom: '1em', display: 'block' }}>
                {project.type || (project._type === 'publication' ? 'Publication' : 'Project')} {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className="display-xl" style={{ marginBottom: '0.3em' }}>
                {project.name}
              </h2>
            </motion.div>

            <motion.div style={{ y: contentY, opacity: contentOpacity }}>
              {project.description && (
                <p className="body-lg" style={{ marginTop: '1.5em', marginBottom: '1.5em' }}>
                  {project.description}
                </p>
              )}

              {project.highlights && project.highlights.length > 0 && (
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  marginBottom: '1.5em',
                }}>
                  {project.highlights.map((h, i) => (
                    <li key={i} style={{
                      padding: '0.5em 0',
                      borderTop: '1px solid var(--border)',
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75em',
                    }}>
                      <span style={{ color: 'var(--text-tertiary)' }}>—</span>
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              {project.keywords && project.keywords.length > 0 && (
                <div style={{ display: 'flex', gap: '0.5em', flexWrap: 'wrap', marginBottom: '1.5em' }}>
                  {project.keywords.map((kw, i) => (
                    <span key={i} style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.05em',
                      color: 'var(--text-tertiary)',
                      border: '1px solid var(--border)',
                      padding: '4px 12px',
                      borderRadius: '2px',
                    }}>
                      {kw}
                    </span>
                  ))}
                </div>
              )}

              {project.url && (
                <motion.a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ gap: '12px' }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: 'var(--text)',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    borderBottom: '1px solid var(--text)',
                    paddingBottom: '4px',
                    transition: 'gap 0.3s ease',
                  }}
                >
                  {projectCta} <ExternalLink size={14} />
                </motion.a>
              )}
            </motion.div>
          </div>

          <div style={{ order: isEven ? 2 : 1 }}>
            <motion.div style={{ y: visualY, opacity: contentOpacity }}>
              <div style={{
                position: 'relative',
                width: '100%',
                paddingBottom: '75%',
                background: hasImage ? 'transparent' : 'var(--bg-alt)',
                border: '1px solid var(--border)',
                overflow: 'hidden',
              }}>
                {hasImage ? (
                  <img
                    src={project.image}
                    alt={project.name}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <div
                      style={{
                        width: '60%',
                        height: '60%',
                        background: `linear-gradient(135deg, rgba(240,239,237,0.05) 0%, rgba(240,239,237,0.02) 100%)`,
                        border: '1px solid var(--border)',
                        position: 'relative',
                      }}
                    >
                      <div style={{
                        position: 'absolute',
                        top: '15%',
                        left: '15%',
                        width: '70%',
                        height: '2px',
                        background: 'var(--text-tertiary)',
                        opacity: 0.3,
                      }} />
                      <div style={{
                        position: 'absolute',
                        top: '35%',
                        left: '15%',
                        width: '50%',
                        height: '1px',
                        background: 'var(--text-tertiary)',
                        opacity: 0.15,
                      }} />
                      <div style={{
                        position: 'absolute',
                        bottom: '25%',
                        right: '15%',
                        width: '40%',
                        height: '1px',
                        background: 'var(--text-tertiary)',
                        opacity: 0.2,
                      }} />
                      <div style={{
                        position: 'absolute',
                        top: '20%',
                        right: '20%',
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: 'var(--text-tertiary)',
                        opacity: 0.15,
                      }} />
                    </div>
                  </div>
                )}

                <div style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '24px',
                  right: '24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                }}>
                  <span className="label" style={{ color: 'var(--text-tertiary)' }}>
                    {project.name}
                  </span>
                  <span style={{ fontSize: '2rem', fontWeight: 300, color: 'var(--text-tertiary)', opacity: 0.3 }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
