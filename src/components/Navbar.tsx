import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTheme } from './ThemeContext';
import { Sun, Moon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-sm border-b border-zinc-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="RESTART LONDON" 
            className="h-10 md:h-12 w-auto object-contain transition-all duration-300 invert"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="hidden text-2xl font-serif tracking-tighter flex items-center gap-2 text-white">
            <span className="font-bold">R<span className="text-restart-red">E</span>START</span> LONDON
          </div>
        </NavLink>
        
        <div className="hidden md:flex items-center gap-12 font-sans text-xs uppercase tracking-widest font-semibold text-zinc-300">
          <NavLink 
            to="/mission" 
            className={({ isActive }) => 
              `transition-opacity hover:opacity-50 ${isActive ? 'underline underline-offset-8 text-white font-bold' : ''}`
            }
          >
            Mission
          </NavLink>
          <NavLink 
            to="/brands" 
            className={({ isActive }) => 
              `transition-opacity hover:opacity-50 ${isActive ? 'underline underline-offset-8 text-white font-bold' : ''}`
            }
          >
            Brands
          </NavLink>
          <NavLink 
            to="/internship" 
            className={({ isActive }) => 
              `transition-opacity hover:opacity-50 ${isActive ? 'underline underline-offset-8 text-white font-bold' : ''}`
            }
          >
            Internship
          </NavLink>
          <NavLink 
            to="/ai-stylist" 
            className={({ isActive }) => 
              `transition-opacity hover:opacity-50 ${isActive ? 'underline underline-offset-8 text-white font-bold' : ''}`
            }
          >
            AI Stylist
          </NavLink>
          <a 
            href="https://instagram.com/restartldn" 
            target="_blank" 
            rel="noopener noreferrer"
            className="transition-opacity hover:opacity-50"
          >
            Instagram
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block font-sans text-[10px] uppercase tracking-widest border border-white px-4 py-2 hover:bg-white hover:text-black transition-colors text-white">
            Contact
          </button>
          <button className="md:hidden p-2 text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};
