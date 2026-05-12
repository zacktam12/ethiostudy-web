"use client";

import React from "react";
import { 
  Star, 
  BookOpen, 
  TrendingUp, 
  Users,
  Award,
  ArrowUpRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TeacherAnalyticsData } from "@/features/teacher/types";

export function RatingsTab({ analyticsData }: { analyticsData: TeacherAnalyticsData }) {
  const averageRating = analyticsData.stats?.averageRating ?? analyticsData.averageRating ?? 0;
  const courseStats = analyticsData.courseStats || [];
  const totalEnrollments = analyticsData.stats?.totalEnrollments ?? analyticsData.totalEnrollments ?? 0;

  return (
    <div className="space-y-6">
      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Global Rating Card */}
        <Card className="border-border/50 shadow-sm hover:shadow-md transition-all">
          <CardHeader className="p-4 sm:p-6 pb-2">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-md bg-amber-500/10 shrink-0">
                <Star className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500 fill-amber-500" />
              </div>
              <CardTitle className="text-sm sm:text-base font-semibold">Global Instructor Rating</CardTitle>
            </div>
            <CardDescription className="text-xs sm:text-sm">Average across all courses</CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 sm:pt-0">
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold text-foreground">{averageRating.toFixed(1)}</div>
              <div className="flex flex-col">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      className={`h-4 w-4 ${star <= Math.floor(averageRating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/20"}`} 
                    />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">Lifetime Score</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Badge Card */}
        <Card className="border-border/50 shadow-sm hover:shadow-md transition-all">
          <CardHeader className="p-4 sm:p-6 pb-2">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-md bg-emerald-500/10 shrink-0">
                <Award className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-500" />
              </div>
              <CardTitle className="text-sm sm:text-base font-semibold">Instructor Status</CardTitle>
            </div>
            <CardDescription className="text-xs sm:text-sm">Current standing based on feedback</CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 sm:pt-0">
            <div className="flex items-center gap-2">
              <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 hover:bg-emerald-500/20 px-3 py-1 font-bold text-xs uppercase tracking-wider">
                {averageRating >= 4.5 ? "Top Rated" : averageRating >= 4.0 ? "Excellent" : "Professional"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm hover:shadow-md transition-all">
          <CardHeader className="p-4 sm:p-6 pb-2">
            <div className="flex items-center gap-3">
              <div className="p-1.5 rounded-md bg-blue-500/10 shrink-0">
                <Users className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500" />
              </div>
              <CardTitle className="text-sm sm:text-base font-semibold">Student Reach</CardTitle>
            </div>
            <CardDescription className="text-xs sm:text-sm">Total interaction volume</CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 sm:pt-0">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-foreground">{totalEnrollments.toLocaleString()}</div>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Active Learners</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Course Breakdown Table */}
      <Card className="border-border/50 shadow-sm overflow-hidden">
        <CardHeader className="p-4 sm:p-6 flex flex-row items-center justify-between gap-4 border-b border-border/50">
          <div className="min-w-0">
            <CardTitle className="text-sm sm:text-lg font-semibold truncate">Course-wise Ratings</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Detailed rating breakdown per course</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/30">
                <tr>
                  <th className="px-6 py-4 text-left font-bold tracking-widest uppercase">Course Title</th>
                  <th className="px-6 py-4 text-center font-bold tracking-widest uppercase">Students</th>
                  <th className="px-6 py-4 text-right font-bold tracking-widest uppercase">Rating</th>
                </tr>
              </thead>
              <tbody>
                {courseStats.sort((a,b) => b.rating - a.rating).map((course, i) => (
                  <tr key={course.courseId} className="border-b border-border/30 hover:bg-muted/10 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shrink-0">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <p className="font-semibold text-foreground truncate max-w-[200px] sm:max-w-md">{course.title}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-muted-foreground font-medium">{course.enrollments.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="flex items-center gap-1.5 font-bold text-foreground bg-amber-500/5 px-3 py-1 rounded-full border border-amber-500/10">
                          <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                          <span>{course.rating.toFixed(1)}</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
