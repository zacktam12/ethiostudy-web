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
  const hasDiscount = !!course.discountPrice && course.discountPrice < course.price;
  const mainPrice = hasDiscount ? course.discountPrice! : course.price;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(course);
  };

  return (
    <article className="h-full">
      <Link 
        href={`/courses/${course.slug}`} 
        className="block h-full cursor-pointer group flex flex-col bg-card rounded-2xl border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
        aria-label={`Course: ${course.title} by ${course.instructor}. Price: ${mainPrice === 0 ? "Free" : `${currency} ${mainPrice.toLocaleString()}`}. Rating: ${course.rating?.toFixed(1) || "0.0"} stars.`}
      >
        <div className="relative w-full aspect-video rounded-t-2xl overflow-hidden mb-3 border-b border-border/50">
          <CourseImage
            src={course.thumbnailUrl}
            alt="" // Decorative since we have the aria-label on the link
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5 items-start">
            {course.isBestseller && (
              <div 
                className="bg-yellow-400 text-yellow-950 px-2.5 py-0.5 rounded-full text-xs font-extrabold uppercase tracking-widest shadow-sm"
                role="status"
              >
                Bestseller
              </div>
            )}
            {course.isPremium && (
              <div 
                className="bg-primary px-2.5 py-0.5 rounded-full text-xs font-extrabold text-primary-foreground uppercase tracking-widest shadow-sm"
                role="status"
              >
                Premium
              </div>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            className={`absolute right-3 top-3 h-9 w-9 rounded-full flex items-center justify-center bg-background/90 backdrop-blur border border-border opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-background hover:scale-110 shadow-sm z-10 ${isWishlisted ? 'opacity-100' : ''}`}
            onClick={handleWishlistToggle}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={isWishlisted}
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                isWishlisted
                  ? "fill-rose-500 text-rose-500"
                  : "text-foreground"
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="pt-1 px-4 pb-5 flex flex-col flex-1">
          <h3 className="text-base font-extrabold text-foreground line-clamp-2 leading-tight mb-1.5 group-hover:text-primary transition-colors">
            {course.title}
          </h3>
          <p className="text-xs text-muted-foreground font-medium mb-1.5 line-clamp-1">
            <span className="sr-only">Instructor: </span>{course.instructor}
          </p>
          
          <div 
            className="flex items-center gap-1.5 text-sm text-yellow-600 dark:text-yellow-500 mb-2"
            aria-label={`Rating: ${course.rating?.toFixed(1) || "0.0"} out of 5 stars`}
          >
            <span className="font-extrabold text-foreground text-sm" aria-hidden="true">{course.rating?.toFixed(1) || "0.0"}</span>
            <div className="flex" aria-hidden="true">
               {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                  key={star}
                  className={`h-3.5 w-3.5 ${
                      star <= Math.round(course.rating || 0)
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-muted text-muted"
                  }`}
                  />
              ))}
            </div>
            <span className="text-xs text-muted-foreground font-medium hidden sm:inline-block">
              ({course.ratingCount?.toLocaleString() || 0} <span className="sr-only">ratings</span>)
            </span>
          </div>

          <div className="mt-auto flex items-end justify-between pt-2">
            <div className="flex items-center gap-2">
              {mainPrice === 0 ? (
                <span className="text-emerald-600 uppercase tracking-widest font-extrabold text-base">
                  Free
                </span>
              ) : (
                <>
                  <span className="text-foreground tracking-tight font-extrabold text-lg">
                    <span className="sr-only">Price: </span>{currency} {mainPrice.toLocaleString()}
                  </span>
                  {hasDiscount && (
                    <span className="text-sm text-muted-foreground line-through font-medium mb-0.5">
                      <span className="sr-only">Original price: </span>{course.price.toLocaleString()}
                    </span>
                  )}
                </>
              )}
            </div>
            
            {course.isBestseller && hasDiscount && (
                 <span className="text-xs font-extrabold text-rose-700 uppercase tracking-wider px-2 py-1 bg-rose-100 rounded-lg">
                    {Math.round(((course.price - course.discountPrice!) / course.price) * 100)}% off
                 </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
