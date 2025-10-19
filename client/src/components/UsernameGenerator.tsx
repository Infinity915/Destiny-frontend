import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { GlitchText } from './GlitchText';
import { GlitchButton } from './GlitchButton';
import { ApocalypticBackground } from './ApocalypticBackground';
import { Sparkles, AlertTriangle } from 'lucide-react';
import { generateUsername } from '../lib/usernameGenerator';
import { Alert, AlertDescription } from './ui/alert';

import { Location, LocationStatus } from '../types/location';

interface UsernameGeneratorProps {
  onConfirm: (username: string, location: Location) => void;
  exitMessage?: string;
}

export function UsernameGenerator({ onConfirm, exitMessage }: UsernameGeneratorProps) {
  const [username, setUsername] = useState(generateUsername());
  const [isGenerating, setIsGenerating] = useState(false);
  const [locationStatus, setLocationStatus] = useState<LocationStatus>({
    status: 'acquiring'
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationStatus({
        status: 'error',
        error: 'Geolocation is not supported by your browser.'
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocationStatus({
          status: 'acquired',
          location: { latitude, longitude }
        });
      },
      (error) => {
        setLocationStatus({
          status: 'denied',
          error: error.message
        });
      }
    );
  }, []);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setUsername(generateUsername());
      setIsGenerating(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative">
      <ApocalypticBackground />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full space-y-8 text-center relative z-10"
      >
        {/* Exit message if user was kicked/abandoned */}
        <AnimatePresence>
          {exitMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Alert className="bg-red-950/50 border-red-900">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <AlertDescription className="ml-2">
                  <motion.p
                    className="text-red-300 flicker-text"
                    animate={{ x: [-1, 1, -1, 0] }}
                    transition={{ duration: 0.3 }}
                  >
                    {exitMessage}
                  </motion.p>
                </AlertDescription>
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-4">
          <motion.h2 
            className="text-gray-400 text-xl"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            YOUR ANONYMOUS IDENTITY
          </motion.h2>
          
          <motion.div
            className="relative"
            animate={isGenerating ? { 
              opacity: [1, 0.3, 1],
              scale: [1, 0.95, 1],
              x: [-2, 2, -2, 0],
            } : {}}
            transition={{ duration: 0.3 }}
          >
            <GlitchText className="text-6xl text-red-500 neon-glow-red" glitchIntensity="medium">
              {username}
            </GlitchText>
          </motion.div>

          <motion.p 
            className="text-gray-500 text-sm digital-decay"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            This identity will dissolve when the session ends.
          </motion.p>
        </div>

        <div className="space-y-4 pt-8">
          <GlitchButton
            onClick={handleGenerate}
            variant="outline"
            className="w-full border-red-900 text-red-500 hover:bg-red-950 py-6"
            disabled={isGenerating}
          >
            <Sparkles className="w-5 h-5 mr-2" />
            REGENERATE IDENTITY
          </GlitchButton>

          <GlitchButton
            onClick={() => locationStatus.status === 'acquired' && locationStatus.location 
              ? onConfirm(username, locationStatus.location)
              : undefined}
            disabled={locationStatus.status !== 'acquired'}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-xl tracking-wider"
          >
            CONFIRM & CONTINUE
          </GlitchButton>
        </div>

        {/* Location Status */}
        <motion.div
          className="text-sm"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {locationStatus.status === 'acquiring' && (
            <span className="text-yellow-500">Establishing spatial coordinates...</span>
          )}
          {locationStatus.status === 'acquired' && (
            <span className="text-green-500">Spatial coordinates locked</span>
          )}
          {(locationStatus.status === 'denied' || locationStatus.status === 'error') && (
            <Alert className="bg-red-950/50 border-red-900">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <AlertDescription className="ml-2 text-red-300">
                {locationStatus.error || 'Failed to acquire location'}
              </AlertDescription>
            </Alert>
          )}
        </motion.div>

        <motion.p 
          className="text-gray-600 text-xs pt-4 flicker-text"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Once confirmed, this identity cannot be changed. The mask becomes permanent.
        </motion.p>
      </motion.div>
    </div>
  );
}
