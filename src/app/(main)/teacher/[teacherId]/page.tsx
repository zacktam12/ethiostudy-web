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
    <div className="min-h-screen bg-background text-foreground pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          <aside className="w-full lg:w-72 shrink-0">
            <div className="lg:sticky lg:top-24">
              <TeacherSidebar teacher={teacher} />
            </div>
          </aside>

          <main className="flex-1 min-w-0 space-y-10 md:space-y-12">
            <div className="pb-6 md:pb-8 border-b border-border hidden lg:block">
              <span className="text-xs font-bold tracking-widest uppercase text-primary">
                Professional Instructor
              </span>
              <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-foreground">
                {teacher.name}
              </h1>
              <p className="mt-2 text-xl font-medium text-muted-foreground">
                {teacher.title}
              </p>
            </div>

            <section className="bg-card/50 border border-border/50 rounded-2xl p-6 md:p-8 shadow-sm">
              <TeacherStats teacher={teacher} />
            </section>

            <section className="space-y-4">
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                About {teacher.name}
              </h2>
              <div
                className="prose prose-slate dark:prose-invert max-w-none text-muted-foreground leading-relaxed text-sm md:text-base"
                dangerouslySetInnerHTML={{
                  __html: teacher.bio.replace(/\n/g, "<br />"),
                }}
              />
            </section>

            <section className="space-y-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                  Courses <span className="text-muted-foreground font-normal ml-2">({teacher.courses.length})</span>
                </h2>
              </div>
              <TeacherCourses teacher={teacher} />
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}