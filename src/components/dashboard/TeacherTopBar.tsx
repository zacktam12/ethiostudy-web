"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useViewMode } from "@/features/auth/context/ViewModeContext";
import { ModeToggle } from "@/components/common/ThemeToggle";
import { NotificationDropdown } from "@/components/common/NotificationDropdown";
import ProfileMenu from "../common/ProfileMenu";

export default function TeacherTopBar() {
  const { user, logout } = useAuth();
  const { setViewMode } = useViewMode();

  if (!user) return null;

  return (
    <div className="flex items-center justify-end gap-4 px-10 py-4 bg-transparent">        
            <Link 
                href="/student" 
                className="text-sm font-medium transition-colors hover:bg-muted rounded-md px-4 py-2"
                onClick={() => setViewMode('student')}
            >
                Student
            </Link>  
        <ModeToggle />
        
        <NotificationDropdown />

        <ProfileMenu user={user} logout={logout} />
    </div>
  );
}
