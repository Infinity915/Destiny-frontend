interface Coordinates {
  latitude: number;
  longitude: number;
}

interface Place {
  codename: string;
  actualPlace: string;
  type: string;
  location: {
    lat: number;
    lng: number;
  };
}

// List of common place types
const placeTypes = ['park', 'cafe', 'library', 'plaza', 'shopping_center'];

// List of mysterious codenames
const placeCodenames = [
  "The Twilight Junction",
  "Destiny's Crossroads",
  "The Final Meeting Point",
  "The Ethereal Gateway",
  "The Convergence",
  "The Last Light",
  "The Echo Chamber",
  "The Gathering Storm",
  "The Quantum Node",
  "The Cosmic Waypoint"
];

// Predefined locations based on type
const predefinedPlaces = {
  park: [
    'Central Park',
    'Sunset Park',
    'Destiny Gardens',
    'Moonlight Park',
    'Echo Valley Park'
  ],
  cafe: [
    'Mystic Coffee House',
    'Destiny Brew',
    'The Cosmic Cup',
    'Ethereal Eats',
    'The Time Capsule Cafe'
  ],
  library: [
    'Archives of Destiny',
    'The Knowledge Nexus',
    'Wisdom Repository',
    'The Silent Pages',
    'Fate\'s Library'
  ],
  plaza: [
    'Convergence Square',
    'Unity Plaza',
    'The Meeting Point',
    'Destiny\'s Forum',
    'The Gathering Place'
  ],
  shopping_center: [
    'The Nexus Mall',
    'Destiny\'s Market',
    'The Exchange Hub',
    'Fate\'s Bazaar',
    'The Trading Post'
  ]
};

class LocationService {
  // Calculate a new coordinate within 1km of the given coordinate
  private calculateNearbyLocation(original: Coordinates, maxDistance: number = 1000): Coordinates {
    // Earth's radius in meters
    const R = 6378137;
    
    // Convert max distance from meters to degrees
    const radiusInDegrees = maxDistance / R;
    
    // Get a random distance within our maximum radius
    const distance = Math.random() * radiusInDegrees;
    
    // Get a random angle
    const angle = Math.random() * Math.PI * 2;
    
    // Calculate offset
    const dLat = distance * Math.cos(angle);
    const dLon = distance * Math.sin(angle) / Math.cos(original.latitude * Math.PI / 180);
    
    return {
      latitude: original.latitude + dLat * 180 / Math.PI,
      longitude: original.longitude + dLon * 180 / Math.PI
    };
  }

  private getRandomItem<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  public generateMeetupLocation(userLocation: Coordinates): Place {
    // Get random place type and codename
    const type = this.getRandomItem(placeTypes);
    const codename = this.getRandomItem(placeCodenames);
    const actualPlace = this.getRandomItem(predefinedPlaces[type as keyof typeof predefinedPlaces]);

    // Calculate a nearby location
    const nearbyLocation = this.calculateNearbyLocation(userLocation);

    return {
      codename,
      actualPlace,
      type,
      location: {
        lat: nearbyLocation.latitude,
        lng: nearbyLocation.longitude
      }
    };
  }

  // Generate a meeting point that's between two users' locations
  public generateMidpointLocation(location1: Coordinates, location2: Coordinates): Place {
    const midpoint = {
      latitude: (location1.latitude + location2.latitude) / 2,
      longitude: (location1.longitude + location2.longitude) / 2
    };

    return this.generateMeetupLocation(midpoint);
  }
}

export const locationService = new LocationService();