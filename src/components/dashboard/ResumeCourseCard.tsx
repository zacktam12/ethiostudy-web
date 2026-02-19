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
    <div className="flex flex-col md:flex-row bg-card rounded-xl overflow-hidden border border-border shadow-sm transition-all hover:shadow-md">
      <div className="relative w-full md:w-1/3 aspect-video md:aspect-auto min-h-[200px]">
        <CourseImage
          src={course.thumbnailUrl}
          alt={course.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute top-4 left-4 bg-black/80 text-white text-xs font-semibold px-2 py-1 rounded">
          In Progress
        </div>
      </div>
      <div className="flex-1 p-6 flex flex-col justify-center space-y-4">
        <div>
          <span className="text-primary font-bold text-sm uppercase tracking-wide">
            {course.category} • {course.currentLesson}
          </span>
          <h2 className="text-3xl font-bold mt-2 text-foreground">{course.title}</h2>
          <p className="text-muted-foreground mt-2 line-clamp-2">
            {course.description}
          </p>
        </div>

        <div className="space-y-2">
           <div className="flex justify-between items-center text-sm font-medium">
             <span>Progress</span>
             <span className="text-primary">{course.progress}%</span>
           </div>
           <Progress value={course.progress} className="h-2 bg-secondary" indicatorClassName="bg-primary" />
        </div>

        <div>
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 rounded-lg shadow-md transition-all">
            <Link href={`/courses/${course.id}/learn`}>
                Resume Learning <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
