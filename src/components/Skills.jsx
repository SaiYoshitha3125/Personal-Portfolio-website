import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const skillsData = [
  {
    category: "Languages",
    items: ["JavaScript", "Java", "PHP", "C++", "HTML", "CSS", "Python", "SQL"]
  },
  {
    category: "Libraries",
    items: ["React.js", "Node.js", "Tailwind CSS", "jQuery", "Material UI"]
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "REST APIs", "Figma"]
  },
  {
    category: "Database",
    items: ["MongoDB", "PostgreSQL", "Redis"]
  },
  {
    category: "Cloud",
    items: ["AWS", "Docker", "CI/CD"]
  },
  {
    category: "Core CS",
    items: ["DSA", "DBMS", "OS", "Networks", "OOPs"]
  }
];

const SkillsGroup = ({ group, groupIndex, scrollYProgress }) => {
  // We stagger the scroll reveal by adding a slight mathematical offset per index
  // so they pop in naturally as the user continuously scrolls, entirely lag-free!
  const progressStart = 0.1 + (groupIndex * 0.1);
  const progressEnd = progressStart + 0.2;

  const opacity = useTransform(scrollYProgress, [progressStart, progressEnd], [0, 1]);
  const y = useTransform(scrollYProgress, [progressStart, progressEnd], [40, 0]);

  return (
    <motion.div 
      className="flex flex-col items-center justify-center text-center"
      style={{ opacity, y }}
    >
      <h3 className="text-sm md:text-base text-white/40 uppercase tracking-[0.3em] mb-6 font-sans">
        {group.category}
      </h3>
      
      <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-3xl">
        {group.items.map((skill, index) => (
          <motion.div 
            key={index}
            whileHover={{ 
              y: -5,
              borderColor: "rgba(216, 180, 254, 0.4)", // soft purple border
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              boxShadow: "0 10px 30px -10px rgba(255, 113, 206, 0.3), inset 0 0 10px rgba(168, 85, 247, 0.15)",
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            className="px-5 py-2.5 md:px-7 md:py-3 rounded-full border border-white/10 bg-[#1a1a1a]
                       text-sm md:text-base font-medium tracking-wide text-light/80 hover:text-white cursor-pointer transition-colors duration-300"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "center center"]
  });
  return (
    <section ref={containerRef} className="bg-dark text-light overflow-hidden py-32" id="skills">
      
      {/* Introduction Header */}
      <div className="px-8 max-w-5xl mx-auto mb-20 text-center flex flex-col items-center">
        <div className="flex gap-4 uppercase text-xs md:text-sm tracking-[0.2em] opacity-50 justify-center items-center">
          <span className="w-8 h-[1px] bg-light"></span>
          <span>Technical Architecture</span>
          <span className="w-8 h-[1px] bg-light"></span>
        </div>
        <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tighter mt-6">Capabilities</h2>
      </div>

      {/* Compact Grid Layout */}
      <div className="flex flex-col gap-16 md:gap-20 max-w-5xl mx-auto px-6">
        {skillsData.map((group, groupIndex) => (
          <SkillsGroup 
            key={groupIndex} 
            group={group} 
            groupIndex={groupIndex} 
            scrollYProgress={scrollYProgress} 
          />
        ))}
      </div>
      
    </section>
  );
};

export default Skills;
