
import React from 'react';
import { motion } from 'motion/react';

interface Props {
  message: string;
  isVisible: boolean;
}

const MarqueeNotification: React.FC<Props> = ({ message, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[300] bg-orange-600/90 backdrop-blur-md border-b border-orange-400/30 py-3 overflow-hidden shadow-[0_4px_30px_rgba(249,115,22,0.3)]">
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: '-100%' }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="whitespace-nowrap flex items-center gap-20"
      >
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-6">
            <i className="fas fa-bullhorn text-white animate-bounce"></i>
            <span className="text-white font-black uppercase italic tracking-widest text-lg">
              {message}
            </span>
            <i className="fas fa-star text-amber-300"></i>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default MarqueeNotification;
