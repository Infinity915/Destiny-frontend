import { motion } from 'motion/react';

export function CorruptedOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[9995]">
      {/* Corrupted gradient pulses */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(220, 38, 38, 0.03) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 30%, rgba(168, 85, 247, 0.03) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(239, 68, 68, 0.03) 0%, transparent 50%)',
            'radial-gradient(circle at 30% 20%, rgba(220, 38, 38, 0.03) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Infrared scan effect */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            'linear-gradient(180deg, rgba(220, 38, 38, 0) 0%, rgba(220, 38, 38, 0.1) 50%, rgba(220, 38, 38, 0) 100%)',
            'linear-gradient(180deg, rgba(220, 38, 38, 0) 0%, rgba(220, 38, 38, 0.1) 50%, rgba(220, 38, 38, 0) 100%)',
          ],
          backgroundPosition: ['0% 0%', '0% 100%'],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          backgroundSize: '100% 50%',
        }}
      />

      {/* Neon glow vignette */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(220, 38, 38, 0.3) 100%)',
          boxShadow: 'inset 0 0 200px rgba(220, 38, 38, 0.2)',
        }}
      />
    </div>
  );
}
