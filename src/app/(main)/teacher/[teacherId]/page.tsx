"use client";

import { use } from "react";
import { mockTeacher } from "./_data/mockTeacher";
import { TeacherSidebar } from "./_components/teacher-sidebar";
import { TeacherStats } from "./_components/teacher-stats";
import { TeacherCourses } from "./_components/teacher-courses";

interface TeacherProfilePageProps {
  params: Promise<{ teacherId: string }>;
}

export default function TeacherProfilePage({ params }: TeacherProfilePageProps) {
  const resolvedParams = use(params);
  const teacher = mockTeacher;

  if (!teacher) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-muted-foreground">Teacher not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="flex flex-col-reverse md:flex-row gap-10 lg:gap-16">
          
          {/* Main Content (Left on Desktop) */}
          <main className="flex-1 min-w-0">
            <div className="pb-6 mb-8 border-b border-border">
              <span className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-3 block">
                Instructor
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 tracking-tight">
                {teacher.name}
              </h1>
              <p className="text-lg text-primary font-medium tracking-wide">
                {teacher.title}
              </p>
            </div>

            {/* Inline Stats */}
            <div className="mb-12">
              <TeacherStats teacher={teacher} />
            </div>

            {/* About Section */}
            <div className="mb-14">
              <h2 className="text-xl font-bold text-foreground mb-4">About me</h2>
              <div 
                 className="prose prose-slate dark:prose-invert max-w-none text-muted-foreground text-base/relaxed leading-loose"
                 dangerouslySetInnerHTML={{ __html: teacher.bio.replace(/\n/g, '<br />') }}
              />
            </div>

            {/* Courses Section */}
            <div>
              <h2 className="text-xl font-bold text-foreground mb-6">My Courses ({teacher.courses.length})</h2>
              <TeacherCourses teacher={teacher} />
            </div>
          </main>

          {/* Right Sidebar (Avatar & Links) */}
          <aside className="w-full md:w-64 lg:w-72 shrink-0 flex flex-col items-center md:items-start">
             <TeacherSidebar teacher={teacher} />
          </aside>
          
        </div>
      </div>
    </div>
  );
}