import { motion } from 'motion/react';

export function ApocalypticBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Scanline overlay */}
      <div className="scanlines" />
      
      {/* CRT noise */}
      <div className="crt-noise" />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black opacity-60" />
      
      {/* Animated static particles - more intense */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(80)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-px bg-red-500/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 1 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
      
      {/* Multiple glitch bars */}
      <motion.div
        className="absolute left-0 right-0 h-0.5 bg-red-500/20"
        animate={{
          top: ['0%', '100%'],
          opacity: [0, 0.5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      <motion.div
        className="absolute left-0 right-0 h-1 bg-cyan-500/10"
        animate={{
          top: ['100%', '0%'],
          opacity: [0, 0.3, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      {/* Flickering overlay - more frequent */}
      <motion.div
        className="absolute inset-0 bg-red-900/5"
        animate={{
          opacity: [0, 0.3, 0, 0.2, 0],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatDelay: 2 + Math.random() * 3,
        }}
      />

      {/* Random RGB split flash */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0, 0, 0, 0, 0.5, 0, 0, 0],
          x: [0, -2, 2, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          times: [0, 0.1, 0.15, 0.2, 0.25, 0.3, 0.5, 1],
        }}
        style={{
          background: 'linear-gradient(90deg, rgba(255,0,0,0.1) 0%, rgba(0,255,255,0.1) 100%)',
          mixBlendMode: 'screen',
        }}
      />
      
      {/* Holographic shimmer */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(220, 38, 38, 0.2) 0%, transparent 25%)',
            'radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.2) 0%, transparent 25%)',
            'radial-gradient(circle at 50% 80%, rgba(6, 182, 212, 0.2) 0%, transparent 25%)',
            'radial-gradient(circle at 20% 50%, rgba(220, 38, 38, 0.2) 0%, transparent 25%)',
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  );
}
