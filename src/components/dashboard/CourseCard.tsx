"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Heart } from "lucide-react";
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
  isPremium?: boolean;
  isBestseller?: boolean;
  category?: string;
  description?: string;
}

export function CourseCard({ course }: { course: CourseCardProps }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(course.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(course);
  };

  return (
    <Link href={`/courses/${course.slug}`}>
      <Card className="group flex flex-col h-full bg-card rounded-xl border border-border overflow-hidden transition-all hover:shadow-lg h-full cursor-pointer relative">
        
        {/* Image */}
        <div className="relative aspect-video w-full overflow-hidden">
          <CourseImage
            src={course.thumbnailUrl}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Top badges */}
          <div className="absolute top-2 left-2 flex gap-2">
            {course.isPremium && (
              <Badge className="bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded-md font-semibold">
                Premium
              </Badge>
            )}
            {course.isBestseller && (
              <Badge className="bg-secondary text-secondary-foreground text-[10px] px-2 py-0.5 rounded-md font-semibold">
                Bestseller
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <Button
            variant="secondary"
            size="icon"
            className="absolute top-2 right-2 h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
            onClick={handleWishlistToggle}
          >
            <Heart
              className={`h-4 w-4 ${
                isWishlisted ? "fill-red-500 text-red-500" : "text-muted-foreground"
              }`}
            />
            <span className="sr-only">Toggle Wishlist</span>
          </Button>
        </div>

        {/* Content */}
        <CardContent className="flex flex-col gap-2 p-4 flex-1">
          <h3 className="font-semibold text-sm text-card-foreground leading-snug line-clamp-2 min-h-[2.5rem]">
            {course.title}
          </h3>

          {course.description && (
            <p className="text-xs text-muted-foreground line-clamp-2">
              {course.description}
            </p>
          )}

          <p className="text-xs text-muted-foreground">
            {course.instructor}
          </p>

          <div className="flex items-center gap-1 text-xs">
            <span className="font-semibold text-foreground/80">
              {course.rating.toFixed(1)}
            </span>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-3 w-3 ${
                    star <= Math.round(course.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <span className="text-muted-foreground">
              ({(course.ratingCount || course.students || 0).toLocaleString()})
            </span>
          </div>

          <div className="flex items-center gap-2 mt-auto pt-2">
            <span className="font-bold text-base text-card-foreground">
              {course.price === 0 ? "Free" : (
                 course.discountPrice && course.discountPrice < course.price ? 
                 `ETB ${course.discountPrice.toLocaleString()}` : 
                 `ETB ${course.price.toLocaleString()}`
              )}
            </span>

            {course.discountPrice && course.discountPrice < course.price && (
                <span className="text-xs text-red-500 line-through">
                  ETB {course.price.toLocaleString()}
                </span>
             )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

