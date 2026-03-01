"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Settings,
  User,
  Book,
  ShieldCheck,
  Activity,
  UserCheck,
  DollarSign,
  Bell,
  LogOut
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: number | string;
  badgeColor?: string;
}

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems: NavItem[] = [
    { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { title: "User Management", href: "/admin/users", icon: Users},
    { title: "Teacher Verification", href: "/admin/teacher-verification", icon: UserCheck, badge: 3, badgeColor: "bg-red-500" },
    { title: "Course Moderation", href: "/admin/course-moderation", icon: ShieldCheck, badge: 5, badgeColor: "bg-amber-500" },
    { title: "Categories", href: "/admin/categories", icon: Book },
    { title: "Analytics", href: "/admin/analytics", icon: Activity },
    { title: "Payouts", href: "/admin/payouts", icon: DollarSign, badge: 12, badgeColor: "bg-purple-500" },
  ];

  const bottomNavItems: NavItem[] = [
    { title: "Profile", href: "/admin/profile", icon: User },
    { title: "Settings", href: "/admin/settings", icon: Settings },
  ];

  const isActive = (href: string) => pathname?.startsWith(href);

  return (
    <div className="w-16 h-full hidden md:block relative z-40">
      <aside
        className={cn(
          "group fixed left-0 top-0 h-full w-16 hover:w-64 bg-sidebar text-sidebar-foreground shadow-md flex flex-col transition-all duration-300 ease-in-out overflow-hidden border-r border-sidebar-border z-50"
        )}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        {/* Logo/Header */}
        <div className="relative p-4 flex flex-col items-center justify-center h-20 border-b border-sidebar-border">
          <Link href="/admin/dashboard" className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 text-sidebar-foreground">
            <img src="/logo.png" alt="EthioStudy" className="h-8 w-8 object-contain bg-white rounded-full p-0.5 shadow-sm" />
            <span className="font-bold text-lg">EthioStudy</span>
          </Link>
          <span className="text-xs uppercase tracking-wider text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
            Admin
          </span>

          {/* Collapsed logo */}
          <Link href="/admin/dashboard" className="absolute left-0 top-0 w-full h-full flex flex-col items-center justify-center group-hover:hidden transition-opacity duration-300">
            <img src="/logo.png" alt="ES" className="h-8 w-8 object-contain bg-white rounded-full p-0.5 shadow-sm" />
            <span className="text-[10px] font-bold text-muted-foreground mt-0.5">ADM</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2 overflow-y-auto overflow-x-hidden">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center p-2 rounded-lg transition-all duration-200 whitespace-nowrap overflow-hidden relative",
                    isActive(item.href) ? "bg-accent text-sidebar-accent-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <div className="flex-shrink-0 relative">
                    <item.icon className="w-6 h-6" />
                    {/* Small badge dot for collapsed view */}
                    {item.badge && !isExpanded && (
                      <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-blue-600" />
                    )}
                  </div>
                  {isExpanded && (
                    <div className="flex items-center justify-between w-full ml-4">
                      <span>{item.title}</span>
                      {item.badge && (
                        <Badge className={cn("text-[10px] h-5 px-2 font-semibold", item.badgeColor)}>{item.badge}</Badge>
                      )}
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom section */}
        <div className="border-t border-sidebar-border p-3 flex flex-col gap-3">
          {/* Notification */}
          {isExpanded && (
            <Link href="/admin/notifications" className="flex items-center justify-between p-2 bg-sidebar-accent/10 hover:bg-sidebar-accent/20 rounded-lg">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5" />
                <span className="text-sm font-medium">Notifications</span>
              </div>
              <Badge className="bg-red-500 text-white text-[10px] h-5 px-2 rounded-full">3</Badge>
            </Link>
          )}

  
          {isExpanded && (
            <div className="flex flex-col gap-2">
              {bottomNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.title}</span>
                </Link>
              ))}
            </div>
          )}
          <div className={cn("flex items-center justify-between")}>
            <div className="flex items-center gap-2 mt-6">
              <Avatar className="h-8 w-8 border-2 border-sidebar-accent/20">
                <AvatarImage src="/admin-avatar.jpg" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              {isExpanded && (
                <div>
                  <p className="text-sm font-semibold">Admin User</p>
                  <p className="text-xs text-muted-foreground">admin@ethiostudy.com</p>
                </div>
              )}
            </div>
            {isExpanded && <LogOut className="w-5 h-5 text-muted-foreground cursor-pointer" />}
          </div>
        </div>
      </aside>
    </div>
  );
}