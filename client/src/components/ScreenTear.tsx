import { motion } from 'motion/react';

export function ScreenTear() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[9996]">
      {/* Random horizontal tears that occasionally appear */}
      <motion.div
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent"
        animate={{
          top: ['20%', '80%', '30%', '70%'],
          opacity: [0, 0, 1, 0, 0, 0, 0, 0],
          scaleX: [0, 1, 1, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          times: [0, 0.1, 0.15, 0.2, 0.3, 0.5, 0.7, 1],
        }}
      />
      
      {/* Vertical glitch strips */}
      <motion.div
        className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent"
        animate={{
          left: ['10%', '90%', '40%', '60%'],
          opacity: [0, 0, 0.8, 0, 0, 0],
          scaleY: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          times: [0, 0.2, 0.25, 0.3, 0.5, 1],
        }}
      />

      {/* RGB split flash */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0, 0, 0, 0, 0.3, 0, 0, 0, 0, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        style={{
          background: 'linear-gradient(90deg, rgba(255,0,0,0.1) 0%, rgba(0,255,255,0.1) 100%)',
          mixBlendMode: 'screen',
        }}
      />
    </div>
  );
}
