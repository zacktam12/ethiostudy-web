"use client";

import { Star, Heart, ArrowRight } from "lucide-react";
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
  enrollments?: number;
  students?: number;
  price: number;
  discountPrice?: number;
  currency?: string;
  isPremium?: boolean;
  isBestseller?: boolean;
  category?: string;
  categorySlug?: string;
  description?: string;
  shortDescription?: string;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}

export function CourseCard({ course }: { course: CourseCardProps }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(course.id);

  const currency = course.currency || "ETB";
  const hasDiscount =
    !!course.discountPrice && course.discountPrice < course.price;
  const mainPrice = hasDiscount ? course.discountPrice! : course.price;
  const discountPct = hasDiscount
    ? Math.round(((course.price - course.discountPrice!) / course.price) * 100)
    : 0;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(course);
  };

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col h-full rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 ease-out"
    >
      <div className="relative w-full aspect-video overflow-hidden bg-muted">
        <CourseImage
          src={course.thumbnailUrl}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {course.isBestseller && (
            <span className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 text-[10px] font-semibold tracking-wide uppercase px-2 py-1 rounded-md backdrop-blur-md border border-yellow-500/20">
              ⭐ Bestseller
            </span>
          )}
          {course.isPremium && (
            <span className="inline-flex items-center bg-primary text-primary-foreground text-[10px] font-semibold tracking-wide uppercase px-2 py-1 rounded-md shadow-sm">
              Premium
            </span>
          )}
        </div>

        <button
          onClick={handleWishlistToggle}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-2.5 right-2.5 z-10 h-8 w-8 rounded-full flex items-center justify-center bg-background/80 backdrop-blur-sm border border-border transition-all duration-200 hover:scale-110 hover:bg-background ${
            isWishlisted ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <Heart
            className={`h-3.5 w-3.5 transition-colors duration-200 ${
              isWishlisted
                ? "fill-red-500 stroke-red-500"
                : "stroke-muted-foreground hover:stroke-red-500"
            }`}
          />
        </button>
      </div>

      <div className="flex flex-col flex-1 px-4 pt-3.5 pb-4">

        {course.category && (
          <p className="text-[10px] font-semibold tracking-[0.08em] uppercase text-primary mb-1.5">
            {course.category}
          </p>
        )}

        <h3
          className="font-serif text-[15px] leading-snug text-foreground line-clamp-2 mb-1.5 group-hover:text-primary transition-colors duration-200"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          {course.title}
        </h3>

        {course.shortDescription && (
          <p className="text-[12px] text-muted-foreground leading-relaxed line-clamp-2 mb-2">
            {course.shortDescription}
          </p>
        )}

        <div className="flex items-center gap-1.5 mb-3 mt-auto pt-2">
          <span className="flex-shrink-0 h-5 w-5 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-[9px] font-semibold">
            {getInitials(course.instructor)}
          </span>
          <span className="text-[11.5px] text-muted-foreground truncate">
            {course.instructor}
          </span>
        </div>

        <div className="h-px w-full bg-border mb-3" />

        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-[13px] font-semibold text-foreground">
            {course.rating?.toFixed(1) ?? "0.0"}
          </span>
          <div className="flex gap-px">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-3 w-3 ${
                  star <= Math.round(course.rating ?? 0)
                    ? "fill-amber-400 stroke-amber-400"
                    : "fill-muted stroke-muted"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] text-muted-foreground">
            ({(course.enrollments ?? 0).toLocaleString()} students)
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            {mainPrice === 0 ? (
              <span
                className="text-[20px] italic text-green-600 dark:text-green-500"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                Free
              </span>
            ) : (
              <>
                <span className="text-[18px] font-semibold text-foreground leading-none">
                  {currency} {mainPrice.toLocaleString()}
                </span>
                {hasDiscount && (
                  <span className="text-[11.5px] text-muted-foreground line-through leading-none">
                    {currency} {course.price.toLocaleString()}
                  </span>
                )}
              </>
            )}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {hasDiscount && (
              <span className="bg-destructive/10 text-destructive dark:text-red-400 text-[10px] font-bold tracking-wide px-2 py-1 rounded-full border border-destructive/20">
                {discountPct}% OFF
              </span>
            )}
            <span className="inline-flex opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 items-center gap-1 bg-primary text-primary-foreground text-[11px] font-semibold tracking-wide px-3 py-2 rounded-lg hover:bg-primary/90 transition-all duration-300">
              Enroll <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}