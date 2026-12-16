import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import SmoothScroll from './components/SmoothScroll';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSkillFilter, setActiveSkillFilter] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SmoothScroll>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader key="preloader" />}
      </AnimatePresence>

      <div className="w-full min-h-screen bg-dark text-light">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills
            activeSkillFilter={activeSkillFilter}
            onSelectSkillFilter={setActiveSkillFilter}
          />
          <Projects
            activeSkillFilter={activeSkillFilter}
            onClearSkillFilter={() => setActiveSkillFilter(null)}
          />
          <Experience />
        </main>
        <Contact />
      </div>
    </SmoothScroll>
  );
}

export default App;
