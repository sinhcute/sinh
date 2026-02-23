
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  active: boolean;
}

const FlowerCelebration: React.FC<Props> = ({ active }) => {
  const flowers = [...Array(12)];

  return (
    <AnimatePresence>
      {active && (
        <div className="fixed inset-0 z-[250] pointer-events-none overflow-hidden">
          {flowers.map((_, i) => {
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const size = 40 + Math.random() * 60;
            const delay = Math.random() * 2;
            const duration = 2 + Math.random() * 2;

            return (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0, rotate: 0 }}
                animate={{ 
                  scale: [0, 1.2, 1], 
                  opacity: [0, 1, 0],
                  rotate: [0, 90, 180],
                  y: [0, -100]
                }}
                exit={{ opacity: 0 }}
                transition={{ 
                  duration: duration, 
                  delay: delay,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
                style={{
                  position: 'absolute',
                  left: `${left}%`,
                  top: `${top}%`,
                  width: size,
                  height: size,
                }}
                className="flex items-center justify-center"
              >
                <div className="relative">
                  {/* Flower Petals */}
                  {[...Array(8)].map((_, j) => (
                    <div 
                      key={j}
                      className="absolute w-full h-full bg-gradient-to-t from-orange-500 to-rose-400 rounded-full opacity-80 shadow-[0_0_15px_rgba(249,115,22,0.5)]"
                      style={{
                        transform: `rotate(${j * 45}deg) translateY(-50%)`,
                        width: '40%',
                        height: '100%',
                        left: '30%'
                      }}
                    />
                  ))}
                  {/* Flower Center */}
                  <div className="absolute inset-0 m-auto w-1/3 h-1/3 bg-amber-300 rounded-full shadow-inner z-10" />
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </AnimatePresence>
  );
};

export default FlowerCelebration;
