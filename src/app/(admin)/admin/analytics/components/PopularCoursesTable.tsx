"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PopularCourse } from "@/features/admin/types/analytics";
import { Star, Users, TrendingUp, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn, formatCurrency, formatNumber } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface PopularCoursesTableProps {
  courses: PopularCourse[];
}

export function PopularCoursesTable({ courses }: PopularCoursesTableProps) {
  const sortedCourses = [...courses].sort((a, b) => b.enrollments - a.enrollments);

  return (
    <Card className="pt-6 col-span-1 shadow-sm border-border/50 bg-card overflow-hidden">
      <CardHeader className="pb-3 border-b border-border/10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">Popular Courses</CardTitle>
          <Badge variant="outline" className="text-[10px]">
            <Eye className="h-3 w-3 mr-1" />
            Live Analytics
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border/10 bg-muted/5">
                <TableHead className="text-left py-3 px-6 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                  Course Title
                </TableHead>
                <TableHead className="text-left py-3 px-6 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                  Instructor
                </TableHead>
                <TableHead className="text-right py-3 px-6 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                  <div className="flex items-center justify-end gap-1">
                    <Users className="h-3 w-3" />
                    Enrollments
                  </div>
                </TableHead>
                <TableHead className="text-right py-3 px-6 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                  Revenue
                </TableHead>
                <TableHead className="text-right py-3 px-6 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                  <div className="flex items-center justify-end gap-1">
                    <Star className="h-3 w-3" />
                    Rating
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-border/10">
              {sortedCourses.map((course, idx) => (
                <TableRow 
                  key={course.courseId} 
                  className={cn(
                    "hover:bg-muted/30 transition-colors group border-b-0",
                    idx < 3 && "bg-blue-500/5"
                  )}
                >
                  <TableCell className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      {idx < 3 && (
                        <Badge 
                          variant="secondary" 
                          className="h-5 w-5 rounded-full p-0 flex items-center justify-center text-[10px] font-bold bg-blue-500 text-white"
                        >
                          #{idx + 1}
                        </Badge>
                      )}
                      <div>
                        <div className="font-semibold text-sm">{course.title}</div>
                        <div className="text-[10px] text-muted-foreground mt-0.5">
                          ID: {course.courseId.slice(0, 8)}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 px-6">
                    <span className="text-sm text-muted-foreground">{course.teacher}</span>
                  </TableCell>
                  <TableCell className="py-4 px-6 text-right">
                    <span className="font-semibold">{formatNumber(course.enrollments)}</span>
                  </TableCell>
                  <TableCell className="py-4 px-6 text-right">
                      {formatCurrency(course.revenue)}
                  </TableCell>
                  <TableCell className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-1">
                       <span className="font-semibold">{course.rating.toFixed(1)}</span>
                       <Star className="h-3 w-3 fill-primary text-primary" />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}