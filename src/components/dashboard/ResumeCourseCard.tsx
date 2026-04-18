"use client";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight } from "lucide-react";
import { CourseImage } from "@/components/ui/course-image";
import Link from "next/link";

export interface ResumeCourse {
  id: string;
  category: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  progress: number;
  currentLesson: string;
}

interface ResumeCourseCardProps {
  course: ResumeCourse;
}

export function ResumeCourseCard({ course }: ResumeCourseCardProps) {
  return (
    <div className="flex flex-col md:flex-row bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm transition-all hover:shadow-md group">
      <div className="relative w-full md:w-2/5 xl:w-1/3 aspect-video md:aspect-auto min-h-[240px] bg-muted/30">
        <CourseImage
          src={course.thumbnailUrl}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-background/95 backdrop-blur-md text-foreground text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm border border-border/50 uppercase tracking-wider">
            In Progress
          </span>
        </div>
      </div>
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
        <div className="mb-6">
          <span className="text-primary font-bold text-xs uppercase tracking-widest">
            {course.category} • {course.currentLesson}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold mt-2 text-foreground group-hover:text-primary transition-colors leading-tight">{course.title}</h2>
          <p className="text-muted-foreground mt-3 line-clamp-2 text-sm leading-relaxed">
            {course.description || "Pick up exactly where you left off and continue developing your skills with this course."}
          </p>
        </div>

        <div className="space-y-3 mt-auto">
           <div className="flex justify-between items-center text-sm font-bold">
             <span className="text-foreground">Progress</span>
             <span className="text-primary">{course.progress}%</span>
           </div>
           <Progress value={course.progress} className="h-2.5 bg-secondary/50 rounded-full" indicatorClassName="bg-primary rounded-full transition-all duration-1000" />
        </div>

        <div className="mt-8 flex items-center justify-start">
          <Button asChild className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 rounded-xl shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 group/btn">
            <Link href={`/learn/${course.id}`}>
                Resume Learning <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
