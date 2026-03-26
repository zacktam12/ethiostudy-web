"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

interface CourseRatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (rating: number, feedback: string) => void;
  isSubmitting?: boolean;
  initialRating?: number;
  initialFeedback?: string;
}

const ratingLabels: Record<number, string> = {
  1: "Needs Improvement",
  2: "Could be Better",
  3: "Good Experience",
  4: "Very Satisfied",
  5: "Outstanding",
};

export default function CourseRatingModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  initialRating = 0,
  initialFeedback = "",
}: CourseRatingModalProps) {
  const [rating, setRating] = useState<number>(Number(initialRating) || 0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState<string>(initialFeedback || "");

  // Sync state when props change (e.g. when opening for edit)
  React.useEffect(() => {
    if (isOpen) {
      setRating(Number(initialRating) || 0);
      setFeedback(initialFeedback || "");
    }
  }, [isOpen, initialRating, initialFeedback]);

  const activeRating = hoveredRating > 0 ? hoveredRating : rating;

  const handleSubmit = () => {
    if (rating > 0 && !isSubmitting) {
      onSubmit(rating, feedback);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[480px] p-0 overflow-hidden border border-border rounded-3xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] bg-background">
        {/* Header */}
        <div className="relative px-10 pt-10 pb-8 text-center bg-gradient-to-b from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 border-b border-white/5">
          <div className="flex items-center justify-center gap-2 text-white/70 mb-6">
            <GraduationCap className="h-4 w-4 text-sky-400" />
            <span className="text-[10px] tracking-[0.2em] font-bold uppercase">
              EthioStudy
            </span>
          </div>

          <DialogHeader className="space-y-3">
            <DialogTitle className="text-2xl font-bold text-white tracking-tight">
              How was your learning experience?
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-400 max-w-[340px] mx-auto">
              Your feedback helps us improve quality and guide future students.
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Body */}
        <div className="px-10 py-10">
          {/* Stars */}
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-3 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className="group transition-all duration-200 hover:scale-110"
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => setRating(star)}
                >
                  <Star
                    className={cn(
                      "h-9 w-9 transition-all duration-300",
                      star <= activeRating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground/20"
                    )}
                  />
                </button>
              ))}
            </div>

            <div className="h-6 text-center">
              {activeRating > 0 && (
                <p className="text-sm font-semibold text-foreground transition-all duration-200">
                  {ratingLabels[activeRating]}
                </p>
              )}
            </div>
          </div>

          {/* Feedback */}
          <div className="space-y-3">
            <label className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
              Additional feedback (optional)
            </label>
            <Textarea
              placeholder="Tell us what you liked or what we can improve..."
              className="resize-none border-input bg-muted/40 min-h-[120px] rounded-2xl p-4 text-sm focus-visible:ring-2 focus-visible:ring-primary transition-all"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="px-10 pb-10 grid gap-4 mx-auto">
          <Button
            className="w-full h-12 text-base font-semibold rounded-2xl shadow-md transition-all hover:-translate-y-[1px]"
            onClick={handleSubmit}
            disabled={rating === 0 || isSubmitting}
          >
            {isSubmitting ? "Submitting..." : (initialRating && initialRating > 0 ? "Update Review" : "Submit Review")}
          </Button>

          <button
            type="button"
            className="text-muted-foreground hover:text-foreground font-medium text-sm transition-colors"
            onClick={onClose}
          >
            Not now
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
