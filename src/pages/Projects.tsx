import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type FilterTag = 'all' | 'tech' | 'fashion' | 'community';

const projects = [
  { 
    id: 1, 
    title: "SYNERGY TECH", 
    category: "Software / Community Platform", 
    filterTag: 'tech' as FilterTag,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=2000",
    location: "Global / Remote"
  },
  { 
    id: 2, 
    title: "VELOCITY WEAR", 
    category: "Fashion / Streetwear", 
    filterTag: 'fashion' as FilterTag,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2000",
    location: "London / Leeds"
  },
  { 
    id: 3, 
    title: "NEO-HERITAGE", 
    category: "Lifestyle / Home", 
    filterTag: 'community' as FilterTag,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000",
    location: "East London"
  },
  { 
    id: 4, 
    title: "DIGITAL PULSE", 
    category: "Marketing / Content Agency", 
    filterTag: 'tech' as FilterTag,
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=2000",
    location: "Global"
  }
];

const filters: { label: string; value: FilterTag }[] = [
  { label: 'All Brands', value: 'all' },
  { label: 'Tech', value: 'tech' },
  { label: 'Fashion', value: 'fashion' },
  { label: 'Community', value: 'community' },
];

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTag>('all');

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.filterTag === activeFilter);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen transition-colors duration-300">
      <header className="mb-24">
        <h1 className="text-6xl md:text-9xl font-serif tracking-tighter mb-8 italic uppercase text-white">Brands.</h1>
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <p className="max-w-xl text-xl font-serif text-zinc-400 leading-relaxed italic transition-colors">
            Building a portfolio of impact-driven brands that challenge the status quo in industry and culture.
          </p>
          <div className="flex gap-4 text-[10px] uppercase tracking-widest font-bold">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`pb-1 transition-all duration-300 ${
                  activeFilter === filter.value
                    ? 'border-b-2 border-white text-white'
                    : 'text-zinc-400 hover:text-white border-b-2 border-transparent'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-12"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div 
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video overflow-hidden mb-6 bg-zinc-900">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 right-6 w-12 h-12 bg-zinc-800 text-white flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17l10-10M17 17V7H7" />
                  </svg>
                </div>
              </div>
              <div className="flex justify-between items-start border-t border-zinc-800 pt-4 transition-colors">
                <div>
                  <h3 className="text-2xl font-serif tracking-tight mb-1 group-hover:text-zinc-400 transition-all uppercase text-white">{project.title}</h3>
                  <p className="text-xs uppercase tracking-widest font-bold text-zinc-500">{project.category}</p>
                </div>
                <p className="text-xs uppercase tracking-widest text-zinc-600 font-medium">{project.location}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty state */}
      <AnimatePresence>
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center py-32"
          >
            <p className="text-zinc-500 text-sm uppercase tracking-widest font-bold">No brands in this category yet.</p>
            <p className="text-zinc-600 mt-4 italic">Check back soon — we're always building.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-16 md:mt-32 text-center px-6 py-16 md:p-24 bg-zinc-800 text-white transition-colors">
        <h2 className="text-3xl md:text-5xl font-serif mb-6 md:mb-8 italic">Have a vision for a brand?</h2>
        <p className="text-zinc-400 mb-8 md:mb-12 max-w-md mx-auto text-sm md:text-base">We are always looking for visionary founders and creative collaborators.</p>
        <button className="bg-white text-black px-8 md:px-12 py-3 md:py-4 text-xs uppercase tracking-widest font-bold hover:bg-zinc-200 transition-all">Start a Conversation</button>
      </div>
    </div>
  );
};
