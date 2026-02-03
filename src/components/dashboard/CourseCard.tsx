"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import Image from "next/image";

export interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  imageUrl: string;
  rating: number;
  ratingCount?: number; // Optional, or use students count
  students?: number;    // Alternative social proof
  currentPrice: number;
  originalPrice?: number;
  isPremium?: boolean;
  isBestseller?: boolean;
  category?: string; // Added for flexibility if needed
  description?: string; // Added description
}

export function CourseCard({ course }: { course: CourseCardProps }) {
  return (
    <Card className="group flex flex-col h-full bg-white rounded-xl border border-border/50 overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      
      {/* Image */}
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={course.imageUrl}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Top badges */}
        <div className="absolute top-2 left-2 flex gap-2">
          {course.isPremium && (
            <Badge className="bg-[#5A32A3] text-white text-[10px] px-2 py-0.5 rounded-md font-semibold">
              Premium
            </Badge>
          )}
          {course.isBestseller && (
            <Badge className="bg-[#b4d4cf] text-[#1c4d47] text-[10px] px-2 py-0.5 rounded-md font-semibold">
              Bestseller
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <CardContent className="flex flex-col gap-2 p-4 flex-1">
        <h3 className="font-semibold text-sm text-gray-900 leading-snug line-clamp-2 min-h-[2.5rem]">
          {course.title}
        </h3>

        {course.description && (
          <p className="text-xs text-gray-600 line-clamp-2">
            {course.description}
          </p>
        )}

        <p className="text-xs text-muted-foreground">
          {course.instructor}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-xs">
          <span className="font-semibold text-yellow-700">
            {course.rating.toFixed(1)}
          </span>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-3 w-3 ${
                  star <= Math.round(course.rating)
                    ? "fill-yellow-500 text-yellow-500"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-muted-foreground">
            ({(course.ratingCount || course.students || 0).toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-auto pt-2">
          <span className="font-bold text-base text-gray-900">
            {course.currentPrice === 0 ? "Free" : `$${course.currentPrice}`}
          </span>

          {course.originalPrice &&
            course.originalPrice > course.currentPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ${course.originalPrice}
              </span>
            )}
        </div>
      </CardContent>
    </Card>
  );
}

