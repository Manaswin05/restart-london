import React from 'react';
import { motion } from 'motion/react';

export const Mission: React.FC = () => {
  const steps = [
    { title: "Incubation", description: "Identifying creative potential and raw talent that aligns with our core values of Tech and Fashion." },
    { title: "Strategic Design", description: "Building robust brand identities that resonate with a global audience while staying true to the London spirit." },
    { title: "Tech Integration", description: "Deploying custom digital solutions to streamline operations and maximize community reach." },
    { title: "Community Launch", description: "Activating brands through strategic partnerships and immersive community experiences." }
  ];

  return (
    <div className="pt-20 min-h-screen">
      <section className="py-24 px-6 max-w-7xl mx-auto border-b border-zinc-800 transition-colors">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs uppercase tracking-widest font-bold mb-6 block text-zinc-500">Our Mission</span>
            <h1 className="text-6xl md:text-8xl font-serif tracking-tighter mb-12 uppercase text-white">Restarting the Creative Economy.</h1>
            <p className="text-xl text-zinc-400 leading-relaxed font-serif italic max-w-lg mb-12 transition-colors">
              Restart London is a community-first organization founded by <a href="https://www.instagram.com/astitvamahavirsingh" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white transition-colors">Astitva Mahavir Singh</a>. We bridge the gap between niche creativity and commercial scalability across Tech, Fashion, and Brand Building.
            </p>
            <div className="space-y-8">
                <div className="border-l-2 border-zinc-500 pl-8">
                  <h3 className="text-xl font-bold mb-2 text-zinc-200">Community at Heart</h3>
                  <p className="text-zinc-400 transition-colors">Every brand we build starts with a core community. We believe in growth that is organic, inclusive, and impactful.</p>
                </div>
                <div className="border-l-2 border-white pl-8 transition-colors">
                  <h3 className="text-xl font-bold mb-2 text-zinc-200">Innovation Lab</h3>
                  <p className="text-zinc-400 transition-colors">From Leeds to London, we leverage the latest in technology to give creators the tools they need to succeed.</p>
                </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-[4/5] bg-zinc-900 overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=2000" 
              alt="Creative Hub" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-12 -left-12 bg-white text-black px-8 py-4 rotate-90 origin-bottom-left text-[10px] uppercase font-bold tracking-[0.3em]">
              Tech • Fashion • Community
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto transition-colors">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-12">
          <h2 className="text-5xl font-serif tracking-tighter text-white">Our Systematic <br /> Approach.</h2>
          <p className="max-w-md text-zinc-400 uppercase text-[10px] tracking-widest leading-relaxed">
            From the initial blueprint to the final inhabitant, our process is defined by precision, transparency, and a commitment to radical innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800 transition-colors">
          {steps.map((step, index) => (
            <div key={index} className="bg-zinc-900 p-12 group hover:bg-zinc-800 transition-all duration-500">
              <span className="text-4xl font-serif mb-12 block group-hover:text-white/30 text-zinc-700 transition-colors">0{index + 1}</span>
              <h3 className="text-xl font-bold mb-4 group-hover:text-white text-zinc-200 transition-colors">{step.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed transition-colors">{step.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
