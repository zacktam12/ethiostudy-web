"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, BookOpen, Settings } from "lucide-react";

export default function DashboardSidebar() {
  const pathname = usePathname();
  // Hide sidebar for student dashboard
  if (pathname?.startsWith("/dashboard/student")) {
    return null;
  }

  return (
    <div className="w-16 h-full hidden md:block relative z-40">
      <aside className="group fixed left-0 top-0 h-full w-16 hover:w-64 bg-white shadow-md flex flex-col transition-all duration-300 ease-in-out overflow-hidden border-r z-50">
        <div className="p-4 flex items-center h-16 border-b whitespace-nowrap overflow-hidden flex-shrink-0">
          <span className="font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
            EthioStudy
          </span>
          <span className="font-bold text-xl absolute left-4 group-hover:hidden transition-opacity duration-300">
            ES
          </span>
        </div>
        <nav className="flex-1 p-2 overflow-y-auto overflow-x-hidden">
          <ul className="space-y-2">
            <li>
              <Link
                href="/dashboard"
                className="flex items-center p-2 hover:bg-gray-100 rounded text-gray-700 hover:text-indigo-600 transition-colors whitespace-nowrap overflow-hidden"
                title="Overview"
              >
                <div className="flex-shrink-0">
                  <LayoutDashboard className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Overview
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/courses"
                className="flex items-center p-2 hover:bg-gray-100 rounded text-gray-700 hover:text-indigo-600 transition-colors whitespace-nowrap overflow-hidden"
                title="Courses"
              >
                <div className="flex-shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Courses
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/profile"
                className="flex items-center p-2 hover:bg-gray-100 rounded text-gray-700 hover:text-indigo-600 transition-colors whitespace-nowrap overflow-hidden"
                title="Profile"
              >
                <div className="flex-shrink-0">
                  <Settings className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Profile
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
    </div>
  );
}
