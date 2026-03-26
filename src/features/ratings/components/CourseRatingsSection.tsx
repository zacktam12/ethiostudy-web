"use client";
import React from "react";
import { useCourseRatings } from "@/features/ratings/hooks/useCourseRatings";
import RatingCard from "./RatingCard";
import { Progress } from "@/components/ui/progress";
import { Star, MessageSquare } from "lucide-react";
import { useMyRating } from "@/features/ratings/hooks/useMyRating";

interface CourseRatingsSectionProps {
  courseId: string;
  onEdit?: (rating: any) => void;
  onDelete?: (ratingId: string) => void;
}

export default function CourseRatingsSection({ courseId, onEdit, onDelete }: CourseRatingsSectionProps) {
  const { data, isLoading } = useCourseRatings(courseId);
  const { data: myRating } = useMyRating(courseId);

  if (isLoading) return (
    <div className="py-12 flex flex-col items-center justify-center gap-4 text-muted-foreground">
      <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      <p className="text-sm animate-pulse">Loading course reviews...</p>
    </div>
  );
  
  if (!data || data.totalRatings === 0) return (
    <div className="py-12 flex flex-col items-center justify-center gap-4 text-center border-2 border-dashed border-muted rounded-3xl">
      <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center">
        <MessageSquare className="h-6 w-6 text-muted-foreground" />
      </div>
      <div>
        <h3 className="font-semibold text-lg">No reviews yet</h3>
        <p className="text-sm text-muted-foreground max-w-[280px]">
          Be the first to share your learning experience with other students.
        </p>
      </div>
    </div>
  );

  const { averageRating, totalRatings, distribution, ratings } = data;

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Average Rating Highlight */}
        <div className="flex flex-col items-center justify-center p-4 min-w-[160px]">
          <span className="text-6xl font-bold text-foreground">
            {averageRating.toFixed(1)}
          </span>
          <div className="flex my-2 gap-0.5">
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
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">
            Course Rating
          </span>
        </div>

        {/* Distribution Bars */}
        <div className="flex-1 w-full space-y-3 pt-2">
          {([5, 4, 3, 2, 1] as const).map((star) => {
            const count = distribution[star] || 0;
            const percentage = totalRatings ? (count / totalRatings) * 100 : 0;

            return (
              <div key={star} className="flex items-center gap-3 group">
                <div className="flex-1 h-2.5 rounded-full overflow-hidden border border-muted/20">
                  <Progress 
                    value={percentage} 
                    className="h-full bg-muted/30" 
                    indicatorClassName="bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.15)]"
                  />
                </div>
                <div className="flex items-center gap-2 min-w-[100px]">
                  <div className="flex">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < star
                            ? "fill-yellow-400 text-yellow-400" 
                            : "text-muted-foreground/20"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-primary underline tabular-nums decoration-primary/30">
                    {Math.round(percentage)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reviews List Header */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold flex items-center gap-3">
          Student Feedback
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            All Reviews
          </span>
        </h3>
        
        <div className="grid gap-4">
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
  );
}
