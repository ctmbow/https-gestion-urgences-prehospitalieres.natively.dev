
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Patient, PatientTracking } from "@/types/patient";
import wallou from "@/services/wallou";

interface PatientContextType {
  patients: Patient[];
  tracking: PatientTracking[];
  loading: boolean;
  error: string | null;
  refreshPatients: () => Promise<void>;
  refreshTracking: () => Promise<void>;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const PatientProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [tracking, setTracking] = useState<PatientTracking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshPatients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await wallou.fetchPatients();
      setPatients(data);
      console.log("Patients refreshed:", data.length);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to fetch patients";
      setError(errorMessage);
      console.log("Error refreshing patients:", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const refreshTracking = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await wallou.fetchPatientTracking();
      setTracking(data);
      console.log("Tracking refreshed:", data.length);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to fetch tracking";
      setError(errorMessage);
      console.log("Error refreshing tracking:", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshPatients();
    refreshTracking();
  }, []);

  return (
    <PatientContext.Provider
      value={{
        patients,
        tracking,
        loading,
        error,
        refreshPatients,
        refreshTracking,
      }}
    >
      {children}
    </PatientContext.Provider>
  );
};

export const usePatients = (): PatientContextType => {
  const context = useContext(PatientContext);
  if (!context) {
    console.log("usePatients must be used within PatientProvider");
    throw new Error("usePatients must be used within PatientProvider");
  }
  return context;
};
