import { io, Socket } from 'socket.io-client';

import { Location } from '../types/location';

interface ServerToClientEvents {
  'user-joined': (data: { username: string; message: string; timestamp: number }) => void;
  'user-left': (data: { username: string; message: string; timestamp: number }) => void;
  'receive-message': (message: { sender: string; content: string; timestamp: number }) => void;
  'room-expired': (data: { message: string }) => void;
  'match-found': (data: { roomId: string; participants: string[]; location: Location }) => void;
  'error': (message: string) => void;
  'location-mismatch': (message: string) => void;
}

interface ClientToServerEvents {
  'join-room': (roomId: string, username: string, location: Location) => void;
  'leave-room': (roomId: string, username: string) => void;
  'send-message': (roomId: string, message: { sender: string; content: string; timestamp: number }) => void;
  'update-location': (location: Location) => void;
}

class SocketService {
  private socket: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;

  connect() {
    if (!this.socket) {
      this.socket = io('http://localhost:3002', {
        autoConnect: true,
        // Allow all transports (WebSocket and polling)
        transports: ['websocket', 'polling']
      });

      this.socket.on('connect', () => {
        console.log('Connected to server');
      });

      this.socket.on('connect_error', (error) => {
        console.error('Connection error:', error);
      });
    }
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  getSocket() {
    if (!this.socket) {
      return this.connect();
    }
    return this.socket;
  }
}

export const socketService = new SocketService();