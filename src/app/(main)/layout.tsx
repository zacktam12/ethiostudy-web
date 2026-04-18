"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "@/features/auth/hooks/useAuth";
import Header from "@/components/common/Header";
import TeacherTopBar from "@/components/dashboard/TeacherTopBar";
import InstructorSidebar from "@/components/dashboard/InstructorSidebar";
import Footer from "@/components/common/Footer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user } = useAuth();
  
  const isTeacherPath = pathname?.startsWith("/instructor");

  const isTeacherLayout = isTeacherPath;

  if (isTeacherLayout) {
    return (
      <div>
      <div className="flex h-screen bg-muted/40 overflow-hidden">
        <InstructorSidebar />
        
        <div className="flex flex-1 flex-col overflow-hidden">
          <TeacherTopBar />
          <main className="flex-1 overflow-y-auto p-8">{children}</main>
        </div>
      </div>
      <Footer/>
    </div>
      
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex flex-1 bg-muted/40">
          <main className="flex-1 overflow-visible">{children}</main>
        </div>
        <Footer/>
      </div>
  );
}
