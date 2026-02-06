"use client";

import RoleGuard from "@/features/auth/components/RoleGuard";

export default function InstructorDashboard() {
  return (
    <RoleGuard allowedRoles={['TEACHER', 'INSTRUCTOR']}>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Instructor Dashboard</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
           <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
             <div className="flex flex-row items-center justify-between space-y-0 pb-2">
               <h3 className="tracking-tight text-sm font-medium">Total Courses</h3>
             </div>
             <div className="text-2xl font-bold">2</div>
           </div>
           <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
             <div className="flex flex-row items-center justify-between space-y-0 pb-2">
               <h3 className="tracking-tight text-sm font-medium">Total Students</h3>
             </div>
             <div className="text-2xl font-bold">124</div>
           </div>
           <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
             <div className="flex flex-row items-center justify-between space-y-0 pb-2">
               <h3 className="tracking-tight text-sm font-medium">Revenue (This Month)</h3>
             </div>
             <div className="text-2xl font-bold">$1,250.00</div>
           </div>
             <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
             <div className="flex flex-row items-center justify-between space-y-0 pb-2">
               <h3 className="tracking-tight text-sm font-medium">Course Rating</h3>
             </div>
             <div className="text-2xl font-bold">4.8</div>
           </div>
        </div>
      </div>
    </RoleGuard>
  );
}