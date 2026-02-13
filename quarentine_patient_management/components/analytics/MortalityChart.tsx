"use client";
import { useEffect } from "react";
import { usePatientStore } from "../../store/usePatientStore";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function MortalityChart() {
  const patients = usePatientStore((s: any) => s.patients);
  const fetchPatients = usePatientStore((s: any) => s.fetchPatients);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);
  const data = [
    { name: "Discharged", value: patients.filter((p: any) => p.status === "discharged").length },
    { name: "Deceased", value: patients.filter((p: any) => p.status === "deceased").length },
  ];
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
      <h3 className="font-semibold mb-2">Mortality vs Discharge</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="value" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
