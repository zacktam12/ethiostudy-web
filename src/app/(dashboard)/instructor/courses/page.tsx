"use client";

import RoleGuard from "@/features/auth/components/RoleGuard";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function InstructorCoursesPage() {
  return (
    <RoleGuard allowedRoles={['TEACHER']}>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
            <Link href="/instructor/courses/new">
            <Button className="bg-[#20B486] hover:bg-[#188e6b]">
                Create New Course
            </Button>
            </Link>
        </div>

       
        </div>
    </RoleGuard>
  );
}
