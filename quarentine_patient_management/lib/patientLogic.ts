import { TemperatureRecord } from "../models/Patient";

export function isFever(value: number): boolean {
  return value > 37.5;
}

export function hasThreeConsecutiveNoFeverDays(temperatures: TemperatureRecord[]): boolean {
  if (temperatures.length < 3) return false;
  let count = 0;
  for (let i = temperatures.length - 1; i >= 0; i--) {
    if (!isFever(temperatures[i].value)) {
      count++;
      if (count === 3) return true;
    } else {
      count = 0;
    }
  }
  return false;
}

export function calculateMortalityRate(patients: { status: string }[]): number {
  const deceased = patients.filter((p) => p.status === "deceased").length;
  const treated = patients.filter((p) => p.status === "discharged" || p.status === "deceased").length;
  if (treated === 0) return 0;
  return Math.round((deceased / treated) * 100);
}

export function getLatestTemperature(patient: any): number | null {
  if (!patient.temperatures || patient.temperatures.length === 0) return null;
  return patient.temperatures[patient.temperatures.length - 1]?.value ?? null;
}
