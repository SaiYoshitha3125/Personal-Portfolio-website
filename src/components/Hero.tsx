import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 1.35,
      },
    },
  };

  const item = {
    hidden: { y: '110%', rotate: 5 },
    show: {
      y: '0%',
      rotate: 0,
      transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] as const },
    },
  };

  const line1 = 'CREATIVE'.split('');
  const line2 = 'DEVELOPER'.split('');

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex flex-col justify-end p-6 md:p-8 pb-12 md:pb-16 overflow-hidden bg-dark text-light font-display pt-24"
    >
      {/* Subtle monochrome ambient backdrop */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.28 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        className="absolute inset-0 pointer-events-none grayscale brightness-50 contrast-125"
        style={{
          background:
            'radial-gradient(circle at 70% 35%, rgba(255,255,255,0.16) 0%, rgba(18,18,22,0.92) 52%, #0a0a0a 100%)',
        }}
      />

      {/* Morphing Blob Portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 1.5, ease: 'easeOut' }}
        className="absolute right-[-10%] md:right-[5%] top-[10%] md:top-1/2 md:-translate-y-1/2 w-[80vw] h-[80vw] md:w-[35vw] md:h-[35vw] max-w-[500px] max-h-[500px] z-0 flex items-center justify-center pointer-events-none"
      >
        {/* Background glowing blob */}
        <div className="absolute inset-0 bg-white opacity-[0.15] blur-[80px] animate-morph-slow scale-125 pointer-events-none" />

        {/* Foreground portrait mask */}
        <div className="relative w-full h-full animate-morph overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(255,255,255,0.05)] bg-black/50">
          <img
            src="/profile.png"
            onError={(e) => {
              e.currentTarget.src = '/avatar.jpg';
            }}
            alt="Yoshitha Sai Portrait"
            className="w-full h-full object-cover mix-blend-screen scale-110"
          />
        </div>
      </motion.div>

      <div className="relative z-10 flex flex-col">
        <div className="ml-2 mb-6 md:mb-8 uppercase text-xs md:text-sm tracking-widest font-sans max-w-md space-y-3">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.65, duration: 0.9 }}
            className="text-light/90 leading-relaxed"
          >
            Blending design philosophy with cutting-edge engineering. Crafting real-world systems where &ldquo;Design meets Logic.&rdquo;
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.85, duration: 0.8 }}
            className="flex flex-wrap items-center gap-3 text-[11px] font-mono tracking-[0.18em] text-white/60"
          >
            <span className="text-accent font-semibold">25 REPOSITORIES</span>
            <span>//</span>
            <span>13 LIVE APPS</span>
            <span>//</span>
            <span>FULL-STACK • AI • 3D</span>
          </motion.div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex overflow-hidden"
        >
          {line1.map((char, index) => (
            <motion.span
              key={index}
              variants={item}
              className="text-[13vw] md:text-[12vw] leading-[0.85] uppercase font-black tracking-tighter mix-blend-difference text-white"
            >
              {char}
            </motion.span>
          ))}
        </motion.div>

        <div className="relative">
          <div className="absolute top-1/2 inset-x-0 h-[15vw] -translate-y-1/2 bg-gradient-to-r from-transparent via-dark/50 to-transparent blur-3xl pointer-events-none -z-10 scale-y-150" />

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex overflow-hidden relative z-10"
          >
            {line2.map((char, index) => (
              <motion.span
                key={index}
                variants={item}
                className="text-[13vw] md:text-[12vw] leading-[0.85] uppercase font-black tracking-tighter text-outline ml-1 md:ml-8"
              >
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
