import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <footer className="relative bg-dark text-light border-t border-white/10 overflow-hidden" id="contact">
      <div className="pt-32 pb-16 px-8 max-w-7xl mx-auto flex flex-col justify-between min-h-[70vh]">
        
        <div className="flex gap-4 mb-24 uppercase text-sm tracking-[0.2em] opacity-50">
          <span>04</span>
          <span className="w-8 h-[1px] bg-light mt-2.5"></span>
          <span>Initiate</span>
        </div>

        <div className="flex flex-col items-start w-full gap-8 relative z-10">
          <motion.a 
            href="mailto:hello@yoshithasai.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-[12vw] md:text-[8vw] font-display uppercase tracking-tighter leading-none hover:text-accent transition-colors duration-500"
          >
            LET'S TALK.
          </motion.a>
          
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end mt-24 pt-8 border-t border-white/10 uppercase text-xs tracking-[0.2em] opacity-60">
            <p>© {new Date().getFullYear()} YOSHITHA SAI</p>
            <div className="flex flex-wrap gap-4 md:gap-8 mt-8 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Twitter //</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn //</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
            </div>
            <p className="mt-8 md:mt-0">Based Worldwide</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Contact;
