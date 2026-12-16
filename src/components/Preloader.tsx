import React from 'react';
import { motion } from 'framer-motion';

const Preloader: React.FC = () => {
  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-dark text-light overflow-hidden"
    >
      <div className="flex items-center pr-4 md:pr-0">
        <motion.div
          initial={{ y: '-100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="inline-flex items-center justify-center w-12 h-12 md:w-20 md:h-20 bg-black border border-white/15 rounded-full shrink-0 relative z-10 mr-2 md:mr-3"
        >
          <span className="text-3xl md:text-5xl text-white font-bold tracking-normal font-display [-webkit-text-stroke:0px]">
            Y
          </span>
        </motion.div>

        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 'auto', opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.55 }}
          className="overflow-hidden"
        >
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-display uppercase tracking-widest text-outline whitespace-nowrap">
            oshitha&apos;s{' '}
            <span className="text-white [-webkit-text-stroke:0px] ml-2 md:ml-4">
              Portfolio
            </span>
          </h1>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Preloader;
