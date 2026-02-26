"use client";

import { Bell } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ModeToggle } from "@/components/common/ThemeToggle";
import AdminProfileMenu from "./AdminProfileMenu";

export default function AdminTopBar() {
  const { user, logout } = useAuth();


  if (!user) return null;

  return (
    <div className="flex items-center justify-end gap-4 px-10 py-4 bg-transparent">        
              
        <ModeToggle />
        
        <button className="relative p-2 hover:bg-muted rounded-full transition-colors cursor-pointer">
            <Bell className="h-5 w-5 text-muted-foreground" />
             {/* Placeholder for notification badge logic if needed, keeping it static for now as per previous header */}
            <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-blue-600 border border-background" />
            <span className="sr-only">Notifications</span>
        </button>

        <AdminProfileMenu user={user} logout={logout} />
    </div>
  );
}
