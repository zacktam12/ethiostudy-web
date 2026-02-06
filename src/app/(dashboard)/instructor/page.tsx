"use client";

import RoleGuard from "@/features/auth/components/RoleGuard";

export default function InstructorDashboardPage() {
  return (
    <RoleGuard allowedRoles={['TEACHER', 'INSTRUCTOR']}>
      <div className="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4 text-red-600">Instructor Dashboard</h1>
        <p>Welcome, Instructor. This area is restricted to instructor users only.</p>
      </div>
    </RoleGuard>
  );
}