import React from "react";
import Link from "next/link";
import { 
   Edit, Eye, Clock, 
  BarChart
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Course } from "./types";
import { StatusBadge } from "./StatusBadge";


interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow border-border bg-card text-card-foreground group">
      <div className="flex flex-col md:flex-row md:items-center justify-between p-4 sm:p-6 hover:bg-muted/50 transition-colors gap-4 md:gap-0">
        <div className="space-y-2 md:w-1/2">
           <div className="flex items-center gap-3 flex-wrap">
             <h3 className="font-semibold text-lg text-foreground truncate group-hover:text-primary transition-colors">{course.title}</h3>
             <StatusBadge status={course.status as any} />
           </div>
           <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1.5">
             <Clock className="h-3.5 w-3.5" />
             Created on {course.createdAt}
           </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between md:justify-end w-full md:w-auto gap-3 sm:gap-4">
          
          {course.status === 'PUBLISHED' && (
            <div className="flex justify-between sm:justify-start gap-4 text-sm sm:border-r border-border/60 sm:pr-4 bg-muted/30 sm:bg-transparent p-3 sm:p-0 rounded-lg sm:rounded-none">
              <div className="flex flex-col items-start sm:items-end">
                <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-bold">Students</span>
                <span className="font-bold text-foreground text-base sm:text-sm">{course.enrollments}</span>
              </div>
              <div className="w-px h-8 bg-border/60 mx-1 hidden sm:block" />
              <div className="flex flex-col items-end">
                <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-bold">Revenue</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 text-base sm:text-sm">ETB {course.revenue?.toLocaleString() ?? 0}</span>
              </div>
            </div>
          )}
          
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto" onClick={e => e.stopPropagation()}>
            
            {['DRAFT', 'PUBLISHED', 'REJECTED'].includes(course.status as string) && (
              <Button variant="outline" size="sm" className="flex-1 sm:flex-none h-9 sm:h-8 gap-1.5 hover:text-primary hover:border-primary/50 transition-colors" asChild>
                <Link href={`/instructor/courses/${course.id}/edit`}>
                  <Edit className="h-3.5 w-3.5" /> {course.status === 'DRAFT' ? 'Complete' : 'Edit'}
                </Link>
              </Button>
            )}

            {course.status !== 'DRAFT' && (
              <Button variant="outline" size="sm" className="flex-1 sm:flex-none h-9 sm:h-8 gap-1.5 text-muted-foreground hover:text-foreground transition-colors" asChild>
                <Link href={`/instructor/courses/${course.id}`}>
                  <Eye className="h-3.5 w-3.5" /> View
                </Link>
              </Button>
            )}

            {course.status === 'PUBLISHED' && (
              <Button variant="ghost" size="sm" className="w-full sm:w-auto h-9 sm:h-8 gap-1.5 text-primary hover:bg-primary/10 tracking-wide font-semibold mt-1 sm:mt-0" asChild>
                 <Link href={`/instructor/courses/${course.id}/analytics`}>
                   <BarChart className="h-3.5 w-3.5 fill-primary/20" /> Analytics
                 </Link>
              </Button>
            )}

          </div>
        </div>
      </div>
    </Card>
  );
}

