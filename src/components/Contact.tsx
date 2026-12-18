import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

const Contact: React.FC = () => {
  return (
    <footer
      className="relative bg-dark text-light border-t border-white/10 overflow-hidden"
      id="contact"
    >
      <div className="pt-28 pb-16 px-6 md:px-8 max-w-7xl mx-auto flex flex-col justify-between min-h-[70vh]">
        <div className="flex gap-4 mb-20 uppercase text-sm tracking-[0.2em] opacity-50">
          <span>06</span>
          <span className="w-8 h-[1px] bg-light mt-2.5" />
          <span>Initiate</span>
        </div>

        <div className="flex flex-col items-start w-full gap-6 relative z-10">
          <motion.a
            href={`mailto:${PROFILE.email}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="text-[12vw] md:text-[8vw] font-display uppercase tracking-tighter leading-none hover:text-accent transition-colors duration-500"
          >
            LET&apos;S TALK.
          </motion.a>

          <p className="font-mono text-xs md:text-sm text-white/65">
            {PROFILE.email} • {PROFILE.phone} • {PROFILE.location}
          </p>

          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end mt-20 pt-8 border-t border-white/10 uppercase text-xs tracking-[0.2em] opacity-70">
            <p>© 2026 {PROFILE.name}</p>
            <div className="flex flex-wrap gap-4 md:gap-8 mt-6 md:mt-0">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn //
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub //
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-white transition-colors"
              >
                Email
              </a>
            </div>
            <p className="mt-6 md:mt-0">23 Public Repos</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
