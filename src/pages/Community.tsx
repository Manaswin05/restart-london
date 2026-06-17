import React from 'react';
import { motion } from 'motion/react';
import { Users, Sparkles } from 'lucide-react';

export const Community: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen transition-colors duration-300 flex flex-col items-center justify-center">
      {/* Coming Soon Hero */}
      <section className="py-16 md:py-32 px-4 md:px-6 max-w-4xl mx-auto text-center flex flex-col items-center gap-8 md:gap-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 border border-zinc-700 flex items-center justify-center"
        >
          <Users size={32} className="text-zinc-300 md:w-10 md:h-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="text-xs uppercase tracking-widest font-bold text-zinc-500 block">
            Restart London
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif tracking-tighter leading-none uppercase text-white">
            Community
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-3 border border-zinc-700 px-6 py-3 rounded-full">
            <Sparkles size={16} className="text-zinc-400" />
            <span className="text-sm uppercase tracking-widest font-bold text-zinc-300">
              Coming Soon
            </span>
          </div>

          <p className="text-zinc-400 max-w-lg mx-auto leading-relaxed text-base md:text-lg italic px-2">
            We're building something special — a space for creators, builders, and visionaries to connect, collaborate, and grow together.
          </p>
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeInOut" }}
          className="w-48 h-px bg-gradient-to-r from-transparent via-zinc-600 to-transparent"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex justify-center gap-8 text-[10px] uppercase tracking-widest font-bold text-zinc-600"
        >
          <a href="https://www.instagram.com/restartldn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
          <a href="https://uk.linkedin.com/company/restart-london" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
        </motion.div>
      </section>
    </div>
  );
};
