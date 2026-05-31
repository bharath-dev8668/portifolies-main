import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navigation from './components/Navigation';
import StarField from './components/StarField';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';


function App({ resumeData }) {

  if (!resumeData) return null;

  // Unified Schema Normalization
  const d = {
    ...resumeData,
    personal: d.basics, // Legacy support for Sentient 3D
    experience: [...(d.work || []), ...(d.volunteer || [])], // Legacy
    achievements: [...(d.awards || []), ...(d.certificates || [])], // Legacy
    work: [...(d.work || []), ...(d.volunteer || [])],
    projects: [...(d.projects || []), ...(d.publications || [])],
    awards: [...(d.awards || []), ...(d.certificates || [])],
    skills: [...(d.skills || []), ...(d.languages || [])],
  };

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  const hasAbout = !!d?.basics?.summary;
  const hasExperience = d?.work?.length > 0;
  const hasProjects = d?.projects?.length > 0;
  const hasSkills = d?.skills?.length > 0;
  const hasEducation = d?.education?.length > 0;
  const hasAchievements = d?.awards?.length > 0;
  const hasContact = !!d?.basics?.email || (d?.basics?.profiles?.length > 0);

  return (
    <>
      <StarField />
      <Navigation data={d} />

      <main>
        {d?.basics && <Hero data={d} />}
        {hasAbout && <About data={d} />}
        {hasExperience && <Experience data={d} />}
        {hasProjects && <Projects data={d} />}
        {hasSkills && <Skills data={d} />}
        {hasEducation && <Education data={d} />}
        {hasAchievements && <Achievements data={d} />}
        {hasContact && <Contact data={d} />}
      </main>

      <footer style={{
        padding: '40px 0',
        textAlign: 'center',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.6875rem',
        color: 'var(--text-muted)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        borderTop: '1px solid var(--hud-border)',
        position: 'relative',
        zIndex: 1
      }}>
        &copy; {new Date().getFullYear()} {d?.basics?.name || 'ORBITAL NEXUS'} — ALL SYSTEMS NOMINAL
      </footer>
    </>
  );
}

export default App;
