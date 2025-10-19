import { motion } from 'motion/react';
import { GlitchButton } from './GlitchButton';
import { ApocalypticBackground } from './ApocalypticBackground';
import { Card } from './ui/card';
import { Users, User } from 'lucide-react';

interface ModeSelectionProps {
  username: string;
  onSelectMode: (mode: 'solo' | 'group') => void;
}

export function ModeSelection({ username, onSelectMode }: ModeSelectionProps) {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative">
      <ApocalypticBackground />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full space-y-8 relative z-10"
      >
        <div className="text-center space-y-2">
          <motion.p 
            className="text-gray-500"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Logged in as
          </motion.p>
          <motion.h2 
            className="text-3xl text-red-500"
            animate={{ x: [-1, 1, -1, 0] }}
            transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 5 }}
          >
            {username}
          </motion.h2>
        </div>

        <div className="text-center space-y-4">
          <motion.h3 
            className="text-4xl"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            CHOOSE YOUR FATE
          </motion.h3>
          <p className="text-gray-400 flicker-text">
            How will you spend your final moments before the void?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Solo Mode */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="distort-hover"
          >
            <Card 
              className="bg-black border-red-900/50 p-8 space-y-6 cursor-pointer hover:border-red-500 transition-all h-full hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] border-corrupted"
              onClick={() => onSelectMode('solo')}
            >
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-red-950/50 flex items-center justify-center">
                  <User className="w-10 h-10 text-red-500" />
                </div>
              </div>

              <div className="text-center space-y-3">
                <h3 className="text-2xl text-red-500 neon-glow-red">SOLO FATE</h3>
                <p className="text-gray-400 digital-decay">
                  One stranger. One conversation. One destiny.
                </p>
              </div>

              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Intimate 1-on-1 connection</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Deeper conversations possible</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>50% chance of same meeting place</span>
                </div>
              </div>

              <GlitchButton className="w-full bg-red-600 hover:bg-red-700 mt-4">
                SELECT SOLO
              </GlitchButton>
            </Card>
          </motion.div>

          {/* Group Mode */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="distort-hover"
          >
            <Card 
              className="bg-black border-purple-900/50 p-8 space-y-6 cursor-pointer hover:border-purple-500 transition-all h-full hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
              onClick={() => onSelectMode('group')}
            >
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-purple-950/50 flex items-center justify-center">
                  <Users className="w-10 h-10 text-purple-500" />
                </div>
              </div>

              <div className="text-center space-y-3">
                <h3 className="text-2xl text-purple-500" style={{ textShadow: '0 0 10px rgba(168, 85, 247, 0.5)' }}>MUTUAL CHAOS</h3>
                <p className="text-gray-400 digital-decay">
                  4-6 strangers. Collective fate. Unpredictable outcomes.
                </p>
              </div>

              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Chaotic group dynamics</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Multiple perspectives & energies</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-500">•</span>
                  <span>Random split - some together, some apart</span>
                </div>
              </div>

              <GlitchButton className="w-full bg-purple-600 hover:bg-purple-700 mt-4">
                SELECT CHAOS
              </GlitchButton>
            </Card>
          </motion.div>
        </div>

        <p className="text-center text-gray-600 text-sm">
          This choice is permanent. Choose wisely.
        </p>
      </motion.div>
    </div>
  );
}
