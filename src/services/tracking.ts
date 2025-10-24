import { TrackingData } from '../types';

const API_URL = 'https://api.example.com/bus-tracking';

export const fetchBusLocation = async (busId: string): Promise<TrackingData> => {
    const response = await fetch(`${API_URL}/location/${busId}`);
    if (!response.ok) {
        throw new Error('Failed to fetch bus location');
    }
    return response.json();
};

export const fetchBusDetails = async (busId: string): Promise<any> => {
    const response = await fetch(`${API_URL}/details/${busId}`);
    if (!response.ok) {
        throw new Error('Failed to fetch bus details');
    }
    return response.json();
};