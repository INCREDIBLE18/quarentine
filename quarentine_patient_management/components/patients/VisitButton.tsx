"use client";
import { useState } from "react";
import { usePatientStore } from "../../store/usePatientStore";

interface Props {
  patientId: string;
  disabled?: boolean;
  onSuccess?: () => void;
}

export default function VisitButton({ patientId, disabled, onSuccess }: Props) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const markDoctorVisited = usePatientStore((s: any) => s.markDoctorVisited);

  async function handleClick() {
    setLoading(true);
    const success = await markDoctorVisited(patientId);
    
    if (success) {
      setError("");
      onSuccess?.();
    } else {
      setError("Failed to mark visit");
    }
    setLoading(false);
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded disabled:opacity-60 disabled:cursor-not-allowed transition-colors font-medium"
        onClick={handleClick}
        disabled={disabled || loading}
      >
        {loading ? "Marking..." : "Mark Visited Today"}
      </button>
      {error && <div className="text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded text-sm font-medium mt-2">{error}</div>}
    </div>
  );
}
