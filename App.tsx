import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import { motion, useScroll, useTransform } from 'framer-motion';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="min-h-screen bg-neo-bg selection:bg-neo-pink selection:text-black">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-2 bg-neo-pink origin-left z-[60] border-b-2 border-black"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <Marquee text="• DESIGN • BUILD • SHIP • REPEAT" direction="left" />
        <Features />
        <Marquee text="• DON'T BE BORING • MAKE IT POP •" direction="right" className="bg-neo-pink" />
        
        {/* Image Break Section */}
        <section className="py-20 border-b-4 border-black overflow-hidden bg-black">
          <div className="flex gap-8 justify-center transform -rotate-2 scale-110">
             {[10, 11, 12, 13].map((id) => (
               <div key={id} className="w-64 h-64 flex-shrink-0 border-4 border-white bg-gray-800 relative group">
                  <img 
                    src={`https://picsum.photos/id/${id + 50}/400/400`} 
                    alt="Random aesthetics" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-neo-blue opacity-20 mix-blend-multiply group-hover:opacity-0 transition-opacity"></div>
               </div>
             ))}
          </div>
        </section>

        <Pricing />
        
        <section className="py-32 bg-neo-blue border-t-4 border-black text-center px-4">
           <h2 className="font-display font-black text-6xl md:text-8xl text-white mb-8" style={{ WebkitTextStroke: '3px black' }}>
             READY TO START?
           </h2>
           <button className="px-12 py-6 bg-white font-black text-3xl border-4 border-black shadow-[8px_8px_0px_0px_#000] hover:shadow-none hover:translate-x-[8px] hover:translate-y-[8px] transition-all">
             GET THE TEMPLATE
           </button>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default App;