"use client";
import { useState } from "react";
import { usePatientStore } from "../../store/usePatientStore";

interface Props {
  patientId: string;
  disabled?: boolean;
  onSuccess?: () => void;
}

export default function TemperatureForm({ patientId, disabled, onSuccess }: Props) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const addTemperature = usePatientStore((s: any) => s.addTemperature);
  
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const num = parseFloat(value);
    if (isNaN(num) || num < 35 || num > 42) {
      setError("Temperature must be between 35–42°C");
      setLoading(false);
      return;
    }
    
    const today = new Date().toISOString();
    const success = await addTemperature(patientId, num, today);
    
    if (success) {
      setValue("");
      setError("");
      onSuccess?.();
    } else {
      setError("Failed to record temperature");
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 bg-blue-50 border border-blue-200 p-4 rounded-lg">
      <label className="font-semibold text-gray-900">Add Today's Temperature (°C)</label>
      <input
        type="number"
        step="0.1"
        min={35}
        max={42}
        value={value}
        onChange={e => setValue(e.target.value)}
        className="border-2 border-gray-300 rounded px-3 py-2 w-32 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
        disabled={disabled || loading}
        placeholder="36.5"
      />
      {error && <div className="text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded text-sm font-medium">{error}</div>}
      <button
        type="submit"
        className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded disabled:opacity-60 disabled:cursor-not-allowed transition-colors font-medium"
        disabled={disabled || loading}
      >
        {loading ? "Recording..." : "Record"}
      </button>
    </form>
  );
}
