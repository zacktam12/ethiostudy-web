"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { CourseImage } from "@/components/ui/course-image";

export interface EnrolledCourse {
  id: string;
  category: string;
  categoryColor?: string; // e.g., "text-green-600" or just the color name to map to a class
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
  // Map category color logic or pass classes directly. 
  // For simplicity, assuming categoryColor is a Tailwind text class string like "text-green-600" or "text-orange-500"
  
  
  return (
    <Card className="group flex flex-col h-full bg-card rounded-xl border border-border overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="relative h-48 w-full overflow-hidden">
        <CourseImage
          src={course.thumbnailUrl}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <CardContent className="flex flex-col flex-1 p-5 gap-3">
         <div className="space-y-1">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${course.categoryColor || "text-primary"}`}>
                {course.category}
            </span>
            <h3 className="font-bold text-lg leading-tight text-foreground">{course.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
        </div>
        
        <div className="mt-auto space-y-3 pt-2">
            <div className="flex justify-between text-xs font-semibold text-muted-foreground">
                <span>{course.progress}% Completed</span>
                <span>{course.completedLessons}/{course.totalLessons} Lessons</span>
            </div>
            {/* Using primary color for progress bar consistent with theme */}
            <Progress value={course.progress} className="h-1.5 bg-secondary" indicatorClassName="bg-primary" />
        </div>

        {/* Design doesn't show a button on the card in the "Your Courses" grid image explicitly, 
            or it shows "Start Learning" at the bottom. 
            The image shows a "Start Learning" button for the Physics card.
            Let's add the button.
        */}
        <Button variant="outline" className={`w-full mt-2 font-semibold hover:bg-primary/5 hover:text-primary ${course.progress > 0 ? "" : "text-primary border-primary/20 "}`}>
            {course.progress > 0 ? "Continue Learning" : "Start Learning"}
        </Button>
      </CardContent>
    </Card>
  );
}
