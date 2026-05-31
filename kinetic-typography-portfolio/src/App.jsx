import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navigation from './components/Navigation';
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
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const basics = d?.basics || {};
  const hasAbout = !!basics.summary || d?.interests?.length > 0;
  const hasExperience = d?.work?.length > 0 || d?.volunteer?.length > 0;
  const hasProjects = d?.projects?.length > 0 || d?.publications?.length > 0;
  const hasSkills = d?.skills?.length > 0 || d?.languages?.length > 0;
  const hasEducation = d?.education?.length > 0;
  const hasAchievements = d?.awards?.length > 0 || d?.certificates?.length > 0;
  const hasContact = !!basics.email || !!basics.phone || !!basics.location?.city || (basics.profiles?.length > 0);
  const hasNav = !!basics.name;

  return (
    <>
      {hasNav && <Navigation data={d} />}

      <main>
        {basics.name && <Hero data={d} />}
        {hasAbout && <About data={d} />}
        {hasExperience && <Experience data={d} />}
        {hasProjects && <Projects data={d} />}
        {hasSkills && <Skills data={d} />}
        {hasEducation && <Education data={d} />}
        {hasAchievements && <Achievements data={d} />}
        {hasContact && <Contact data={d} />}
      </main>

      <footer style={{
        padding: '48px 5vw',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        color: 'var(--text-tertiary)',
        fontSize: '0.85rem'
      }}>
        <span>&copy; {new Date().getFullYear()} {basics.name || 'Portfolio'}</span>
        {(basics.location?.city || basics.url) && (
          <span>{[basics.location?.city, basics.location?.region].filter(Boolean).join(', ')}{basics.url && ` — ${basics.url}`}</span>
        )}
      </footer>
    </>
  );
}

export default App;
