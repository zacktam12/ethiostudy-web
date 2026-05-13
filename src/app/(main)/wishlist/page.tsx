"use client";

import { CourseGrid } from "@/components/courses/CourseGrid";
import { useWishlist } from "@/features/wishlist/hooks/useWishlist";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingBag, ArrowLeft, Plus } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";

import { CourseCard } from "@/components/dashboard/CourseCard";
import { useMyLearning } from "@/features/my-learning/hooks/useMyLearning";

import { AuthGuard } from "@/features/auth/components/AuthGuard";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { CourseCardProps } from "@/components/dashboard/CourseCard";

export default function WishlistPage() {
  return (
    <AuthGuard>
      <WishlistContent />
    </AuthGuard>
  );
}

function WishlistContent() {
  const { wishlist, isLoaded } = useWishlist();
  const { enrolledCourses } = useMyLearning();

  const mostFrequentCategory = React.useMemo(() => {
    if (wishlist.length === 0) return undefined;
    const categoryCounts = wishlist.reduce(
      (acc, course) => {
        const cat = course.categorySlug || "general";
        acc[cat] = (acc[cat] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    return Object.keys(categoryCounts).reduce(
      (a, b) => {
        if (!a) return b;
        if (!b) return a;
        return categoryCounts[a] > categoryCounts[b] ? a : b;
      },
      undefined as string | undefined,
    );
  }, [wishlist]);

  const { data: recommendedResponse, isLoading: isLoadingRecommended } =
    useQuery({
      queryKey: ["recommended-courses", mostFrequentCategory],
      queryFn: () =>
        CourseService.getAll({
          category: mostFrequentCategory,
          limit: 10,
        }),
      enabled: isLoaded,
    });

  const { data: popularResponse } = useQuery({
    queryKey: ["popular-courses-wishlist"],
    queryFn: () => CourseService.getAll({ sort: "popularity", limit: 8 }),
    enabled: isLoaded,
  });

  const mapToCourseCardProps = (course: any): CourseCardProps => ({
    id: course.id,
    slug: course.slug || course.id,
    title: course.title,
    instructor:
      course.teacher?.name || course.instructor || "Unknown Instructor",
    thumbnailUrl: course.thumbnailUrl || "/placeholder-course.jpg",
    rating: course.rating || 0,
    students: course.enrollments || course.students || 0,
    price: typeof course.price === "number" ? course.price : 0,
    discountPrice: course.discountPrice,
    isBestseller:
      course.isBestseller ??
      (course.rating >= 4.0 && (course.enrollments || 0) > 10),
    category: course.category?.name || course.category || "General",
    categorySlug: course.category?.slug || "",
    description: course.shortDescription || course.description || "",
    shortDescription: course.shortDescription || course.description || "",
    enrollments: course.enrollments || course.students || 0,
  });

  const rawRecommendedCourses =
    recommendedResponse?.courses || recommendedResponse || [];

  const isExcluded = (courseId: string) =>
    wishlist.some((item) => item.id === courseId) ||
    enrolledCourses.some((enrolled) => enrolled.id === courseId);

  let recommendedCourses = (
    Array.isArray(rawRecommendedCourses) ? rawRecommendedCourses : []
  )
    .map(mapToCourseCardProps)
    .filter((course) => !isExcluded(course.id));

  if (
    recommendedCourses.length > 0 &&
    recommendedCourses.length < 4 &&
    popularResponse
  ) {
    const rawPopular = popularResponse.courses || popularResponse || [];
    const popularCourses = (Array.isArray(rawPopular) ? rawPopular : [])
      .map(mapToCourseCardProps)
      .filter(
        (course) =>
          !isExcluded(course.id) &&
          !recommendedCourses.some((rec) => rec.id === course.id),
      );

    recommendedCourses = [...recommendedCourses, ...popularCourses].slice(0, 4);
  } else if (recommendedCourses.length >= 4) {
    recommendedCourses = recommendedCourses.slice(0, 4);
  } else {
    recommendedCourses = [];
  }

  if (!isLoaded) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="space-y-4">
            <div className="h-8 w-48 bg-muted rounded" />
            <div className="h-4 w-32 bg-muted rounded" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const wishlistCount = wishlist.length;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-8 space-y-10 animate-in fade-in duration-300">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="gap-2 rounded-full font-bold hover:bg-muted/50"
          >
            <Link href="/courses">
              <ArrowLeft className="h-4 w-4" />
              Back to Courses
            </Link>
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-2">
              Wishlist
            </h1>
            <p className="text-muted-foreground font-medium">
              {wishlistCount} {wishlistCount === 1 ? "course" : "courses"} saved
              for later
            </p>
          </div>

          {wishlistCount > 0 && (
            <Button
              variant="outline"
              asChild
              className="gap-2 rounded-full px-6 font-bold shadow-sm border-border/50 hover:bg-muted/30"
            >
              <Link href="/courses">
                <Plus className="h-4 w-4" />
                Add More
              </Link>
            </Button>
          )}
        </div>
      </div>

      {wishlistCount > 0 ? (
        <>
          <div className="mb-8">
            <Card className="p-6 rounded-2xl shadow-sm bg-gradient-to-r from-primary/5 via-primary/10 to-transparent border border-primary/20">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight mb-1">
                    Ready to learn?
                  </h3>
                  <p className="text-sm text-foreground/80 font-medium leading-relaxed max-w-xl">
                    Start your learning journey by dropping these courses into
                    your active learning rotation.
                  </p>
                </div>
                <Button
                  asChild
                  className="rounded-full px-6 font-bold shadow-sm hover:-translate-y-0.5 transition-transform bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Link href="/courses">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Browse All Courses
                  </Link>
                </Button>
              </div>
            </Card>
          </div>

          <div>
            <CourseGrid courses={wishlist} />
          </div>

          <div className="mt-12 pt-8 border-t border-border/50">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-muted/20 p-6 rounded-2xl border border-dashed border-border/50">
              <div>
                <h3 className="font-bold mb-1">Manage your wishlist</h3>
                <p className="text-sm text-muted-foreground font-medium">
                  Courses are automatically removed when you enroll
                </p>
              </div>
              <Button
                variant="outline"
                className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-border/50 rounded-full px-6 font-bold"
              >
                Clear All
              </Button>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-20 bg-muted/10 border border-dashed border-border rounded-3xl mt-8">
          <div className="h-24 w-24 rounded-3xl border border-border/50 bg-background flex items-center justify-center mx-auto mb-8 shadow-sm">
            <Heart className="h-12 w-12 text-muted-foreground/40" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight mb-3">
            Your wishlist is empty
          </h2>
          <p className="text-muted-foreground font-medium max-w-md mx-auto mb-10 leading-relaxed">
            Save courses you're interested in to easily find and start learning
            them later!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 font-bold shadow-sm hover:-translate-y-0.5 transition-all"
            >
              <Link href="/courses">Browse Courses</Link>
            </Button>
            <Button
              variant="outline"
              asChild
              size="lg"
              className="rounded-full px-8 font-bold border-border/50 shadow-sm hover:bg-muted/30"
            >
              <Link href="/courses?filter=popular">View Popular</Link>
            </Button>
          </div>
        </div>
      )}

      {recommendedCourses.length > 0 && (
        <div className="mt-16 pt-12 border-t border-border/50">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
                You Might Also Like
              </h2>
              <p className="text-muted-foreground font-medium mt-1">
                Based on your interests
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="rounded-full font-bold hover:bg-muted/50"
            >
              <Link href="/courses">View all</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
