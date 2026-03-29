"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Heart, Users } from "lucide-react";
import { CourseImage } from "@/components/ui/course-image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/features/wishlist/hooks/useWishlist";

export interface CourseCardProps {
  id: string;
  slug: string;
  title: string;
  instructor: string;
  thumbnailUrl: string;
  rating: number;
  ratingCount?: number;
  students?: number;
  price: number;
  discountPrice?: number;
  currency?: string;
  isPremium?: boolean;
  isBestseller?: boolean;
  category?: string;
  categorySlug?: string;
  description?: string;
}

export function CourseCard({ course }: { course: CourseCardProps }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(course.id);

  const currency = course.currency || "ETB";
  const hasDiscount = !!course.discountPrice && course.discountPrice < course.price;
  const mainPrice = hasDiscount ? course.discountPrice! : course.price;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(course);
  };

  return (
    <Link href={`/courses/${course.slug}`} className="block h-full">
      <Card className="group h-full overflow-hidden border border-border/50 bg-card transition-all hover:border-primary/20 hover:shadow-md">
        {/* Image Container */}
        <div className="relative aspect-video w-full bg-muted">
          <CourseImage
            src={course.thumbnailUrl}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Badges */}
          <div className="absolute left-3 top-3 flex gap-2">
            {course.isPremium && (
              <Badge className="bg-primary/90 px-2 py-0.5 text-[11px] font-medium text-primary-foreground hover:bg-primary">
                Premium
              </Badge>
            )}
            {course.isBestseller && (
              <Badge className="bg-amber-500/90 px-2 py-0.5 text-[11px] font-medium text-white hover:bg-amber-500">
                Bestseller
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <Button
            size="icon"
            variant="ghost"
            className="absolute right-3 top-3 h-8 w-8 rounded-full bg-background/80 opacity-0 backdrop-blur-sm transition-all hover:bg-background group-hover:opacity-100"
            onClick={handleWishlistToggle}
          >
            <Heart
              className={`h-4 w-4 ${
                isWishlisted
                  ? "fill-destructive text-destructive"
                  : "text-muted-foreground"
              }`}
            />
            <span className="sr-only">Add to wishlist</span>
          </Button>
        </div>

        {/* Content */}
        <CardContent className="flex flex-col flex-1 p-3 gap-2 h-full">
          {/* Title */}
          <h3 className="mb-2 line-clamp-2 text-sm font-semibold leading-tight text-card-foreground">
            {course.title}
          </h3>

          {/* Description */}
          {course.description && (
            <p className="mb-3 line-clamp-2 text-xs text-muted-foreground">
              {course.description}
            </p>
          )}

          {/* Instructor */}
          <p className="mb-3 text-xs text-muted-foreground">
            <span className="font-medium">By</span> {course.instructor}
          </p>

          {/* Rating & Students */}
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-foreground">
                {course.rating?.toFixed(1) || "0.0"}
              </span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-3 w-3 ${
                      star <= Math.round(course.rating || 0)
                        ? "fill-amber-400 text-amber-400"
                        : "fill-muted-foreground/20 text-muted-foreground/20"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                ({course.ratingCount?.toLocaleString() || 0})
              </span>
            </div>
            
            {typeof course.students === "number" && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                <span>{course.students.toLocaleString()}</span>
              </div>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center gap-x-2 gap-y-1 border-t border-border/50 pt-3 flex-wrap mt-auto">
            {mainPrice === 0 ? (
              <span className="text-lg font-bold text-green-600 dark:text-green-500">
                Free
              </span>
            ) : (
              <>
                <span className="text-lg font-bold text-card-foreground tracking-tight">
                  {currency} {mainPrice.toLocaleString()}
                </span>
                {hasDiscount && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground line-through decoration-muted-foreground/50">
                      {currency} {course.price.toLocaleString()}
                    </span>
                    <span className="text-[10px] font-bold text-destructive px-1.5 py-0.5 bg-destructive/10 rounded">
                      {Math.round(((course.price - course.discountPrice!) / course.price) * 100)}% off
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}