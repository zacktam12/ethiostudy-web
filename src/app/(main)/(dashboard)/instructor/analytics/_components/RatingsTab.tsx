"use client";

import React from "react";
import { Star, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { mockReviews } from "./mockAnalsisData";
import { TeacherAnalyticsData } from "@/features/teacher/types";

export function RatingsTab({ analyticsData }: { analyticsData: TeacherAnalyticsData }) {
  const averageRating = analyticsData.stats?.averageRating ?? analyticsData.averageRating ?? 0;
  const courseStats = analyticsData.courseStats || [];

  return (
    <div className="pt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="pt-6 border-border/50 shadow-sm flex flex-col">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Teacher Global Rating</CardTitle>
          <CardDescription>Aggregate performance</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 flex-1 flex flex-col">
          <div className="flex flex-col items-center justify-center p-6 bg-amber-500/5 rounded-xl border border-amber-500/10 mb-6">
            <div className="text-5xl font-bold text-foreground mb-2">{averageRating.toFixed(1)}</div>
            <div className="flex items-center gap-1 mb-3">
              {Array(5).fill(0).map((_, i) => (
                <Star key={i} className={`h-6 w-6 ${i < Math.floor(averageRating) ? 'fill-amber-500 text-amber-500' : 'text-muted-foreground/30'}`} />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Course-wise Ratings</h4>
            {courseStats
              .sort((a,b) => b.rating - a.rating)
              .map(course => (
              <div key={course.courseId} className="flex items-center justify-between text-sm py-2 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground font-medium truncate w-32" title={course.title}>{course.title}</span>
                </div>
                <div className="flex items-center gap-1 font-semibold">
                  <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                  {course.rating.toFixed(1)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="pt-6 lg:col-span-2 border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Recent Reviews</CardTitle>
          <CardDescription>Latest feedback from your students (Mock Data until API ready)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockReviews.map((review) => (
              <div key={review.id} className="p-4 rounded-xl border border-border/50 hover:bg-muted/30 transition-colors">
                <div className="flex gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                      {review.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-foreground">{review.name}</span>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {Array(5).fill(0).map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-amber-500 text-amber-500' : 'text-muted-foreground/30'}`} />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{review.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4 border-border/50">
            Load More Reviews
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
