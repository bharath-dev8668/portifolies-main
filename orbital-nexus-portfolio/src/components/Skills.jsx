import { motion } from 'framer-motion';

const Skills = ({ data }) => {
  const skills = data?.skills || [];
  if (skills.length === 0) return null;

  return (
    <section id="skills" className="nexus-section">
      <div className="container">
        <div className="section-header">
          <span className="hud-label">Skills</span>
        </div>
        <div className="section-line" />

        <div style={{
          display: 'grid',
          gridTemplateColumns: skills.length === 1 ? '1fr' : skills.length === 2 ? '1fr 1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px'
        }}>
          {skills.map((skillGroup, i) => (
            <motion.div
              key={i}
              className="hud-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="hud-label" style={{ marginBottom: '24px' }}>{skillGroup.name}</div>

              {skillGroup.keywords?.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {skillGroup.keywords.map((skill, idx) => (
                    <motion.span
                      key={idx}
                      className="skill-tag"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + idx * 0.05, duration: 0.3 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
