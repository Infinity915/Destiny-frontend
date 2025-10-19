import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface GlitchTextProps {
  children: string;
  className?: string;
  glitchIntensity?: 'low' | 'medium' | 'high';
}

export function GlitchText({ children, className = '', glitchIntensity = 'medium' }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);
  
  useEffect(() => {
    const interval = glitchIntensity === 'high' ? 2000 : 
                     glitchIntensity === 'medium' ? 4000 : 6000;
    
    const glitchInterval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, interval);
    
    return () => clearInterval(glitchInterval);
  }, [glitchIntensity]);
  
  return (
    <motion.div
      className={`relative ${className}`}
      animate={isGlitching ? {
        x: [0, -2, 2, -1, 1, 0],
        opacity: [1, 0.8, 1, 0.9, 1],
      } : {}}
      transition={{ duration: 0.2 }}
    >
      {children}
      {isGlitching && (
        <>
          <span 
            className="absolute top-0 left-0 opacity-70 text-red-500"
            style={{ 
              clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
              transform: 'translateX(-2px)'
            }}
          >
            {children}
          </span>
          <span 
            className="absolute top-0 left-0 opacity-70 text-blue-500"
            style={{ 
              clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
              transform: 'translateX(2px)'
            }}
          >
            {children}
          </span>
        </>
      )}
    </motion.div>
  );
}
