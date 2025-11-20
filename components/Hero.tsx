import React from 'react';
import { motion } from 'framer-motion';
import NeoButton from './NeoButton';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden border-b-4 border-black">
      {/* Abstract Background Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-neo-pink rounded-full border-4 border-black hidden md:block" />
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-neo-blue transform rotate-45 border-4 border-black hidden md:block" />
      
      <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 flex flex-col items-center text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block bg-neo-black text-white px-4 py-1 font-bold text-sm mb-6 transform -rotate-2 border-2 border-transparent shadow-[4px_4px_0px_0px_#23A094]">
            v2.0 IS FINALLY HERE
          </div>
        </motion.div>

        <motion.h1 
          className="font-display font-black text-6xl md:text-9xl leading-[0.9] tracking-tight mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          BUILD FAST.<br/>
          <span className="text-transparent" style={{ WebkitTextStroke: '3px black' }}>BREAK</span> THINGS.
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl font-medium max-w-2xl mb-12 border-l-4 border-neo-pink pl-6 text-left md:text-center md:border-l-0 md:pl-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          The ultimate boilerplate for developers who want to ship products 
          without worrying about pixel-perfect nonsense. Just raw power.
        </motion.p>

        <div className="flex flex-col md:flex-row gap-6">
          <NeoButton className="text-2xl px-10 py-5 bg-neo-yellow hover:bg-white">
            START BUILDING
          </NeoButton>
          <NeoButton variant="secondary" className="text-2xl px-10 py-5 bg-white hover:bg-neo-pink">
            VIEW DEMO
          </NeoButton>
        </div>
      </div>
    </div>
  );
};

export default Hero;