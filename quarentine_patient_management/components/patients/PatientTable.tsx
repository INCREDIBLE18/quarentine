"use client";
import { useState, useEffect } from "react";
import { usePatientStore } from "../../store/usePatientStore";
import Link from "next/link";

const statusColors = {
  "under-treatment": "bg-yellow-200 text-yellow-900 border border-yellow-300",
  "ready-for-discharge": "bg-green-200 text-green-900 border border-green-300",
  "discharged": "bg-gray-200 text-gray-800 border border-gray-300",
  "deceased": "bg-red-200 text-red-900 border border-red-300",
};

export default function PatientTable() {
  const patients = usePatientStore((s: any) => s.patients);
  const fetchPatients = usePatientStore((s: any) => s.fetchPatients);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState<"asc"|"desc">("desc");
  
  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  let filtered = patients.filter((p: any) =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (!status || p.status === status)
  );
  
  filtered = filtered.sort((a: any, b: any) => {
    const ta = a.temperatures?.[a.temperatures.length - 1]?.value ?? 0;
    const tb = b.temperatures?.[b.temperatures.length - 1]?.value ?? 0;
    return sort === "asc" ? ta - tb : tb - ta;
  });

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex flex-col md:flex-row md:items-center gap-2 mb-4">
        <input
          className="border-2 border-gray-300 rounded px-3 py-2 w-full md:w-64 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 focus:outline-none"
          placeholder="Search by name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="border-2 border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 focus:outline-none bg-white"
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="under-treatment">Under Treatment</option>
          <option value="ready-for-discharge">Ready for Discharge</option>
          <option value="discharged">Discharged</option>
          <option value="deceased">Deceased</option>
        </select>
        <button
          className="border-2 border-gray-300 rounded px-3 py-2 hover:bg-gray-50 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 focus:outline-none bg-white transition-colors"
          onClick={() => setSort(sort === "asc" ? "desc" : "asc")}
        >
          Sort by Temp {sort === "asc" ? "↑" : "↓"}
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="sticky top-0 bg-blue-800 text-white z-10">
            <tr>
              <th className="px-4 py-3 border-b border-blue-700 text-left font-semibold">Name</th>
              <th className="px-4 py-3 border-b border-blue-700 text-left font-semibold">Age</th>
              <th className="px-4 py-3 border-b border-blue-700 text-left font-semibold">Room</th>
              <th className="px-4 py-3 border-b border-blue-700 text-left font-semibold">Latest Temp</th>
              <th className="px-4 py-3 border-b border-blue-700 text-left font-semibold">Doctor Visited</th>
              <th className="px-4 py-3 border-b border-blue-700 text-left font-semibold">Status</th>
              <th className="px-4 py-3 border-b border-blue-700 text-left font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-gray-400">
                  No patients found.
                </td>
              </tr>
            ) : (
              filtered.map((p: any) => (
                <tr key={p._id || p.id} className="border-b border-gray-300 hover:bg-blue-50 transition-colors">
                  <td className="px-4 py-2">{p.name}</td>
                  <td className="px-4 py-2">{p.age}</td>
                  <td className="px-4 py-2">{p.roomNumber}</td>
                  <td className="px-4 py-2">
                    <span className={
                      (p.temperatures?.[p.temperatures.length - 1]?.value ?? 0) > 37.5
                        ? "text-red-600 font-bold"
                        : ""
                    }>
                      {p.temperatures?.[p.temperatures.length - 1]?.value ?? "-"}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    {p.doctorVisitedToday ? (
                      <span className="bg-green-200 text-green-900 px-2 py-1 rounded text-xs font-medium border border-green-300">
                        Yes
                      </span>
                    ) : (
                      <span className="bg-orange-200 text-orange-900 px-2 py-1 rounded text-xs font-medium border border-orange-300">
                        No
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded text-xs ${statusColors[p.status as keyof typeof statusColors]}`}>
                      {p.status.replace(/-/g, " ")}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <Link href={`/patients/${p._id || p.id}`} className="text-blue-700 hover:text-blue-900 underline font-medium transition-colors">
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
