
export interface PatientVitals {
  consciousness: string;
  heartRate: number;
  bloodPressure: string;
  respiratoryRate: number;
  glycemicLevel: number;
  distance: number;
  eta: number;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  priority: string;
  ambulance: string;
  vitals: PatientVitals;
}

export interface PatientTracking {
  id: string;
  name: string;
  ambulance: string;
  distance: number;
  eta: number;
  latitude: number;
  longitude: number;
  speed: number;
  status: string;
  priority: string;
}

export type Priority = 'critical' | 'high' | 'medium' | 'low';
export type ConsciousnessLevel = 'Alert' | 'Responsive' | 'Confused' | 'Unresponsive';
export type AmbulanceStatus = 'available' | 'en-route' | 'at-hospital' | 'delayed';
