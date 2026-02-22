"use client";

import React from "react";
import { Star, ThumbsUp, MessageCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  MOCK_ANALYSIS_METRICS as metrics,
  mockRatingDistribution,
  mockReviews,
} from "./mockAnalysisData";

export function RatingsTab() {
  return (
    <div className="pt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="pt-6 border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Rating Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center justify-center p-6 bg-amber-500/5 rounded-xl border border-amber-500/10">
            <div className="text-5xl font-bold text-foreground mb-2">{metrics.averageRating.toFixed(1)}</div>
            <div className="flex items-center gap-1 mb-3">
              {Array(5).fill(0).map((_, i) => (
                <Star key={i} className={`h-6 w-6 ${i < Math.floor(metrics.averageRating) ? 'fill-amber-500 text-amber-500' : 'text-muted-foreground/30'}`} />
              ))}
            </div>
            <div className="text-sm text-muted-foreground font-medium">Based on {metrics.totalReviews} reviews</div>
          </div>

          <div className="space-y-3">
            {mockRatingDistribution.map(row => (
              <div key={row.star} className="flex items-center gap-3 text-sm">
                <span className="flex items-center w-8 text-muted-foreground font-medium">
                  {row.star} <Star className="h-3 w-3 ml-0.5" />
                </span>
                <Progress value={row.percent} className="h-2" />
                <span className="w-8 text-right font-medium text-foreground">{row.percent}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="pt-6 lg:col-span-2 border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Recent Reviews</CardTitle>
          <CardDescription>Latest feedback from your students</CardDescription>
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
