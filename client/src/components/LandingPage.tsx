import { motion } from 'motion/react';
import { GlitchText } from './GlitchText';
import { GlitchButton } from './GlitchButton';
import { ApocalypticBackground } from './ApocalypticBackground';
import { Card } from './ui/card';
import { AlertCircle } from 'lucide-react';

interface LandingPageProps {
  onProceed: () => void;
}

export function LandingPage({ onProceed }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative overflow-hidden crt-screen">
      <ApocalypticBackground />
      
      {/* Additional smoke/deteriorating effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 via-black to-purple-900/30" />
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full space-y-8 relative z-10"
      >
        {/* Title */}
        <div className="text-center space-y-4">
          <GlitchText className="text-7xl tracking-wider text-red-500 neon-glow-red" glitchIntensity="high">
            LAST CONNECTION
          </GlitchText>
          <motion.p
            className="text-gray-400 text-xl digital-decay"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            The internet ends tomorrow.
          </motion.p>
          <motion.p
            className="text-red-500 text-sm flicker-text"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            This is your last chance to connect.
          </motion.p>
        </div>

        {/* Disclaimer Card */}
        <Card className="bg-black border-red-900/50 p-8 space-y-6 hover:shadow-[0_0_40px_rgba(220,38,38,0.2)] transition-all">
          <div className="flex items-start gap-3">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            >
              <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
            </motion.div>
            <div>
              <h3 className="text-red-500 mb-4 neon-glow-red">PROTOCOL & RULES</h3>
            </div>
          </div>

          <div className="space-y-4 text-gray-300">
            <div className="flex items-start gap-3">
              <span className="text-red-500 flex-shrink-0">→</span>
              <p>You will be <span className="text-white">anonymous</span>. No real names. No real locations.</p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-red-500 flex-shrink-0">→</span>
              <p>You have <span className="text-white">10 minutes</span> to speak to a stranger before fate decides.</p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-red-500 flex-shrink-0">→</span>
              <p>Any attempt to reveal your <span className="text-white">real-world location</span> will be blocked.</p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-red-500 flex-shrink-0">→</span>
              <p>After 10 minutes, the chat locks, and you must choose: <span className="text-white">Proceed to Fate or Disconnect</span>.</p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-red-500 flex-shrink-0">→</span>
              <p>This is a <span className="text-white">social experiment</span>. There are no guarantees.</p>
            </div>
          </div>

          <div className="pt-4 border-t border-red-900/30">
            <p className="text-gray-500 text-sm">
              By proceeding, you acknowledge this is your final chance to connect before digital silence.
            </p>
          </div>
        </Card>

        {/* CTA Button */}
        <GlitchButton
          onClick={onProceed}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-xl tracking-wider border border-red-500"
        >
          PROCEED INTO THE VOID
        </GlitchButton>

        <motion.p 
          className="text-center text-gray-600 text-sm flicker-text jitter-text"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Connection unstable. Reality fragmenting. Proceed with caution.
        </motion.p>
      </motion.div>
    </div>
  );
}
