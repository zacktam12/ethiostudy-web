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
      <div className="relative aspect-video w-full overflow-hidden bg-muted/30">
        <CourseImage
          src={course.thumbnailUrl}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="flex flex-col flex-1 p-3.5 md:p-5">
         <div className="space-y-1 md:space-y-1.5 mb-3">
            <div className="min-h-[14px]">
              <span className={`text-[9px] md:text-[10px] font-bold uppercase tracking-widest ${course.categoryColor || "text-primary"}`}>
                  {course.category}
              </span>
            </div>
            <Link href={`/courses/${course.id}`} className="block">
                <h3 className="font-bold text-[15px] md:text-[17px] leading-tight text-foreground group-hover:text-primary transition-colors line-clamp-1 min-h-[22px] md:min-h-[24px]">
                  {course.title}
                </h3>
            </Link>
            <p className="text-[11px] md:text-[13px] text-muted-foreground line-clamp-1 leading-relaxed min-h-[16px] md:min-h-[18px]">
              {course.description}
            </p>
        </div>
        
        <div className="mt-auto space-y-2 pt-3 border-t border-border/50">
            <div className="flex justify-between text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-tight">
                <span className="text-foreground">{course.progress}% Completed</span>
            </div>
            <Progress value={course.progress} className="h-1.5 md:h-2 bg-secondary/50 rounded-full" indicatorClassName="bg-primary rounded-full transition-all duration-1000" />
        </div>

        <Button asChild variant="outline" className={`w-full mt-4 font-bold rounded-xl h-9 md:h-10 text-[12px] md:text-sm transition-all duration-300 ${course.progress > 0 ? "border-border/50 hover:bg-primary/5 hover:text-primary hover:border-primary/30" : "text-primary border-primary/20 hover:bg-primary hover:text-primary-foreground"}`}>
            <Link href={`/learn/${course.id}`}>
                {course.progress === 100 ? "Review Course" : (course.progress > 0 ? "Continue Learning" : "Start Learning")}
            </Link>
        </Button>
      </div>
    </div>
  );
}
