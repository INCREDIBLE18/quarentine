import { Patient } from "./types";

export function hasThreeConsecutiveNoFeverDays(patient: Patient): boolean {
  const temps = patient.temperatures;
  if (temps.length < 3) return false;
  let count = 0;
  for (let i = temps.length - 1; i >= 0; i--) {
    if (temps[i].value <= 37.5) {
      count++;
      if (count === 3) return true;
    } else {
      count = 0;
    }
  }
  return false;
}

export function getLatestTemperature(patient: Patient) {
  return patient.temperatures[patient.temperatures.length - 1]?.value ?? null;
}
