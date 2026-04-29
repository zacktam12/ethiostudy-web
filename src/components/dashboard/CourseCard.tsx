"use client";

import { Star, Heart } from "lucide-react";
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
      className="p-2 group flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg rounded-lg overflow-hidden border border-border"
    >
      {/* Image */}
      <div className="relative w-full aspect-video overflow-hidden rounded-lg border border-border">
        <CourseImage
          src={course.thumbnailUrl}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition" />

        {/* Badges */}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {course.isBestseller && (
            <span className="bg-yellow-300 text-black text-xs font-bold px-2 py-1 rounded">
              Bestseller
            </span>
          )}
          {course.isPremium && (
            <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
              Premium
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute right-2 top-2 h-9 w-9 rounded-full flex items-center justify-center bg-white/90 backdrop-blur border transition ${
            isWishlisted ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? "fill-red-500 text-red-500" : "text-gray-700"
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 pt-3">
        {/* Category */}
        {course.category && (
          <span className="text-xs text-primary font-semibold mb-1 uppercase tracking-wide">
            {course.category}
          </span>
        )}

        {/* Title */}
        <h3 className="text-sm md:text-base font-semibold text-foreground line-clamp-2 group-hover:text-primary transition">
          {course.title}
        </h3>

        {/* Instructor */}
        <p className="text-xs text-muted-foreground mt-1">
          {course.instructor}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2 text-sm">
          <span className="font-bold text-foreground">
            {course.rating?.toFixed(1) || "0.0"}
          </span>

          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-3.5 w-3.5 ${
                  star <= Math.round(course.rating || 0)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>

          <span className="text-xs text-muted-foreground">
            ({course.ratingCount || 0})
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto pt-3 flex items-center gap-2">
          {mainPrice === 0 ? (
            <span className="font-bold text-green-600">Free</span>
          ) : (
            <>
              <span className="font-bold text-foreground">
                {currency} {mainPrice.toLocaleString()}
              </span>

              {hasDiscount && (
                <span className="text-sm text-muted-foreground line-through">
                  {currency} {course.price.toLocaleString()}
                </span>
              )}
            </>
          )}
        </div>

        {/* Discount badge */}
        {hasDiscount && (
          <span className="text-[11px] font-semibold text-red-600 mt-1">
            {Math.round(
              ((course.price - course.discountPrice!) / course.price) * 100,
            )}
            % OFF
          </span>
        )}
      </div>
    </Link>
  );
}
