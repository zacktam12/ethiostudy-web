"use client";

import { useState } from "react";
import { PublicTeacherProfile, PublicTeacherCourse } from "@/features/teacher/types";
import { Star, Users } from "lucide-react";
import { CourseImage } from "@/components/ui/course-image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TeacherCoursesProps {
  teacher: PublicTeacherProfile;
}

export function TeacherCourses({ teacher }: TeacherCoursesProps) {
  const allCourses = teacher.courses;
  const [displayCount, setDisplayCount] = useState(3); // Start with 1 row of 3

  const handleSeeMore = () => {
    setDisplayCount((prev) => Math.min(prev + 3, allCourses.length));
  };

  const renderCourseCard = (course: PublicTeacherCourse) => {
    return (
      <Link href={`/courses/${course.id}`} key={course.id} className="group h-full">
        <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-all h-full flex flex-col">
          <div className="relative aspect-video overflow-hidden bg-muted">
            <CourseImage
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <Badge className="absolute top-3 right-3 bg-background/95 backdrop-blur-sm text-foreground hover:bg-background border-none font-semibold px-2 py-0.5">
              ETB {course.price}
            </Badge>
          </div>
          
          <div className="p-4 flex flex-col flex-1">
            <div className="flex items-start justify-between mb-2">
              <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-wider bg-secondary/70">
                {course.category}
              </Badge>
              {course.isPopular && (
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-transparent text-[10px] uppercase tracking-wider font-bold">
                  Popular
                </Badge>
              )}
            </div>
            
            <h3 className="font-bold text-foreground line-clamp-2 leading-tight mb-3 group-hover:text-primary transition-colors flex-1 text-[15px]">
              {course.title}
            </h3>
            
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-1 text-sm">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span className="font-bold text-foreground">{course.rating}</span>
                <span className="text-muted-foreground text-xs font-semibold">({course.reviewsCount})</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-semibold">
                <Users className="w-3.5 h-3.5" />
                {course.studentsCount.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {allCourses.slice(0, displayCount).map(renderCourseCard)}
      </div>
      
      {displayCount < allCourses.length && (
        <div className="mt-8 flex justify-center lg:justify-start">
           <Button 
             variant="default"
             onClick={handleSeeMore}
             className="px-8 font-semibold w-full sm:w-auto"
           >
             See More Courses
           </Button>
        </div>
      )}
    </div>
  );
}