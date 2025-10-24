export interface Bus {
  id: string;
  route: string;
  estimatedArrival: string;
  currentLocation: {
    latitude: number;
    longitude: number;
  };
}

export interface Notification {
  id: string;
  message: string;
  isEnabled: boolean;
}

export interface TrackingData {
  busId: string;
  location: {
    latitude: number;
    longitude: number;
  };
  timestamp: string;
}