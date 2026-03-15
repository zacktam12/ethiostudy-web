"use client";

import { Bell } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ModeToggle } from "@/components/common/ThemeToggle";
import { NotificationDropdown } from "@/components/common/NotificationDropdown";
import AdminProfileMenu from "./AdminProfileMenu";

export default function AdminTopBar() {
  const { user, logout } = useAuth();


  if (!user) return null;

  return (
    <div className="flex items-center justify-end gap-4 px-10 py-4 bg-transparent">        
              
        <ModeToggle />
        
        <NotificationDropdown />

        <AdminProfileMenu user={user} logout={logout} />
    </div>
  );
}
