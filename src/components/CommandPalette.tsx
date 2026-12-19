import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Navigation,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { ALL_REPOSITORIES, PROFILE } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const SECTIONS = [
  { label: '00 // Hero Overview', href: '#hero' },
  { label: '01 // Identity & Philosophy', href: '#about' },
  { label: '02 // Capabilities & System Blueprints', href: '#skills' },
  { label: '03 // Selected Flagship Works (08)', href: '#projects' },
  { label: '04 // Complete GitHub Archive (25)', href: '#archive' },
  { label: '05 // Experience Journey', href: '#experience' },
  { label: '06 // Contact & Links', href: '#contact' },
];

const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  const matchedRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_REPOSITORIES.slice(0, 5);
    return ALL_REPOSITORIES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.stack.some((s) => s.toLowerCase().includes(q)) ||
        r.category.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const matchedSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SECTIONS;
    return SECTIONS.filter((s) => s.label.toLowerCase().includes(q));
  }, [query]);

  const handleJump = (href: string) => {
    onClose();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-black/75 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl glossy-panel rounded-xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-accent shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, search 25 repos, or filter stack (e.g. Redis, Three.js)..."
                className="w-full bg-transparent text-sm font-mono text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded border border-white/15 text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              {/* Quick Actions */}
              <div>
                <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Quick Actions
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/[0.06] text-left transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 font-mono text-xs text-white/85">
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-accent" />
                    )}
                    {copiedEmail
                      ? `Copied ${PROFILE.email}`
                      : `Copy Email (${PROFILE.email})`}
                  </span>
                  <span className="font-mono text-[10px] text-white/40">CLIPBOARD</span>
                </button>
              </div>

              {/* Navigation Sections */}
              {matchedSections.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Sections
                  </div>
                  <div className="space-y-0.5">
                    {matchedSections.map((sec) => (
                      <button
                        key={sec.href}
                        type="button"
                        onClick={() => handleJump(sec.href)}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/[0.06] text-left transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5 font-mono text-xs text-white/85">
                          <Navigation className="w-3.5 h-3.5 text-purple-400" />
                          {sec.label}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-white/35" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Repositories */}
              <div>
                <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Repositories ({matchedRepos.length})
                </div>
                <div className="space-y-1">
                  {matchedRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={onClose}
                      className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-2 font-mono text-xs text-white truncate">
                          <Github className="w-3.5 h-3.5 text-white/60 shrink-0" />
                          <span className="truncate">{repo.title}</span>
                        </div>
                        <div className="font-mono text-[10px] text-white/45 pl-5 truncate">
                          {repo.stack.slice(0, 4).join(' • ')}
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-accent shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 border-t border-white/10 bg-black/50 flex items-center justify-between font-mono text-[10px] text-white/45">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3 h-3 text-accent" />
                COMMAND PALETTE
              </span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
