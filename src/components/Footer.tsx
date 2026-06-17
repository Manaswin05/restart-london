import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-zinc-800 py-24 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-24">
          <div className="md:col-span-1">
            <div className="text-3xl font-serif tracking-tighter mb-4 uppercase text-white leading-[0.8]">
              <span className="font-bold">R<span className="text-restart-red">E</span>START</span> <br /> LONDON
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed italic max-w-xs transition-colors">
              Tech. Fashion. Community. Founding and scaling the brands of tomorrow.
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
               <li><a href="https://www.instagram.com/restartldn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a></li>
               <li><a href="https://uk.linkedin.com/company/restart-london" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a></li>
             </ul>
          </div>

          <div>
             <h4 className="text-xs uppercase tracking-widest font-bold mb-8 text-white">Inquiries</h4>
             <ul className="space-y-4 text-sm font-medium text-zinc-400">
               <li>hello@restartlondon.com</li>
               <li>Leeds, West Yorkshire</li>
               <li className="text-[10px] uppercase tracking-widest font-bold text-zinc-600">EST. 2024</li>
             </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-800 gap-8 transition-colors">
           <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-600 font-sans tracking-widest">© 2024 Restart London Foundation. All rights reserved.</p>
           <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-zinc-600">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
           </div>
        </div>
      </div>
    </footer>
  );
};
