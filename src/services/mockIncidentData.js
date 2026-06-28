export const INCIDENT_CATEGORIES = [
  { id: 'harassment', label: 'Harassment/Catcalling', severity: 'high', icon: 'AlertTriangle' },
  { id: 'suspicious', label: 'Suspicious Activity', severity: 'medium', icon: 'Eye' },
  { id: 'lighting', label: 'Poor/No Lighting', severity: 'low', icon: 'Lightbulb' },
  { id: 'theft', label: 'Theft/Pickpocketing', severity: 'high', icon: 'ShieldAlert' },
  { id: 'danger', label: 'Physical Danger/Threat', severity: 'critical', icon: 'Skull' },
  { id: 'other', label: 'Other Safety Concern', severity: 'low', icon: 'Info' }
];

export const MOCK_INCIDENTS = [
  {
    id: 'mock-1',
    category: 'harassment',
    categoryLabel: 'Harassment/Catcalling',
    description: 'Group of individuals catcalling pedestrians near the subway entrance. Felt unsafe walking alone.',
    locationName: 'Broadway Ave & 4th St (Near Metro Entrance)',
    latitude: 40.7128,
    longitude: -74.0060,
    timestamp: new Date(Date.now() - 3600000 * 2.5).toISOString(), // 2.5 hours ago
    severity: 'high'
  },
  {
    id: 'mock-2',
    category: 'lighting',
    categoryLabel: 'Poor/No Lighting',
    description: 'Street lights are completely broken for two blocks. Extremely dark and isolated walk.',
    locationName: 'Pine Boulevard (Residential Zone)',
    latitude: 40.7180,
    longitude: -74.0150,
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString(), // 12 hours ago
    severity: 'low'
  },
  {
    id: 'mock-3',
    category: 'suspicious',
    categoryLabel: 'Suspicious Activity',
    description: 'A black sedan following pedestrians at a very slow speed with headlights off.',
    locationName: 'Oak St near Central Park South',
    latitude: 40.7050,
    longitude: -73.9960,
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    severity: 'medium'
  }
];
