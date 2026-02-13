"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, BarChart } from "lucide-react";
import clsx from "clsx";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/patients", label: "Patients", icon: Users },
  { href: "/analytics", label: "Analytics", icon: BarChart },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="bg-white border-r w-56 min-h-screen flex flex-col">
      <div className="p-6 font-bold text-xl text-blue-900">Quarantine Facility</div>
      <nav className="flex-1">
        {nav.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={clsx(
              "flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-800 transition-colors",
              pathname.startsWith(href) && "bg-blue-100 text-blue-900 font-semibold border-r-4 border-blue-600"
            )}
          >
            <Icon className="w-5 h-5" />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
