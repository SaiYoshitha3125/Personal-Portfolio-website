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
import CommandPalette from './components/CommandPalette';

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSkillFilter, setActiveSkillFilter] = useState<string | null>(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <SmoothScroll>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader key="preloader" />}
      </AnimatePresence>

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
      />

      <div className="w-full min-h-screen bg-dark text-light">
        <Navbar onOpenCommandPalette={() => setIsPaletteOpen(true)} />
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
