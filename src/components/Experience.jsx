import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useMotionValueEvent } from 'framer-motion';
import { CarFront, Briefcase, GraduationCap, Award, SkipForward, List } from 'lucide-react';

const experiences = [
  {
    id: 'exp',
    title: 'FullStack Developer',
    company: 'Orbosis Global',
    date: 'Sep 2025 - Nov 2025',
    description: 'Engineered and deployed a fully functional and responsive women-empowerment NGO website using modern Technologies.',
    icon: <Briefcase className="w-5 h-5" />,
    x: '50%', y: '25%', // (375px into a 1500px track)
    align: 'left',
    progressStart: 0.25,
  },
  {
    id: 'train',
    title: 'Advanced Fullstack Training',
    company: 'Tech Academy',
    date: 'Summer 2023',
    description: 'Intensive immersion into MERN stack, state management, and modern UI/UX design paradigms mimicking award-winning interfaces.',
    icon: <Briefcase className="w-5 h-5" />,
    x: '50%', y: '45%', // (675px)
    align: 'right',
    progressStart: 0.45,
  },
  {
    id: 'intern',
    title: 'Frontend Developer Intern',
    company: 'Creative Agency',
    date: 'Fall 2023 - Spring 2024',
    description: 'Spearheaded the development of scroll-linked animations and interactive UI flows.',
    icon: <Briefcase className="w-5 h-5" />,
    x: '50%', y: '65%', // (975px)
    align: 'left',
    progressStart: 0.65,
  },
  {
    id: 'cert',
    title: 'Cloud Architecture Certified',
    company: 'AWS / Azure',
    date: 'Early 2024',
    description: 'Architecting secure, scalable cloud infrastructure tailored to host heavy React and Next.js applications seamlessly.',
    icon: <Award className="w-5 h-5" />,
    x: '50%', y: '85%', // (1275px)
    align: 'right',
    progressStart: 0.85,
  }
];

const trackPath = "M 300 0 C 300 150, 500 250, 300 375 C 100 500, 500 500, 300 675 C 100 800, 500 800, 300 975 C 100 1100, 500 1100, 300 1275 C 100 1400, 300 1500, 300 1500";

const JourneyNode = ({ exp, index, smoothProgress, isMobile }) => {
  const isActive = useTransform(smoothProgress,
    [Math.max(0, exp.progressStart - 0.05), exp.progressStart],
    [0, 1]
  );
  const scaleEffect = useTransform(isActive, [0, 1], [0.8, 1]);
  const shadowEffect = useTransform(isActive, [0, 1], [
    "0 0 0px rgba(168,85,247,0)",
    "0 0 30px rgba(168,85,247,0.2)"
  ]);

  return (
    <div className="absolute z-20" style={{ left: exp.x, top: exp.y }}>
      <div className="absolute w-4 h-4 md:w-3 md:h-3 bg-dark border-2 border-purple-500 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(168,85,247,0.6)]" />

      <motion.div
        className={`absolute w-80 md:w-96 p-4 md:p-6 rounded-2xl bg-[#0a0a0a]/90 backdrop-blur-md border border-white/10 shadow-2xl ${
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
        <span className="text-xs md:text-sm font-mono text-purple-400 mb-1 block">{exp.date}</span>
        <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wide mb-1 text-white">{exp.title}</h3>
        <h4 className="text-sm md:text-md text-gray-400 italic mb-3">{exp.company}</h4>
        <p className="text-gray-300 text-sm md:text-md leading-relaxed">
          {exp.description}
        </p>
      </motion.div>
    </div>
  );
};

const Experience = () => {
  const containerRef = useRef(null);
  const [viewMode, setViewMode] = useState('journey'); // Mobile will now start in Journey map mode perfectly centered!
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const smoothProgress = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > smoothProgress.get()) {
      smoothProgress.set(latest);
    }
  });

  const carPosition = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative w-full bg-dark text-light py-20 overflow-hidden min-h-screen">

      <div className="relative z-40 max-w-7xl mx-auto px-6 md:px-8 mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-5xl md:text-7xl font-display uppercase tracking-widest text-outline mb-4">
            Experience <span className="text-white [-webkit-text-stroke:0px] block md:inline">Journey</span>
          </h2>
          <p className="text-gray-400 font-sans max-w-xl">
            A cinematic timeline of my milestones and professional journey.
          </p>
        </div>

        {!isMobile && (
          <button
            onClick={() => setViewMode(viewMode === 'journey' ? 'list' : 'journey')}
            className="flex items-center gap-2 group border border-white/20 hover:border-purple-500/50 bg-white/5 rounded-full px-6 py-3 transition-colors backdrop-blur-md z-50 text-white shadow-xl cursor-pointer"
          >
            {viewMode === 'journey' ? (
              <>
                <List className="w-5 h-5 group-hover:text-purple-400 transition-colors" />
                <span className="uppercase text-xs font-bold tracking-widest">View as List</span>
              </>
            ) : (
              <>
                <SkipForward className="w-5 h-5 group-hover:text-purple-400 transition-colors" />
                <span className="uppercase text-xs font-bold tracking-widest">Travel Map</span>
              </>
            )}
          </button>
        )}
      </div>

      {(viewMode === 'list' || isMobile) ? (
        <div className="max-w-4xl mx-auto px-8 relative py-10 z-20">
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500/50 via-blue-500/50 to-transparent -translate-x-1/2 hidden lg:block" />
          <div className="absolute left-[39px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500/50 via-blue-500/50 to-transparent -translate-x-1/2 lg:hidden" />

          <div className="space-y-10 lg:space-y-12">
            {experiences.map((exp, index) => (
              <div key={exp.id} className={`relative flex flex-col lg:flex-row items-start lg:items-center justify-between group ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="absolute left-8 lg:left-1/2 top-0 lg:top-1/2 -translate-x-1/2 lg:-translate-y-1/2 w-16 h-16 rounded-full bg-dark border border-white/20 shadow-[0_0_20px_rgba(168,85,247,0.2)] flex items-center justify-center z-10 transition-transform duration-500 hover:scale-110 hover:border-purple-500/50">
                  <div className="text-purple-400">{exp.icon}</div>
                </div>

                <div className={`w-full lg:w-[45%] pl-24 lg:pl-0 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
                    className="p-8 rounded-2xl bg-dark/50 backdrop-blur-md border border-white/10 relative overflow-hidden hover:border-purple-500/30 transition-colors shadow-2xl"
                  >
                    <span className="text-sm font-mono text-purple-400 mb-2 block">{exp.date}</span>
                    <h3 className="text-2xl font-bold uppercase tracking-widest mb-1">{exp.title}</h3>
                    <h4 className="text-lg text-gray-400 italic mb-4">{exp.company}</h4>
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
        <div className="w-full flex justify-center py-20 mb-[20vh] md:mb-0">
          <div ref={containerRef} className="relative w-[600px] h-[1500px] origin-center scale-[0.7] md:scale-95 xl:scale-100 hidden lg:block z-10">
            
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
                offsetRotate: "0deg"
              }}
            >
              <div className="relative -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-10 md:h-10 bg-dark rounded-full border border-purple-400 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)] scale-150 md:scale-100">
                <CarFront className="w-5 h-5 text-purple-400" />
              </div>
            </motion.div>

            {experiences.map((exp, index) => (
              <JourneyNode key={exp.id} exp={exp} index={index} smoothProgress={smoothProgress} isMobile={isMobile} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
