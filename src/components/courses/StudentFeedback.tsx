"use client";

import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Star, ThumbsUp, ThumbsDown, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import type { Review } from "@/lib/mock-courses";
import { getAvatarUrl } from "@/lib/utils";

interface StudentFeedbackProps {
  rating: number;
  ratingCount: number;
  reviews?: Review[];
}

export function StudentFeedback({ rating, ratingCount, reviews = [] }: StudentFeedbackProps) {
  const [displayedReviewsCount, setDisplayedReviewsCount] = useState(3);
  const [sortBy, setSortBy] = useState("newest");

  // Filter/Sort logic (Mock implementation since we have limited mock data)
  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "highest") return b.rating - a.rating;
    if (sortBy === "lowest") return a.rating - b.rating;
    // Default to 'newest' (assuming mock data is roughly ordered or random for now)
    return 0; // In a real app, parse `date` string to compare
  });

  const displayedReviews = sortedReviews.slice(0, displayedReviewsCount);

  const handleShowMore = () => {
    setDisplayedReviewsCount((prev) => prev + 3);
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Student Feedback</h2>
      
      {/* Ratings Summary */}
      <div className="flex flex-col md:flex-row gap-8 items-start">
         {/* Rating Big Number */}
         <div className="flex flex-col items-center justify-center p-4">
             <span className="text-6xl font-bold text-foreground">{rating}</span>
             <div className="flex my-2">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`h-5 w-5 ${star <= Math.round(rating) ? 'fill-[#E59819] text-[#E59819]' : 'text-muted-foreground/30'}`} />
                ))}
             </div>
             <span className="text-sm font-semibold text-primary">Course Rating</span>
         </div>

         {/* Bars */}
         <div className="flex-1 w-full space-y-3">
            {[56, 30, 10, 3, 1].map((percentage, index) => { 
                const stars = 5 - index;
                 return (
                    <div key={stars} className="flex items-center gap-3">
                         <Progress value={percentage} className="h-2.5 bg-muted" indicatorClassName="bg-gray-500" />
                         <div className="flex items-center gap-1 min-w-[80px]">
                            <div className="flex">
                               {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-3 w-3 ${i < stars ? 'fill-[#E59819] text-[#E59819]' : 'text-muted-foreground/30'}`} />
                               ))}
                            </div>
                            <span className="text-xs text-primary underline">{percentage}%</span>
                         </div>
                    </div>
                 )
            })}
         </div>
      </div>

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">Reviews</h3>
                <div className="w-[180px]">
                     <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger>
                            <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="newest">Newest First</SelectItem>
                            <SelectItem value="highest">Highest Rated</SelectItem>
                            <SelectItem value="lowest">Lowest Rated</SelectItem>
                        </SelectContent>
                     </Select>
                </div>
            </div>

            <div className="space-y-6">
                {displayedReviews.map((review) => (
                    <div key={review.id} className="border-b border-border last:border-0 pb-6 last:pb-0">
                        <div className="flex gap-4">
                            <Avatar>
                                <AvatarImage src={getAvatarUrl(review.avatarUrl)} alt={review.user} />
                                <AvatarFallback>{review.user.substring(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 space-y-2">
                                <div className="flex items-center justify-between">
                                    <h4 className="font-semibold text-sm">{review.user}</h4>
                                    <div className="flex items-center gap-2">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-[#E59819] text-[#E59819]' : 'text-muted-foreground/30'}`} />
                                        ))}
                                    </div>
                                    <span className="text-xs text-muted-foreground">• {review.date}</span>
                                </div>
                                <p className="text-sm text-foreground/90 leading-relaxed">
                                    {review.comment}
                                </p>
                                <div className="flex items-center gap-4 pt-2">
                                    <span className="text-xs text-muted-foreground">Was this review helpful?</span>
                                    <div className="flex gap-2">
                                         <Button variant="ghost" size="sm" className="h-6 px-2 text-muted-foreground hover:text-foreground">
                                            <ThumbsUp className="h-3 w-3 mr-1" />
                                         </Button>
                                         <Button variant="ghost" size="sm" className="h-6 px-2 text-muted-foreground hover:text-foreground">
                                            <ThumbsDown className="h-3 w-3 mr-1" />
                                         </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {displayedReviewsCount < reviews.length && (
                <div className="flex justify-center pt-4">
                    <Button variant="outline" onClick={handleShowMore}>
                        Show More Reviews
                    </Button>
                </div>
            )}
        </div>
      )}
    </div>
  );
}
