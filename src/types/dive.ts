export type DiveTab = 'simulator' | 'logbook' | 'sites' | 'ndl-calculator' | 'ai-divemaster' | 'gear';

export interface DiveLogEntry {
  id: string;
  diveNumber: number;
  date: string;
  timeIn: string;
  location: string;
  siteName: string;
  maxDepthMeters: number;
  bottomTimeMinutes: number;
  startPressureBar: number;
  endPressureBar: number;
  tankSizeLiters: number;
  gasMix: 'Air' | 'EAN32' | 'EAN36' | 'Trimix' | string;
  o2Percentage: number;
  waterTempCelsius: number;
  visibilityMeters: number;
  weightKg: number;
  suitType: '3mm Shorty' | '5mm Full' | '7mm Semi-Dry' | 'Drysuit' | 'Rashguard';
  buddyName: string;
  diveMasterName?: string;
  rating: number; // 1 to 5
  notes: string;
  speciesSpotted: string[];
  currentRating: 'None' | 'Mild' | 'Moderate' | 'Strong';
  entryType: 'Boat' | 'Shore' | 'Liveaboard' | 'Drift' | 'Night' | 'Cave/Wreck';
}

export interface DiveSite {
  id: string;
  name: string;
  country: string;
  region: string;
  coordinates: { lat: number; lng: number };
  maxDepthMeters: number;
  avgDepthMeters: number;
  visibilityMeters: number;
  tempRangeCelsius: [number, number];
  minCertLevel: 'Open Water' | 'Advanced Open Water' | 'Rescue Diver' | 'Technical / Cave';
  category: 'Coral Reef' | 'Wreck' | 'Cenote / Cave' | 'Wall / Drop-off' | 'Muck / Macro' | 'Blue Hole';
  description: string;
  marineHighlights: string[];
  bestMonths: string[];
  currentCondition: 'Calm' | 'Variable' | 'Strong Current' | 'Challenging';
  imageUrl: string;
  rating: number;
}

export interface MarineSpecies {
  id: string;
  commonName: string;
  scientificName: string;
  depthRangeMeters: [number, number];
  zone: 'Epipelagic' | 'Mesopelagic' | 'Bathypelagic' | 'Abyssopelagic' | 'Hadal';
  category: 'Fish' | 'Mammal' | 'Elasmobranch' | 'Invertebrate' | 'Reptile' | 'Deep Sea';
  description: string;
  funFact: string;
  dangerLevel: 'Harmless' | 'Caution Needed' | 'Venomous / Handle with Care';
  icon: string;
}

export interface DepthZone {
  name: string;
  subName: string;
  rangeMeters: [number, number];
  pressureBarRange: [number, number];
  lightPercentage: number;
  tempCelsius: number;
  bgGradient: string;
  accentColor: string;
  description: string;
  keyFauna: string[];
  environmentalFacts: string[];
}

export interface GearItem {
  id: string;
  name: string;
  category: 'Regulator' | 'BCD' | 'Dive Computer' | 'Tank' | 'Suit' | 'Fin/Mask/Snorkel' | 'Accessories';
  brandModel: string;
  serialNumber?: string;
  lastServiceDate: string;
  nextServiceDue: string;
  notes: string;
  status: 'Operational' | 'Service Overdue' | 'Requires Inspection';
}

export interface Certification {
  id: string;
  agency: 'PADI' | 'SSI' | 'NAUI' | 'RAID' | 'GUE' | 'CMAS' | 'TDI';
  level: string;
  certNumber: string;
  issueDate: string;
  instructorName?: string;
  verified: boolean;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestedQuestions?: string[];
}
