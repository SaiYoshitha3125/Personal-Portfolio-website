import React from 'react';
import { motion } from 'framer-motion';

const skillsGroups = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'PHP', 'C++', 'SQL', 'HTML / CSS'],
  },
  {
    category: 'Frontend & 3D',
    items: ['React', 'Next.js', 'Three.js', 'Tailwind CSS', 'Framer Motion', 'Redux Toolkit', 'Zustand', 'Recharts'],
  },
  {
    category: 'Backend & Systems',
    items: ['FastAPI', 'Django', 'Fastify', 'Node', 'Express', 'Laravel 11', 'Flask', 'JWT / OAuth'],
  },
  {
    category: 'AI / ML & Computer Vision',
    items: ['YOLOv8', 'OpenCV', 'scikit-learn', 'spaCy', 'MediaPipe', 'PyMuPDF', 'AST Analysis'],
  },
  {
    category: 'Mobile, Offline & Databases',
    items: ['Flutter', 'Capacitor', 'IndexedDB / Dexie', 'Workbox PWA', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite'],
  },
  {
    category: 'Cloud, Testing & Payments',
    items: ['Docker', 'Nginx', 'Vitest', 'Pytest', 'Playwright', 'k6', 'Stripe', 'Razorpay'],
  },
];

interface SkillsProps {
  activeSkillFilter: string | null;
  onSelectSkillFilter: (skill: string | null) => void;
}

const Skills: React.FC<SkillsProps> = ({ activeSkillFilter, onSelectSkillFilter }) => {
  const handleSkillClick = (skill: string) => {
    const normalized = skill.split('/')[0].trim();
    const next = activeSkillFilter === normalized ? null : normalized;
    onSelectSkillFilter(next);
  };

  return (
    <section className="bg-dark text-light overflow-hidden py-28 md:py-32" id="skills">
      {/* Introduction Header */}
      <div className="px-8 max-w-5xl mx-auto mb-16 md:mb-20 text-center flex flex-col items-center">
        <div className="flex gap-4 uppercase text-xs md:text-sm tracking-[0.2em] opacity-50 justify-center items-center">
          <span className="w-8 h-[1px] bg-light" />
          <span>Technical Architecture</span>
          <span className="w-8 h-[1px] bg-light" />
        </div>
        <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter mt-6">
          Capabilities
        </h2>
        <p className="mt-4 text-xs md:text-sm text-white/50 font-mono uppercase tracking-widest">
          Click any capability pill to filter the 23-repository archive below
        </p>

        {activeSkillFilter && (
          <div className="mt-5 inline-flex items-center gap-4 px-5 py-2 rounded-full border border-purple-400/40 bg-purple-500/10 text-xs font-mono">
            <span>
              Filtering archive by: <strong className="text-purple-300">{activeSkillFilter}</strong>
            </span>
            <a href="#archive" className="underline text-white hover:text-accent">
              Jump to Archive ↓
            </a>
            <button
              type="button"
              onClick={() => onSelectSkillFilter(null)}
              className="text-white/70 hover:text-accent cursor-pointer underline"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Compact Grid Layout matching original Skills.jsx */}
      <div className="flex flex-col gap-14 md:gap-18 max-w-5xl mx-auto px-6">
        {skillsGroups.map((group, groupIndex) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: groupIndex * 0.05 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <h3 className="text-sm md:text-base text-white/40 uppercase tracking-[0.3em] mb-6 font-sans">
              {group.category}
            </h3>

            <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-3xl">
              {group.items.map((skill) => {
                const normalized = skill.split('/')[0].trim();
                const isActive = activeSkillFilter === normalized;
                return (
                  <motion.button
                    key={skill}
                    type="button"
                    onClick={() => handleSkillClick(skill)}
                    whileHover={{
                      y: -5,
                      borderColor: 'rgba(216, 180, 254, 0.5)',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      boxShadow:
                        '0 10px 30px -10px rgba(255, 113, 206, 0.35), inset 0 0 10px rgba(168, 85, 247, 0.2)',
                      transition: { duration: 0.25, ease: 'easeOut' },
                    }}
                    className={`px-5 py-2.5 md:px-7 md:py-3 rounded-full border text-sm md:text-base font-medium tracking-wide cursor-pointer transition-colors duration-300 ${
                      isActive
                        ? 'border-accent bg-accent/20 text-white shadow-[0_0_24px_rgba(255,51,51,0.35)]'
                        : 'border-white/10 bg-[#1a1a1a] text-light/85 hover:text-white'
                    }`}
                  >
                    {skill}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
