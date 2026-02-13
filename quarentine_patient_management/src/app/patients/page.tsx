"use client";
import PatientTable from "../../../components/patients/PatientTable";

export default function PatientsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-blue-900">Patient Management</h1>
      <PatientTable />
    </div>
  );
}
