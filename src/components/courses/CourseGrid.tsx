"use client";

import { CourseCard, CourseCardProps } from "@/components/dashboard/CourseCard";
import { AlertCircle } from "lucide-react";

interface CourseGridProps {
  courses: CourseCardProps[];
}

export function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="bg-muted h-16 w-16 rounded-full flex items-center justify-center mb-4">
             <AlertCircle className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold">No courses found</h3>
        <p className="text-muted-foreground mt-2 max-w-sm">
          We couldn't find any courses matching your current filters. Try adjusting your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
