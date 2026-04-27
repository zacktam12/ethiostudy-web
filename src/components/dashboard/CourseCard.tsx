"use client";

import { Star, Heart, Users } from "lucide-react";
import { CourseImage } from "@/components/ui/course-image";
import Link from "next/link";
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
  const hasDiscount =
    !!course.discountPrice && course.discountPrice < course.price;
  const mainPrice = hasDiscount ? course.discountPrice! : course.price;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(course);
  };

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="block h-full cursor-pointer group flex flex-col"
    >
      <div className="relative w-full aspect-video border border-border overflow-hidden mb-2">
        <CourseImage
          src={course.thumbnailUrl}
          alt={course.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Badges */}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {course.isBestseller && (
            <div className="bg-[#eceb98] px-2 py-1 text-xs font-bold text-[#3d3c0a]">
              Bestseller
            </div>
          )}
          {course.isPremium && (
            <div className="bg-primary px-2 py-1 text-xs font-bold text-primary-foreground">
              Premium
            </div>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          className={`absolute right-2 top-2 h-8 w-8 rounded-full flex items-center justify-center bg-background border border-border opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-100 ${isWishlisted ? "opacity-100" : ""}`}
          onClick={handleWishlistToggle}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? "fill-red-500 text-red-500" : "text-gray-800"
            }`}
          />
        </button>
      </div>

      <div className="pt-2 flex flex-col flex-1">
        <h3 className="text-base font-bold text-foreground line-clamp-2 leading-tight mb-1 group-hover:text-primary">
          {course.title}
        </h3>
        <p className="text-xs text-muted-foreground mb-1 line-clamp-1">
          {course.instructor}
        </p>

        <div className="flex items-center gap-1 text-sm text-[#b4690e] mb-1">
          <span className="font-bold text-foreground text-sm">
            {course.rating?.toFixed(1) || "0.0"}
          </span>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-3.5 w-3.5 ${
                  star <= Math.round(course.rating || 0)
                    ? "fill-current"
                    : "fill-gray-200 text-gray-200"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground hidden sm:inline-block">
            ({course.ratingCount?.toLocaleString() || 0})
          </span>
        </div>

        <div className="mt-auto flex items-center gap-2 pt-1">
          {mainPrice === 0 ? (
            <span className="text-amber-500ase font-bold text-foreground">
              Free
            </span>
          ) : (
            <>
              <span className="text-amber-500ase font-bold text-foreground tracking-tight">
                {currency} {mainPrice.toLocaleString()}
              </span>
              {hasDiscount && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground line-through">
                    {currency} {course.price.toLocaleString()}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {course.isBestseller && hasDiscount && (
          <span className="text-[10px] font-bold text-red-700 px-1.5 py-0.5 bg-red-100 rounded self-start mt-1">
            {Math.round(
              ((course.price - course.discountPrice!) / course.price) * 100,
            )}
            % off
          </span>
        )}
      </div>
    </Link>
  );
}
