"use client";
import { useEffect } from "react";
import { usePatientStore } from "../../../store/usePatientStore";
import MortalityChart from "../../../components/analytics/MortalityChart";

export default function AnalyticsPage() {
  const patients = usePatientStore((s: any) => s.patients);
  const fetchPatients = usePatientStore((s: any) => s.fetchPatients);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);
  const total = patients.length;
  const deceased = patients.filter((p: any) => p.status === "deceased").length;
  const treated = patients.filter((p: any) => p.status === "discharged" || p.status === "deceased").length;
  const mortalityRate = treated === 0 ? 0 : Math.round((deceased / treated) * 100);
  const dischargeCount = patients.filter((p: any) => p.status === "discharged").length;
  const occupancy = patients.filter((p: any) => p.status !== "discharged").length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="font-semibold mb-3 text-gray-900 text-lg">Mortality Rate</div>
          <div className={`text-3xl font-bold ${mortalityRate > 15 ? "text-red-700" : "text-blue-900"}`}>{mortalityRate}%</div>
          {mortalityRate > 15 && (
            <div className="text-sm text-red-600 font-medium mt-1">⚠ Above threshold</div>
          )}
        </div>
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="font-semibold mb-3 text-gray-900 text-lg">Discharge Count</div>
          <div className="text-3xl font-bold text-green-700">{dischargeCount}</div>
          <div className="text-sm text-green-600 font-medium mt-1">✓ Successfully recovered</div>
        </div>
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="font-semibold mb-3 text-gray-900 text-lg">Occupancy Level</div>
          <div className="text-3xl font-bold text-blue-900">{occupancy} / 74</div>
          <div className="text-sm text-gray-600 font-medium mt-1">Rooms occupied</div>
        </div>
        <MortalityChart />
      </div>
    </div>
  );
}
