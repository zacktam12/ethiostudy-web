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
    <Card className="overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border-border/50 hover:border-primary/30 group">
      <div className="flex flex-col md:flex-row md:items-center justify-between p-6 hover:bg-muted/10 transition-colors">
        <div className="space-y-2 md:w-1/2">
           <div className="flex items-center gap-3">
             <h3 className="font-extrabold text-xl text-foreground truncate group-hover:text-primary transition-colors">{course.title}</h3>
             <StatusBadge status={course.status as any} />
           </div>
           <p className="text-sm text-muted-foreground flex items-center gap-1.5">
             <Clock className="h-3.5 w-3.5" />
             Created on {course.createdAt}
           </p>
        </div>
        
        <div className="flex items-center justify-between md:justify-end w-full md:w-auto mt-4 md:mt-0 gap-4">
          
          {course.status === 'PUBLISHED' && (
            <div className="flex gap-4 text-sm max-md:hidden border-r border-border/60 pr-4">
              <div className="flex flex-col items-end">
                <span className="text-muted-foreground text-xs font-medium">Students</span>
                <span className="font-bold text-foreground">{course.enrollments}</span>
              </div>
              <div className="w-px h-8 bg-border/60 mx-1" />
              <div className="flex flex-col items-end">
                <span className="text-muted-foreground text-xs font-medium">Revenue</span>
                <span className="font-bold text-foreground">ETB {course.revenue?.toLocaleString() ?? 0}</span>
              </div>
            </div>
          )}
          
          <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
            
            
            {['DRAFT', 'PUBLISHED', 'REJECTED'].includes(course.status as string) && (
              <Button variant="outline" size="sm" className="h-8 gap-1.5 hover:text-primary hover:border-primary/50 transition-colors" asChild>
                <Link href={`/instructor/courses/${course.id}/edit`}>
                  <Edit className="h-3.5 w-3.5" /> {course.status === 'DRAFT' ? 'Complete Course' : 'Edit'}
                </Link>
              </Button>
            )}

            
            {course.status !== 'DRAFT' && (
              <Button variant="outline" size="sm" className="h-8 gap-1.5 text-muted-foreground hover:text-foreground transition-colors" asChild>
                <Link href={`/instructor/courses/${course.id}`}>
                  <Eye className="h-3.5 w-3.5" /> View
                </Link>
              </Button>
            )}

            
            {course.status === 'PUBLISHED' && (
              <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-primary hover:bg-primary/10 tracking-wide font-semibold" asChild>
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

