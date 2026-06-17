import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Linkedin, ArrowUpRight, User } from 'lucide-react';

const socials = [
  {
    name: 'Instagram',
    handle: '@restartldn',
    url: 'https://www.instagram.com/restartldn',
    icon: Instagram,
    description: 'Behind-the-scenes, drops, and the culture we\'re building.',
    gradient: 'from-pink-600 via-purple-600 to-orange-500',
  },
  {
    name: 'LinkedIn',
    handle: 'Restart London',
    url: 'https://uk.linkedin.com/company/restart-london',
    icon: Linkedin,
    description: 'Our professional journey — updates, milestones, and opportunities.',
    gradient: 'from-blue-700 to-blue-500',
  },
  {
    name: 'Founder',
    handle: '@astitvamahavirsingh',
    url: 'https://www.instagram.com/astitvamahavirsingh',
    icon: Instagram,
    description: 'Follow the founder — Astitva Mahavir Singh. The vision behind Restart London.',
    gradient: 'from-amber-600 via-rose-500 to-fuchsia-600',
  },
];

export const Social: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen transition-colors duration-300">
      {/* Header */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-b border-zinc-800 flex flex-col md:flex-row justify-between gap-12">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-widest font-bold mb-6 block text-zinc-500"
          >
            Stay Connected
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-6xl md:text-8xl font-serif tracking-tighter mb-8 leading-none uppercase text-white"
          >
            Follow <br />the Movement.
          </motion.h1>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="max-w-xs pt-12 self-end"
        >
          <p className="text-zinc-400 uppercase text-[10px] tracking-[0.2em] leading-loose font-bold transition-colors">
            We share our journey in real time. Follow us on socials to stay in the loop with everything Restart London.
          </p>
        </motion.div>
      </section>

      {/* Social Cards */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {socials.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden bg-zinc-900 border border-zinc-800 p-10 md:p-14 flex flex-col justify-between min-h-[360px] hover:border-zinc-600 transition-all duration-500"
            >
              {/* Gradient glow on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${social.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-700`} />

              <div className="relative z-10 flex items-start justify-between">
                <social.icon size={40} className="text-white group-hover:scale-110 transition-transform duration-300" />
                <ArrowUpRight
                  size={24}
                  className="text-zinc-600 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                />
              </div>

              <div className="relative z-10 mt-auto space-y-4">
                <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-white italic">
                  {social.name}
                </h2>
                <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest">
                  {social.handle}
                </p>
                <p className="text-zinc-400 leading-relaxed max-w-sm">
                  {social.description}
                </p>
                <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-white border-b-2 border-zinc-600 pb-1 group-hover:border-white transition-colors">
                  Visit Profile
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-black border-t border-zinc-800">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center px-6 space-y-8"
        >
          <p className="text-xs uppercase tracking-widest font-bold text-zinc-500">Get in Touch</p>
          <h2 className="text-4xl font-serif tracking-tight italic text-white">
            Want to collaborate or just say hi?
          </h2>
          <p className="text-zinc-400 italic leading-relaxed">
            Reach out at hello@restartlondon.com — we'd love to hear from you.
          </p>
        </motion.div>
      </section>
    </div>
  );
};
