// Socket.IO Events from Server to Client
export interface ServerToClientEvents {
  'user-joined': (data: { username: string; message: string; timestamp: number }) => void;
  'user-left': (data: { username: string; message: string; timestamp: number }) => void;
  'receive-message': (message: { 
    id: string;
    sender: string; 
    content: string; 
    timestamp: number;
    wasBlocked?: boolean;
  }) => void;
  'room-expired': (data: { message: string }) => void;
  'match-found': (data: { roomId: string; participants: string[] }) => void;
  'error': (message: string) => void;
  'prompt': (data: { content: string; timeLimit: number }) => void;
  'user-typing': (data: { username: string }) => void;
  'user-stopped-typing': (data: { username: string }) => void;
  'message-delivered': (data: { id: string }) => void;
  'message-warning': (data: { message: string; type: string }) => void;
}

// Socket.IO Events from Client to Server
export interface ClientToServerEvents {
  'join-room': (roomId: string, username: string) => void;
  'leave-room': (roomId: string, username: string) => void;
  'send-message': (roomId: string, message: { 
    sender: string; 
    content: string; 
    timestamp: number;
    isPromptResponse?: boolean;
  }) => void;
  'typing-start': (roomId: string, username: string) => void;
  'typing-stop': (roomId: string, username: string) => void;
}