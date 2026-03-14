"use client";

import { use } from "react";
import { useTeacherProfile } from "@/features/teacher/hooks/useTeacherProfile";
import { TeacherSidebar } from "@/app/(main)/teacher/[teacherId]/_components/teacher-sidebar";
import { TeacherStats } from "@/app/(main)/teacher/[teacherId]/_components/teacher-stats";
import { TeacherCourses } from "@/app/(main)/teacher/[teacherId]/_components/teacher-courses";
import { Loader2, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import RoleGuard from "@/features/auth/components/RoleGuard";
import { Badge } from "@/components/ui/badge";

interface AdminTeacherPageProps {
  params: Promise<{ id: string }>;
}

export default function AdminTeacherPage({ params }: AdminTeacherPageProps) {
  const resolvedParams = use(params);
  const teacherId = resolvedParams.id;

  const { data: response, isLoading, error } = useTeacherProfile(teacherId);

  if (isLoading) {
    return (
      <RoleGuard allowedRoles={['ADMIN']}>
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-muted-foreground animate-pulse">
            Loading teacher profile...
          </p>
        </div>
      </RoleGuard>
    );
  }

  if (error || !response?.success) {
    return (
      <RoleGuard allowedRoles={['ADMIN']}>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center space-y-4">
            <p className="text-lg font-semibold text-destructive">
              {error instanceof Error ? error.message : "Teacher profile not found"}
            </p>
            <Button asChild variant="outline">
              <Link href="/admin/payouts">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Payouts
              </Link>
            </Button>
          </div>
        </div>
      </RoleGuard>
    );
  }

  const teacher = response.data;

  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <div className="space-y-6 pb-12 overflow-x-hidden">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" size="sm" asChild className="-ml-2 text-muted-foreground">
            <Link href="/admin/payouts">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Payouts
            </Link>
          </Button>
          
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 gap-1 px-3 py-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin View
            </Badge>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col-reverse md:flex-row gap-12 lg:gap-16">
            <main className="flex-1 min-w-0 space-y-12">
              <div className="pb-8 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                      Instructor Profile
                    </span>
                    <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
                      {teacher.name}
                    </h1>
                    <p className="mt-2 text-lg font-medium text-primary">
                      {teacher.title}
                    </p>
                  </div>
                </div>
              </div>
              
              <section className="pt-2">
                <TeacherStats teacher={teacher} />
              </section>
              
              <section className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight">
                  About {teacher.name}
                </h2>
                <div
                  className="prose prose-slate dark:prose-invert max-w-none text-muted-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: teacher.bio.replace(/\n/g, "<br />"),
                  }}
                />
              </section>
              
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold tracking-tight">
                    Courses ({teacher.courses.length})
                  </h2>
                </div>
                <TeacherCourses teacher={teacher} />
              </section>
            </main>

            <aside className="w-full md:w-64 lg:w-72 shrink-0">
              <div className="md:sticky md:top-24">
                <TeacherSidebar teacher={teacher} />
                
                {/* Admin Actions placeholder */}
                <div className="mt-8 p-4 rounded-xl border border-dashed border-border/60 bg-muted/20">
                   <h3 className="text-sm font-bold mb-3">Admin Controls</h3>
                   <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start h-9" disabled>
                        Verify Instructor
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start h-9 text-red-600 hover:text-red-700 hover:bg-red-50" disabled>
                        Deactivate Account
                      </Button>
                   </div>
                   <p className="text-[10px] text-muted-foreground mt-3 italic text-center">
                     Full admin controls coming soon
                   </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}


