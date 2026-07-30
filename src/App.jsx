import { useEffect, useMemo, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ProjectDetails from './routes/ProjectDetails.jsx';
import { projects } from './data/projects.js';

function App() {
  const [mode, setMode] = useState('dark');
  const location = useLocation();

  useEffect(() => {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored) setMode(stored);
  }, []);

  useEffect(() => {
    document.documentElement.className = mode;
    localStorage.setItem('portfolio-theme', mode);
  }, [mode]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const activeTheme = useMemo(() => mode === 'dark', [mode]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#7c3aed_12%,transparent_0),radial-gradient(circle_at_bottom_right,#38bdf8_18%,transparent_0),linear-gradient(180deg,#020617_0%,#0f172a_100%)] text-slate-100 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <Navbar mode={mode} setMode={setMode} />
      <Routes>
        <Route path="/" element={
          <main className="mx-auto w-full max-w-7xl px-6 pb-16 pt-24 md:px-10 lg:pt-28">
            <Hero />
            <About />
            <Skills />
            <Education />
            <Experience />
            <Projects />
            <Contact />
            <Footer />
          </main>
        } />
        <Route path="/projects/:projectId" element={<ProjectDetails />} />
      </Routes>
    </div>
  );
}

export default App;
