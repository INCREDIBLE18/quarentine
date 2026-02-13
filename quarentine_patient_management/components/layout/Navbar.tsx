"use client";
import { usePatientStore, Role } from "../../store/usePatientStore";

const roles: { label: string; value: Role }[] = [
  { label: "Nurse", value: "nurse" },
  { label: "Doctor", value: "doctor" },
  { label: "Admin", value: "admin" },
];

export default function Navbar() {
  const role = usePatientStore((s) => s.role);
  const setRole = usePatientStore((s) => s.setRole);
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white border-b sticky top-0 z-10">
      <div className="text-lg font-semibold text-blue-900">Virus Quarantine & Treatment Facility</div>
      <div>
        <select
          className="border-2 border-gray-300 rounded px-3 py-2 text-blue-900 bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-200 focus:outline-none font-medium"
          value={role}
          onChange={(e) => setRole(e.target.value as Role)}
        >
          {roles.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}
