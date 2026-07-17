import React from 'react';
import { Link } from 'react-router-dom';

const CrescentMoonLogo = () => (
  <svg width="28" height="28" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M38 6C24.745 6 14 16.745 14 30s10.745 24 24 24c4.97 0 9.6-1.51 13.44-4.1C45.6 54.56 38.12 58 30 58 16.745 58 6 47.255 6 34S16.745 10 30 10c8.12 0 15.6 3.44 21.44 8.1C47.6 7.51 42.97 6 38 6z" fill="white"/>
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-zinc-800 py-24 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-24">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <CrescentMoonLogo />
              <div className="text-3xl font-serif tracking-tighter uppercase text-white leading-[0.8]">
                <span className="font-bold">RE<span className="text-refresh-accent">F</span>RESH</span>
              </div>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed italic max-w-xs transition-colors">
              Tech. Fashion. Community. Building and scaling the brands of tomorrow.
            </p>
          </div>

          <div>
             <h4 className="text-xs uppercase tracking-widest font-bold mb-8 text-zinc-500">Navigation</h4>
             <ul className="space-y-4 text-sm font-medium text-zinc-300">
               <li><Link to="/mission" className="hover:text-white transition-colors">Mission</Link></li>
               <li><Link to="/brands" className="hover:text-white transition-colors">Brands</Link></li>
               <li><Link to="/community" className="hover:text-white transition-colors">Community</Link></li>
             </ul>
          </div>

          <div>
             <h4 className="text-xs uppercase tracking-widest font-bold mb-8 text-white">Connect</h4>
             <ul className="space-y-4 text-sm font-medium text-zinc-300">
               <li><Link to="/social" className="hover:text-white transition-colors">Social</Link></li>
               <li><a href="https://github.com/Manaswin05" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a></li>
               <li><a href="https://www.linkedin.com/in/manaswin-sripatnala/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a></li>
             </ul>
          </div>

          <div>
             <h4 className="text-xs uppercase tracking-widest font-bold mb-8 text-white">About</h4>
             <ul className="space-y-4 text-sm font-medium text-zinc-400">
               <li>Manaswin Sripatnala</li>
               <li className="text-[10px] uppercase tracking-widest font-bold text-zinc-600">EST. 2024</li>
             </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-800 gap-8 transition-colors">
           <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-600 font-sans tracking-widest">© 2024 REFRESH. All rights reserved.</p>
           <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-zinc-600">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
           </div>
        </div>
      </div>
    </footer>
  );
};
