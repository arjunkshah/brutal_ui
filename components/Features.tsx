import React from 'react';
import { Zap, Shield, Box, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCard: React.FC<{ title: string; desc: string; icon: React.ReactNode; color: string }> = ({ title, desc, icon, color }) => (
  <motion.div 
    className={`p-8 border-4 border-black shadow-neo bg-white relative overflow-hidden group`}
    whileHover={{ x: -4, y: -4, boxShadow: '8px 8px 0px 0px #000' }}
  >
    <div className={`absolute top-0 right-0 p-4 border-l-4 border-b-4 border-black ${color}`}>
      {icon}
    </div>
    <h3 className="font-display font-bold text-3xl mb-4 mt-8">{title}</h3>
    <p className="text-lg font-medium leading-relaxed opacity-80">{desc}</p>
    
    <div className={`absolute bottom-0 left-0 w-full h-2 ${color} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300`} />
  </motion.div>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-white border-b-4 border-black relative">
       <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-16">
          <h2 className="font-display font-black text-5xl md:text-7xl uppercase mb-4">
            Why it <span className="bg-neo-blue text-white px-2">Works</span>
          </h2>
          <p className="text-xl font-bold max-w-xl">
            We stripped away the fluff. What remains is pure, unadulterated functionality wrapped in a bold aesthetic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FeatureCard 
            title="Lightning Fast" 
            desc="Optimized for speed with zero bloat. Your users won't have time to blink before the content loads."
            icon={<Zap size={32} />}
            color="bg-neo-yellow"
          />
          <FeatureCard 
            title="Ironclad Security" 
            desc="Built with modern standards to keep your data locked down tighter than a drum."
            icon={<Shield size={32} />}
            color="bg-neo-pink"
          />
          <FeatureCard 
            title="Component Modular" 
            desc="Drop-in components that just work. Mix and match to build your perfect layout in minutes."
            icon={<Box size={32} />}
            color="bg-neo-green"
          />
          <FeatureCard 
            title="Developer First" 
            desc="CLI tools, TypeScript support, and documentation that actually makes sense."
            icon={<Terminal size={32} />}
            color="bg-neo-blue"
          />
        </div>
      </div>
    </section>
  );
};

export default Features;