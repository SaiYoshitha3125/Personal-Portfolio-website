import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Information', href: '#about' },
    { name: 'Capabilities', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Archive (25)', href: '#archive' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full flex justify-between items-center z-50 uppercase text-[10px] md:text-[11px] lg:text-xs font-bold tracking-[0.2em] pointer-events-none transition-all duration-500 ease-out ${
          isScrolled || isMobileMenuOpen
            ? 'py-4 md:py-5 px-6 md:px-8 bg-[#09090c]/80 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.65)] text-white border-b border-white/10'
            : 'p-6 md:p-8 text-light mix-blend-difference'
        }`}
      >
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 1.4 }}
          className="pointer-events-auto z-50"
        >
          <a
            href="#hero"
            className="hover:text-gray-400 transition-colors"
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: '1.4rem',
              textTransform: 'none',
              letterSpacing: 'normal',
              fontWeight: 'normal',
            }}
          >
            Yoshitha Sai
          </a>
        </motion.div>

        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 1.5 }}
          className="hidden md:flex items-center gap-6 pointer-events-auto"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/20 bg-white/[0.06] hover:border-accent hover:text-white text-[10px] font-mono tracking-wider transition-colors cursor-pointer"
          >
            <Command className="w-3 h-3" />
            <span>K</span>
          </button>
        </motion.div>

        <div className="md:hidden flex items-center gap-3 pointer-events-auto z-50">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="p-1.5 rounded border border-white/20 bg-white/5"
          >
            <Command className="w-4 h-4" />
          </button>
          <motion.button
            type="button"
            aria-label="Toggle mobile menu"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 1.5 }}
            className="cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: '0%' }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-dark/95 backdrop-blur-xl flex flex-col justify-center items-center pointer-events-auto"
          >
            <div className="flex flex-col gap-7 text-center">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.08, duration: 0.45, ease: 'easeOut' }}
                  className="text-2xl md:text-3xl font-display uppercase tracking-widest text-white hover:text-purple-400 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="absolute bottom-12 text-gray-500 text-xs tracking-[0.3em] uppercase"
            >
              Creative Full-Stack &amp; AI Developer
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
