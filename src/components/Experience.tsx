import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useMotionValueEvent, MotionValue } from 'framer-motion';
import {
  Briefcase,
  CarFront,
  GraduationCap,
  Layers,
  List,
  ShieldCheck,
  SkipForward,
} from 'lucide-react';

interface InternshipDossier {
  id: string;
  role: string;
  company: string;
  period: string;
  badge: string;
  domain: string;
  accent: string;
  impactMetrics: { label: string; value: string }[];
  bullets: string[];
  stack: string[];
}

const INTERNSHIPS: InternshipDossier[] = [
  {
    id: 'stic-soft',
    role: 'Software Development Intern',
    company: 'STIC Soft E Solutions',
    period: 'Jun 2026 — Aug 2026',
    badge: 'CERTIFIED INTERNSHIP',
    domain: 'Enterprise M365 & Backend Architecture',
    accent: '#a855f7',
    impactMetrics: [
      { label: 'SYSTEM PERF', value: '+30%' },
      { label: 'PLATFORM', value: 'M365 / SPFX' },
      { label: 'DELIVERY', value: 'AGILE TYPE-SAFE' },
    ],
    bullets: [
      'Overhauled the Resource Management Tool backend architecture with optimized RESTful APIs and modular services, boosting system performance by 30% and driving user adoption.',
      'Developed reusable frontend web parts using SharePoint Framework (SPFx), TypeScript, and React.js for Microsoft 365 enterprise workflows, improving UI maintainability.',
      'Streamlined agile feature delivery with cross-functional teams by translating stakeholder requirements into type-safe UI components and maintainable REST API integrations.',
    ],
    stack: ['Microsoft SharePoint', 'SPFx', 'TypeScript', 'React.js', 'REST APIs'],
  },
  {
    id: 'vanillakart',
    role: 'Full Stack Developer Intern',
    company: 'VanillaKart',
    period: 'Sep 2025 — Nov 2025',
    badge: 'CERTIFIED INTERNSHIP',
    domain: 'MERN Stack, Mobile & Docker CI/CD',
    accent: '#ff3333',
    impactMetrics: [
      { label: 'ENGAGEMENT', value: '+50%' },
      { label: 'DEPLOY / LOAD', value: '-30% TIME' },
      { label: 'CONCURRENCY', value: '100+ USERS' },
    ],
    bullets: [
      'Spearheaded a responsive, accessible MERN-stack NGO platform, launching full-stack features that lifted user engagement by 50% and expanded volunteer and donor outreach.',
      'Deployed the platform on secure hosting using Docker and Git-based CI/CD workflows, cutting deployment time by 30% and sustaining 100+ concurrent users.',
      'Optimized the web platform into a mobile application, improving cross-device accessibility across varied network conditions and reducing page load time by 30%.',
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Docker', 'CI/CD'],
  },
];

const IMPACT_STRIP = [
  { label: 'BACKEND PERF @ STIC SOFT', value: '+30%' },
  { label: 'ENGAGEMENT @ VANILLAKART', value: '+50%' },
  { label: 'LOAD & DEPLOY REDUCTION', value: '-30%' },
  { label: 'CONCURRENT USERS SUSTAINED', value: '100+' },
];

interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  date: string;
  description: string;
  icon: React.ReactNode;
  x: string;
  y: string;
  progressStart: number;
}

const experiences: ExperienceItem[] = [
  {
    id: 'vanillakart-node',
    title: 'Full Stack Developer Intern',
    company: 'VanillaKart • Certified',
    date: 'Sep 2025 — Nov 2025',
    description:
      'Built an accessible MERN NGO platform (+50% engagement), containerized with Docker CI/CD (-30% deploy time, 100+ concurrent users), and shipped mobile optimization (-30% load time).',
    icon: <Briefcase className="w-5 h-5" />,
    x: '50%',
    y: '25%',
    progressStart: 0.25,
  },
  {
    id: 'stic-node',
    title: 'Software Development Intern',
    company: 'STIC Soft E Solutions • Certified',
    date: 'Jun 2026 — Aug 2026',
    description:
      'Overhauled the Resource Management Tool backend (+30% performance) and built reusable SharePoint Framework (SPFx), TypeScript & React.js web parts for Microsoft 365.',
    icon: <Briefcase className="w-5 h-5" />,
    x: '50%',
    y: '45%',
    progressStart: 0.45,
  },
  {
    id: 'lpu-node',
    title: 'B.Tech CSE & Major Systems',
    company: 'Lovely Professional University',
    date: 'Aug 2023 — Present',
    description:
      'Leading full-stack academic platforms (FacultyUp, CampusHire), AI/computer vision engines, and core distributed systems engineering.',
    icon: <GraduationCap className="w-5 h-5" />,
    x: '50%',
    y: '65%',
    progressStart: 0.65,
  },
  {
    id: 'flagship-node',
    title: '3D WebGL & Distributed Systems',
    company: 'LUSTRE 3D • Ticket Engine',
    date: 'Nov 2026 — Dec 2026',
    description:
      'Engineered custom GLSL shaders & Draco WebGL choreography in LUSTRE and a Redis Lua + PostgreSQL 16 seat-locking engine validated at 1,000 VUs on k6 (100% pass, 0% errors).',
    icon: <Layers className="w-5 h-5" />,
    x: '50%',
    y: '85%',
    progressStart: 0.85,
  },
];

const trackPath =
  'M 300 0 C 300 150, 500 250, 300 375 C 100 500, 500 500, 300 675 C 100 800, 500 800, 300 975 C 100 1100, 500 1100, 300 1275 C 100 1400, 300 1500, 300 1500';

const JourneyNode: React.FC<{
  exp: ExperienceItem;
  index: number;
  smoothProgress: MotionValue<number>;
}> = ({ exp, index, smoothProgress }) => {
  const isActive = useTransform(
    smoothProgress,
    [Math.max(0, exp.progressStart - 0.05), exp.progressStart],
    [0, 1]
  );
  const scaleEffect = useTransform(isActive, [0, 1], [0.8, 1]);
  const shadowEffect = useTransform(isActive, [0, 1], [
    '0 0 0px rgba(168,85,247,0)',
    '0 0 30px rgba(168,85,247,0.2)',
  ]);

  return (
    <div className="absolute z-20" style={{ left: exp.x, top: exp.y }}>
      <div className="absolute w-4 h-4 md:w-3 md:h-3 bg-dark border-2 border-purple-500 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(168,85,247,0.6)]" />

      <motion.div
        className={`absolute w-80 md:w-96 p-4 md:p-6 rounded-xl glossy-panel ${
          index % 2 === 0
            ? 'top-1/2 -translate-y-1/2 right-full mr-8 text-right origin-right'
            : 'top-1/2 -translate-y-1/2 left-full ml-8 text-left origin-left'
        }`}
        style={{
          opacity: isActive,
          scale: scaleEffect,
          boxShadow: shadowEffect,
        }}
      >
        <span className="text-xs md:text-sm font-mono text-purple-400 mb-1 block">
          {exp.date}
        </span>
        <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wide mb-1 text-white">
          {exp.title}
        </h3>
        <h4 className="text-sm text-gray-400 italic mb-3">{exp.company}</h4>
        <p className="text-gray-300 text-sm leading-relaxed">{exp.description}</p>
      </motion.div>
    </div>
  );
};

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<'journey' | 'list'>('journey');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const smoothProgress = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest > smoothProgress.get()) {
      smoothProgress.set(latest);
    }
  });

  const carPosition = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      className="relative w-full bg-dark text-light py-24 md:py-32 overflow-hidden min-h-screen border-t border-white/10"
    >
      {/* Subtle dark specular glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-1/4 w-[620px] h-[360px] rounded-full opacity-15 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.5) 0%, rgba(255,51,51,0.25) 50%, transparent 75%)',
        }}
      />

      {/* Section Header */}
      <div className="relative z-40 max-w-7xl mx-auto px-6 md:px-8 mb-14 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex gap-4 mb-5 uppercase text-xs tracking-[0.2em] opacity-55 items-center">
            <span>05</span>
            <span className="w-8 h-[1px] bg-light" />
            <span>Professional Experience</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-display uppercase tracking-widest text-outline mb-4">
            Internships &amp;{' '}
            <span className="text-white [-webkit-text-stroke:0px] block md:inline">
              Journey
            </span>
          </h2>
          <p className="text-gray-400 font-sans max-w-2xl">
            Production software internships across enterprise Microsoft 365 SPFx systems and containerized MERN platforms, backed by measurable performance gains.
          </p>
        </div>

        {!isMobile && (
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'journey' ? 'list' : 'journey')}
            className="flex items-center gap-2 group glossy-panel rounded-full px-6 py-3 transition-colors z-50 text-white cursor-pointer hover:border-purple-500/50"
          >
            {viewMode === 'journey' ? (
              <>
                <List className="w-5 h-5 group-hover:text-purple-400 transition-colors" />
                <span className="uppercase text-xs font-bold tracking-widest">
                  View Timeline as List
                </span>
              </>
            ) : (
              <>
                <SkipForward className="w-5 h-5 group-hover:text-purple-400 transition-colors" />
                <span className="uppercase text-xs font-bold tracking-widest">
                  Travel Map
                </span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Quantified Impact Telemetry Strip */}
      <div className="relative z-30 max-w-7xl mx-auto px-6 md:px-8 mb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {IMPACT_STRIP.map((item) => (
            <div key={item.label} className="glossy-panel rounded-xl p-4 md:p-5">
              <div className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase">
                {item.label}
              </div>
              <div className="mt-2 font-display text-2xl md:text-3xl font-bold text-white tracking-wide">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Executive Glossy Internship Dossiers */}
      <div className="relative z-30 max-w-7xl mx-auto px-6 md:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {INTERNSHIPS.map((intern) => (
            <motion.article
              key={intern.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="glossy-panel glossy-panel-hover rounded-xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-25"
                style={{ backgroundColor: intern.accent }}
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white border border-white/15 bg-white/[0.05]"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" style={{ color: intern.accent }} />
                    {intern.badge}
                  </span>
                  <span className="font-mono text-xs text-white/60 uppercase tracking-wider">
                    {intern.period}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl uppercase tracking-tight text-white">
                  {intern.role}
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="font-semibold" style={{ color: intern.accent }}>
                    {intern.company}
                  </span>
                  <span className="text-white/35">//</span>
                  <span className="text-white/55">{intern.domain}</span>
                </div>

                {/* Quantified Metrics Row */}
                <div className="mt-6 grid grid-cols-3 gap-2.5">
                  {intern.impactMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3 rounded-lg bg-black/55 border border-white/10"
                    >
                      <div className="font-mono text-[9px] tracking-[0.14em] text-white/45 uppercase">
                        {m.label}
                      </div>
                      <div
                        className="mt-1 font-display text-base md:text-lg uppercase font-bold"
                        style={{ color: intern.accent }}
                      >
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Engineering Impact Bullets */}
                <ul className="mt-6 space-y-3">
                  {intern.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-white/80 leading-relaxed font-sans"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: intern.accent }}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Footer */}
              <div className="relative z-10 mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                {intern.stack.map((tech) => (
                  <span
                    key={tech}
                    className="glossy-pill px-3 py-1 rounded-md border border-white/12 font-mono text-[10px] uppercase text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Journey Map / List Toggle */}
      {viewMode === 'list' || isMobile ? (
        <div className="max-w-4xl mx-auto px-8 relative py-10 z-20">
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500/50 via-blue-500/50 to-transparent -translate-x-1/2 hidden lg:block" />
          <div className="absolute left-[39px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500/50 via-blue-500/50 to-transparent -translate-x-1/2 lg:hidden" />

          <div className="space-y-10 lg:space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex flex-col lg:flex-row items-start lg:items-center justify-between group ${
                  index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="absolute left-8 lg:left-1/2 top-0 lg:top-1/2 -translate-x-1/2 lg:-translate-y-1/2 w-16 h-16 rounded-full bg-dark border border-white/20 shadow-[0_0_20px_rgba(168,85,247,0.2)] flex items-center justify-center z-10 transition-transform duration-500 hover:scale-110 hover:border-purple-500/50">
                  <div className="text-purple-400">{exp.icon}</div>
                </div>

                <div
                  className={`w-full lg:w-[45%] pl-24 lg:pl-0 ${
                    index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
                    className="p-8 rounded-xl glossy-panel glossy-panel-hover relative overflow-hidden"
                  >
                    <span className="text-sm font-mono text-purple-400 mb-2 block">
                      {exp.date}
                    </span>
                    <h3 className="text-2xl font-bold uppercase tracking-widest mb-1">
                      {exp.title}
                    </h3>
                    <h4 className="text-base text-gray-400 italic mb-4">
                      {exp.company}
                    </h4>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      {exp.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="w-full flex justify-center py-14 mb-[8vh]">
          <div
            ref={containerRef}
            className="relative w-[600px] h-[1500px] origin-center scale-[0.7] md:scale-95 xl:scale-100 hidden lg:block z-10"
          >
            <svg
              viewBox="0 0 600 1500"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full absolute top-0 left-0"
            >
              <defs>
                <linearGradient id="verticalPathGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>

                <mask id="pathDrawMask">
                  <motion.path
                    d={trackPath}
                    stroke="white"
                    strokeWidth="60"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ pathLength: smoothProgress }}
                  />
                </mask>
              </defs>

              <path
                d={trackPath}
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="2"
                strokeDasharray="6 12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d={trackPath}
                stroke="url(#verticalPathGradient)"
                strokeWidth="4"
                strokeDasharray="6 12"
                strokeLinecap="round"
                strokeLinejoin="round"
                mask="url(#pathDrawMask)"
              />
            </svg>

            <motion.div
              className="absolute top-0 left-0 z-30"
              style={{
                offsetPath: `path("${trackPath}")`,
                offsetDistance: carPosition,
                offsetRotate: '0deg',
              }}
            >
              <div className="relative -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-dark rounded-full border border-purple-400 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                <CarFront className="w-5 h-5 text-purple-400" />
              </div>
            </motion.div>

            {experiences.map((exp, index) => (
              <JourneyNode
                key={exp.id}
                exp={exp}
                index={index}
                smoothProgress={smoothProgress}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
