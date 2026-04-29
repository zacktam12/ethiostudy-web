"use client";

import { PublicTeacherProfile } from "@/features/teacher/types";

interface TeacherStatsProps {
  teacher: PublicTeacherProfile;
}

export function TeacherStats({ teacher }: TeacherStatsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
      <div className="flex flex-col items-center md:items-start space-y-1">
        <span className="text-2xl md:text-3xl font-black text-foreground">
          {teacher.stats.totalStudents.toLocaleString()}
        </span>
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground text-center md:text-left">
          Total Students
        </span>
      </div>
      <div className="flex flex-col items-center md:items-start space-y-1">
        <span className="text-2xl md:text-3xl font-black text-foreground">
          {teacher.stats.totalReviews.toLocaleString()}
        </span>
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground text-center md:text-left">
          Reviews
        </span>
      </div>
      <div className="flex flex-col items-center md:items-start space-y-1">
        <span className="text-2xl md:text-3xl font-black text-foreground">
          {teacher.stats.averageRating}
        </span>
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground text-center md:text-left">
          Avg Rating
        </span>
      </div>
      <div className="flex flex-col items-center md:items-start space-y-1">
        <span className="text-2xl md:text-3xl font-black text-foreground">
          {teacher.stats.activeCourses}
        </span>
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground text-center md:text-left">
          Courses
        </span>
      </div>
    </div>
  );
}