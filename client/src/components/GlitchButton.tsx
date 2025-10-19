import { motion } from 'motion/react';
import { useState } from 'react';
import { Button, buttonVariants } from './ui/button';
import type { VariantProps } from 'class-variance-authority';

interface GlitchButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  glitchOnHover?: boolean;
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
  variant?: string;
  size?: string;
}

export function GlitchButton({ 
  children, 
  glitchOnHover = true, 
  className = '',
  ...props 
}: GlitchButtonProps) {
  const [isGlitching, setIsGlitching] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const triggerGlitch = () => {
    if (glitchOnHover) {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 300);
    }
  };

  return (
    <motion.div
      className="relative"
      onMouseEnter={triggerGlitch}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
    >
      <Button
        className={`relative overflow-hidden ${className}`}
        {...props}
      >
        {/* Main content */}
        <span className="relative z-10">{children}</span>
        
        {/* Glitch clones */}
        {isGlitching && (
          <>
            <motion.span
              className="absolute inset-0 flex items-center justify-center text-red-500"
              initial={{ x: 0, opacity: 0 }}
              animate={{ x: [-3, 3, -2, 1, 0], opacity: [0, 0.8, 0.6, 0.4, 0] }}
              transition={{ duration: 0.3, times: [0, 0.2, 0.5, 0.8, 1] }}
            >
              {children}
            </motion.span>
            <motion.span
              className="absolute inset-0 flex items-center justify-center text-cyan-500"
              initial={{ x: 0, opacity: 0 }}
              animate={{ x: [3, -3, 2, -1, 0], opacity: [0, 0.8, 0.6, 0.4, 0] }}
              transition={{ duration: 0.3, times: [0, 0.2, 0.5, 0.8, 1] }}
            >
              {children}
            </motion.span>
            <motion.span
              className="absolute inset-0 flex items-center justify-center text-purple-500"
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: [-2, 2, -1, 0], opacity: [0, 0.5, 0.3, 0] }}
              transition={{ duration: 0.3, times: [0, 0.3, 0.7, 1] }}
            >
              {children}
            </motion.span>
          </>
        )}
        
        {/* Screen tear on press */}
        {isPressed && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-transparent to-cyan-500/20"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 0.3 }}
          />
        )}
        
        {/* Scan line effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent"
          animate={{
            y: ['-100%', '100%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* Neon glow on hover */}
        <motion.div
          className="absolute inset-0 opacity-0"
          whileHover={{ opacity: 0.3 }}
          style={{
            boxShadow: '0 0 20px rgba(220, 38, 38, 0.5), inset 0 0 20px rgba(220, 38, 38, 0.3)',
          }}
        />
      </Button>
    </motion.div>
  );
}
