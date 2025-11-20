import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = ['Features', 'Pricing', 'About', 'Contact'];

  return (
    <nav className="sticky top-0 z-50 w-full bg-neo-bg border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="font-display font-black text-3xl tracking-tighter uppercase italic">
              BRUTAL_UI<span className="text-neo-pink">.</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-bold text-lg hover:underline decoration-4 underline-offset-4 decoration-neo-blue"
              >
                {item}
              </a>
            ))}
            <button className="bg-neo-black text-white px-6 py-2 font-bold border-2 border-transparent hover:bg-neo-pink hover:text-black hover:border-black transition-colors shadow-[4px_4px_0px_0px_#888] hover:shadow-[4px_4px_0px_0px_#000]">
              GET STARTED
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-neo-black hover:bg-neo-yellow border-2 border-transparent hover:border-black focus:outline-none"
            >
              {isOpen ? <X size={32} strokeWidth={3} /> : <Menu size={32} strokeWidth={3} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-neo-yellow border-b-4 border-black"
          >
            <div className="px-4 pt-2 pb-8 space-y-1">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block px-3 py-4 text-2xl font-black uppercase border-b-2 border-black hover:bg-white hover:translate-x-2 transition-transform"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full mt-6 bg-neo-black text-white py-4 font-bold text-xl border-2 border-black shadow-neo hover:bg-neo-pink hover:text-black transition-colors">
                GET STARTED
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;