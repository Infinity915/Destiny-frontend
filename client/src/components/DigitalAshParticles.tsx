import { motion } from 'motion/react';
import { useMemo } from 'react';

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export function DigitalAshParticles() {
  const particles = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.2,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[9997]">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute bg-red-500/20 rounded-full blur-[1px]"
          style={{
            left: `${particle.x}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
          initial={{ y: -20, opacity: 0 }}
          animate={{
            y: ['0vh', '110vh'],
            opacity: [0, particle.opacity, particle.opacity, 0],
            x: [0, Math.random() * 30 - 15, Math.random() * 30 - 15],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
