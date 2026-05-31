// @ts-nocheck
import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Terminal, Activity, Database, Shield, Zap, Target, Server, Globe, Cpu, Link2, MapPin, Award, BookOpen, Heart, MessageCircle } from 'lucide-react';
import './index.css';


// Motion Variants
const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 20 }
  }
};

export default function App({ resumeData }: { resumeData?: any }) {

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

  const [time, setTime] = useState(new Date().toISOString());

  // Smooth mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20, mass: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toISOString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const locationString = d.basics.location 
    ? `${d.basics.location.city || ''} ${d.basics.location.region || ''}`.trim()
    : 'UNKNOWN_ORIGIN';

  return (
    <div className="min-h-screen bg-graphite-900 text-sm selection:bg-copper-500/20 font-sans relative overflow-hidden">
      
      {/* Background Subtleties */}
      <div className="fixed inset-0 bg-grid pointer-events-none z-0 opacity-40" />
      <div className="fixed inset-0 scanlines pointer-events-none z-50 opacity-[0.15]" />
      
      {/* Premium Smooth Ambient Spotlight */}
      <motion.div 
        className="fixed w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(184, 115, 51, 0.05) 0%, transparent 60%)',
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Top Status Bar - Transmission Center */}
      <header className="h-12 border-b border-graphite-700 bg-graphite-900/80 backdrop-blur-xl sticky top-0 z-50 flex items-center justify-between px-6 font-mono text-xs">
        <div className="flex items-center gap-6 text-silver-400">
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-copper-500 font-bold tracking-wider"
          >
            <Shield size={14} /> SYS_OP: {d.basics.name}
          </motion.span>
          <span className="hidden md:inline-flex items-center gap-1 tracking-wider uppercase"><MapPin size={12} /> {locationString}</span>
        </div>
        <div className="flex items-center gap-6 text-silver-400">
          <span className="flex items-center gap-2 tracking-wider">
            <Activity size={14} className="text-silver-400 animate-pulse" />
            <span className="hidden sm:inline-block">STATUS: </span>
            <span className="text-text-main">ACTIVE_DEPLOYMENT</span>
          </span>
          <span className="hidden lg:inline-block tracking-wider">{time}</span>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 relative z-20">
        
        {/* HERO SECTION */}
        <section className="min-h-[75vh] flex flex-col justify-center py-12 relative">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
            
            {/* Left Content */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="flex-1 space-y-8 w-full z-10"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-copper-500/20 bg-copper-500/5 font-mono text-[10px] text-copper-500 tracking-widest uppercase">
                <Terminal size={12} />
                Identity_Profile_Loaded
              </motion.div>
              
              <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text-main">
                {d.basics.name}
              </motion.h1>
              
              <motion.div variants={itemVariants} className="flex items-center gap-4">
                <div className="h-[2px] w-12 bg-copper-500" />
                <h2 className="text-lg md:text-xl lg:text-2xl font-mono text-silver-400 tracking-wider uppercase">
                  {d.basics.label}
                </h2>
              </motion.div>
              
              <motion.p variants={itemVariants} className="text-silver-400 text-base lg:text-lg leading-relaxed max-w-2xl font-light">
                {d.basics.summary}
              </motion.p>
              
              <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-6 font-mono text-sm">
                {d.basics.email && (
                  <a href={`mailto:${d.basics.email}`} className="px-6 py-3 bg-copper-500 text-graphite-900 font-semibold hover:bg-[#c98038] transition-colors flex items-center gap-2 group">
                    INITIATE_COMMS <Activity size={16} className="group-hover:animate-pulse" />
                  </a>
                )}
                {d.work?.length > 0 && (
                  <a href="#mission-logs" className="px-6 py-3 border border-graphite-700 bg-graphite-800/50 text-text-main hover:border-copper-500/40 transition-colors flex items-center gap-2 group">
                    VIEW_LOGS <Database size={16} className="text-copper-500/70 group-hover:text-copper-500 transition-colors" />
                  </a>
                )}
              </motion.div>
            </motion.div>

            {/* Right Visual - Upgraded Orbital System */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="flex-1 w-full max-w-[400px] lg:max-w-none aspect-square lg:aspect-auto lg:h-[500px] flex justify-center items-center relative"
            >
              {d.basics.image ? (
                 <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-copper-500/30 p-2 overflow-hidden">
                    <img src={d.basics.image} alt={d.basics.name} className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700" />
                    <div className="absolute inset-0 bg-copper-500/10 rounded-full mix-blend-overlay" />
                 </div>
              ) : (
                <>
                  {/* Background ambient radar glow */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,115,51,0.06)_0%,transparent_60%)] pointer-events-none" />
                  
                  {/* Responsive Container for rings */}
                  <div className="relative w-[80%] pt-[80%] max-w-[400px] max-h-[400px]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      
                      {/* Outer Ring 1 */}
                      <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        className="absolute w-full h-full border border-graphite-700 rounded-full border-t-copper-500/40 border-l-copper-500/10"
                      >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-copper-500 shadow-[0_0_8px_#B87333] rounded-full" />
                      </motion.div>

                      {/* Ring 2 (Counter rotating) */}
                      <motion.div 
                        animate={{ rotate: -360 }} 
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                        className="absolute w-[80%] h-[80%] border border-graphite-700 rounded-full border-b-silver-400/40 border-r-silver-400/10"
                      >
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 bg-silver-400 shadow-[0_0_5px_#C8CDD4] rounded-full" />
                        <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-copper-500 rounded-full" />
                      </motion.div>

                      {/* Ring 3 */}
                      <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute w-[60%] h-[60%] border border-dashed border-graphite-700 rounded-full opacity-60"
                      />

                      {/* Inner Core Ring */}
                      <motion.div 
                        animate={{ rotate: -360 }} 
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute w-[45%] h-[45%] border-2 border-transparent border-t-copper-500/30 border-b-copper-500/30 rounded-full"
                      />

                      {/* Core Node Pulse */}
                      <div className="absolute flex flex-col items-center justify-center">
                        <motion.div 
                          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                          className="relative flex items-center justify-center"
                        >
                          <Globe size={32} className="text-copper-500/50" />
                          <div className="absolute w-12 h-12 border border-copper-500/20 rounded-full" />
                          <div className="absolute w-16 h-16 border border-copper-500/10 rounded-full" />
                        </motion.div>
                        
                        <div className="mt-4 flex flex-col items-center gap-1">
                          <div className="font-mono text-copper-500 text-[10px] tracking-[0.3em] opacity-80">CORE_NODE</div>
                          <div className="flex gap-1.5">
                            <div className="w-1 h-1 bg-silver-400 rounded-full animate-ping" />
                            <div className="w-1 h-1 bg-silver-400 rounded-full opacity-30" />
                            <div className="w-1 h-1 bg-silver-400 rounded-full opacity-30" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>

          </div>
        </section>

        {/* WORK SECTION: Mission Logs */}
        {d.work?.length > 0 && (
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            id="mission-logs" 
            className="py-24 border-t border-graphite-700/50"
          >
            <div className="flex items-center gap-4 mb-16">
              <Database className="text-copper-500" size={24} />
              <h2 className="text-3xl font-bold text-text-main tracking-tight">Mission Logs</h2>
              <div className="h-px bg-graphite-700 flex-1 ml-6" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {d.work.map((job, i) => (
                <motion.div 
                  key={i}
                  variants={itemVariants}
                  className="cmd-panel group col-span-1 md:col-span-12 lg:col-span-10 lg:col-start-2 p-8 relative overflow-hidden flex flex-col gap-4"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-copper-500/50 to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-text-main mb-2 uppercase">{job.position}</h3>
                      <div className="flex items-center gap-3">
                        <div className="font-mono text-sm text-copper-500 tracking-wider uppercase">{job.company}</div>
                        <div className="w-1 h-1 rounded-full bg-graphite-700" />
                        <div className="font-mono text-[10px] text-silver-400 uppercase tracking-widest flex items-center gap-1.5">
                           <Activity size={10} className="text-copper-500/50" />
                           VERIFIED_RECORD
                        </div>
                      </div>
                    </div>
                    <div className="font-mono text-xs text-silver-400 bg-graphite-800/80 px-4 py-2 rounded-sm border border-graphite-700 w-fit shrink-0 uppercase">
                      {job.startDate} {job.endDate ? `- ${job.endDate}` : ''}
                    </div>
                  </div>
                  
                  <p className="text-silver-400 leading-relaxed font-light text-base max-w-4xl pt-2">
                    {job.summary}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* VOLUNTEER SECTION: Auxiliary Operations */}
        {d.volunteer?.length > 0 && (
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="py-24 border-t border-graphite-700/50"
          >
            <div className="flex items-center gap-4 mb-16">
              <Heart className="text-copper-500" size={24} />
              <h2 className="text-3xl font-bold text-text-main tracking-tight">Auxiliary Operations</h2>
              <div className="h-px bg-graphite-700 flex-1 ml-6" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {d.volunteer.map((vol, i) => (
                <motion.div 
                  key={i}
                  variants={itemVariants}
                  className="cmd-panel group col-span-1 md:col-span-12 lg:col-span-10 lg:col-start-2 p-8 relative overflow-hidden flex flex-col gap-4"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-copper-500/50 to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-text-main mb-2 uppercase">{vol.position || 'VOLUNTEER'}</h3>
                      <div className="font-mono text-sm text-copper-500 tracking-wider uppercase">{vol.organization}</div>
                    </div>
                    <div className="font-mono text-xs text-silver-400 bg-graphite-800/80 px-4 py-2 rounded-sm border border-graphite-700 w-fit shrink-0 uppercase">
                      {vol.startDate} {vol.endDate ? `- ${vol.endDate}` : ''}
                    </div>
                  </div>
                  <p className="text-silver-400 leading-relaxed font-light text-base max-w-4xl pt-2">
                    {vol.summary}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* PROJECTS SECTION: Active Deployments */}
        {d.projects?.length > 0 && (
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="py-24 border-t border-graphite-700/50"
          >
            <div className="flex items-center gap-4 mb-16">
              <Server className="text-copper-500" size={24} />
              <h2 className="text-3xl font-bold text-text-main tracking-tight">Active Deployments</h2>
              <div className="h-px bg-graphite-700 flex-1 ml-6" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {d.projects.map((proj, i) => (
                <motion.div 
                  key={i}
                  variants={itemVariants}
                  className="cmd-panel flex flex-col h-full group overflow-hidden relative"
                >
                  <div className="cmd-header p-5 flex items-center justify-between border-b border-graphite-700/50">
                    <h3 className="font-mono text-sm text-text-main tracking-widest font-bold flex items-center gap-2 uppercase">
                      <Terminal size={14} className="text-copper-500/50" />
                      {proj.name}
                    </h3>
                    {proj.roles && proj.roles.length > 0 && (
                      <div className="flex items-center gap-2 bg-graphite-900/50 px-2 py-1 rounded border border-graphite-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-copper-500 animate-pulse" />
                        <span className="font-mono text-[9px] text-silver-400 uppercase tracking-widest">{proj.roles[0]}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col relative z-10">
                    <p className="text-silver-400 mb-8 leading-relaxed flex-1 font-light text-sm">{proj.description}</p>
                    {proj.highlights && proj.highlights.length > 0 && (
                      <div className="font-mono text-[11px] text-copper-500 bg-graphite-900/40 p-3 rounded-sm border border-graphite-700 flex justify-between items-center group-hover:border-copper-500/30 transition-colors">
                        <span className="text-silver-400 flex items-center gap-2"><Target size={12} /> METRIC_OUTPUT</span>
                        <span className="font-bold tracking-widest uppercase">{proj.highlights[0]}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* SKILLS SECTION: Core Systems */}
        {d.skills?.length > 0 && (
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="py-24 border-t border-graphite-700/50"
          >
            <div className="flex items-center gap-4 mb-16">
              <Cpu className="text-copper-500" size={24} />
              <h2 className="text-3xl font-bold text-text-main tracking-tight">Core Systems</h2>
              <div className="h-px bg-graphite-700 flex-1 ml-6" />
            </div>

            <div className="flex flex-wrap gap-4">
              {d.skills.map((skill, i) => (
                <motion.div 
                  key={i}
                  variants={itemVariants}
                  className="cmd-panel px-6 py-4 flex items-center gap-3 group"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-silver-400/30 group-hover:bg-copper-500 transition-colors" />
                  <span className="font-mono text-xs text-silver-400 group-hover:text-text-main transition-colors uppercase tracking-widest">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
        
        {/* LANGUAGES SECTION */}
        {d.languages?.length > 0 && (
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="py-24 border-t border-graphite-700/50"
          >
            <div className="flex items-center gap-4 mb-16">
              <MessageCircle className="text-copper-500" size={24} />
              <h2 className="text-3xl font-bold text-text-main tracking-tight">Linguistics Module</h2>
              <div className="h-px bg-graphite-700 flex-1 ml-6" />
            </div>

            <div className="flex flex-wrap gap-4">
              {d.languages.map((lang, i) => (
                <motion.div 
                  key={i}
                  variants={itemVariants}
                  className="cmd-panel px-6 py-4 flex items-center gap-3 group"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-silver-400/30 group-hover:bg-copper-500 transition-colors" />
                  <span className="font-mono text-xs text-silver-400 group-hover:text-text-main transition-colors uppercase tracking-widest">
                    {lang.language} {lang.fluency && `- ${lang.fluency}`}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* LISTINGS (EDUCATION, AWARDS, CERTS, PUBS, INTERESTS) */}
        {(d.education?.length > 0 || d.awards?.length > 0 || d.certificates?.length > 0 || d.publications?.length > 0 || d.interests?.length > 0) && (
          <section className="py-24 border-t border-graphite-700/50">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              
              {/* Left Column Data */}
              <div className="space-y-16">
                
                {d.education?.length > 0 && (
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants}>
                    <div className="flex items-center gap-3 mb-10">
                      <Target className="text-copper-500" size={20} />
                      <h2 className="text-2xl font-bold text-text-main tracking-tight">Training Records</h2>
                    </div>
                    <div className="space-y-6">
                      {d.education.map((edu, i) => (
                        <motion.div key={i} variants={itemVariants} className="cmd-panel p-8">
                          <div className="font-mono text-[10px] text-silver-400 mb-3 tracking-widest flex items-center gap-2 uppercase">
                            <Activity size={10} /> {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                          </div>
                          <h3 className="text-xl font-bold text-copper-500 mb-2 uppercase">{edu.studyType} {edu.area}</h3>
                          <p className="text-text-main text-sm tracking-wide font-light uppercase">{edu.institution}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {d.publications?.length > 0 && (
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants}>
                    <div className="flex items-center gap-3 mb-10">
                      <BookOpen className="text-copper-500" size={20} />
                      <h2 className="text-2xl font-bold text-text-main tracking-tight">Publications</h2>
                    </div>
                    <div className="space-y-6">
                      {d.publications.map((pub, i) => (
                        <motion.div key={i} variants={itemVariants} className="cmd-panel p-8">
                          <div className="font-mono text-[10px] text-silver-400 mb-3 tracking-widest flex items-center gap-2 uppercase">
                            <BookOpen size={10} /> {pub.releaseDate}
                          </div>
                          <h3 className="text-xl font-bold text-copper-500 mb-2 uppercase">{pub.name}</h3>
                          <p className="text-text-main text-sm tracking-wide font-light uppercase">{pub.publisher}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

              </div>

              {/* Right Column Data */}
              <div className="space-y-16">
                
                {d.awards?.length > 0 && (
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants}>
                    <div className="flex items-center gap-3 mb-10">
                      <Zap className="text-copper-500" size={20} />
                      <h2 className="text-2xl font-bold text-text-main tracking-tight">Milestones</h2>
                    </div>
                    <div className="space-y-6">
                      {d.awards.map((ach, i) => (
                        <motion.div key={i} variants={itemVariants} className="cmd-panel p-8">
                          <div className="font-mono text-[10px] text-silver-400 mb-3 tracking-widest flex items-center gap-2 uppercase">
                            <Zap size={10} /> {ach.date}
                          </div>
                          <h3 className="text-xl font-bold text-silver-400 mb-2 uppercase">{ach.title}</h3>
                          <p className="text-text-main text-sm tracking-wide font-light uppercase">{ach.awarder}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {d.certificates?.length > 0 && (
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants}>
                    <div className="flex items-center gap-3 mb-10">
                      <Award className="text-copper-500" size={20} />
                      <h2 className="text-2xl font-bold text-text-main tracking-tight">Certifications</h2>
                    </div>
                    <div className="space-y-6">
                      {d.certificates.map((cert, i) => (
                        <motion.div key={i} variants={itemVariants} className="cmd-panel p-8">
                          <div className="font-mono text-[10px] text-silver-400 mb-3 tracking-widest flex items-center gap-2 uppercase">
                            <Award size={10} /> {cert.date}
                          </div>
                          <h3 className="text-xl font-bold text-silver-400 mb-2 uppercase">{cert.name}</h3>
                          <p className="text-text-main text-sm tracking-wide font-light uppercase">{cert.issuer}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {d.interests?.length > 0 && (
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants}>
                    <div className="flex items-center gap-3 mb-10">
                      <Activity className="text-copper-500" size={20} />
                      <h2 className="text-2xl font-bold text-text-main tracking-tight">Operational Interests</h2>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      {d.interests.map((interest, i) => (
                        <motion.div key={i} variants={itemVariants} className="cmd-panel px-6 py-4 flex items-center gap-3 group">
                          <div className="w-1.5 h-1.5 rounded-full bg-silver-400/30 group-hover:bg-copper-500 transition-colors" />
                          <span className="font-mono text-xs text-silver-400 group-hover:text-text-main transition-colors uppercase tracking-widest">{interest.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

              </div>
            </div>
          </section>
        )}

      </main>

      {/* Footer / Transmission End */}
      <footer className="border-t border-graphite-700 bg-graphite-900/50 mt-12 py-10 relative z-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 font-mono text-xs text-silver-400 tracking-widest uppercase">
            <Shield size={14} className="text-copper-500" />
            <span>SYS_END // {d.basics.name} // {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-8 font-mono text-[10px] tracking-widest">
            {d.basics.profiles && d.basics.profiles.map((soc, i) => (
              <a key={i} href={soc.url} className="text-silver-400 hover:text-copper-500 transition-colors flex items-center gap-2 uppercase">
                <Link2 size={12} /> {soc.network}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
