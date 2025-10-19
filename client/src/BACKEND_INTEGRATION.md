# FATE CHAT - Backend Integration Guide

This frontend application is currently running with **mock data** to demonstrate the full user experience. To make it production-ready, you'll need to connect it to a real backend.

## 🚀 Current Status

**Frontend Features (Complete):**
- ✅ Landing page with disclaimer
- ✅ Anonymous username generation
- ✅ Mode selection (Solo/Group)
- ✅ Matchmaking simulation
- ✅ Real-time chat UI with 10-minute timer
- ✅ AI content filter (mock)
- ✅ Fate decision & location reveal

**Backend Features (Needed):**
- ⏳ Socket.io for real-time chat
- ⏳ Redis for matchmaking queues
- ⏳ OpenAI API for content moderation
- ⏳ Google Places API for location generation
- ⏳ User session management

---

## 🛠 Recommended Tech Stack

### Backend
```
Node.js + Express
Socket.io (real-time communication)
Redis (matchmaking queue & session management)
OpenAI API (content filtering)
Google Places API or OpenStreetMap (location generation)
```

### Deployment
```
Frontend: Vercel
Backend: Railway, Render, or Fly.io
Redis: Upstash or Redis Cloud
```

---

## 📋 Implementation Checklist

### 1. Real-time Chat (Socket.io)

**Server Setup:**
```javascript
const io = require('socket.io')(server, {
  cors: { origin: process.env.FRONTEND_URL }
});

io.on('connection', (socket) => {
  socket.on('join-room', (roomId, username) => {
    socket.join(roomId);
    io.to(roomId).emit('user-joined', username);
  });

  socket.on('send-message', async (roomId, message) => {
    // Filter with OpenAI
    const filtered = await filterMessage(message);
    io.to(roomId).emit('receive-message', filtered);
  });
});
```

**Client Integration:**
Replace mock chat in `/components/ChatRoom.tsx` with:
```typescript
import { io } from 'socket.io-client';

const socket = io(process.env.NEXT_PUBLIC_BACKEND_URL);

socket.emit('send-message', roomId, message);
socket.on('receive-message', (msg) => {
  setMessages(prev => [...prev, msg]);
});
```

---

### 2. Matchmaking Queue (Redis)

**Queue Logic:**
```javascript
const redis = require('redis');
const client = redis.createClient({ url: process.env.REDIS_URL });

async function addToQueue(mode, username) {
  const queueKey = `queue:${mode}`;
  await client.rPush(queueKey, JSON.stringify({ username, timestamp: Date.now() }));
  
  // Check if we have enough for a match
  const queueLength = await client.lLen(queueKey);
  if ((mode === 'solo' && queueLength >= 2) || 
      (mode === 'group' && queueLength >= 4)) {
    return await createMatch(mode);
  }
  return null;
}

async function createMatch(mode) {
  const queueKey = `queue:${mode}`;
  const count = mode === 'solo' ? 2 : Math.min(6, await client.lLen(queueKey));
  
  const participants = [];
  for (let i = 0; i < count; i++) {
    const user = await client.lPop(queueKey);
    participants.push(JSON.parse(user));
  }
  
  const roomId = generateRoomId();
  await client.set(`room:${roomId}`, JSON.stringify({ participants, createdAt: Date.now() }));
  return { roomId, participants };
}
```

---

### 3. AI Content Filter (OpenAI)

**Moderation Endpoint:**
```javascript
const { Configuration, OpenAIApi } = require('openai');

const openai = new OpenAIApi(
  new Configuration({ apiKey: process.env.OPENAI_API_KEY })
);

async function filterMessage(message) {
  const prompt = `
You are a content filter for an anonymous chat app. Your job is to detect and block:
1. Location information (cities, addresses, landmarks, ZIP codes)
2. Identity information (real names, phone numbers, emails, social media handles)

Analyze this message: "${message}"

If it contains ANY of the above, respond with: BLOCKED
Otherwise, respond with: ALLOWED
`;

  const response = await openai.createChatCompletion({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0,
  });

  const result = response.data.choices[0].message.content.trim();
  
  if (result === 'BLOCKED') {
    return { filtered: '[DESTINY PROTECTED THIS MESSAGE]', wasBlocked: true };
  }
  
  return { filtered: message, wasBlocked: false };
}
```

---

### 4. Location Generation (Google Places API)

**Get Random Nearby Location:**
```javascript
const axios = require('axios');

async function getRandomMeetupLocation(lat, lng) {
  const types = ['park', 'cafe', 'library', 'plaza'];
  const randomType = types[Math.floor(Math.random() * types.length)];
  
  const response = await axios.get(
    `https://maps.googleapis.com/maps/api/place/nearbysearch/json`,
    {
      params: {
        location: `${lat},${lng}`,
        radius: 5000, // 5km radius
        type: randomType,
        key: process.env.GOOGLE_PLACES_API_KEY
      }
    }
  );
  
  const places = response.data.results;
  if (places.length === 0) return null;
  
  const randomPlace = places[Math.floor(Math.random() * places.length)];
  
  return {
    codename: generateCodename(),
    actualPlace: randomPlace.name,
    address: randomPlace.vicinity,
    type: randomType
  };
}

function generateCodename() {
  const prefixes = ['Checkpoint', 'Nexus Point', 'Terminal', 'Sanctuary', 'Crossroads'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const number = Math.floor(Math.random() * 99) + 1;
  return `${prefix} #${number}`;
}
```

---

### 5. Session Timer Management

**Auto-close rooms after 10 minutes:**
```javascript
async function createRoom(participants) {
  const roomId = generateRoomId();
  const expiresAt = Date.now() + (10 * 60 * 1000); // 10 minutes
  
  await client.set(`room:${roomId}`, JSON.stringify({ 
    participants, 
    createdAt: Date.now(),
    expiresAt 
  }));
  
  // Set TTL
  await client.expire(`room:${roomId}`, 600); // 10 minutes in seconds
  
  // Schedule fate decision
  setTimeout(() => {
    io.to(roomId).emit('time-up');
  }, 10 * 60 * 1000);
  
  return roomId;
}
```

---

## 🔐 Environment Variables

Create a `.env` file:

```env
# Backend
PORT=3001
FRONTEND_URL=http://localhost:3000

# Redis
REDIS_URL=redis://localhost:6379

# OpenAI
OPENAI_API_KEY=sk-...

# Google Places
GOOGLE_PLACES_API_KEY=AIza...

# Session
SESSION_SECRET=your-secret-key-here
```

---

## 🚢 Deployment Steps

### 1. Deploy Backend
```bash
# Example with Railway
railway login
railway init
railway add # Add Redis
railway up
```

### 2. Deploy Frontend (Vercel)
```bash
vercel --prod
```

### 3. Configure Environment Variables
Add all env vars to Railway and Vercel dashboards.

### 4. Update Frontend Config
In your frontend, add:
```typescript
// lib/config.ts
export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
```

---

## 🔮 Future Feature Hooks

The current codebase is structured to easily add:

- **Betrayal Button**: Allow users to sabotage fate decisions
- **Identity Swap**: Mid-chat username changes
- **Silent Mode**: Emoji-only communication
- **Wall of Fate**: Public leaderboard of meetings
- **Fate Score**: Compatibility algorithm
- **Photo Sharing**: Blurred images that reveal over time

---

## 📞 API Endpoints Needed

```
POST   /api/queue/join          - Add user to matchmaking
GET    /api/queue/status        - Check queue position
POST   /api/room/create         - Create chat room (internal)
POST   /api/message/filter      - Filter message with AI
POST   /api/fate/decide         - Generate locations
GET    /api/fate/reveal/:roomId - Get fate decision
```

---

## 🎨 Alternative: Use Supabase

Instead of building a custom backend, you could use **Supabase** for:
- **Realtime**: PostgreSQL-based real-time subscriptions (alternative to Socket.io)
- **Database**: Store rooms, messages, sessions
- **Edge Functions**: Content filtering, location generation
- **Auth**: Optional user accounts

This would be faster to set up but less flexible than a custom Node.js backend.

---

## ⚠️ Legal & Safety Notes

1. **Disclaimer**: Add clear legal disclaimers that you're not responsible for real-world meetings
2. **Moderation**: Implement robust content filtering
3. **Reporting**: Add abuse reporting system
4. **Privacy**: Don't log sensitive data, use encryption
5. **Age Gate**: Consider 18+ restriction
6. **Location Vetting**: Only suggest public, safe locations

---

## 📝 Summary

This frontend is **production-ready** for the UI/UX. To go live:

1. Build Node.js + Express backend
2. Add Socket.io for real-time chat
3. Set up Redis for matchmaking
4. Integrate OpenAI for content filtering
5. Add Google Places for location generation
6. Deploy to Railway/Render + Vercel
7. Add legal disclaimers and safety features

Estimated development time: **2-3 weeks** for a solo developer with backend experience.
