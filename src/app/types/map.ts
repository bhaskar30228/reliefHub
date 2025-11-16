// /types/map.ts

// Based on your mock data
export interface HelpRequest {
  id: string;
  requesterName: string;
  requestType: string;
  location: Location;
  status: 'Pending' | 'In Progress' | 'Resolved';
  urgency: 'Critical' | 'High' | 'Moderate';
  details: string;
}

export interface Resource {
  id: string;
  name: string;
  type: 'Medical' | 'Shelter' | 'Food' | 'Rescue';
  location: Location;
  status: string;
  capacity: number;
  details: string;
}

export type Location = { lat: number; lng: number; };

// Combined type for lists and props
export type MapItem = HelpRequest | Resource;