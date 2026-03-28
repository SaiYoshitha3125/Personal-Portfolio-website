import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Information', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Resume', href: '#' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full flex justify-between items-center z-50 uppercase text-[10px] md:text-[11px] lg:text-xs font-bold tracking-[0.2em] pointer-events-none transition-all duration-500 ease-out ${
        isScrolled || isMobileMenuOpen
          ? 'py-4 md:py-6 px-6 md:px-8 bg-dark/70 backdrop-blur-md shadow-lg text-white border-b border-white/5'
          : 'p-6 md:p-8 text-light mix-blend-difference'
        }`}>
        
        {/* Logo */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 2.2 }}
          className="pointer-events-auto z-50"
        >
          <a
            href="#hero"
            className="hover:text-gray-400 transition-colors"
            style={{ fontFamily: "'Great Vibes', cursive", fontSize: "1.25rem", textTransform: 'none', letterSpacing: 'normal', fontWeight: 'normal' }}
          >
            Yoshitha Sai
          </a>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 2.4 }}
          className="hidden md:flex gap-8 pointer-events-auto"
        >
          {navLinks.map((link, index) => (
            <a key={index} href={link.href} className="hover:text-gray-400 transition-colors">{link.name}</a>
          ))}
        </motion.div>

        {/* Mobile Hamburger Toggle */}
        <motion.button
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 2.4 }}
          className="md:hidden pointer-events-auto z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </motion.button>
      </nav>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: "0%" }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-dark/95 backdrop-blur-xl flex flex-col justify-center items-center pointer-events-auto"
          >
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5, ease: "easeOut" }}
                  className="text-2xl md:text-3xl font-display uppercase tracking-widest text-white hover:text-purple-400 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            
            {/* Mobile Footer Decor */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.8 }}
              className="absolute bottom-12 text-gray-500 text-xs tracking-[0.3em] uppercase"
            >
              Creative Developer
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
