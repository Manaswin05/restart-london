import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShoppingBag, Users, Code, Sparkles, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 overflow-hidden bg-black border-b border-zinc-900 transition-colors duration-300">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl text-center z-10"
        >
          <h1 className="text-[clamp(3rem,10vw,12rem)] font-serif leading-[0.8] tracking-tight mb-8 uppercase text-white px-[10px] break-words">RE<span className="text-refresh-accent">F</span>RESH</h1>
          <p className="text-xl md:text-3xl font-serif italic text-zinc-400 mb-12 max-w-3xl mx-auto leading-relaxed transition-colors">
            Building the brands of tomorrow through the intersection of Tech, Fashion, and Community.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/brands" className="bg-white text-black px-10 py-5 text-sm uppercase tracking-widest font-bold hover:bg-zinc-200 transition-colors flex items-center gap-2">
              Our Brands <ArrowRight size={16} />
            </Link>
            <a href="https://github.com/Manaswin05" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-sans text-sm uppercase tracking-widest font-bold text-white opacity-60 hover:opacity-100 transition-opacity">
              <Github size={18} /> View on GitHub
            </a>
          </div>
        </motion.div>
        
        {/* Background Accents */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl transition-colors" />
      </section>

      {/* Bento Grid Highlights */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 h-[450px] bg-black text-white overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2000" 
              alt="Fashion" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 p-12 flex flex-col h-full justify-between bg-gradient-to-t from-black/80 to-transparent">
              <ShoppingBag size={48} className="text-white" />
              <div>
                <h2 className="text-5xl md:text-6xl mb-6 leading-none">Fashion & Identity</h2>
                <p className="text-zinc-300 max-w-md text-lg">Curating labels that redefine modern aesthetics and sustainable expression.</p>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-4 h-[450px] bento-card bg-zinc-900 border-zinc-800 transition-colors">
            <div className="flex flex-col h-full justify-between">
              <Code size={48} className="text-white" />
              <div>
                <h2 className="text-3xl font-serif mb-4 italic text-white">Tech Forward</h2>
                <p className="text-zinc-400">Leveraging digital platforms to scale creativity and community engagement.</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 h-[450px] bento-card border-zinc-800 text-white">
            <div className="flex flex-col h-full justify-between">
              <Users size={48} className="text-white" />
              <div>
                <h2 className="text-3xl font-serif mb-4">Deeply Rooted</h2>
                <p className="text-zinc-400">Built to empower a new generation of creators and visionaries.</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 h-[450px] bento-card border-zinc-800 text-white">
             <div className="flex flex-col h-full justify-between">
              <Sparkles size={48} className="text-white" />
              <div>
                <h2 className="text-5xl md:text-6xl mb-6 leading-none">Community</h2>
                <p className="text-zinc-300 max-w-lg text-lg">A space for creators, builders, and visionaries to connect, collaborate, and grow together. Coming soon.</p>
                <Link to="/community" className="mt-8 inline-block border-2 border-white px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-40 bg-zinc-900 text-center px-6 transition-colors duration-300">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-xs uppercase tracking-[0.5em] mb-12 text-zinc-400 font-bold">The Vision</p>
          <blockquote className="text-4xl md:text-7xl font-serif italic mb-12 leading-tight tracking-tight text-white">
            "REFRESH is more than a platform; it's a movement to bridge the gap between creative ambition and commercial success."
          </blockquote>
          <cite className="font-sans text-sm uppercase tracking-[0.2em] not-italic font-bold text-white border-b-2 border-zinc-500 pb-2">
            <a href="https://www.linkedin.com/in/manaswin-sripatnala/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">Manaswin Sripatnala</a>
          </cite>
        </motion.div>
      </section>
    </div>
  );
};
