export interface HelpRequest {
  id: number;
  type: string;
  category: string;
  urgency: 'Critical' | 'High' | 'Moderate';
  location: string;
  latitude: number;
  longitude: number;
  description: string;
  timestamp: string;
  status?: 'Pending' | 'In Progress' | 'Resolved';
  peopleAffected?: number;
}

export interface Resource {
  id: number;
  type: string;
  name: string;
  location: string;
  latitude: number;
  longitude: number;
  capacity: string;
  status: 'Active' | 'Available' | 'Full';
  contact: string;
  distance?: string;
}

export interface NGO {
  id: number;
  name: string;
  specialization: string;
  contact: string;
  volunteers?: number;
}

export interface EmergencyAlert {
  id: number;
  type: string;
  location: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  message: string;
  timestamp: string;
}

export interface StatsData {
  title: string;
  value: number;
  trend: string;
  color: 'blue' | 'green' | 'purple' | 'orange';
  icon: string;
}

export interface MapData {
  requests: HelpRequest[];
  resources: Resource[];
}