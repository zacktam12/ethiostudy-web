"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function DashboardSidebar() {
  const pathname = usePathname();

  // Hide sidebar for student dashboard
  if (pathname?.startsWith("/dashboard/student")) {
    return null;
  }

  return (
    <aside className="w-64 bg-white shadow-md hidden md:block">
      <div className="p-4 font-bold text-xl border-b">EthioStudy</div>
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <Link href="/dashboard" className="block p-2 hover:bg-gray-100 rounded">
              Overview
            </Link>
          </li>
          <li>
            <Link href="/dashboard/courses" className="block p-2 hover:bg-gray-100 rounded">
              Courses
            </Link>
          </li>
          <li>
            <Link href="/profile" className="block p-2 hover:bg-gray-100 rounded">
              Settings
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
