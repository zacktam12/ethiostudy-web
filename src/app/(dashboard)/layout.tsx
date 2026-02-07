"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "@/features/auth/hooks/useAuth";
import Header from "@/components/common/Header";
import TeacherTopBar from "@/components/dashboard/TeacherTopBar";
import InstructorSidebar from "@/components/dashboard/InstructorSidebar";
import AdminSidebar from "@/components/dashboard/AdminSidebar";
import Footer from "@/components/common/Footer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user } = useAuth();
  
  const isStudentPath = pathname?.startsWith("/student");
  // const isProfilePath = pathname?.startsWith("/profile"); // Profile is shared
  const isAdminPath = pathname?.startsWith("/admin");
  const isInstructorPath = pathname?.startsWith("/instructor");

  // Determine which layout to show
  // Admin Sidebar for admin routes or admin role
  const showAdminSidebar = isAdminPath || (user?.role === 'ADMIN' && !isStudentPath);
  
  // Instructor Sidebar for instructor routes or instructor/teacher role (if not admin)
  const showInstructorSidebar = !showAdminSidebar && (isInstructorPath || (user?.role === 'TEACHER' && !isStudentPath) || (user?.role === 'INSTRUCTOR' && !isStudentPath));

  // Student layout serves as default or specific student path
  const isStudentLayout = isStudentPath || (!showAdminSidebar && !showInstructorSidebar);

  if (isStudentLayout) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        {/* No sidebar for student as requested, just main content area */}
        <div className="flex flex-1 bg-muted/40">
          <main className="flex-1 overflow-y-auto p-8">{children}</main>
        </div>
        <Footer/>
      </div>
    );
  }

  return (
    <div>
      <div className="flex h-screen bg-muted/40 overflow-hidden">
        {showAdminSidebar && <AdminSidebar />}
        {showInstructorSidebar && <InstructorSidebar />}
        
        <div className="flex flex-1 flex-col overflow-hidden">
          <TeacherTopBar />
          <main className="flex-1 overflow-y-auto p-8">{children}</main>
        </div>
      </div>
      <Footer/>
    </div>
  );
}
