"use client";

import { Star, BookOpen, MessageCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { TeacherAnalyticsData } from "@/features/teacher/types";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { formatNotificationDate } from "@/utils/notification.utils";
import { getAvatarUrl } from "@/lib/utils";

export function RatingsTab({ analyticsData }: { analyticsData: TeacherAnalyticsData }) {
  const averageRating = analyticsData.stats?.averageRating ?? analyticsData.averageRating ?? 0;
  const courseStats = analyticsData.courseStats || [];
  const { notifications } = useNotifications();

  const reviews = notifications
    .filter(n => n.type === 'COURSE' && n.data?.rating)
    .map(n => ({
      id: n.id,
      name: n.data?.studentName || "Student",
      avatar: n.data?.studentAvatar || null,
      rating: n.data?.rating || 5,
      comment: n.message,
      date: formatNotificationDate(n.createdAt),
    }));

  return (
    <div className="pt-4 sm:pt-6 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 animate-in fade-in duration-500">
      <Card className="pt-2 sm:pt-6 border-border/50 shadow-sm flex flex-col bg-card hover:shadow-md transition-shadow">
        <CardHeader className="p-4 sm:p-6 pb-2">
          <CardTitle className="text-sm sm:text-base font-semibold truncate">Teacher Global Rating</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Aggregate performance</CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 sm:pt-0 space-y-4 sm:space-y-6 flex-1 flex flex-col">
          <div className="flex flex-col items-center justify-center p-4 sm:p-6 bg-yellow-500/5 rounded-2xl border border-yellow-500/10 mb-4 sm:mb-6 relative overflow-hidden group">
            <div className="absolute inset-0 bg-yellow-500/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <div className="text-5xl sm:text-6xl font-black text-foreground mb-2 tracking-tight group-hover:scale-110 transition-transform duration-500 relative z-10">{averageRating.toFixed(1)}</div>
            <div className="flex items-center gap-1 mb-2 sm:mb-3 relative z-10">
              {Array(5).fill(0).map((_, i) => (
                <Star key={i} className={`h-5 w-5 sm:h-6 sm:w-6 transition-all duration-300 ${i < Math.floor(averageRating) ? 'fill-yellow-400 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]' : 'text-muted-foreground/20'}`} />
              ))}
            </div>
            <span className="text-[10px] font-bold text-yellow-600/60 uppercase tracking-widest relative z-10">Lifetime Rating</span>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm font-semibold text-foreground">Course-wise Ratings</h4>
            {courseStats
              .sort((a,b) => b.rating - a.rating)
              .map(course => (
              <div key={course.courseId} className="flex items-center justify-between text-sm py-2 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground font-medium truncate w-32" title={course.title}>{course.title}</span>
                </div>
                <div className="flex items-center gap-1 font-bold text-foreground">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  {course.rating.toFixed(1)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="pt-2 sm:pt-6 lg:col-span-2 border-border/50 shadow-sm bg-card hover:shadow-md transition-shadow">
        <CardHeader className="p-4 sm:p-6 pb-2">
          <CardTitle className="text-sm sm:text-base font-semibold truncate">Recent Reviews</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Latest feedback from your students across all courses</CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 sm:pt-0">
          <div className="space-y-3 sm:space-y-4">
            {reviews.length > 0 ? reviews.map((review) => (
              <div key={review.id} className="p-4 sm:p-5 rounded-2xl border border-transparent hover:border-border/50 bg-muted/20 hover:bg-muted/30 transition-all group">
                <div className="flex gap-4">
                  <Avatar className="h-10 w-10 border border-border/50 shadow-sm">
                    <AvatarImage src={getAvatarUrl(review.avatar)} alt={review.name} />
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">
                      {review.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-foreground truncate group-hover:text-primary transition-colors">{review.name}</span>
                      <span className="text-[10px] text-muted-foreground font-medium">{review.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 mb-2">
                      {Array(5).fill(0).map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/20'}`} />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed italic line-clamp-2 italic">
                      "{review.comment}"
                    </p>
                  </div>
                </div>
              </div>
            )) : (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-70">
                <div className="p-4 rounded-full bg-muted/30">
                  <MessageCircle className="h-10 w-10 text-muted-foreground/40" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">No global reviews yet</p>
                  <p className="text-xs text-muted-foreground mt-1 max-w-[200px] mx-auto">
                    Global student feedback will appear here as notifications.
                  </p>
                </div>
              </div>
            )}
          </div>
          {reviews.length > 5 && (
            <Button variant="outline" className="w-full mt-6 border-border/50 text-primary hover:bg-primary/5 h-11 font-medium gap-2">
              View All Global Notifications
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
