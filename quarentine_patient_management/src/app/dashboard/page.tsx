"use client";
import { useEffect } from "react";
import SummaryCard from "../../../components/dashboard/SummaryCard";
import { usePatientStore } from "../../../store/usePatientStore";
import { hasThreeConsecutiveNoFeverDays } from "../../../lib/patientLogic";

export default function DashboardPage() {
  const patients = usePatientStore((s: any) => s.patients);
  const fetchPatients = usePatientStore((s: any) => s.fetchPatients);
  
  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);
  const total = patients.length;
  const roomsOccupied = patients.filter((p: any) => p.status !== "discharged").length;
  const readyForDischarge = patients.filter((p: any) => p.status === "ready-for-discharge").length;
  const deceased = patients.filter((p: any) => p.status === "deceased").length;
  const treated = patients.filter((p: any) => p.status === "discharged" || p.status === "deceased").length;
  const mortalityRate = treated === 0 ? 0 : Math.round((deceased / treated) * 100);

  return (
    <div className="space-y-6">
      {mortalityRate > 15 && (
        <div className="bg-red-100 border border-red-400 text-red-800 px-4 py-3 rounded mb-4 font-semibold">
          ⚠ Warning: Mortality rate exceeds 15%!
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <SummaryCard title="Total Patients" value={total} />
        <SummaryCard title="Rooms Occupied" value={`${roomsOccupied} / 74`} />
        <SummaryCard title="Ready for Discharge" value={readyForDischarge} color="text-green-600" />
        <SummaryCard
          title="Mortality Rate"
          value={mortalityRate + "%"}
          color={mortalityRate > 15 ? "text-red-600" : "text-blue-900"}
          warning={mortalityRate > 15}
        />
      </div>
    </div>
  );
}
