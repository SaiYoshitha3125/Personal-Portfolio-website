import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 2.2,
      }
    }
  };

  const item = {
    hidden: { y: "110%", rotate: 5 },
    show: { y: "0%", rotate: 0, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }
  };

  const line1 = "CREATIVE".split("");
  const line2 = "DEVELOPER".split("");

  return (
    <section id="hero" className="relative w-full h-screen flex flex-col justify-end p-6 md:p-8 pb-12 md:pb-16 overflow-hidden bg-dark text-light font-display pt-24">

      {/* Background massive ambient gradient or image */}
      <motion.div
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center pointer-events-none grayscale brightness-50 contrast-125"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2564&ixlib=rb-4.0.3)' }}
      />

      {/* Morphing Blob Portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 2.8, ease: "easeOut" }}
        className="absolute right-[-10%] md:right-[5%] top-[10%] md:top-1/2 md:-translate-y-1/2 w-[80vw] h-[80vw] md:w-[35vw] md:h-[35vw] max-w-[500px] max-h-[500px] z-0 flex items-center justify-center pointer-events-none"
      >
        {/* Background glowing blob */}
        <div className="absolute inset-0 bg-white opacity-[0.15] blur-[80px] animate-morph-slow scale-125 pointer-events-none"></div>

        {/* Foreground portrait mask */}
        <div className="relative w-full h-full animate-morph overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(255,255,255,0.05)] bg-black/50">
          <img
            src="/profile.png"
            alt="Portrait"
            className="w-full h-full object-cover mix-blend-screen scale-110"
          />
        </div>
      </motion.div>

      <div className="relative z-10 flex flex-col">
        <div className="ml-2 mb-8 uppercase text-sm tracking-widest font-sans max-w-sm">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 1 }}>
            Blending design philosophy with cutting-edge engineering. Crafting digital experiences where "Logic meets Design and Innovation."
          </motion.div>
        </div>

        <motion.div variants={container} initial="hidden" animate="show" className="flex overflow-hidden">
          {line1.map((char, index) => (
            <motion.span key={index} variants={item} className="text-[13vw] md:text-[12vw] leading-[0.85] uppercase font-black tracking-tighter mix-blend-difference text-white">
              {char}
            </motion.span>
          ))}
        </motion.div>

        <div className="relative">
          {/* Extremely soft overlay gradient behind text to slightly reduce portrait brightness for separation */}
          <div className="absolute top-1/2 inset-x-0 h-[15vw] -translate-y-1/2 bg-gradient-to-r from-transparent via-dark/50 to-transparent blur-3xl pointer-events-none -z-10 scale-y-150"></div>
          
          <motion.div variants={container} initial="hidden" animate="show" className="flex overflow-hidden relative z-10">
            {line2.map((char, index) => (
              <motion.span key={index} variants={item} className="text-[13vw] md:text-[12vw] leading-[0.85] uppercase font-black tracking-tighter text-outline ml-1 md:ml-8">
                {char}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
