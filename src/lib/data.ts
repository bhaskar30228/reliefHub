import { HelpRequest, Resource, NGO, EmergencyAlert } from './types';

export const mockData = {
  helpRequests: [
    {
      id: 1,
      type: "Medical",
      category: "Emergency",
      urgency: "Critical",
      location: "Connaught Place, New Delhi",
      latitude: 28.6330,
      longitude: 77.2193,
      description: "Person reported chest pains and shortness of breath, requires immediate paramedic assistance.",
      timestamp: "15 minutes ago",
      status: "Pending",
      peopleAffected: 1
    },
    {
      id: 2,
      type: "Food & Water",
      category: "Essential Supplies",
      urgency: "High",
      location: "Sangam Vihar, New Delhi",
      latitude: 28.5033,
      longitude: 77.2404,
      description: "Community of 25 people, including children, are out of drinking water due to a local supply disruption.",
      timestamp: "2 hours ago",
      status: "In Progress",
      peopleAffected: 25
    },
    {
      id: 3,
      type: "Shelter",
      category: "Accommodation",
      urgency: "Moderate",
      location: "Chandni Chowk, Old Delhi",
      latitude: 28.6562,
      longitude: 77.2410,
      description: "A small fire displaced a family of 4. They have been moved to a temporary government facility.",
      timestamp: "1 day ago",
      status: "Resolved",
      peopleAffected: 4
    },
    {
      id: 4,
      type: "Rescue",
      category: "Emergency",
      urgency: "Critical",
      location: "Moolchand Underpass, New Delhi",
      latitude: 28.5678,
      longitude: 77.2343,
      description: "Vehicle stuck in a flooded underpass after heavy rain. Water is rising quickly.",
      timestamp: "5 minutes ago",
      status: "Pending",
      peopleAffected: 2
    },
    {
      id: 5,
      type: "Medicines",
      category: "Healthcare",
      urgency: "High",
      location: "Vasant Kunj, New Delhi",
      latitude: 28.5204,
      longitude: 77.1589,
      description: "Urgent need for insulin and hypertension medication for an elderly couple.",
      timestamp: "3 hours ago",
      status: "In Progress",
      peopleAffected: 2
    },
    {
      id: 6,
      type: "Power Outage",
      category: "Utilities",
      urgency: "Moderate",
      location: "Rohini, Sector 9, Delhi",
      latitude: 28.7041,
      longitude: 77.1025,
      description: "Transformer fault has led to a power outage affecting approximately 50 homes.",
      timestamp: "1 hour ago",
      status: "Pending",
      peopleAffected: 50
    }
  ] as HelpRequest[],
  
  resources: [
    {
      id: 1,
      type: "Medical Team",
      name: "AIIMS Emergency Response",
      location: "AIIMS Hospital, New Delhi",
      latitude: 28.5663,
      longitude: 77.2123,
      capacity: "2 Ambulances, 5 Paramedics",
      status: "Active",
      contact: "011-2658-8500",
      distance: "3.1 km"
    },
    {
      id: 2,
      type: "Food Distribution",
      name: "Akshaya Patra Kitchen",
      location: "Nizamuddin East, New Delhi",
      latitude: 28.5921,
      longitude: 77.2504,
      capacity: "5000 meals/day",
      status: "Active",
      contact: "011-4754-4754",
      distance: "4.5 km"
    },
    {
      id: 3,
      type: "Shelter",
      name: "Govt. School Relief Center",
      location: "Karol Bagh, New Delhi",
      latitude: 28.6469,
      longitude: 77.1902,
      capacity: "150 people",
      status: "Available",
      contact: "011-2572-4142",
      distance: "1.2 km"
    },
    {
      id: 4,
      type: "Water Tanker",
      name: "Delhi Jal Board Tanker",
      location: "Mehrauli, New Delhi",
      latitude: 28.5192,
      longitude: 77.1833,
      capacity: "10,000 litres",
      status: "Active",
      contact: "1916",
      distance: "6.8 km"
    },
    {
      id: 5,
      type: "Rescue Team",
      name: "NDRF Unit 8",
      location: "Ghaziabad, Uttar Pradesh",
      latitude: 28.6692,
      longitude: 77.4538,
      capacity: "Inflatable boats, cutting equipment",
      status: "Active",
      contact: "011-2610-7953",
      distance: "15 km"
    }
  ] as Resource[],
  
  ngos: [
    {
      id: 1,
      name: "Red Cross India",
      specialization: "Medical & Relief",
      contact: "contact@indianredcross.org",
      volunteers: 500
    },
    {
      id: 2,
      name: "Goonj",
      specialization: "Resource Mobilization",
      contact: "info@goonj.org",
      volunteers: 350
    },
    {
      id: 3,
      name: "SEEDS India",
      specialization: "Disaster Response",
      contact: "info@seedsindia.org",
      volunteers: 210
    },
    {
      id: 4,
      name: "Akshaya Patra Foundation",
      specialization: "Food & Nutrition",
      contact: "infodesk@akshayapatra.org",
      volunteers: 800
    }
  ] as NGO[],
  
  emergencyAlerts: [
    {
      id: 1,
      type: "Flood Alert",
      location: "Low-lying areas near Yamuna River",
      severity: "High",
      message: "Heavy rainfall in upper catchment areas. River level rising. Evacuation of floodplains advised.",
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString() // 1 hour ago
    },
    {
      id: 2,
      type: "Air Quality Warning",
      location: "All of Delhi-NCR",
      severity: "Moderate",
      message: "Air Quality Index (AQI) is 'Very Poor'. Sensitive groups advised to stay indoors.",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() // 4 hours ago
    },
    {
      id: 3,
      type: "Traffic Disruption",
      location: "Ring Road & Outer Ring Road",
      severity: "Moderate",
      message: "Severe waterlogging reported at multiple locations. Avoid these routes if possible.",
      timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString() // 30 minutes ago
    }
  ] as EmergencyAlert[]
};

