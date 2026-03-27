"use client";
import React from "react";
import { Star } from "lucide-react";
import { Rating } from "@/features/ratings/types";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { getAvatarUrl } from "@/lib/utils";

interface RatingCardProps {
  rating: Rating;
  onEdit?: (rating: Rating) => void;
  onDelete?: (ratingId: string) => void;
}

export default function RatingCard({ rating, onEdit, onDelete }: RatingCardProps) {
  return (
    <div className="p-4 border border-border rounded-xl flex flex-col gap-3 bg-card transition-all hover:border-primary/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center text-primary font-bold text-xs ring-2 ring-background shadow-sm">
            {rating.student.avatarUrl && getAvatarUrl(rating.student.avatarUrl) ? (
              <img 
                src={getAvatarUrl(rating.student.avatarUrl)} 
                alt={rating.student.name} 
                className="h-full w-full object-cover shrink-0" 
              />
            ) : (
              <span>{rating.student.name.charAt(0)}</span>
            )}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-foreground">{rating.student.name}</span>
              {rating.isVerified && (
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-100 dark:border-emerald-500/20">
                  Verified
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${
                i < rating.rating 
                  ? "fill-yellow-400 text-yellow-400" 
                  : "text-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>

      {rating.comment && (
        <p className="text-sm text-muted-foreground leading-relaxed italic">
          "{rating.comment}"
        </p>
      )}

      <div className="flex items-center justify-between text-[11px] text-muted-foreground mt-1">
        <span>{format(new Date(rating.createdAt), "MMM d, yyyy")}</span>
        {rating.student.isCurrentUser && (
          <div className="flex gap-2">
            {onEdit && (
              <Button size="sm" variant="ghost" className="h-7 text-[10px] px-2" onClick={() => onEdit(rating)}>
                Edit
              </Button>
            )}
            {onDelete && (
              <Button size="sm" variant="ghost" className="h-7 text-[10px] px-2 text-destructive hover:text-destructive" onClick={() => onDelete(rating.id)}>
                Delete
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
