"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { CourseImage } from "@/components/ui/course-image";
import Link from "next/link";

export interface EnrolledCourse {
  id: string;
  category: string;
  categoryColor?: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  instructor?: string;
}

interface CourseProgressCardProps {
  course: EnrolledCourse;
}

export function CourseProgressCard({ course }: CourseProgressCardProps) {
  return (
    <div className="group flex flex-col h-full bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-primary/30 hover:-translate-y-1">
      <div className="relative h-36 md:h-48 w-full overflow-hidden bg-muted/30">
        <CourseImage
          src={course.thumbnailUrl}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="flex flex-col flex-1 p-4 md:p-5">
         <div className="space-y-1.5 mb-3">
            <span className={`text-[9px] font-bold uppercase tracking-widest ${course.categoryColor || "text-primary"}`}>
                {course.category}
            </span>
            <Link href={`/courses/${course.id}`} className="block">
                <h3 className="font-bold text-base md:text-lg leading-tight text-foreground group-hover:text-primary transition-colors line-clamp-1">{course.title}</h3>
            </Link>
            <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 leading-relaxed">{course.description}</p>
        </div>
        
        <div className="mt-auto space-y-2 pt-3 border-t border-border/50">
            <div className="flex justify-between text-xs font-bold text-muted-foreground">
                <span className="text-foreground">{course.progress}% Completed</span>
                <span>{course.completedLessons}/{course.totalLessons} Lessons</span>
            </div>
            <Progress value={course.progress} className="h-2 bg-secondary/50 rounded-full" indicatorClassName="bg-primary rounded-full transition-all duration-1000" />
        </div>

        <Button asChild variant="outline" className={`w-full mt-4 font-bold rounded-xl h-10 transition-all duration-300 ${course.progress > 0 ? "border-border/50 hover:bg-primary/5 hover:text-primary hover:border-primary/30" : "text-primary border-primary/20 hover:bg-primary hover:text-primary-foreground"}`}>
            <Link href={`/learn/${course.id}`}>
                {course.progress === 100 ? "Review Course" : (course.progress > 0 ? "Continue Learning" : "Start Learning")}
            </Link>
        </Button>
      </div>
    </div>
  );
}
