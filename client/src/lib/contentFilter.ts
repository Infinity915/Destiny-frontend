// Mock AI content filter
// In production, this would use OpenAI API with strict moderation

const blockedPatterns = [
  // Location patterns
  /\b\d{5}\b/gi, // ZIP codes
  /\b\d+\s+[A-Za-z]+\s+(street|st|avenue|ave|road|rd|blvd|boulevard|drive|dr|lane|ln)\b/gi, // Street addresses
  /\b(new york|los angeles|chicago|houston|phoenix|philadelphia|san antonio|san diego|dallas|san jose|austin|jacksonville|miami|seattle|portland|boston)\b/gi, // Major cities
  
  // Identity patterns
  /\b[A-Z][a-z]+ [A-Z][a-z]+\b/g, // Potential full names (capitalized)
  /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g, // Phone numbers
  /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, // Email addresses
  /\b@[A-Za-z0-9_]{1,15}\b/g, // Social media handles
  /\b(instagram|twitter|facebook|snapchat|tiktok)\.com\//gi, // Social media URLs
];

export function filterMessage(message: string): { 
  filtered: string; 
  wasBlocked: boolean;
  blockedReason?: string;
} {
  let filtered = message;
  let wasBlocked = false;
  let blockedReason = '';
  
  for (const pattern of blockedPatterns) {
    if (pattern.test(filtered)) {
      wasBlocked = true;
      blockedReason = 'location or identity information detected';
      return {
        filtered: '[DESTINY PROTECTED THIS MESSAGE]',
        wasBlocked: true,
        blockedReason
      };
    }
  }
  
  return { filtered, wasBlocked };
}
