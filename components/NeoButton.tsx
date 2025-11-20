import React from 'react';
import { motion } from 'framer-motion';

interface NeoButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  onClick?: () => void;
  className?: string;
}

const NeoButton: React.FC<NeoButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick,
  className = ''
}) => {
  
  const getBgColor = () => {
    switch(variant) {
      case 'primary': return 'bg-neo-yellow';
      case 'secondary': return 'bg-neo-pink';
      case 'outline': return 'bg-transparent';
      default: return 'bg-neo-yellow';
    }
  };

  return (
    <motion.button
      whileHover={{ x: -2, y: -2 }}
      whileTap={{ x: 2, y: 2, boxShadow: '0px 0px 0px 0px #000' }}
      onClick={onClick}
      className={`
        relative px-8 py-4 font-bold border-4 border-black text-xl
        shadow-neo transition-all duration-75
        ${getBgColor()}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
};

export default NeoButton;