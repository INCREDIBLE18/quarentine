"use client";
import { useParams, useRouter } from "next/navigation";
import { usePatientStore } from "../../../../store/usePatientStore";
import { hasThreeConsecutiveNoFeverDays } from "../../../../lib/patientLogic";
import TemperatureForm from "../../../../components/patients/TemperatureForm";
import VisitButton from "../../../../components/patients/VisitButton";
import type { Patient } from "../../../../models/Patient";
import { useState } from "react";

export default function PatientDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const patients = usePatientStore((s: any) => s.patients);
  const role = usePatientStore((s: any) => s.role);
  const dischargePatient = usePatientStore((s: any) => s.dischargePatient);
  const markDeceased = usePatientStore((s: any) => s.markDeceased);
  const patient = patients.find((p: any) => p._id === id || p.id === id);
  const [alert, setAlert] = useState("");

  if (!patient) return <div className="text-red-700 bg-red-50 border border-red-200 px-4 py-3 rounded font-medium">Patient not found.</div>;

  const eligible = patient && hasThreeConsecutiveNoFeverDays(patient.temperatures) && patient.status === "ready-for-discharge";


  function handleDischarge() {
    if (!eligible) {
      setAlert("Cannot discharge: Patient not eligible.");
      return;
    }
    dischargePatient(patient._id || patient.id);
    setAlert("");
    router.push("/patients");
  }

  function handleDeceased() {
    markDeceased(patient._id || patient.id);
    router.push("/patients");
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-2 text-blue-900">{patient.name}</h2>
      <div className="mb-4 text-gray-800 space-y-1">
        <div><span className="font-medium text-gray-900">Age:</span> {patient.age}</div>
        <div><span className="font-medium text-gray-900">Room:</span> {patient.roomNumber}</div>
        <div><span className="font-medium text-gray-900">Status:</span> <span className="font-semibold text-blue-800">{patient.status.replace(/-/g, " ")}</span></div>
        <div><span className="font-medium text-gray-900">Admitted:</span> {new Date(patient.admittedDate).toLocaleDateString()}</div>
      </div>
      <div className="mb-4">
        <div className="font-medium mb-2 text-gray-900">Temperature History:</div>
        <ul className="space-y-1 bg-gray-50 border border-gray-200 rounded p-3">
          {patient.temperatures.map((t: any, index: number) => (
            <li key={index} className={`flex justify-between ${t.value > 37.5 ? "text-red-700 font-semibold" : "text-gray-800"}`}>
              <span>{t.date}:</span>
              <span className={t.value > 37.5 ? "bg-red-100 px-2 py-1 rounded" : ""}>{t.value}°C</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-4">
        {hasThreeConsecutiveNoFeverDays(patient.temperatures) ? (
          <div className="bg-green-100 border border-green-300 text-green-800 px-3 py-2 rounded font-semibold">
            ✓ 3 consecutive no-fever days achieved - Eligible for discharge
          </div>
        ) : (
          <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-3 py-2 rounded font-medium">
            ⚠ Not eligible for discharge - Needs 3 consecutive no-fever days
          </div>
        )}
      </div>
      {role === "nurse" && patient.status === "under-treatment" && (
        <TemperatureForm patientId={patient._id || patient.id} />
      )}
      {role === "doctor" && patient.status === "under-treatment" && (
        <VisitButton patientId={patient._id || patient.id} />
      )}
      {role === "admin" && (
        <div className="flex gap-2 mt-4">
          <button
            className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded disabled:opacity-60 disabled:cursor-not-allowed transition-colors font-medium"
            onClick={handleDischarge}
            disabled={!eligible}
          >
            Discharge Patient
          </button>
          <button
            className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded transition-colors font-medium"
            onClick={handleDeceased}
          >
            Mark Deceased
          </button>
        </div>
      )}
      {alert && <div className="text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded font-medium mt-2">{alert}</div>}
    </div>
  );
}
