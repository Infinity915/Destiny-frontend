export interface Location {
  latitude: number;
  longitude: number;
}

export interface LocationStatus {
  status: 'acquiring' | 'acquired' | 'denied' | 'error';
  location?: Location;
  error?: string;
}