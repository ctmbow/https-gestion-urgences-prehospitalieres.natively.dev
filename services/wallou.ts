
import { Patient, PatientTracking } from "@/types/patient";
import { calculateDistance, calculateETA, Coordinates } from "@/utils/locationUtils";

export interface WallouPatientData {
  id: string;
  name: string;
  age: number;
  condition: string;
  priority: string;
  ambulance: string;
  consciousness: string;
  heartRate: number;
  bloodPressure: string;
  respiratoryRate: number;
  glycemicLevel: number;
  latitude: number;
  longitude: number;
  speed: number;
  status: string;
}

export class WallouService {
  private static instance: WallouService;
  private baseUrl = "https://api.wallou.com";
  private apiKey = "";

  private constructor() {
    console.log("WallouService initialized");
  }

  static getInstance(): WallouService {
    if (!WallouService.instance) {
      WallouService.instance = new WallouService();
    }
    return WallouService.instance;
  }

  setApiKey(key: string): void {
    this.apiKey = key;
    console.log("Wallou API key set");
  }

  async fetchPatients(): Promise<Patient[]> {
    try {
      console.log("Fetching patients from Wallou");
      const response = await fetch(`${this.baseUrl}/patients`, {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        console.log("Failed to fetch patients from Wallou");
        return this.getMockPatients();
      }

      const data = await response.json();
      return this.transformWallouData(data);
    } catch (error) {
      console.log("Error fetching from Wallou, using mock data:", error);
      return this.getMockPatients();
    }
  }

  async fetchPatientTracking(): Promise<PatientTracking[]> {
    try {
      console.log("Fetching patient tracking from Wallou");
      const response = await fetch(`${this.baseUrl}/tracking`, {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        console.log("Failed to fetch tracking from Wallou");
        return this.getMockTracking();
      }

      const data = await response.json();
      return this.transformTrackingData(data);
    } catch (error) {
      console.log("Error fetching tracking from Wallou, using mock data:", error);
      return this.getMockTracking();
    }
  }

  private transformWallouData(data: WallouPatientData[]): Patient[] {
    return data.map((item) => ({
      id: item.id,
      name: item.name,
      age: item.age,
      condition: item.condition,
      priority: item.priority,
      ambulance: item.ambulance,
      vitals: {
        consciousness: item.consciousness,
        heartRate: item.heartRate,
        bloodPressure: item.bloodPressure,
        respiratoryRate: item.respiratoryRate,
        glycemicLevel: item.glycemicLevel,
        distance: 0,
        eta: 0,
      },
    }));
  }

  private transformTrackingData(data: WallouPatientData[]): PatientTracking[] {
    return data.map((item) => ({
      id: item.id,
      name: item.name,
      ambulance: item.ambulance,
      distance: item.latitude && item.longitude ? 2.5 : 0,
      eta: calculateETA(2.5, item.speed),
      latitude: item.latitude,
      longitude: item.longitude,
      speed: item.speed,
      status: item.status,
      priority: item.priority,
    }));
  }

  private getMockPatients(): Patient[] {
    return [
      {
        id: "1",
        name: "John Smith",
        age: 45,
        condition: "Chest Pain",
        priority: "high",
        ambulance: "AMB-02",
        vitals: {
          consciousness: "Alert",
          heartRate: 98,
          bloodPressure: "140/90",
          respiratoryRate: 18,
          glycemicLevel: 110,
          distance: 2.5,
          eta: 8,
        },
      },
      {
        id: "2",
        name: "Maria Garcia",
        age: 32,
        condition: "Trauma",
        priority: "critical",
        ambulance: "AMB-01",
        vitals: {
          consciousness: "Responsive",
          heartRate: 115,
          bloodPressure: "95/60",
          respiratoryRate: 22,
          glycemicLevel: 95,
          distance: 1.2,
          eta: 4,
        },
      },
      {
        id: "3",
        name: "Robert Johnson",
        age: 68,
        condition: "Stroke",
        priority: "high",
        ambulance: "AMB-03",
        vitals: {
          consciousness: "Confused",
          heartRate: 88,
          bloodPressure: "160/95",
          respiratoryRate: 16,
          glycemicLevel: 145,
          distance: 3.8,
          eta: 12,
        },
      },
    ];
  }

  private getMockTracking(): PatientTracking[] {
    return [
      {
        id: "1",
        name: "John Smith",
        ambulance: "AMB-02",
        distance: 2.5,
        eta: 8,
        latitude: 40.7128,
        longitude: -74.006,
        speed: 45,
        status: "en-route",
        priority: "high",
      },
      {
        id: "2",
        name: "Maria Garcia",
        ambulance: "AMB-01",
        distance: 1.2,
        eta: 4,
        latitude: 40.758,
        longitude: -73.9855,
        speed: 55,
        status: "en-route",
        priority: "critical",
      },
      {
        id: "3",
        name: "Robert Johnson",
        ambulance: "AMB-03",
        distance: 3.8,
        eta: 12,
        latitude: 40.7489,
        longitude: -73.968,
        speed: 40,
        status: "en-route",
        priority: "high",
      },
    ];
  }
}

export default WallouService.getInstance();
