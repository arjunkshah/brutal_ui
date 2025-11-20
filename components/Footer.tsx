import React from 'react';
import { Twitter, Github, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neo-black text-white pt-16 pb-8 border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-display font-black text-4xl mb-6 italic">BRUTAL_UI.</h2>
            <p className="text-xl max-w-md text-gray-400 mb-6">
              Breaking the mold of modern web design. Join the revolution of raw, unfiltered digital experiences.
            </p>
            <div className="flex space-x-4">
               {[Twitter, Github, Instagram, Linkedin].map((Icon, i) => (
                 <a key={i} href="#" className="p-3 bg-white text-black border-2 border-transparent hover:bg-neo-pink hover:border-white hover:translate-y-[-4px] transition-all">
                   <Icon size={20} />
                 </a>
               ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-2xl mb-6 text-neo-yellow">LINKS</h3>
            <ul className="space-y-3 text-lg font-medium text-gray-300">
              <li><a href="#" className="hover:text-white hover:underline decoration-2 underline-offset-4">Home</a></li>
              <li><a href="#" className="hover:text-white hover:underline decoration-2 underline-offset-4">About</a></li>
              <li><a href="#" className="hover:text-white hover:underline decoration-2 underline-offset-4">Pricing</a></li>
              <li><a href="#" className="hover:text-white hover:underline decoration-2 underline-offset-4">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-2xl mb-6 text-neo-green">LEGAL</h3>
            <ul className="space-y-3 text-lg font-medium text-gray-300">
              <li><a href="#" className="hover:text-white hover:underline decoration-2 underline-offset-4">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white hover:underline decoration-2 underline-offset-4">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white hover:underline decoration-2 underline-offset-4">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t-2 border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="font-medium text-gray-500">© 2024 BRUTAL_UI INC. ALL RIGHTS RESERVED.</p>
          <p className="font-medium text-gray-500 mt-4 md:mt-0">
            DESIGNED WITH <span className="text-neo-pink">♥</span> BY CHAOS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;