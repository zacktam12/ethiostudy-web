"use client";
import React from "react";
import { useCourseRatings } from "@/features/ratings/hooks/useCourseRatings";
import RatingCard from "./RatingCard";
import { Progress } from "@/components/ui/progress";
import { Star, MessageSquare, Loader2, PenLine } from "lucide-react";
import { useMyRating } from "@/features/ratings/hooks/useMyRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useEnrollmentStatus } from "@/features/courses/hooks/useEnrollmentStatus";

interface CourseRatingsSectionProps {
  courseId: string;
  onEdit?: (rating: any) => void;
  onDelete?: (ratingId: string) => void;
  onRateClick?: () => void;
}

export default function CourseRatingsSection({ courseId, onEdit, onDelete, onRateClick }: CourseRatingsSectionProps) {
  const { user } = useAuth();
  const { data: enrollmentData } = useEnrollmentStatus(courseId);
  const isEnrolled = enrollmentData?.data?.enrolled && enrollmentData?.data?.status === 'active';
  const canReview = !!user && isEnrolled;

  const { data, isLoading } = useCourseRatings(courseId);
  const { data: myRatingData } = useMyRating(courseId);
  
  const myRating = Array.isArray(myRatingData) ? myRatingData[0] : myRatingData;
  const hasRated = !!myRating;

  if (isLoading) return (
    <div className="bg-card rounded-2xl border border-border p-12 flex flex-col items-center justify-center gap-4 text-muted-foreground shadow-sm">
      <Loader2 className="h-8 w-8 text-primary animate-spin" />
      <p className="text-sm font-bold uppercase tracking-widest animate-pulse">Loading course reviews...</p>
    </div>
  );
  
  if (!data || data.totalRatings === 0) return (
    <div className="bg-card rounded-2xl border border-border p-8 sm:p-12 flex flex-col items-center justify-center gap-4 text-center shadow-sm">
      <div className="h-16 w-16 rounded-2xl bg-muted/50 border-2 border-dashed border-border flex items-center justify-center">
        <Star className="h-8 w-8 text-muted-foreground/30" />
      </div>
      <div>
        <h3 className="font-bold text-lg uppercase tracking-wide">No reviews yet</h3>
        <p className="text-sm text-muted-foreground max-w-[280px] leading-relaxed mt-1 mb-6">
          Be the first student to share your learning experience and help others.
        </p>
        {canReview && (
          <Button 
            onClick={onRateClick}
            className="rounded-xl font-bold text-xs uppercase tracking-wider px-6 h-11 shadow-lg shadow-primary/20"
          >
            <PenLine className="h-4 w-4 mr-2" />
            Leave a Review
          </Button>
        )}
      </div>
    </div>
  );

  const { averageRating, totalRatings, distribution, ratings } = data;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/50 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10">
            <Star className="h-5 w-5 text-primary fill-primary/20" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">Student Reviews</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">Real feedback from your fellow learners</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="hidden sm:flex px-3 py-1 bg-background font-bold text-[10px] uppercase tracking-wider h-9 items-center">
            {totalRatings} {totalRatings === 1 ? 'Review' : 'Reviews'}
          </Badge>
          {canReview && (
            <Button 
              onClick={onRateClick}
              size="sm"
              className="flex-1 sm:flex-none rounded-xl font-bold text-[10px] sm:text-xs uppercase tracking-wider h-9 sm:h-10 px-4 sm:px-6 shadow-md shadow-primary/10"
            >
              <PenLine className="h-3.5 w-3.5 mr-2" />
              {hasRated ? "Edit My Review" : "Leave a Review"}
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-10">
        <div className="flex flex-row md:gap-8 items-center md:items-start bg-muted/20 md:p-6 rounded-2xl border border-border/50">
          <div className="flex flex-col items-center justify-center p-4">
            <span className="text-5xl sm:text-6xl font-black text-foreground tracking-tighter">
              {averageRating.toFixed(1)}
            </span>
            <div className="flex my-3 gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.round(averageRating) 
                      ? "fill-yellow-400 text-yellow-400" 
                      : "text-muted-foreground/20"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">
              Average Rating
            </span>
          </div>
  
          {/* Distribution Bars */}
          <div className="flex-1 w-full space-y-3.5 py-1">
            {([5, 4, 3, 2, 1] as const).map((star) => {
              const count = distribution[star] || 0;
              const percentage = totalRatings ? (count / totalRatings) * 100 : 0;
  
              return (
                <div key={star} className="flex items-center gap-4 group">
                  <div className="flex items-center gap-1.5 min-w-[32px]">
                    <span className="text-xs font-bold text-foreground w-3">{star}</span>
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex-1 h-2 rounded-full overflow-hidden bg-muted border border-border/10">
                    <Progress 
                      value={percentage} 
                      className="h-full bg-transparent" 
                      indicatorClassName="bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.2)]"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-muted-foreground tabular-nums min-w-[36px] text-right">
                    {Math.round(percentage)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
  
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-border/50 pb-4">
            <h4 className="text-sm sm:text-base font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
              Recent Feedback
            </h4>
            <div className="sm:hidden">
              <Badge variant="outline" className="px-2 py-0.5 bg-muted/30 border-0 font-bold text-[9px] uppercase tracking-wider">
                {totalRatings} total
              </Badge>
            </div>
          </div>
          
          <div className="grid gap-5">
            {ratings.map((r) => {
              const mappedRating = {
                ...r,
                student: {
                  ...r.student,
                  isCurrentUser: r.id === myRating?.id
                }
              };
              return (
                <RatingCard 
                  key={r.id} 
                  rating={mappedRating} 
                  onEdit={onEdit} 
                  onDelete={onDelete} 
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
