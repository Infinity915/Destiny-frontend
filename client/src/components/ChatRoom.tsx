// Helper to format time in mm:ss
function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}
// client/src/components/ChatRoom.tsx

import * as React from 'react';
import type { FC, ChangeEvent, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState, useRef } from 'react';
import { useSocket } from '../hooks/useSocket';
import { GlitchButton } from './GlitchButton';
import { Input } from './ui/input';
import { Send, Clock, Users, AlertCircle, Skull, LogOut, Zap, MapPin } from 'lucide-react';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';

// Keep your existing TypeScript interfaces
interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: Date;
  isCurrentUser: boolean;
  wasBlocked?: boolean;
  isSystemMessage?: boolean;
  isPrompt?: boolean;
}

interface ChatRoomProps {
  username: string;
  mode: 'solo' | 'group';
  roomId: string;
  onTimeUp: () => void;
  onExitChat?: () => void;
}

export function ChatRoom({ username, mode, roomId, onTimeUp, onExitChat }: ChatRoomProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(600);
  const [participants, setParticipants] = useState<string[]>([username]);
  const [locationWarning, setLocationWarning] = useState<string | null>(null);
  
  // State for the location display feature
  const [currentUserLocation, setCurrentUserLocation] = useState<string | null>('...');

  const { socket } = useSocket();
  const messagesEndRef = useRef<HTMLDivElement>(null);
    // Join the room when ChatRoom mounts and roomId is available
  useEffect(() => {
    if (socket && roomId && username) {
      socket.emit('join-room', roomId, username);
    }
  }, [socket, roomId, username]);

  // Timer countdown effect
  useEffect(() => {
    if (timeRemaining <= 0) {
      onTimeUp();
      return;
    }
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeRemaining, onTimeUp]);

  // Participant join/leave socket logic
  useEffect(() => {
    if (!socket) return;
    const handleUserJoined = (data: { username: string }) => {
      setParticipants((prev) => prev.includes(data.username) ? prev : [...prev, data.username]);
    };
    const handleUserLeft = (data: { username: string }) => {
      setParticipants((prev) => prev.filter((p) => p !== data.username));
    };
    socket.on('user-joined', handleUserJoined);
    socket.on('user-left', handleUserLeft);
    return () => {
      socket.off('user-joined', handleUserJoined);
      socket.off('user-left', handleUserLeft);
    };
  }, [socket]);

  // Effect for fetching user's location
  useEffect(() => {
    const fetchLocation = () => {
      if (!navigator.geolocation) {
        setCurrentUserLocation('Geo Not Supported');
        return;
      }
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            if (!response.ok) throw new Error('Failed to fetch city');
            const data = await response.json();
            const city = data.address.city || data.address.town || data.address.village || 'Unknown Area';
            setCurrentUserLocation(city);
          } catch (error) {
            setCurrentUserLocation('Cannot Fetch City');
          }
        },
        () => {
          setCurrentUserLocation('Permission Denied');
        }
      );
    };
    fetchLocation();
  }, []);

  // Core socket event handlers for chat
  useEffect(() => {
    if (!socket) return;

    // Listen for incoming messages
    const handleReceiveMessage = (serverMessage: any) => {
      console.log('[SOCKET] receive-message received:', serverMessage);
      setMessages(prev => [
        ...prev,
        {
          id: serverMessage.id || crypto.randomUUID(),
          sender: serverMessage.sender,
          content: serverMessage.content,
          timestamp: new Date(serverMessage.timestamp),
          isCurrentUser: serverMessage.sender === username,
          wasBlocked: serverMessage.wasBlocked,
          isSystemMessage: serverMessage.isSystemMessage,
          isPrompt: serverMessage.isPrompt,
        },
      ]);
    };

    // Handle message warnings
    const handleMessageWarning = (data: { message: string }) => {
      setLocationWarning(data.message);
      setTimeout(() => setLocationWarning(null), 5000); // Clear warning after 5 seconds
    };

    socket.on('receive-message', handleReceiveMessage);
    socket.on('message-warning', handleMessageWarning);

    return () => {
      socket.off('receive-message', handleReceiveMessage);
      socket.off('message-warning', handleMessageWarning);
    };
  }, [socket, username]);

  // Send message handler
  const handleSendMessage = () => {
    if (!inputValue.trim() || !socket) return;
    const message = {
      id: crypto.randomUUID(),
      sender: username,
      content: inputValue,
      timestamp: Date.now(),
    };
    socket.emit('send-message', roomId, message);
    setInputValue('');
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header */}
      <div className="border-b border-red-900/50 p-4 bg-black/95 backdrop-blur sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Users className="w-5 h-5 text-red-500" />
            <div className="flex gap-2 flex-wrap">
              {participants.map((p) => (
                <Badge key={p} variant="outline" className={p === username ? "border-red-900 text-red-500" : "border-gray-700 text-gray-400"}>
                  {p}
                </Badge>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-cyan-400 opacity-60">
              <MapPin className="w-4 h-4" />
              <span>{currentUserLocation}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-gray-500" />
              <div className="text-2xl tabular-nums text-white">{formatTime(timeRemaining)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.isCurrentUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-md ${msg.isCurrentUser ? 'text-right' : 'text-left'}`}>
                  <p className={`text-xs mb-1 ${msg.isSystemMessage ? 'text-red-500' : 'text-gray-400'}`}>
                    {msg.isSystemMessage ? 'SYSTEM' : msg.sender}
                  </p>
                  <div className={`inline-block px-4 py-2 rounded-lg ${
                    msg.isSystemMessage ? 'bg-red-950/50' :
                    msg.isCurrentUser ? 'bg-red-900/50' : 'bg-gray-900'
                  }`}>
                    {msg.content}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">{msg.timestamp.toLocaleTimeString()}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Location Warning Overlay */}
      <AnimatePresence>
        {locationWarning && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed top-20 right-4 p-4 bg-red-950/90 border border-red-900 rounded-md shadow-xl max-w-sm z-50"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
              <div>
                <p className="text-red-200 font-medium">Location Sharing Detected</p>
                <p className="text-red-300 text-sm">{locationWarning}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Footer */}
      <div className="border-t border-red-900/50 p-4 bg-black/95 backdrop-blur sticky bottom-0">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex gap-2 justify-center">
            <GlitchButton onClick={onTimeUp} variant="outline" size="sm" className="border-purple-900 text-purple-400">
              <Zap className="w-4 h-4 mr-2" /> PROCEED TO DESTINY NOW
            </GlitchButton>
            <GlitchButton onClick={onExitChat} variant="outline" size="sm" className="border-gray-700 text-gray-400">
              <LogOut className="w-4 h-4 mr-2" /> EXIT CHAT
            </GlitchButton>
          </div>
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
              className="flex-1 bg-gray-900 border-gray-800 text-white"
            />
            <GlitchButton onClick={handleSendMessage} className="bg-red-600">
              <Send className="w-5 h-5" />
            </GlitchButton>
          </div>
          <p className="text-xs text-center text-gray-600">Content filter active • Privacy protection enabled</p>
        </div>
      </div>
    </div>
  );
}