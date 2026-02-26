"use client";

import AdminSidebar from "../components/AdminSidebar";
import AdminTopBar from "../components/AdminTopbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  
  return (
    <div>
      <div className="flex h-screen bg-muted/40 overflow-hidden">
        <AdminSidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
                  <AdminTopBar />
                  <main className="flex-1 overflow-y-auto p-8">{children}</main>
                </div>
      </div>
    </div>
  );
}
