import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from './ThemeContext';
import { X, ChevronRight } from 'lucide-react';

const navLinks = [
  { to: '/mission', label: 'Mission' },
  { to: '/brands', label: 'Brands' },
  { to: '/community', label: 'Community' },
  { to: '/ai-stylist', label: 'AI Stylist' },
  { to: '/social', label: 'Social' },
];

const CrescentMoonLogo = () => (
  <svg width="36" height="36" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 hover:rotate-12">
    <path d="M38 6C24.745 6 14 16.745 14 30s10.745 24 24 24c4.97 0 9.6-1.51 13.44-4.1C45.6 54.56 38.12 58 30 58 16.745 58 6 47.255 6 34S16.745 10 30 10c8.12 0 15.6 3.44 21.44 8.1C47.6 7.51 42.97 6 38 6z" fill="white"/>
  </svg>
);

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-sm border-b border-zinc-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-3">
            <CrescentMoonLogo />
            <span className="text-2xl font-serif tracking-tighter text-white font-bold uppercase">
              RE<span className="text-refresh-accent">F</span>RESH
            </span>
          </NavLink>
          
          <div className="hidden md:flex items-center gap-12 font-sans text-xs uppercase tracking-widest font-semibold text-zinc-300">
            {navLinks.map((link) => (
              <NavLink 
                key={link.to}
                to={link.to} 
                className={({ isActive }) => 
                  `transition-opacity hover:opacity-50 ${isActive ? 'underline underline-offset-8 text-white font-bold' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Hamburger menu button */}
          <button
            onClick={toggleMenu}
            className="p-2 text-white z-[60] relative"
            aria-label="Open menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Slide-out sidebar */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
              onClick={closeMenu}
            />

            {/* Sidebar panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed top-0 left-0 h-full w-[320px] max-w-[85vw] bg-white z-[80] flex flex-col shadow-2xl"
            >
              {/* Close button */}
              <div className="flex items-center gap-3 px-8 h-20 border-b border-zinc-200">
                <button
                  onClick={closeMenu}
                  className="flex items-center gap-2 text-black text-sm font-medium"
                  aria-label="Close menu"
                >
                  <X size={18} strokeWidth={2} />
                  <span className="text-xs uppercase tracking-widest font-bold">Close</span>
                </button>
              </div>

              {/* Navigation links */}
              <div className="flex-1 overflow-y-auto py-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
                  >
                    <NavLink
                      to={link.to}
                      onClick={closeMenu}
                      className={() => {
                        const isActive = location.pathname === link.to;
                        return `flex items-center justify-between px-8 py-5 text-[15px] tracking-wide transition-colors group ${
                          isActive
                            ? 'text-black font-bold bg-zinc-100'
                            : 'text-zinc-700 hover:bg-zinc-50 hover:text-black'
                        }`;
                      }}
                    >
                      {link.label}
                      <ChevronRight size={16} className="text-zinc-400 group-hover:text-black transition-colors" />
                    </NavLink>
                  </motion.div>
                ))}

                {/* Divider */}
                <div className="mx-8 my-4 border-t border-zinc-200" />

                {/* Contact link */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + navLinks.length * 0.05, duration: 0.3 }}
                >
                  <a
                    href="https://www.linkedin.com/in/manaswin-sripatnala/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="flex items-center px-8 py-5 text-[15px] tracking-wide text-zinc-500 hover:text-black hover:bg-zinc-50 transition-colors"
                  >
                    Contact
                  </a>
                </motion.div>
              </div>

              {/* Bottom section */}
              <div className="px-8 py-6 border-t border-zinc-200 space-y-3">
                <div className="flex gap-6 text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                  <a href="https://github.com/Manaswin05" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">GitHub</a>
                  <a href="https://www.linkedin.com/in/manaswin-sripatnala/" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">LinkedIn</a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
