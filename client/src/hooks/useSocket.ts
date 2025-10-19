import { useEffect, useState } from 'react';
import { socketService } from '../services/socketService';
import { Socket } from 'socket.io-client';
import type { ServerToClientEvents, ClientToServerEvents } from '../types/socket';

export const useSocket = () => {
  const [socket, setSocket] = useState<Socket<ServerToClientEvents, ClientToServerEvents> | null>(null);

  useEffect(() => {
    // Connect to the socket server
    const newSocket = socketService.connect();
    setSocket(newSocket);

    // Cleanup on unmount
    return () => {
      socketService.disconnect();
    };
  }, []);

  return { socket };
};