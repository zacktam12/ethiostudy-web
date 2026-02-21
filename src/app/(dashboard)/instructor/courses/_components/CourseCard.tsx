import React from "react";
import Link from "next/link";
import { 
  ChevronDown, Edit, Eye, Star, Users, DollarSign, BookOpen, CheckCircle, Clock 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AreaChart, Area, BarChart, Bar, Tooltip, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";
import { Course } from "./types";
import { mockEnrollmentData, mockRevenueData } from "./mockData";
import { StatWidget } from "./StatWidget";
import { StatusBadge } from "./StatusBadge";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border-border/50 hover:border-border">
      {/* Course Header / Basic Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between p-6 hover:bg-muted/10 transition-colors">
        <div className="space-y-1 md:w-1/2">
           <div className="flex items-center gap-3">
             <h3 className="font-semibold text-lg text-foreground truncate">{course.title}</h3>
             <StatusBadge status={course.status} />
           </div>
           <p className="text-sm text-muted-foreground flex items-center gap-1.5">
             <Clock className="h-3.5 w-3.5" />
             Created on {course.createdAt}
           </p>
        </div>
        
        <div className="flex items-center justify-between md:justify-end w-full md:w-auto mt-4 md:mt-0 gap-4">
          <div className="flex gap-4 mr-4 text-sm max-md:hidden">
            <div className="flex flex-col items-end">
              <span className="text-muted-foreground text-xs font-medium">Students</span>
              <span className="font-bold text-foreground">{course.stats.enrollments}</span>
            </div>
            <div className="w-px h-8 bg-border/60 mx-1" />
            <div className="flex flex-col items-end">
              <span className="text-muted-foreground text-xs font-medium">Revenue</span>
              <span className="font-bold text-foreground">${course.stats.totalRevenue.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
            <Button variant="outline" size="sm" className="h-8 gap-1.5" asChild>
              <Link href={`/instructor/courses/${course.id}/edit`}>
                <Edit className="h-3.5 w-3.5" /> Edit
              </Link>
            </Button>
            <Button variant="outline" size="sm" className="h-8 gap-1.5 text-muted-foreground hover:text-primary">
              <Eye className="h-3.5 w-3.5" /> View
            </Button>
            <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-muted-foreground hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/50" asChild>
               <Link href={`/instructor/courses/${course.id}/analytics`}>
                 <BarChart className="h-3.5 w-3.5" /> Analytics
               </Link>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

