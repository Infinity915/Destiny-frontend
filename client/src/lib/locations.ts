// Mock location data for fate reveals
// In production, this would use Google Places API or OpenStreetMap

export interface MeetupLocation {
  codename: string;
  actualPlace: string;
  type: string;
}

const locationTypes = ['park', 'cafe', 'plaza', 'library', 'station', 'monument', 'garden'];

const locations: MeetupLocation[] = [
  { codename: 'Checkpoint #14', actualPlace: 'Central Park - Bethesda Fountain', type: 'park' },
  { codename: 'Nexus Point Alpha', actualPlace: 'The Coffee House on 5th Street', type: 'cafe' },
  { codename: 'Terminal Echo', actualPlace: 'Union Station - Main Hall', type: 'station' },
  { codename: 'Sanctuary 7', actualPlace: 'City Library - Reading Room', type: 'library' },
  { codename: 'Void Garden', actualPlace: 'Botanical Gardens - Rose Pavilion', type: 'garden' },
  { codename: 'Last Light Plaza', actualPlace: 'Downtown Plaza - North Entrance', type: 'plaza' },
  { codename: 'Fate\'s Corner', actualPlace: 'Memory Monument - East Side', type: 'monument' },
  { codename: 'Crossroads 9', actualPlace: 'Riverside Park - Bridge Overlook', type: 'park' },
];

export function getRandomLocation(): MeetupLocation {
  return locations[Math.floor(Math.random() * locations.length)];
}

export function assignFateLocations(participantCount: number): { 
  participants: { username: string; location: MeetupLocation }[];
  isSameLocation: boolean;
} {
  const isSameLocation = Math.random() > 0.5;
  const location1 = getRandomLocation();
  const location2 = getRandomLocation();
  
  // Mock participant usernames
  const participants = Array.from({ length: participantCount }, (_, i) => ({
    username: `Participant${i + 1}`,
    location: isSameLocation ? location1 : (i % 2 === 0 ? location1 : location2)
  }));
  
  return { participants, isSameLocation };
}
