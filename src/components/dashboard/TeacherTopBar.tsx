"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useViewMode } from "@/features/auth/context/ViewModeContext";
import { ModeToggle } from "@/components/common/ThemeToggle";
import ProfileMenu from "../common/ProfileMenu";

export default function TeacherTopBar() {
  const { user, logout } = useAuth();
  const { setViewMode } = useViewMode();

  if (!user) return null;

  const userRole = (user.role || '').toString().toUpperCase();
  const isAdmin = userRole === 'ADMIN';

  return (
    <div className="flex items-center justify-end gap-4 px-10 py-4 bg-transparent">
        {!isAdmin && (
            <Link 
                href="/student" 
                className="text-sm font-medium transition-colors hover:bg-muted rounded-md px-4 py-2"
                onClick={() => setViewMode('student')}
            >
                Student
            </Link>
        )}
        
        <ModeToggle />
        
        <button className="relative p-2 hover:bg-muted rounded-full transition-colors cursor-pointer">
            <Bell className="h-5 w-5 text-muted-foreground" />
             {/* Placeholder for notification badge logic if needed, keeping it static for now as per previous header */}
            <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-blue-600 border border-background" />
            <span className="sr-only">Notifications</span>
        </button>

        <ProfileMenu user={user} logout={logout} />
    </div>
  );
}
