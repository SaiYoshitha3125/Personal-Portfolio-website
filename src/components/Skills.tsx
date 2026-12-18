import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Server,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { ALL_REPOSITORIES } from '../data/portfolioData';

interface CapabilityDomain {
  index: string;
  category: string;
  summary: string;
  accent: string;
  icon: React.ReactNode;
  items: string[];
}

const CAPABILITY_DOMAINS: CapabilityDomain[] = [
  {
    index: '01',
    category: 'Languages',
    summary: 'Strongly typed web, systems scripting, GLSL shaders, mobile Dart & SQL modeling.',
    accent: '#ff3333',
    icon: <Code2 className="w-4 h-4 text-accent" />,
    items: ['TypeScript', 'JavaScript', 'Python', 'GLSL', 'C++', 'SQL', 'Dart', 'PHP'],
  },
  {
    index: '02',
    category: 'Frontend, 3D & Enterprise',
    summary: 'Three.js/WebGL shaders, Next.js App Router, React 19 & Microsoft 365 SPFx.',
    accent: '#a855f7',
    icon: <Layers className="w-4 h-4 text-purple-400" />,
    items: ['React', 'Next.js', 'Three.js', 'WebGL', 'SharePoint / SPFx', 'Tailwind CSS', 'Framer Motion', 'WCAG / ARIA'],
  },
  {
    index: '03',
    category: 'Backend & Systems',
    summary: 'Fastify Redis-locked engines, FastAPI, SSE, PgBouncer & RESTful architecture.',
    accent: '#3b82f6',
    icon: <Server className="w-4 h-4 text-sky-400" />,
    items: ['FastAPI', 'Fastify', 'Node', 'Express', 'Django', 'Laravel 11', 'SSE', 'JWT / OAuth'],
  },
  {
    index: '04',
    category: 'AI / ML & Vision',
    summary: 'PyTorch, TensorFlow, YOLOv8 + SORT tracking, spaCy NLP, NumPy & Pandas.',
    accent: '#ec4899',
    icon: <BrainCircuit className="w-4 h-4 text-pink-400" />,
    items: ['PyTorch', 'TensorFlow', 'YOLOv8', 'OpenCV', 'scikit-learn', 'spaCy', 'MediaPipe', 'PyMuPDF'],
  },
  {
    index: '05',
    category: 'Mobile, Offline & Data',
    summary: 'Flutter PDFium, Capacitor mobile optimization, PostgreSQL, PgBouncer, Redis & Dexie.',
    accent: '#10b981',
    icon: <Smartphone className="w-4 h-4 text-emerald-400" />,
    items: ['Flutter', 'Capacitor', 'IndexedDB / Dexie', 'PostgreSQL', 'PgBouncer', 'MongoDB', 'Redis', 'MySQL'],
  },
  {
    index: '06',
    category: 'DevOps, Telemetry & Testing',
    summary: 'Docker Compose, GitHub Actions CI/CD, Prometheus telemetry, Stripe & k6 load suites.',
    accent: '#f59e0b',
    icon: <ShieldCheck className="w-4 h-4 text-amber-400" />,
    items: ['Docker', 'Prometheus', 'GitHub Actions', 'k6', 'Stripe', 'Razorpay', 'Vitest', 'Pytest'],
  },
];

const SYSTEM_BLUEPRINTS = [
  {
    code: 'BP // 01',
    title: 'High-Concurrency Transactional Engine',
    repo: 'EventTicketBookingPlatform',
    repoUrl: 'https://github.com/SaiYoshitha3125/EventTicketBookingPlatform',
    accent: '#ff3333',
    pipeline: [
      { stage: 'EDGE & UI', tech: 'Next.js App Router + SSE SVG Seat Map' },
      { stage: 'QUEUE & LOCK', tech: 'Fastify + Redis ZSET Waiting Room + Lua NX' },
      { stage: 'PERSISTENCE', tech: 'PostgreSQL 16 FOR UPDATE + PgBouncer' },
      { stage: 'VERIFICATION', tech: 'k6 2,000 VU Contention + Stripe Webhooks' },
    ],
  },
  {
    code: 'BP // 02',
    title: 'Real-Time Vision & NLP Analytics',
    repo: 'Intelligent-Retail-Analytics-System',
    repoUrl: 'https://github.com/SaiYoshitha3125/Intelligent-Retail-Analytics-System',
    accent: '#3b82f6',
    pipeline: [
      { stage: 'DETECTION', tech: 'YOLOv8n (30+ FPS) + SORT IoU Tracker' },
      { stage: 'SPATIAL ANALYTICS', tech: 'Gaussian Decay Heatmaps + Shelf Fill' },
      { stage: 'NLP INTERFACE', tech: 'spaCy Intent Engine + FastAPI + Streamlit' },
      { stage: 'ALERTING', tech: 'MongoDB Anomaly Logs + Telegram + fpdf2' },
    ],
  },
  {
    code: 'BP // 03',
    title: '3D Choreography & Local-First PWAs',
    repo: 'Lustre-3dDetailing • LumaRoom • NudgeList',
    repoUrl: 'https://github.com/SaiYoshitha3125/Lustre-3dDetailing',
    accent: '#a855f7',
    pipeline: [
      { stage: '3D STAGE', tech: 'Three.js HDR Reflections + Planar Reflector' },
      { stage: 'LOCAL ENGINE', tech: 'Dexie IndexedDB + Zustand + chrono-node' },
      { stage: 'NATIVE SHELL', tech: 'Workbox Service Worker + Capacitor Android' },
      { stage: 'TEST SUITE', tech: 'Vitest + fake-indexeddb + Playwright E2E' },
    ],
  },
  {
    code: 'BP // 04',
    title: 'Adaptive ML Assessment & Telehealth',
    repo: 'Interview_simulator • Hospital-Management-System',
    repoUrl: 'https://github.com/SaiYoshitha3125/Interview_simulator',
    accent: '#10b981',
    pipeline: [
      { stage: 'INTERFACE', tech: 'React 18 + Monaco IDE + Recharts' },
      { stage: 'API CORE', tech: 'FastAPI + SQLModel / SQLAlchemy + JWT' },
      { stage: 'INTELLIGENCE', tech: 'scikit-learn Adaptive Engine + AST Grader' },
      { stage: 'DOCUMENTS', tech: 'ReportLab PDF Scorecards & E-Prescriptions' },
    ],
  },
];

interface SkillsProps {
  activeSkillFilter: string | null;
  onSelectSkillFilter: (skill: string | null) => void;
}

const normalizeSkill = (label: string) => label.split('/')[0].trim();

const matchRepoToSkill = (
  repo: (typeof ALL_REPOSITORIES)[number],
  skillKey: string
) => {
  const key = skillKey.toLowerCase();
  return (
    repo.stack.some((s) => s.toLowerCase().includes(key)) ||
    repo.language.toLowerCase().includes(key) ||
    repo.description.toLowerCase().includes(key) ||
    repo.highlights.toLowerCase().includes(key)
  );
};

const Skills: React.FC<SkillsProps> = ({ activeSkillFilter, onSelectSkillFilter }) => {
  const [viewMode, setViewMode] = useState<'matrix' | 'blueprints'>('matrix');

  const domainCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const domain of CAPABILITY_DOMAINS) {
      const matched = ALL_REPOSITORIES.filter((repo) =>
        domain.items.some((item) => matchRepoToSkill(repo, normalizeSkill(item)))
      );
      map[domain.category] = matched.length;
    }
    return map;
  }, []);

  const matchedRepos = useMemo(() => {
    if (!activeSkillFilter) return [];
    return ALL_REPOSITORIES.filter((repo) => matchRepoToSkill(repo, activeSkillFilter));
  }, [activeSkillFilter]);

  const handleSkillClick = (skill: string) => {
    const normalized = normalizeSkill(skill);
    const next = activeSkillFilter === normalized ? null : normalized;
    onSelectSkillFilter(next);
  };

  return (
    <section
      className="relative bg-dark text-light overflow-hidden py-24 md:py-32 border-t border-white/10"
      id="skills"
    >
      {/* Subtle dark specular radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.45) 0%, rgba(255,51,51,0.22) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        {/* Header + Sharp Glossy Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex gap-4 mb-5 uppercase text-xs tracking-[0.2em] opacity-55 items-center">
              <span>02</span>
              <span className="w-8 h-[1px] bg-light" />
              <span>Technical Architecture</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight">
              Capabilities{' '}
              <span className="text-outline">&amp; Stack</span>
            </h2>
            <p className="mt-3 text-sm text-white/60 max-w-2xl font-sans">
              Interactive engineering matrix mapped directly to all{' '}
              <span className="text-white font-medium">23 GitHub repositories</span>.
              Select any capability chip to inspect its live repository footprint.
            </p>
          </div>

          {/* Glossy Segmented Control */}
          <div className="inline-flex p-1 rounded-lg glossy-panel self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('matrix')}
              className={`px-4 py-2 rounded-md font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === 'matrix'
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              Capability Matrix
            </button>
            <button
              type="button"
              onClick={() => setViewMode('blueprints')}
              className={`px-4 py-2 rounded-md font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === 'blueprints'
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              System Blueprints
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'matrix' ? (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="space-y-8"
            >
              {/* 6 Glossy Obsidian Bento Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {CAPABILITY_DOMAINS.map((domain, idx) => (
                  <GlossyDomainCard
                    key={domain.category}
                    domain={domain}
                    repoCount={domainCounts[domain.category] ?? 0}
                    indexDelay={idx * 0.05}
                    activeSkillFilter={activeSkillFilter}
                    onSkillClick={handleSkillClick}
                  />
                ))}
              </div>

              {/* Live Skill Telemetry Inspector Bar */}
              <div className="glossy-panel rounded-xl p-5 md:p-6">
                {activeSkillFilter ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-accent animate-pulse" />
                        <span className="font-mono text-xs uppercase tracking-widest text-white/75">
                          Telemetry Match:{' '}
                          <strong className="text-white">{activeSkillFilter}</strong> —{' '}
                          <span className="text-accent">{matchedRepos.length}</span>{' '}
                          {matchedRepos.length === 1 ? 'Repository' : 'Repositories'}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 font-mono text-xs">
                        <a
                          href="#archive"
                          className="text-white hover:text-accent underline transition-colors"
                        >
                          Filter in Archive ↓
                        </a>
                        <button
                          type="button"
                          onClick={() => onSelectSkillFilter(null)}
                          className="inline-flex items-center gap-1 text-white/60 hover:text-white cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Clear
                        </button>
                      </div>
                    </div>

                    {matchedRepos.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {matchedRepos.slice(0, 6).map((repo) => (
                          <div
                            key={repo.name}
                            className="p-3.5 rounded-lg bg-black/60 border border-white/10 hover:border-white/25 transition-colors flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="font-grotesk text-sm font-semibold text-white truncate">
                                {repo.title}
                              </div>
                              <div className="font-mono text-[10px] text-white/45 truncate">
                                {repo.name} • {repo.language}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {repo.liveUrl && (
                                <a
                                  href={repo.liveUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  aria-label={`Open live ${repo.title}`}
                                  className="p-1.5 rounded-md border border-emerald-400/35 text-emerald-300 hover:bg-emerald-400/15 transition-colors"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                              <a
                                href={repo.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Open ${repo.name} on GitHub`}
                                className="p-1.5 rounded-md border border-white/15 text-white/75 hover:border-white hover:text-white transition-colors"
                              >
                                <Github className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="font-mono text-xs text-white/55">
                        Core foundation skill applied across multiple projects. Clear filter or pick another capability chip to inspect specific repositories.
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-white/55">
                    <div className="flex items-center gap-2.5">
                      <Cpu className="w-4 h-4 text-accent shrink-0" />
                      <span>
                        TELEMETRY READY — Click any capability pill above (e.g.{' '}
                        <button
                          type="button"
                          onClick={() => handleSkillClick('FastAPI')}
                          className="text-white underline hover:text-accent cursor-pointer"
                        >
                          FastAPI
                        </button>
                        ,{' '}
                        <button
                          type="button"
                          onClick={() => handleSkillClick('Three.js')}
                          className="text-white underline hover:text-accent cursor-pointer"
                        >
                          Three.js
                        </button>
                        ,{' '}
                        <button
                          type="button"
                          onClick={() => handleSkillClick('Redis')}
                          className="text-white underline hover:text-accent cursor-pointer"
                        >
                          Redis
                        </button>
                        ) to inspect matching GitHub repositories.
                      </span>
                    </div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/40 shrink-0">
                      TIP: PRESS CTRL+K
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="blueprints"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {SYSTEM_BLUEPRINTS.map((bp) => (
                <div
                  key={bp.code}
                  className="glossy-panel glossy-panel-hover rounded-xl p-6 flex flex-col justify-between relative overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-25"
                    style={{ backgroundColor: bp.accent }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="font-mono text-[10px] tracking-[0.22em] uppercase font-semibold"
                        style={{ color: bp.accent }}
                      >
                        {bp.code}
                      </span>
                      <a
                        href={bp.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-white/60 hover:text-white transition-colors"
                      >
                        <span>{bp.repo}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>

                    <h3 className="font-display text-2xl uppercase tracking-tight text-white">
                      {bp.title}
                    </h3>

                    <div className="mt-6 space-y-2.5">
                      {bp.pipeline.map((step) => (
                        <div
                          key={step.stage}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-3.5 py-2.5 rounded-lg bg-black/55 border border-white/8"
                        >
                          <span className="font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
                            {step.stage}
                          </span>
                          <span className="font-mono text-xs text-white/90">
                            {step.tech}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const GlossyDomainCard: React.FC<{
  domain: CapabilityDomain;
  repoCount: number;
  indexDelay: number;
  activeSkillFilter: string | null;
  onSkillClick: (skill: string) => void;
}> = ({ domain, repoCount, indexDelay, activeSkillFilter, onSkillClick }) => {
  const [spotlight, setSpotlight] = useState<{ x: number; y: number } | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: indexDelay }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpotlight({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseLeave={() => setSpotlight(null)}
      className="glossy-panel glossy-panel-hover rounded-xl p-6 relative overflow-hidden flex flex-col justify-between"
    >
      {/* Dynamic cursor-tracking glossy reflection */}
      {spotlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(240px circle at ${spotlight.x}px ${spotlight.y}px, ${domain.accent}1f, transparent 70%)`,
          }}
        />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-lg bg-white/[0.04] border border-white/10">
              {domain.icon}
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/45">
              {domain.index} // DOMAIN
            </span>
          </div>

          <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[10px] text-white/70">
            {repoCount} REPOS
          </span>
        </div>

        <h3 className="font-display text-2xl uppercase tracking-tight text-white">
          {domain.category}
        </h3>
        <p className="mt-1.5 text-xs text-white/55 leading-relaxed font-sans">
          {domain.summary}
        </p>

        <div className="mt-5 pt-4 border-t border-white/8 flex flex-wrap gap-2">
          {domain.items.map((skill) => {
            const normalized = normalizeSkill(skill);
            const isActive = activeSkillFilter === normalized;
            return (
              <button
                key={skill}
                type="button"
                onClick={() => onSkillClick(skill)}
                className={`px-3 py-1.5 rounded-md font-mono text-[11px] tracking-wide border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-accent border-accent text-white font-semibold shadow-[0_0_18px_rgba(255,51,51,0.45)]'
                    : 'glossy-pill border-white/12 text-white/80 hover:border-white/35 hover:text-white'
                }`}
              >
                {skill}
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default Skills;
