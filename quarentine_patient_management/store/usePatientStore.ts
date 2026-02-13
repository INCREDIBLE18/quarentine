import { create } from "zustand";
import type { Patient } from "../models/Patient";

export type Role = "nurse" | "doctor" | "admin";

interface PatientStore {
  patients: Patient[];
  role: Role;
  setRole: (role: Role) => void;
  fetchPatients: () => Promise<void>;
  fetchPatient: (id: string) => Promise<Patient | null>;
  addPatient: (data: Partial<Patient>) => Promise<Patient | null>;
  addTemperature: (id: string, value: number, date: string) => Promise<boolean>;
  markDoctorVisited: (id: string) => Promise<boolean>;
  dischargePatient: (id: string) => Promise<boolean>;
  markDeceased: (id: string) => Promise<boolean>;
}

export const usePatientStore = create<PatientStore>((set, get) => ({
  patients: [],
  role: "nurse",
  setRole: (role) => set({ role }),
  fetchPatients: async () => {
    const res = await fetch("/api/patients");
    if (res.ok) {
      const data = await res.json();
      set({ patients: data });
    }
  },
  fetchPatient: async (id) => {
    const res = await fetch(`/api/patients/${id}`);
    if (res.ok) return await res.json();
    return null;
  },
  addPatient: async (data) => {
    const res = await fetch("/api/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      await get().fetchPatients();
      return await res.json();
    }
    return null;
  },
  addTemperature: async (id, value, date) => {
    const res = await fetch(`/api/patients/${id}/temperature`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value, date }),
    });
    if (res.ok) {
      await get().fetchPatients();
      return true;
    }
    return false;
  },
  markDoctorVisited: async (id) => {
    const res = await fetch(`/api/patients/${id}/visit`, { method: "POST" });
    if (res.ok) {
      await get().fetchPatients();
      return true;
    }
    return false;
  },
  dischargePatient: async (id) => {
    const res = await fetch(`/api/patients/${id}/discharge`, { method: "POST" });
    if (res.ok) {
      await get().fetchPatients();
      return true;
    }
    return false;
  },
  markDeceased: async (id) => {
    const res = await fetch(`/api/patients/${id}/deceased`, { method: "POST" });
    if (res.ok) {
      await get().fetchPatients();
      return true;
    }
    return false;
  },
}));
