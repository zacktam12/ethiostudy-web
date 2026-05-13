"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { CourseImage } from "@/components/ui/course-image";
import Link from "next/link";

export interface TrendingCourse {
  id: string;
  slug: string;
  title: string;
  instructor: string;
  thumbnailUrl: string;
  rating: number;
  ratingCount: number;
  price: number;
  discountPrice: number;
  currency?: string;
  isBestseller?: boolean;
}

interface TrendingCourseCardProps {
  course: TrendingCourse;
}

export function TrendingCourseCard({ course }: TrendingCourseCardProps) {
  const currency = course.currency || "ETB";
  const hasDiscount = !!course.discountPrice && course.discountPrice < course.price;
  const mainPrice = hasDiscount ? course.discountPrice! : course.price;
  const discountPct = hasDiscount
    ? Math.round(((course.price - course.discountPrice!) / course.price) * 100)
    : 0;

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col h-full min-h-[380px] md:min-h-0 rounded-2xl overflow-hidden bg-card border border-border/50 shadow-sm hover:shadow-md hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 ease-out"
    >
      <div className="relative w-full aspect-video overflow-hidden bg-muted">
        <CourseImage
          src={course.thumbnailUrl}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          sizes="(max-width: 768px) 100vw, 300px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {course.isBestseller && (
            <span className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 text-[9px] md:text-[10px] font-semibold tracking-wide uppercase px-2 py-1 rounded-md backdrop-blur-md border border-yellow-500/20">
              ⭐ Bestseller
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-3.5 md:p-4">
        <h3 className="text-[14px] md:text-[15px] font-bold leading-tight md:leading-snug text-foreground line-clamp-2 mb-1.5 group-hover:text-primary transition-colors duration-200 min-h-[40px] md:min-h-[44px]">
          {course.title}
        </h3>

        <p className="text-[10px] md:text-xs text-muted-foreground mb-3 truncate">
          {course.instructor}
        </p>

        <div className="flex items-center gap-1.5 mb-3 mt-auto">
          <span className="text-[12px] md:text-[13px] font-semibold text-foreground">
            {course.rating.toFixed(1)}
          </span>
          <div className="flex gap-px">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-2.5 w-2.5 md:h-3 md:w-3 ${
                  star <= Math.round(course.rating)
                    ? "fill-amber-400 stroke-amber-400"
                    : "fill-muted stroke-muted"
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] md:text-[11px] text-muted-foreground">
            ({course.ratingCount.toLocaleString()})
          </span>
        </div>

        <div className="flex items-end justify-between gap-2 pt-3 border-t border-border/30">
          <div className="flex flex-col gap-0.5">
            {mainPrice === 0 ? (
              <span className="text-[18px] md:text-[20px] font-bold italic text-green-600 dark:text-green-500">
                Free
              </span>
            ) : (
              <>
                <span className="text-[16px] md:text-[18px] font-bold text-foreground leading-none">
                  {currency} {mainPrice.toLocaleString()}
                </span>
                {hasDiscount && (
                  <span className="text-[10px] md:text-[11.5px] text-muted-foreground line-through leading-none">
                    {currency} {course.price.toLocaleString()}
                  </span>
                )}
              </>
            )}
          </div>

          {hasDiscount && (
            <span className="bg-destructive/10 text-destructive dark:text-red-400 text-[9px] md:text-[10px] font-bold tracking-wide px-1.5 py-0.5 md:px-2 md:py-1 rounded-full border border-destructive/20">
              {discountPct}%
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
