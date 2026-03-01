"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Users, Settings, User, Book, ShieldCheck, Activity } from "lucide-react";

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-16 h-full hidden md:block relative z-40">
      <aside className="group fixed left-0 top-0 h-full w-16 hover:w-64 bg-sidebar text-sidebar-foreground shadow-md flex flex-col transition-all duration-300 ease-in-out overflow-hidden border-r border-sidebar-border z-50">
        <div className="relative p-4 flex flex-col items-center justify-center h-20 border-b border-sidebar-border whitespace-nowrap overflow-hidden flex-shrink-0">
          <Link href="/admin/dashboard" className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 text-sidebar-foreground">
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img src="/logo.png" alt="EthioStudy" className="h-8 w-8 object-contain bg-white rounded-full p-0.5" />
             <span className="font-bold text-lg">EthioStudy</span>
          </Link>
          <span className="text-xs uppercase tracking-wider text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
             Admin
          </span>

          {/* Collapsed view icon/brand */}
          <Link href="/admin/dashboard" className="absolute left-0 top-0 w-full h-full flex flex-col items-center justify-center group-hover:hidden transition-opacity duration-300">
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img src="/logo.png" alt="ES" className="h-8 w-8 object-contain bg-white rounded-full p-0.5" />
             <span className="text-[10px] font-bold text-muted-foreground mt-0.5">ADM</span>
          </Link>
        </div>
        <nav className="flex-1 p-2 overflow-y-auto overflow-x-hidden">
          <ul className="space-y-2">
            <li>
              <Link
                href="/admin/dashboard"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname === "/admin/dashboard" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="Dashboard"
              >
                <div className="flex-shrink-0">
                  <LayoutDashboard className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Dashboard
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/admin/analytics"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/admin/analytics") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="Analytics"
              >
                <div className="flex-shrink-0">
                  <Activity className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Analytics
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/admin/users"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/admin/users") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="Users"
              >
                <div className="flex-shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Users
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/admin/settings"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/admin/settings") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="Settings"
              >
                <div className="flex-shrink-0">
                  <Settings className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Settings
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/admin/profile"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/admin/profile") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="Profile"
              >
                <div className="flex-shrink-0">
                  <User className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Profile
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/admin/categories"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/admin/categories") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="Categories"
              >
                <div className="flex-shrink-0">
                  <Book className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Categories
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/admin/teacher-verification"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/admin/teacher-verification") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="Teacher Verification"
              >
                <div className="flex-shrink-0">
                  <ShieldCheck className="w-6 h-6 text-emerald-500" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Teacher Verification
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/admin/course-moderation"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/admin/course-moderation") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="Course Moderation"
              >
                <div className="flex-shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Course Moderation
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
    </div>
  );
}
