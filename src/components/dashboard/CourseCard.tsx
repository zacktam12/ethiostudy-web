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
    course.discountPrice !== null && course.discountPrice < course.price;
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
      className="group flex flex-col h-full min-h-[400px] md:min-h-0 rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 ease-out"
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

        <button
          onClick={handleWishlistToggle}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-2.5 right-2.5 z-10 h-7 w-7 md:h-8 md:w-8 rounded-full flex items-center justify-center bg-background/80 backdrop-blur-sm border border-border transition-all duration-200 hover:scale-110 hover:bg-background ${
            isWishlisted ? "opacity-100" : "opacity-100 md:opacity-0 md:group-hover:opacity-100"
          }`}
        >
          <Heart
            className={`h-3 w-3 md:h-3.5 md:w-3.5 transition-colors duration-200 ${
              isWishlisted
                ? "fill-red-500 stroke-red-500"
                : "stroke-muted-foreground hover:stroke-red-500"
            }`}
          />
        </button>
      </div>

      <div className="flex flex-col flex-1 p-3.5 md:p-4">
        <div className="min-h-[18px] mb-1.5">
          {course.category && (
            <p className="text-[9px] md:text-[10px] font-semibold tracking-[0.08em] uppercase text-primary">
              {course.category}
            </p>
          )}
        </div>

        <h3
          className="text-[14px] md:text-[15px] font-bold leading-tight md:leading-snug text-foreground line-clamp-2 mb-1.5 group-hover:text-primary transition-colors duration-200 min-h-[40px] md:min-h-[44px]"
        >
          {course.title}
        </h3>

        <p className="text-[11px] md:text-[12px] text-muted-foreground leading-relaxed line-clamp-2 mb-3 min-h-[32px] md:min-h-[36px]">
          {course.shortDescription || course.description}
        </p>

        <div className="flex items-center gap-1.5 mb-3 mt-auto pt-2 border-t border-border/30">
          <span className="flex-shrink-0 h-4 w-4 md:h-5 md:w-5 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-[8px] md:text-[9px] font-semibold">
            {getInitials(course.instructor)}
          </span>
          <span className="text-[10px] md:text-[11.5px] text-muted-foreground truncate">
            {course.instructor}
          </span>
        </div>

        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-[12px] md:text-[13px] font-semibold text-foreground">
            {course.rating?.toFixed(1) ?? "0.0"}
          </span>
          <div className="flex gap-px">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-2.5 w-2.5 md:h-3 md:w-3 ${
                  star <= Math.round(course.rating ?? 0)
                    ? "fill-amber-400 stroke-amber-400"
                    : "fill-muted stroke-muted"
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] md:text-[11px] text-muted-foreground">
            ({(course.enrollments ?? 0).toLocaleString()})
          </span>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            {mainPrice === 0 ? (
              <span
                className="text-[18px] md:text-[20px] font-bold italic text-green-600 dark:text-green-500"
              >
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

          <div className="flex items-center gap-2 flex-shrink-0">
            {hasDiscount && (
              <span className="bg-destructive/10 text-destructive dark:text-red-400 text-[9px] md:text-[10px] font-bold tracking-wide px-1.5 py-0.5 md:px-2 md:py-1 rounded-full border border-destructive/20">
                {discountPct}% OFF
              </span>
            )}
            <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-[10px] md:text-[11px] font-semibold tracking-wide px-2.5 py-1.5 md:px-3 md:py-2 rounded-lg hover:bg-primary/90 transition-all duration-300 md:opacity-0 md:-translate-x-4 md:group-hover:opacity-100 md:group-hover:translate-x-0">
              Enroll <ArrowRight className="h-2.5 w-2.5 md:h-3 md:w-3" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}