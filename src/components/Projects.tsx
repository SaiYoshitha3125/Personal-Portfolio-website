import React, { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Search, X } from 'lucide-react';
import {
  ALL_REPOSITORIES,
  FLAGSHIP_PROJECTS,
  FlagshipProject,
  ProjectCategory,
} from '../data/portfolioData';

type ArchiveFilter = ProjectCategory | 'Foundations';

const CATEGORIES: ArchiveFilter[] = [
  'All',
  '3D & Motion',
  'AI & Vision',
  'Full-Stack',
  'Mobile & PWA',
  'Foundations',
];

interface ProjectsProps {
  activeSkillFilter: string | null;
  onClearSkillFilter: () => void;
}

const Projects: React.FC<ProjectsProps> = ({
  activeSkillFilter,
  onClearSkillFilter,
}) => {
  const targetRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Smooth horizontal track across all 7 flagship projects
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-76%']);

  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ArchiveFilter>('All');
  const [query, setQuery] = useState('');

  const filteredRepos = useMemo(() => {
    return ALL_REPOSITORIES.filter((repo) => {
      const catMatch =
        selectedCategory === 'All' || repo.category === selectedCategory;

      const skillMatch =
        !activeSkillFilter ||
        repo.stack.some((s) =>
          s.toLowerCase().includes(activeSkillFilter.toLowerCase())
        ) ||
        repo.language.toLowerCase().includes(activeSkillFilter.toLowerCase()) ||
        repo.description.toLowerCase().includes(activeSkillFilter.toLowerCase());

      const q = query.trim().toLowerCase();
      const queryMatch =
        !q ||
        repo.title.toLowerCase().includes(q) ||
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.stack.some((s) => s.toLowerCase().includes(q));

      return catMatch && skillMatch && queryMatch;
    });
  }, [selectedCategory, activeSkillFilter, query]);

  return (
    <>
      {/* 03 — STICKY HORIZONTAL FLAGSHIP SHOWCASE (Matches original Projects.jsx) */}
      <section ref={targetRef} id="projects" className="relative h-[420vh] bg-dark">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="absolute top-20 md:top-24 left-6 md:left-8 flex items-center gap-4 uppercase text-xs md:text-sm tracking-[0.2em] opacity-60 z-20">
            <span>03</span>
            <span className="w-8 h-[1px] bg-light" />
            <span>Selected Works (07 Flagships)</span>
          </div>

          <motion.div style={{ x }} className="flex gap-8 md:gap-14 px-[8vw] pt-10">
            {FLAGSHIP_PROJECTS.map((project) => (
              <div
                key={project.id}
                className="group relative h-[64vh] w-[82vw] md:w-[46vw] lg:w-[40vw] flex-shrink-0 overflow-hidden bg-[#060608] border border-white/10 hover:border-white/30 transition-colors"
              >
                {/* Atmospheric Ambient Art Background */}
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 opacity-70 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                  style={{
                    background: `radial-gradient(circle at 65% 30%, ${project.accentColor}44 0%, rgba(12,12,16,0.94) 65%, #050507 100%)`,
                  }}
                />

                {/* Subtle grid + huge background index */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                    backgroundSize: '44px 44px',
                  }}
                />
                <div className="absolute top-6 right-8 font-display text-7xl md:text-8xl font-black text-outline opacity-30 group-hover:opacity-75 transition-opacity select-none">
                  {project.index}
                </div>

                {/* Top Stack Telemetry */}
                <div className="relative z-10 p-6 md:p-8 flex flex-wrap gap-2 pr-24">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-black/60 border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Bottom Editorial Overlay matching original Projects.jsx */}
                <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full bg-gradient-to-t from-black via-black/90 to-transparent z-10">
                  <p className="text-xs md:text-sm font-mono text-accent mb-2 uppercase tracking-widest">
                    {project.category} // {project.repoName}
                  </p>
                  <h3 className="text-2xl sm:text-4xl md:text-5xl font-display uppercase tracking-tighter text-white leading-[0.95]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-xs md:text-sm text-white/70 line-clamp-2 max-w-lg font-sans">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2 rounded-full bg-white text-black font-mono text-[11px] uppercase tracking-wider font-semibold hover:bg-accent hover:text-white transition-colors cursor-pointer"
                    >
                      Case Study
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/25 text-white font-mono text-[11px] uppercase tracking-wider hover:border-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Repo
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-accent/60 text-accent font-mono text-[11px] uppercase tracking-wider hover:bg-accent hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 04 — COMPLETE 23-REPOSITORY INDEX IN THE EXACT SAME DARK BRUTALIST THEME */}
      <section
        id="archive"
        className="relative bg-dark text-light py-24 md:py-32 px-6 md:px-8 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex gap-4 mb-6 uppercase text-xs tracking-[0.2em] opacity-50">
                <span>04</span>
                <span className="w-8 h-[1px] bg-light mt-2" />
                <span>GitHub Archive</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight">
                All 23{' '}
                <span className="text-outline">Repositories</span>
              </h2>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search repository or stack..."
                aria-label="Search repositories"
                className="w-full pl-11 pr-9 py-3 rounded-full bg-[#141414] border border-white/15 text-xs font-mono text-white placeholder:text-white/35 focus:outline-none focus:border-purple-400/60"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-white/10">
            <div className="flex flex-wrap gap-2.5">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                      active
                        ? 'bg-accent border-accent text-white font-semibold'
                        : 'bg-[#141414] border-white/10 text-white/65 hover:border-purple-400/50 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-white/55">
              {activeSkillFilter && (
                <button
                  type="button"
                  onClick={onClearSkillFilter}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/40 text-purple-300 cursor-pointer"
                >
                  <span>Skill: {activeSkillFilter}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <span>
                SHOWING <strong className="text-white">{filteredRepos.length}</strong> /{' '}
                {ALL_REPOSITORIES.length}
              </span>
            </div>
          </div>

          {/* Repository Grid */}
          {filteredRepos.length === 0 ? (
            <div className="p-12 rounded-2xl border border-white/10 bg-[#111] text-center font-mono text-sm text-white/60">
              No repositories matched your filter.{' '}
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                  onClearSkillFilter();
                }}
                className="text-accent underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredRepos.map((repo) => (
                <div
                  key={repo.name}
                  className="group p-6 rounded-2xl bg-[#111113] border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-accent">
                        {repo.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {repo.featuredIndex && (
                          <span className="px-2 py-0.5 rounded-full bg-white text-black font-mono text-[9px] font-bold">
                            #{repo.featuredIndex}
                          </span>
                        )}
                        {repo.liveUrl && (
                          <span className="px-2 py-0.5 rounded-full border border-emerald-400/40 text-emerald-300 font-mono text-[9px] uppercase">
                            LIVE
                          </span>
                        )}
                        {repo.isFork && (
                          <span className="px-2 py-0.5 rounded-full border border-white/20 text-white/50 font-mono text-[9px] uppercase">
                            FORK
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="font-display text-2xl uppercase tracking-tight text-white group-hover:text-purple-300 transition-colors">
                      {repo.title}
                    </h3>
                    <div className="font-mono text-[11px] text-white/45 mt-1">
                      {repo.name} • {repo.language} • {repo.updatedAt}
                    </div>

                    <p className="mt-3 text-sm text-white/70 leading-relaxed font-sans">
                      {repo.description}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-white/50 leading-relaxed">
                      ↳ {repo.highlights}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {repo.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10px] text-white/75 uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <a
                        href={repo.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-white/80 hover:text-accent transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Repository</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>

                      {repo.liveUrl && (
                        <a
                          href={repo.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-emerald-300 hover:underline"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Live App</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#0e0e11] border border-white/15 p-6 sm:p-8 text-light shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    #{selectedProject.index} // {selectedProject.category}
                  </span>
                  <h3 className="mt-1 font-display text-3xl sm:text-4xl uppercase tracking-tight text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-white/55">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Close case study"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full border border-white/15 hover:border-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {selectedProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-white/[0.03] border border-white/10"
                  >
                    <div className="font-mono text-[10px] text-white/45 uppercase">
                      {m.label}
                    </div>
                    <div className="font-display text-base uppercase text-white mt-1">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-sm text-white/80 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="mt-6">
                <div className="font-mono text-xs uppercase tracking-widest text-white/50 mb-3">
                  Architecture Highlights
                </div>
                <ul className="space-y-2 text-sm text-white/75">
                  {selectedProject.architectureHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[11px] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold hover:bg-accent hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  Open Repository
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-accent text-accent font-mono text-xs uppercase hover:bg-accent hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Live Deployment
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;
