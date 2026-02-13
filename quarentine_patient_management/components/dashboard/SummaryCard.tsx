import React from "react";

interface SummaryCardProps {
  title: string;
  value: React.ReactNode;
  color?: string;
  warning?: boolean;
}

export default function SummaryCard({ title, value, color, warning }: SummaryCardProps) {
  return (
    <div
      className={`rounded-lg shadow p-5 bg-white flex flex-col gap-2 border-2 transition-shadow hover:shadow-md ${
        warning ? "border-red-500 bg-red-50" : "border-gray-200"
      }`}
    >
      <div className="text-sm text-gray-600 font-medium uppercase tracking-wide">{title}</div>
      <div className={`text-2xl font-bold ${color ? color : "text-blue-900"}`}>{value}</div>
    </div>
  );
}
