import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Phrase = ({ src }) => {
  return (
    <div className="overflow-hidden mt-[2vw] md:mt-[1vw]">
      <motion.p 
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.75, ease: [0.33, 1, 0.68, 1] }}
        className="m-0 leading-[1.1] text-[5.5vw] md:text-[2.5vw] text-light font-medium tracking-tight"
      >
        {src}
      </motion.p>
    </div>
  );
};

const About = () => {
  const container = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Track scroll position over the 300vh section
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"]
  });

  // Desktop transforms
  const leftX = useTransform(scrollYProgress, [0, 0.4], ["50%", "0%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.4, 0.8], ["100%", "100%", "0%"]);

  // Mobile transforms (Vertical Parallax Stacking to avoid collision)
  const topY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const bottomY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  // Circle Rotations
  const rotate1 = useTransform(scrollYProgress, [0.4, 0.8], [0, 45]);
  const rotate2 = useTransform(scrollYProgress, [0.4, 0.8], [0, -45]);
  const rotate3 = useTransform(scrollYProgress, [0.4, 0.8], [0, 90]);
  const rotate4 = useTransform(scrollYProgress, [0.4, 0.8], [0, -90]);

  return (
    <section id="about" className="relative h-[300vh] bg-dark" ref={container}>
      
      {/* Sticky container matching the viewport */}
      <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row overflow-hidden">
        
        {/* Left/Top Section - Text Paragraphs */}
        <motion.div 
          style={isMobile ? { y: topY } : { x: leftX }} 
          className="w-full h-[55vh] md:w-[50vw] md:h-full px-6 md:px-8 md:pl-[5vw] flex flex-col justify-center flex-shrink-0 pt-20 md:pt-0 z-20"
        >
          <div className="flex gap-4 mb-8 md:mb-12 uppercase text-xs tracking-[0.2em] opacity-50">
            <span>01</span>
            <span className="w-8 h-[1px] bg-light mt-2"></span>
            <span>Identity</span>
          </div>

          <div className="relative z-10 w-full">
            <Phrase src="I am a Full-Stack Developer." />
            <Phrase src="I engineer digital architectures" />
            <Phrase src="that bridge the gap between" />
            <Phrase src="aesthetic brilliance and relentless" />
            <Phrase src="system performance. I vibe-code" />
            <Phrase src="with details, precision grids," />
            <Phrase src="and the exact feeling of a layout." />
            <div className="mt-8 md:mt-12 text-accent">
              <Phrase src="Because the details aren't the details." />
              <Phrase src="They make the design." />
            </div>
          </div>
        </motion.div>

        {/* Right/Bottom Section - Intersecting Circles Cluster */}
        <motion.div 
          style={isMobile ? { y: bottomY } : { x: rightX }} 
          className="absolute bottom-0 md:relative w-full h-[45vh] md:w-[50vw] md:h-full flex items-center justify-center pointer-events-none md:right-0 overflow-hidden md:overflow-visible overflow-x-hidden p-4"
        >
          <div className="relative w-[85vw] h-[85vw] md:w-[40vw] md:h-[40vw] max-w-[600px] max-h-[600px] flex items-center justify-center scale-90 md:scale-100 mt-10 md:mt-0">
            
            {/* Circle 1 - Developer */}
            <motion.div 
              style={{ rotate: rotate1 }}
              className="absolute top-0 left-[10%] md:left-[10%] w-[60%] h-[60%] rounded-full border border-white/50 flex items-center justify-center bg-black/40 shadow-xl"
            >
              <span className="text-white font-display text-xl md:text-4xl tracking-widest uppercase">Developer</span>
            </motion.div>

            {/* Circle 2 - Student */}
            <motion.div 
              style={{ rotate: rotate2 }}
              className="absolute top-[10%] right-[10%] md:right-[10%] w-[60%] h-[60%] rounded-full border border-white/50 flex items-center justify-center bg-black/40 shadow-xl"
            >
              <span className="text-white font-display text-xl md:text-4xl tracking-widest uppercase">Student</span>
            </motion.div>

            {/* Circle 3 - Problem Solver */}
            <motion.div 
              style={{ rotate: rotate3 }}
              className="absolute bottom-[10%] left-[5%] md:left-[5%] w-[65%] h-[65%] rounded-full border border-accent/80 flex items-center justify-center bg-black/40 shadow-xl"
            >
              <span className="text-accent font-display text-lg md:text-3xl tracking-widest uppercase text-center leading-tight">Problem<br/>Solver</span>
            </motion.div>

            {/* Circle 4 - Learner */}
            <motion.div 
              style={{ rotate: rotate4 }}
              className="absolute bottom-0 right-[15%] md:right-[15%] w-[55%] h-[55%] rounded-full border border-white/50 flex items-center justify-center bg-black/40 shadow-xl"
            >
              <span className="text-white font-display text-xl md:text-4xl tracking-widest uppercase text-outline">Learner</span>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
