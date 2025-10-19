import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { ApocalypticBackground } from './ApocalypticBackground';

interface MatchmakingProps {
  mode: 'solo' | 'group';
  onMatchFound: (matchData: { roomId: string; participants: string[] }) => void;
}

const waitingMessages = [
  'Fate is searching for your counterpart…',
  'Scanning the void for lost souls…',
  'Destiny is aligning the stars…',
  'Finding strangers in the darkness…',
  'The algorithm of fate is computing…',
  'Matching frequencies across the void…',
  'Your destiny is being written…',
  'Tearing through the digital fabric…',
  'The void is listening…',
];

export function Matchmaking({ mode, onMatchFound }: MatchmakingProps) {
  const [message, setMessage] = useState(waitingMessages[0]);
  const [dots, setDots] = useState('');

  useEffect(() => {
    // Rotate messages
    const messageInterval = setInterval(() => {
      setMessage(waitingMessages[Math.floor(Math.random() * waitingMessages.length)]);
    }, 3000);

    // Animate dots
    const dotsInterval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);

    // In deployment, match-found event from backend will trigger onMatchFound with real usernames
    // Remove local mock logic for participants

    return () => {
      clearInterval(messageInterval);
      clearInterval(dotsInterval);
    };
  }, [onMatchFound]);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative">
      <ApocalypticBackground />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-xl w-full text-center space-y-12 relative z-10"
      >
        {/* Animated loader */}
        <div className="flex justify-center">
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
              scale: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
            }}
            style={{
              filter: 'drop-shadow(0 0 20px rgba(220, 38, 38, 0.6))',
            }}
          >
            <Loader2 className="w-24 h-24 text-red-500" />
          </motion.div>
        </div>

        {/* Status message */}
        <div className="space-y-4">
          <motion.h2
            key={message}
            initial={{ opacity: 0, y: 10, x: -2 }}
            animate={{ opacity: 1, y: 0, x: [0, 1, -1, 0] }}
            transition={{ x: { duration: 0.2, repeat: Infinity, repeatDelay: 3 } }}
            className="text-2xl text-gray-300 flicker-text jitter-text"
          >
            {message}{dots}
          </motion.h2>

          <motion.p 
            className="text-gray-600"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {mode === 'solo' ? 'Finding 1 other soul...' : 'Finding 3-5 other souls...'}
          </motion.p>
        </div>

        {/* Pulsing background effect */}
        <div className="fixed inset-0 pointer-events-none">
          <motion.div
            className="absolute inset-0 bg-red-900/5"
            animate={{
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </div>

        {/* Stats */}
        <div className="pt-8 space-y-2 text-sm text-gray-500">
          <p>Queue position: {Math.floor(Math.random() * 50) + 1}</p>
          <p>Active sessions: {Math.floor(Math.random() * 200) + 100}</p>
          <p>Time remaining until shutdown: {Math.floor(Math.random() * 12) + 12}h</p>
        </div>
      </motion.div>
    </div>
  );
}
