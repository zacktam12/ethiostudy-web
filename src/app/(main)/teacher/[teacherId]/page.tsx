"use client";

import { use } from "react";
import { useTeacherProfile } from "@/features/teacher/hooks/useTeacherProfile";
import { TeacherSidebar } from "./_components/teacher-sidebar";
import { TeacherStats } from "./_components/teacher-stats";
import { TeacherCourses } from "./_components/teacher-courses";
import { Loader2 } from "lucide-react";

interface TeacherProfilePageProps {
  params: Promise<{ teacherId: string }>;
}

export default function TeacherProfilePage({ params }: TeacherProfilePageProps) {
  const resolvedParams = use(params);
  const teacherId = resolvedParams.teacherId;

  const { data: response, isLoading, error } = useTeacherProfile(teacherId);

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">
          Loading instructor profile...
        </p>
      </div>
    );
  }

  if (error || !response?.success) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-2">
          <p className="text-lg font-semibold text-destructive">
            {error instanceof Error ? error.message : "Teacher profile not found"}
          </p>
          <p className="text-sm text-muted-foreground">
            Please try again later.
          </p>
        </div>
      </div>
    );
  }

  const teacher = response.data;

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Page Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">

        {/* Layout */}
        <div className="flex flex-col-reverse md:flex-row gap-12 lg:gap-16">

          {/* Main Content */}
          <main className="flex-1 min-w-0 space-y-12">

            {/* Header */}
            <div className="pb-8 border-b border-border">

              <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                Instructor
              </span>

              <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
                {teacher.name}
              </h1>

              <p className="mt-2 text-lg font-medium text-primary">
                {teacher.title}
              </p>

            </div>

            {/* Stats */}
            <section className="pt-2">
              <TeacherStats teacher={teacher} />
            </section>

            {/* About */}
            <section className="space-y-4">

              <h2 className="text-xl font-bold tracking-tight">
                About me
              </h2>

              <div
                className="prose prose-slate dark:prose-invert max-w-none text-muted-foreground leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: teacher.bio.replace(/\n/g, "<br />"),
                }}
              />

            </section>

            {/* Courses */}
            <section className="space-y-6">

              <div className="flex items-center justify-between">

                <h2 className="text-xl font-bold tracking-tight">
                  My Courses ({teacher.courses.length})
                </h2>

              </div>

              <TeacherCourses teacher={teacher} />

            </section>

          </main>

          {/* Sidebar */}
          <aside className="w-full md:w-64 lg:w-72 shrink-0">

            <div className="md:sticky md:top-24">
              <TeacherSidebar teacher={teacher} />
            </div>

          </aside>

        </div>

      </div>
    </div>
  );
}