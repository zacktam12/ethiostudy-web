"use client";

import { PublicTeacherProfile } from "@/features/teacher/types";
import { Users, Star, PlayCircle } from "lucide-react";

interface TeacherStatsProps {
  teacher: PublicTeacherProfile;
}

export function TeacherStats({ teacher }: TeacherStatsProps) {
  return (
    <div className="flex flex-wrap gap-10">

      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-wide text-muted-foreground font-semibold mb-1">
          Total Students
        </span>

        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          <span className="text-2xl font-bold">
            {teacher.stats.totalStudents.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-wide text-muted-foreground font-semibold mb-1">
          Reviews
        </span>

        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 fill-amber-500 text-amber-500" />

          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold">
              {teacher.stats.averageRating}
            </span>

            <span className="text-sm text-muted-foreground">
              ({teacher.stats.totalReviews} ratings)
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-wide text-muted-foreground font-semibold mb-1">
          Courses
        </span>

        <div className="flex items-center gap-2">
          <PlayCircle className="w-4 h-4 text-primary" />
          <span className="text-2xl font-bold">
            {teacher.stats.activeCourses}
          </span>
        </div>
      </div>

    </div>
  );
}