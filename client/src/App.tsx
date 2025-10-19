import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSocket } from './hooks/useSocket';
import { LandingPage } from './components/LandingPage';
import { UsernameGenerator } from './components/UsernameGenerator';
import { ModeSelection } from './components/ModeSelection';
import { Matchmaking } from './components/Matchmaking';
import { ChatRoom } from './components/ChatRoom';
import { FateDecision } from './components/FateDecision';
import { DigitalAshParticles } from './components/DigitalAshParticles';
import { ScreenTear } from './components/ScreenTear';
import { CorruptedOverlay } from './components/CorruptedOverlay';

type AppState = 
  | 'landing'
  | 'username'
  | 'mode'
  | 'matchmaking'
  | 'chat'
  | 'fate';

import { Location } from './types/location';
import { API_URL } from './config/api';

export default function App() {
  const [state, setState] = useState<AppState>('landing');
  const [username, setUsername] = useState('');
  const [mode, setMode] = useState<'solo' | 'group'>('solo');
  const [participants, setParticipants] = useState<string[]>([]);
  const [exitMessage, setExitMessage] = useState<string>('');
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [roomId, setRoomId] = useState<string>('');

  const handleProceed = () => {
    setState('username');
    setExitMessage(''); // Clear any previous messages
  };

  const handleUsernameConfirm = (generatedUsername: string, location: Location) => {
    setUsername(generatedUsername);
    setUserLocation(location);
    setState('mode');
  };

  const { socket } = useSocket();

  const handleModeSelect = async (selectedMode: 'solo' | 'group') => {
    if (!userLocation || !socket) return;
    
    setMode(selectedMode);
    setState('matchmaking');
    
    try {
      const payload = {
        username,
        mode: selectedMode,
        location: userLocation,
        socketId: socket.id
      };
      console.log('Matchmaking join payload:', payload);
      const response = await fetch(`${API_URL}/api/matchmaking/join`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to join matchmaking queue');
      }
    } catch (error) {
      console.error('Error joining queue:', error);
      setState('username');
      setExitMessage('Failed to establish connection. Try again.');
    }
  };

  const handleMatchFound = (matchData: { roomId: string; participants: string[] }) => {
    setRoomId(matchData.roomId);
    // In deployment, backend provides real usernames for solo mode
    setParticipants(matchData.participants);
    setState('chat');
  };  const handleTimeUp = () => {
    setState('fate');
  };

  const handleExitChat = () => {
    // Return to username generator with dramatic message
    const messages = [
      '⚠ Identity compromised. Assume a new mask.',
      'Fate rejected your existence. Become someone else.',
      '💀 Connection severed. Your identity dissolves.',
      '🔥 Abandoned by destiny. Start anew.',
      '⚡ The void rejects you. Reinvent yourself.',
      '🕳 Connection to destiny severed. Reincarnate.',
      '⚠ Identity rejected by fate — assume a new form.',
      '💀 The universe has forgotten you. Re-emerge anew.',
    ];
    setExitMessage(messages[Math.floor(Math.random() * messages.length)]);
    setState('username');
  };

  const handleFateDisconnect = () => {
    // When user disconnects from Fate screen, return to username
    const messages = [
      '⚡ Destiny refused. Identity reset required.',
      '💀 You rejected fate. Begin again.',
      '🌑 The meeting place fades. Assume a new identity.',
      '⚠ Session terminated. Reincarnate.',
    ];
    setExitMessage(messages[Math.floor(Math.random() * messages.length)]);
    setState('username');
  };

  // Store mode for match found handler
  const selectedMode = mode;

  return (
    <div className="size-full relative">
      {/* Global atmospheric effects */}
      <DigitalAshParticles />
      <ScreenTear />
      <CorruptedOverlay />

      {/* Unstable transitions between states */}
      <AnimatePresence mode="wait">
        <motion.div
          key={state}
          initial={{ 
            opacity: 0,
            scale: 0.95,
            filter: 'blur(4px)',
          }}
          animate={{ 
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
          }}
          exit={{ 
            opacity: 0,
            scale: 1.05,
            filter: 'blur(4px)',
            transition: { duration: 0.3 }
          }}
          transition={{ 
            duration: 0.5,
            ease: [0.43, 0.13, 0.23, 0.96]
          }}
          className="size-full"
        >
          {state === 'landing' && <LandingPage onProceed={handleProceed} />}
          {state === 'username' && (
            <UsernameGenerator 
              onConfirm={handleUsernameConfirm}
              exitMessage={exitMessage}
            />
          )}
          {state === 'mode' && <ModeSelection username={username} onSelectMode={handleModeSelect} />}
          {state === 'matchmaking' && (
            <Matchmaking 
              mode={mode} 
              onMatchFound={handleMatchFound}
            />
          )}
          {state === 'chat' && (
            <ChatRoom 
              username={username} 
              mode={mode} 
              roomId={roomId}
              onTimeUp={handleTimeUp}
              onExitChat={handleExitChat}
            />
          )}
          {state === 'fate' && (
            <FateDecision 
              username={username} 
              mode={mode} 
              participants={participants}
              onDisconnect={handleFateDisconnect}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
