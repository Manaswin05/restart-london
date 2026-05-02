import React from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowRight } from 'lucide-react';

const roles = [
  { 
    title: "Content & Strategy Intern", 
    type: "Remote / Hybrid", 
    description: "Building the narrative for our portfolio brands. Focused on storytelling, social media growth, and community management."
  },
  { 
    title: "Tech & Product Intern", 
    type: "Remote / Leeds", 
    description: "Supporting the development of digital platforms for our brands. Experience with React and modern web tech preferred."
  },
  { 
    title: "Fashion & Design Intern", 
    type: "Hybrid / Leeds", 
    description: "Assisting in brand asset creation, fashion shoots, and digital design for our upcoming labels."
  },
  { 
    title: "Marketing & Growth Intern", 
    type: "Remote", 
    description: "Executing growth hacks and performance marketing campaigns for early-stage startups."
  }
];

export const Internship: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen transition-colors duration-300">
      {/* Header */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-b border-zinc-800 transition-colors flex flex-col md:flex-row justify-between gap-12">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-widest font-bold mb-6 block text-zinc-500">Recruitment March 2026</span>
          <h1 className="text-6xl md:text-8xl font-serif tracking-tighter mb-8 leading-none uppercase text-white">Empowering the Next Class <br /> of Creators.</h1>
        </div>
        <div className="max-w-xs pt-12 self-end">
          <p className="text-zinc-400 uppercase text-[10px] tracking-[0.2em] leading-loose font-bold transition-colors">
            The Restart London Internship Program is a high-octane experience designed for creators who want to build real brands at the intersection of Tech and Fashion.
          </p>
        </div>
      </section>

      {/* Role Listings */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-16 flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-serif tracking-tight mb-4 italic text-white">Open Positions.</h2>
            <p className="text-zinc-400 text-sm italic">Spring / Summer 2026 Cohort</p>
          </div>
          <a 
            href="https://giddy-mink-499.notion.site" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:block bg-white text-black px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-zinc-200 transition-all font-sans"
          >
            Apply via Notion
          </a>
        </div>

        <div className="space-y-px bg-zinc-800 border border-zinc-800 transition-colors">
          {roles.map((role, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-zinc-900 p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 group hover:bg-black transition-colors"
            >
              <div className="max-w-lg">
                <h3 className="text-3xl font-serif italic mb-2 group-hover:text-zinc-400 transition-all text-white">{role.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">{role.description}</p>
                <span className="text-[10px] border border-white px-3 py-1 font-bold text-white">{role.type}</span>
              </div>
              <a 
                href="https://instagram.com/restartldn" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest font-bold border-b-2 border-zinc-200 pb-1 hover:gap-4 transition-all text-white"
              >
                Learn More <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="py-32 bg-black border-y border-zinc-800 transition-colors">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="aspect-square bg-zinc-900 overflow-hidden order-2 md:order-1 relative group">
             <img 
              src="https://images.unsplash.com/photo-1519085185753-b21136083954?auto=format&fit=crop&q=80&w=2000" 
              alt="Astitva Mahavir Singh" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="order-1 md:order-2">
            <span className="text-xs uppercase tracking-widest font-bold mb-6 block text-zinc-500">Word from the Founder</span>
            <h2 className="text-5xl font-serif tracking-tighter mb-8 leading-snug italic text-white">"We don't just teach you how to work; we show you how to build."</h2>
            <p className="text-zinc-400 mb-8 leading-relaxed font-medium capitalize lg:text-lg">
              Restart London was born out of a desire to create a ecosystem where young talent can thrive. Our internship isn't a sideline experience—it's the front line of brand development in 2026.
            </p>
            <div>
              <p className="font-serif italic text-3xl text-white">Astitva Mahavir Singh</p>
              <p className="text-xs uppercase tracking-widest font-bold text-zinc-600">Founder, Restart London</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Call to Action */}
      <section className="py-24 text-center px-6">
        <div className="max-w-2xl mx-auto space-y-12">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto text-black transition-colors">
            <Mail size={24} />
          </div>
          <h2 className="text-4xl font-serif tracking-tight text-white">Questions about the program?</h2>
          <p className="text-zinc-400 italic">Reach out to our talent team at careers@restartlondon.com or follow our process on social media.</p>
          <div className="flex justify-center gap-8 text-[10px] uppercase tracking-widest font-bold opacity-50 text-white">
            <a href="#" className="hover:opacity-100">LinkedIn</a>
            <a href="#" className="hover:opacity-100">Instagram</a>
            <a href="#" className="hover:opacity-100">Twitter</a>
          </div>
        </div>
      </section>
    </div>
  );
};
