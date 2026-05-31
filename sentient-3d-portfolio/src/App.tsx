// @ts-nocheck
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SplineScene } from './components/ui/splite';
import { Network, Cpu, Database, Blocks, Zap, ChevronRight, Terminal, BookOpen, MapPin, Mail, Phone, Link2 } from 'lucide-react';
import './App.css'; // Extra layout styles


function App({ resumeData }: { resumeData?: any }) {

  if (!resumeData) return null;

  // Unified Schema Normalization
  const d = {
    ...resumeData,
    personal: resumeData.basics, // Legacy support for Sentient 3D
    experience: [...(resumeData.work || []), ...(resumeData.volunteer || [])], // Legacy
    achievements: [...(resumeData.awards || []), ...(resumeData.certificates || [])], // Legacy
    work: [...(resumeData.work || []), ...(resumeData.volunteer || [])],
    projects: [...(resumeData.projects || []), ...(resumeData.publications || [])],
    awards: [...(resumeData.awards || []), ...(resumeData.certificates || [])],
    skills: [...(resumeData.skills || []), ...(resumeData.languages || [])],
  };

  const [currentRole, setCurrentRole] = useState(0);

  // Dynamic ambient tracking for spotlight
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      document.documentElement.style.setProperty('--mouse-x', `${x}px`);
      document.documentElement.style.setProperty('--mouse-y', `${y}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Morphing text timer for headline array
  useEffect(() => {
    if (Array.isArray(d.personal.headline) && d.personal.headline.length > 1) {
      const interval = setInterval(() => {
        setCurrentRole((prev) => (prev + 1) % d.personal.headline.length);
      }, 3500);
      return () => clearInterval(interval);
    }
  }, []);

  const renderHeadline = () => {
    if (Array.isArray(d.personal.headline)) {
      if (d.personal.headline.length === 0) return null;
      return (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRole}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl md:text-3xl lg:text-4xl font-medium bg-clip-text text-transparent bg-gradient-to-r from-neutral-300 to-neutral-500 tracking-wide"
          >
            {d.personal.headline[currentRole]}
          </motion.div>
        </AnimatePresence>
      );
    }
    return (
      <div className="text-2xl md:text-3xl lg:text-4xl font-medium bg-clip-text text-transparent bg-gradient-to-r from-neutral-300 to-neutral-500 tracking-wide">
        {d.personal.headline}
      </div>
    );
  };

  // Adaptive Navigation Generation
  const navLinks = [
    d.experience?.length > 0 ? { id: "experience", label: "Mission Logs" } : null,
    d.projects?.length > 0 ? { id: "projects", label: "AI Systems" } : null,
    d.skills?.length > 0 ? { id: "skills", label: "Core Capabilities" } : null,
    d.education?.length > 0 ? { id: "education", label: "Knowledge Base" } : null,
    d.achievements?.length > 0 ? { id: "achievements", label: "Milestones" } : null,
  ].filter(Boolean);

  return (
    <div className="portfolio-container dot-pattern relative bg-black selection:bg-white/20">
      {/* Mouse tracking ambient spotlight */}
      <div 
        className="mouse-spotlight pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      />
      
      {/* Background ambient glow - Muted silver/blue */}
      <div className="ambient-glow" style={{ top: 'var(--mouse-y)', left: 'var(--mouse-x)', transform: 'translate(-50%, -50%)' }} />
      
      {/* Navigation */}
      <nav className="glass-nav z-50 relative flex justify-between items-center px-6 py-4">
        <div className="nav-logo flex items-center gap-2">
          <Cpu className="text-white w-5 h-5" />
          <span className="text-sm tracking-widest font-semibold uppercase">PORTIFOLIO</span>
        </div>
        <div className="nav-links flex gap-6">
          {navLinks.map((link) => (
            <a key={link!.id} href={`#${link!.id}`} className="text-neutral-400 hover:text-white transition-colors text-sm uppercase tracking-wider">
              {link!.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section - Edge to Edge, Cinematic */}
      <section className="hero w-full min-h-screen relative z-40 flex items-center overflow-hidden">
        
        {/* Aceternity Spotlight Effect */}
        <div className="absolute top-[-20%] left-[-10%] md:left-0 w-full h-[150%] pointer-events-none z-10 opacity-60 mix-blend-screen">
          <svg
            className="animate-spotlight h-full w-[138%] lg:w-[84%] opacity-0"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 3787 2842"
            fill="none"
          >
            <g filter="url(#filter)">
              <ellipse
                cx="1924.71"
                cy="273.501"
                rx="1924.71"
                ry="273.501"
                transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
                fill="white"
                fillOpacity="0.15"
              ></ellipse>
            </g>
            <defs>
              <filter
                id="filter"
                x="0.860352"
                y="0.838989"
                width="3785.16"
                height="2840.26"
                filterUnits="userSpaceOnUse"
                colorInterpolationFilters="sRGB"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend
                  mode="normal"
                  in="SourceGraphic"
                  in2="BackgroundImageFix"
                  result="shape"
                ></feBlend>
                <feGaussianBlur
                  stdDeviation="180"
                  result="effect1_foregroundBlur_1065_8"
                ></feGaussianBlur>
              </filter>
            </defs>
          </svg>
        </div>

        <div className="flex h-full w-full flex-col-reverse md:flex-row relative max-w-[1600px] mx-auto">
          
          {/* Left content - Elegant Typography */}
          <div className="flex-1 md:w-5/12 px-6 md:pl-20 relative z-30 flex flex-col justify-center pt-32 md:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="badge mb-8 border-white/10 bg-white/5 text-neutral-300 backdrop-blur-md font-mono text-xs tracking-wider inline-flex items-center gap-2 px-3 py-1.5 rounded-full">
                <span className="live-dot bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.8)] w-2 h-2 rounded-full" />
                SYSTEM INITIALIZED
              </div>
              
              {d.personal.name && (
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-4">
                  {d.personal.name}
                </h1>
              )}
              
              {d.personal.headline && (
                <div className="h-[40px] md:h-[60px] flex items-center mb-6">
                  {renderHeadline()}
                </div>
              )}
              
              {d.personal.summary && (
                <p className="text-neutral-400 max-w-lg text-lg mb-8 leading-relaxed font-light">
                  {d.personal.summary}
                </p>
              )}

              {d.personal.location && (
                <div className="flex items-center gap-2 text-neutral-500 font-mono text-sm mb-12">
                  <MapPin size={16} />
                  <span>{d.personal.location}</span>
                </div>
              )}
              
              <div className="hero-actions flex gap-6">
                {d.personal.contact?.email && (
                  <a href={`mailto:${d.personal.contact.email}`} className="primary-btn !bg-white !text-black hover:!bg-neutral-200 transition-colors duration-300 inline-flex items-center gap-2 px-6 py-3 rounded-md font-medium">
                    Initialize Contact
                    <ChevronRight size={16} />
                  </a>
                )}
                {d.experience?.length > 0 && (
                  <a href="#experience" className="secondary-btn !text-white !border-white/20 hover:!bg-white/10 transition-colors duration-300 inline-flex items-center px-6 py-3 border rounded-md">
                    View Logs
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right content - Robot Center-Right, integrated space */}
          <div className="flex-1 md:w-7/12 relative min-h-[500px] md:min-h-screen flex items-center justify-center z-20">
            {/* Subtle premium pulsing background glow behind robot */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent blur-3xl rounded-full scale-[1.2] pointer-events-none" />

            <motion.div 
              className="w-full h-full absolute inset-0 flex items-center justify-center robot-container"
              animate={{ y: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            >
              {/* Spline Robot - Sized for cinematic integration */}
              <SplineScene 
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-[110%] h-[110%] md:w-[130%] md:h-[130%] max-w-none object-contain opacity-90 mix-blend-lighten"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience -> Mission Logs */}
      {d.experience && d.experience.length > 0 && (
        <section id="experience" className="section-padding relative z-40 max-w-[1400px] mx-auto px-6 md:px-20 mt-20">
          <div className="section-header flex items-center gap-3 mb-12">
            <Terminal size={20} className="text-white/70" />
            <h2 className="text-3xl font-medium tracking-tight">Mission Logs <span className="text-neutral-600 font-normal">/ Experience</span></h2>
          </div>
          
          <div className="timeline relative border-l border-white/10 ml-3 pl-8 space-y-12">
            {d.experience.map((log, i) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-100px" }}
                className="timeline-item ai-module glass-panel border border-white/5 hover:border-white/10 transition-all duration-500 p-8 rounded-xl relative"
                key={i}
              >
                <div className="absolute -left-[41px] top-8 w-4 h-4 rounded-full border-4 border-black bg-neutral-400" />
                <div className="timeline-date font-mono text-xs tracking-widest text-neutral-500 mb-3">{log.period}</div>
                <h3 className="text-xl text-white font-medium mb-1">{log.title}</h3>
                <h4 className="text-neutral-400 font-light mb-4">{log.company}</h4>
                <p className="text-neutral-500 font-light leading-relaxed">{log.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Projects -> AI Systems */}
      {d.projects && d.projects.length > 0 && (
        <section id="projects" className="section-padding dark-surface relative z-40 max-w-[1400px] mx-auto px-6 md:px-20 mt-32">
          <div className="section-header flex items-center gap-3 mb-12">
            <Network size={20} className="text-white/70" />
            <h2 className="text-3xl font-medium tracking-tight">AI Systems <span className="text-neutral-600 font-normal">/ Projects</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {d.projects.map((sys, i) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-100px" }}
                className="system-card ai-module glass-panel border border-white/5 hover:border-white/10 transition-all duration-500 p-8 rounded-xl"
                key={i}
              >
                <div className="card-top flex justify-between items-center mb-6">
                  <Database className="text-neutral-600 w-5 h-5" />
                  {sys.metric && (
                    <span className="font-mono text-xs text-neutral-500 tracking-wider bg-white/5 px-3 py-1 rounded-full">{sys.metric}</span>
                  )}
                </div>
                <h3 className="text-xl text-white font-medium mb-3">{sys.title}</h3>
                <p className="text-neutral-500 font-light leading-relaxed">{sys.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Skills -> Core Capabilities */}
      {d.skills && d.skills.length > 0 && (
        <section id="skills" className="section-padding relative z-40 max-w-[1400px] mx-auto px-6 md:px-20 mt-32">
          <div className="section-header flex items-center gap-3 mb-12">
            <Blocks size={20} className="text-white/70" />
            <h2 className="text-3xl font-medium tracking-tight">Core Capabilities <span className="text-neutral-600 font-normal">/ Skills</span></h2>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {d.skills.map((skill, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-50px" }}
                className="capability-tag ai-module glass-panel border border-white/5 hover:border-white/20 transition-all duration-300 px-6 py-3 rounded-lg flex items-center gap-3"
                key={i}
              >
                <Zap size={14} className="text-neutral-500" />
                <span className="text-neutral-300 font-light">{skill}</span>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Education -> Knowledge Base */}
      {d.education && d.education.length > 0 && (
        <section id="education" className="section-padding relative z-40 max-w-[1400px] mx-auto px-6 md:px-20 mt-32">
          <div className="section-header flex items-center gap-3 mb-12">
            <BookOpen size={20} className="text-white/70" />
            <h2 className="text-3xl font-medium tracking-tight">Knowledge Base <span className="text-neutral-600 font-normal">/ Education</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {d.education.map((edu, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-50px" }}
                className="education-card ai-module glass-panel border border-white/5 hover:border-white/10 p-8 rounded-xl transition-all duration-500"
                key={i}
              >
                <div className="font-mono text-xs text-neutral-500 tracking-widest mb-4">{edu.period}</div>
                <h3 className="text-lg text-white font-medium mb-2">{edu.degree}</h3>
                <p className="text-neutral-500 font-light">{edu.institution}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements -> Milestones */}
      {d.achievements && d.achievements.length > 0 && (
        <section id="achievements" className="section-padding relative z-40 max-w-[1400px] mx-auto px-6 md:px-20 mt-32 mb-32">
          <div className="section-header flex items-center gap-3 mb-12">
            <Zap size={20} className="text-white/70" />
            <h2 className="text-3xl font-medium tracking-tight">Milestones <span className="text-neutral-600 font-normal">/ Achievements</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {d.achievements.map((mile, i) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-50px" }}
                className="milestone-card ai-module glass-panel border border-white/5 hover:border-white/10 p-8 rounded-xl transition-all duration-500"
                key={i}
              >
                <div className="font-mono text-xs text-neutral-500 tracking-widest mb-4">{mile.year}</div>
                <h3 className="text-lg text-white font-medium mb-2">{mile.title}</h3>
                <p className="text-neutral-500 font-light">{mile.organization}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}
      
      <footer className="footer glass-panel border-t border-white/5 relative z-40 rounded-none mx-0 mb-0 px-6 md:px-20 py-12 bg-black/50">
        <div className="footer-content max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="footer-logo text-white/50 flex flex-col gap-2">
            <div className="flex items-center gap-3 mb-2">
              <Cpu className="w-5 h-5" />
              <span className="text-sm tracking-widest uppercase">PORTIFOLIO SYSTEM</span>
            </div>
            {d.personal.contact?.email && (
              <a href={`mailto:${d.personal.contact.email}`} className="text-neutral-600 hover:text-neutral-400 text-sm flex items-center gap-2">
                <Mail size={14} /> {d.personal.contact.email}
              </a>
            )}
            {d.personal.contact?.phone && (
              <a href={`tel:${d.personal.contact.phone}`} className="text-neutral-600 hover:text-neutral-400 text-sm flex items-center gap-2">
                <Phone size={14} /> {d.personal.contact.phone}
              </a>
            )}
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="footer-links flex flex-wrap justify-center gap-6">
              {d.personal.social?.map((social, i) => (
                <a key={i} href={social.url} target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-white transition-colors text-sm font-light flex items-center gap-2">
                  <Link2 size={14} /> {social.platform}
                </a>
              ))}
            </div>
            <p className="text-neutral-600 font-light text-xs">© {new Date().getFullYear()} {d.personal.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
