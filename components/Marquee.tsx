import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
  direction?: 'left' | 'right';
  className?: string;
}

const Marquee: React.FC<MarqueeProps> = ({ text, direction = 'left', className = '' }) => {
  return (
    <div className={`w-full overflow-hidden py-4 border-y-4 border-black bg-neo-green flex ${className}`}>
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: direction === 'left' ? [0, -1000] : [-1000, 0],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20,
        }}
      >
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-4xl font-black mx-8 uppercase tracking-widest">
            {text} <span className="text-stroke-2 text-transparent stroke-black" style={{ WebkitTextStroke: '2px black' }}>★</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;