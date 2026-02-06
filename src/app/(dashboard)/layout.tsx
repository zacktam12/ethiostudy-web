"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "@/features/auth/hooks/useAuth";
import Header from "@/components/common/Header";
import TeacherTopBar from "@/components/dashboard/TeacherTopBar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Footer from "@/components/common/Footer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user } = useAuth();
  
  const isStudentPath = pathname?.startsWith("/student");
  const isProfilePath = pathname?.startsWith("/profile");
  
  // Show student layout if:
  // 1. We are on a /student path
  // 2. We are on /profile path AND the user is a STUDENT (or not logged in yet/loading, default to student view)
  const isStudentLayout = isStudentPath || (isProfilePath && (user?.role === 'STUDENT' || !user));
 
  if (isStudentLayout) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex flex-1 bg-gray-100">
          <DashboardSidebar />
          <main className="flex-1 overflow-y-auto p-8">{children}</main>
        </div>
        <Footer/>
      </div>
    );
  }

  return (
    <div >

    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <DashboardSidebar />
      <div>
        
      </div>
      <div className="flex flex-1 flex-col overflow-hidden">
        {!pathname?.startsWith("/admin") && <TeacherTopBar />}
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
    <Footer/>
    </div>
  );
}
