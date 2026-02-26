"use client";

import RoleGuard from "@/features/auth/components/RoleGuard";

export default function AdminDashboard() {
  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
           <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
             <div className="flex flex-row items-center justify-between space-y-0 pb-2">
               <h3 className="tracking-tight text-sm font-medium">Total Users</h3>
             </div>
             <div className="text-2xl font-bold">0</div>
           </div>
           <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
             <div className="flex flex-row items-center justify-between space-y-0 pb-2">
               <h3 className="tracking-tight text-sm font-medium">Active Instructors</h3>
             </div>
             <div className="text-2xl font-bold">0</div>
           </div>
             <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
             <div className="flex flex-row items-center justify-between space-y-0 pb-2">
               <h3 className="tracking-tight text-sm font-medium">System Status</h3>
             </div>
             <div className="text-2xl font-bold text-green-600">Healthy</div>
           </div>
        </div>
      </div>
    </RoleGuard>
  );
}
