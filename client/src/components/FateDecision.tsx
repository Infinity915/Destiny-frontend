import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { GlitchButton } from './GlitchButton';
import { ApocalypticBackground } from './ApocalypticBackground';
import { Card } from './ui/card';
import { MapPin, Eye, EyeOff, Users, AlertCircle } from 'lucide-react';
import { GlitchText } from './GlitchText';
import { getRandomLocation, type MeetupLocation } from '../lib/locations';

interface FateDecisionProps {
  username: string;
  mode: 'solo' | 'group';
  participants: string[];
  onDisconnect: () => void;
}

export function FateDecision({ username, mode, participants, onDisconnect }: FateDecisionProps) {
  const [hasAccepted, setHasAccepted] = useState(false);
  const [allAccepted, setAllAccepted] = useState(false);
  const [locationRevealed, setLocationRevealed] = useState(false);
  const [myLocation, setMyLocation] = useState<any>(null);
  const [othersAccepted, setOthersAccepted] = useState<string[]>([]);
  const [fateLocations, setFateLocations] = useState<Record<string, any> | null>(null);

  // Simulate others accepting
  useEffect(() => {
    if (!hasAccepted) return;

    const interval = setInterval(() => {
      if (othersAccepted.length < participants.length) {
        const remaining = participants.filter(p => !othersAccepted.includes(p));
        if (remaining.length > 0 && Math.random() > 0.3) {
          const nextAccepter = remaining[Math.floor(Math.random() * remaining.length)];
          setOthersAccepted(prev => [...prev, nextAccepter]);
        }
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [hasAccepted, othersAccepted, participants]);

  // Check if all accepted
  useEffect(() => {
    if (hasAccepted && othersAccepted.length === participants.length) {
      // Call backend to get fate locations
      const fetchFate = async () => {
        try {
          // Use real user locations from window.sessionStorage (set at username selection)
          const userLocations = JSON.parse(window.sessionStorage.getItem('userLocations') || '{}');
          const payload = {
            participants: participants.map(p => ({ username: p, location: userLocations[p] })),
            mode,
          };
          const res = await fetch('/api/fate/decide', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = await res.json();
          setFateLocations(data.assignments);
          setMyLocation(data.assignments[username]);
        } catch (err) {
          setMyLocation(null);
        }
        setAllAccepted(true);
      };
      fetchFate();
    }
  }, [hasAccepted, othersAccepted, participants, mode, username]);

  const handleAccept = () => {
    setHasAccepted(true);
  };

  const handleReveal = () => {
    setLocationRevealed(true);
  };

  if (!hasAccepted) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative">
        <ApocalypticBackground />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full space-y-8 relative z-10"
        >
          <div className="text-center space-y-4">
            <GlitchText className="text-6xl text-red-500 neon-glow-red" glitchIntensity="high">
              TIME IS UP
            </GlitchText>
            <motion.p 
              className="text-gray-400 text-xl digital-decay"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              The chat has been locked. Fate awaits your decision.
            </motion.p>
          </div>

          <Card className="bg-black border-red-900/50 p-8 space-y-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
              <div className="space-y-4">
                <h3 className="text-red-500">THE FINAL CHOICE</h3>
                <div className="text-gray-300 space-y-3">
                  <p>
                    You and {participants.length > 1 ? 'your companions' : 'your counterpart'} must now decide:
                  </p>
                  <p>
                    <span className="text-white">PROCEED TO DESTINY:</span> Receive a meeting location. 
                    There is a 50% chance you will receive the same location as {participants.length > 1 ? 'some or all of the others' : 'your match'}.
                  </p>
                  <p>
                    <span className="text-white">DISCONNECT:</span> Leave now and never know what could have been.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-red-900/30 text-sm text-gray-500">
              <p>
                Only if <span className="text-white">all participants</span> choose to proceed will locations be revealed.
              </p>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <GlitchButton
              variant="outline"
              className="py-6 border-gray-700 text-gray-400 hover:bg-gray-900"
              onClick={onDisconnect}
            >
              DISCONNECT
            </GlitchButton>
            <GlitchButton
              className="py-6 bg-red-600 hover:bg-red-700 text-white text-xl"
              onClick={handleAccept}
            >
              PROCEED TO DESTINY
            </GlitchButton>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!allAccepted) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative">
        <ApocalypticBackground />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-xl w-full space-y-8 text-center relative z-10"
        >
          <div className="space-y-4">
            <motion.h2 
              className="text-3xl text-red-500"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              WAITING FOR OTHERS...
            </motion.h2>
            <p className="text-gray-400 flicker-text">
              Fate is waiting for all souls to make their choice.
            </p>
          </div>

          <Card className="bg-black border-red-900/50 p-6 space-y-3">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="w-5 h-5 text-red-500" />
              <h3 className="text-red-500">Acceptance Status</h3>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white">{username}</span>
                <span className="text-green-500">✓ Accepted</span>
              </div>
              {participants.map(p => (
                <div key={p} className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">{p}</span>
                  <span className={othersAccepted.includes(p) ? 'text-green-500' : 'text-gray-600'}>
                    {othersAccepted.includes(p) ? '✓ Accepted' : 'Deciding...'}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-500 text-sm"
          >
            If anyone disconnects, the session will end.
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative">
      <ApocalypticBackground />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full space-y-8 relative z-10"
      >
        <div className="text-center space-y-4">
          <GlitchText className="text-5xl text-red-500" glitchIntensity="medium">
            FATE HAS DECIDED
          </GlitchText>
          <p className="text-gray-400">
            Your meeting place has been determined.
          </p>
        </div>

        <Card className="bg-black border-red-900/50 p-8 space-y-6">
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full bg-red-950/50 flex items-center justify-center">
                <MapPin className="w-10 h-10 text-red-500" />
              </div>
            </div>

            <div>
              <p className="text-gray-500 text-sm mb-2">YOUR LOCATION CODENAME</p>
              <h2 className="text-4xl text-red-500">{myLocation?.codename}</h2>
            </div>

            {!locationRevealed ? (
              <>
                <p className="text-gray-400 text-sm">
                  Click below to reveal the actual meeting place.
                </p>
                <GlitchButton
                  onClick={handleReveal}
                  className="w-full bg-red-600 hover:bg-red-700 py-6"
                >
                  <Eye className="w-5 h-5 mr-2" />
                  REVEAL LOCATION
                </GlitchButton>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="p-4 bg-red-950/30 border border-red-900 rounded">
                  <p className="text-sm text-gray-500 mb-1">ACTUAL LOCATION</p>
                  <p className="text-2xl text-white">{myLocation?.actualPlace}</p>
                  <p className="text-sm text-gray-500 mt-2">Type: {myLocation?.type}</p>
                </div>

                <div className="pt-4 border-t border-red-900/30">
                  <p className="text-gray-500 text-sm mb-4">
                    {mode === 'solo' 
                      ? 'There is a 50% chance your match received the same location.'
                      : 'Some participants may have received the same location, others different ones.'}
                  </p>
                  <p className="text-red-400 text-sm">
                    Will you go? The choice is yours.
                  </p>
                </div>

                <GlitchButton
                  variant="outline"
                  className="w-full border-gray-700 text-gray-400 hover:bg-gray-900 py-6"
                  onClick={onDisconnect}
                >
                  <EyeOff className="w-5 h-5 mr-2" />
                  END SESSION
                </GlitchButton>
              </motion.div>
            )}
          </div>
        </Card>

        {locationRevealed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-600 text-xs space-y-2"
          >
            <p>
              This location is a public place. Exercise caution and common sense.
            </p>
            <p>
              FATE CHAT is not responsible for any real-world meetings or outcomes.
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
