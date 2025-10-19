// Random username generator for anonymous identities

const adjectives = [
  'Wandering', 'Cursed', 'Fading', 'Lonely', 'Silent', 'Broken', 'Lost', 
  'Final', 'Doomed', 'Haunted', 'Forgotten', 'Distant', 'Eternal', 'Fleeting',
  'Phantom', 'Frozen', 'Burning', 'Shattered', 'Drifting', 'Veiled'
];

const nouns = [
  'Comet', 'Fern', 'Echo', 'Shadow', 'Ghost', 'Star', 'Moon', 'Void',
  'Raven', 'Ash', 'Ember', 'Mist', 'Tide', 'Soul', 'Phoenix', 'Wolf',
  'Oracle', 'Wanderer', 'Cipher', 'Vesper'
];

export function generateUsername(): string {
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const number = Math.floor(Math.random() * 100);
  
  return `${adjective}${noun}${number}`;
}
