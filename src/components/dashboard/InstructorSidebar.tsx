"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, BookOpen, BarChart, Settings, User, Wallet } from "lucide-react";

export default function InstructorSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-16 h-full hidden md:block relative z-40">
      <aside className="group fixed left-0 top-0 h-full w-16 hover:w-64 bg-sidebar text-sidebar-foreground shadow-md flex flex-col transition-all duration-300 ease-in-out overflow-hidden border-r border-sidebar-border z-50">
        <div className="relative p-4 flex flex-col items-center justify-center h-20 border-b border-sidebar-border whitespace-nowrap overflow-hidden flex-shrink-0">
          <Link href="/instructor" className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 text-sidebar-foreground">
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img src="/logo.png" alt="EthioStudy" className="h-8 w-8 object-contain bg-white rounded-full p-0.5" />
             <span className="font-bold text-lg">EthioStudy</span>
          </Link>
          <span className="text-xs uppercase tracking-wider text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
             Instructor
          </span>

          {/* Collapsed view icon/brand */}
          <Link href="/instructor" className="absolute left-0 top-0 w-full h-full flex flex-col items-center justify-center group-hover:hidden transition-opacity duration-300">
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img src="/logo.png" alt="ES" className="h-8 w-8 object-contain bg-white rounded-full p-0.5" />
             <span className="text-[10px] font-bold text-muted-foreground mt-0.5">INS</span>
          </Link>
        </div>
        <nav className="flex-1 p-2 overflow-y-auto overflow-x-hidden">
          <ul className="space-y-2">
            <li>
              <Link
                href="/instructor"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname === "/instructor" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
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
                href="/instructor/courses"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/instructor/courses") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="My Courses"
              >
                <div className="flex-shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  My Courses
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/instructor/analytics"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/instructor/analytics") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="Analytics"
              >
                <div className="flex-shrink-0">
                  <BarChart className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Analytics
                </span>
              </Link>
            </li>
            
            <li>
              <Link
                href="/instructor/wallet"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/instructor/wallet") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
                }`}
                title="Wallet"
              >
                <div className="flex-shrink-0">
                  <Wallet className="w-6 h-6" />
                </div>
                <span className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  Wallet
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/instructor/profile"
                className={`flex items-center p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded transition-colors whitespace-nowrap overflow-hidden ${
                  pathname?.startsWith("/instructor/profile") ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground"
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
          </ul>
        </nav>
      </aside>
    </div>
  );
}
