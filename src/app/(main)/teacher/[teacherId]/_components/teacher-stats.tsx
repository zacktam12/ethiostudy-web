"use client";

import { Teacher } from "../_data/mockTeacher";
import { Users, Star, Award, PlayCircle } from "lucide-react";

interface TeacherStatsProps {
  teacher: Teacher;
}

export function TeacherStats({ teacher }: TeacherStatsProps) {
  return (
    <div className="flex flex-wrap gap-6 md:gap-10">
      <div className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
          Total Students
        </span>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          <span className="text-xl font-bold text-foreground">
            {teacher.stats.totalStudents.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
          Reviews
        </span>
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-foreground">{teacher.stats.averageRating}</span>
            <span className="text-sm text-muted-foreground">({teacher.stats.totalReviews} ratings)</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
          Courses
        </span>
        <div className="flex items-center gap-2">
          <PlayCircle className="w-4 h-4 text-primary" />
          <span className="text-xl font-bold text-foreground">
            {teacher.stats.activeCourses}
          </span>
        </div>
      </div>
      
      <div className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
          Experience
        </span>
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-primary" />
          <span className="text-xl font-bold text-foreground">
            {teacher.stats.experience}
          </span>
        </div>
      </div>
    </div>
  );
}