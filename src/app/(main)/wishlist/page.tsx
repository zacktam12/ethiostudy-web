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

  // Find the most frequent category in the wishlist
  const mostFrequentCategory = React.useMemo(() => {
    if (wishlist.length === 0) return undefined;
    const categoryCounts = wishlist.reduce((acc, course) => {
      const cat = course.categorySlug || 'general';
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.keys(categoryCounts).reduce((a, b) => {
        if (!a) return b;
        if (!b) return a;
        return categoryCounts[a] > categoryCounts[b] ? a : b;
    }, undefined as string | undefined);
  }, [wishlist]);

  // Fetch recommended courses
  const { data: recommendedResponse, isLoading: isLoadingRecommended } = useQuery({
    queryKey: ['recommended-courses', mostFrequentCategory],
    queryFn: () => CourseService.getAll({ 
      category: mostFrequentCategory, 
      limit: 10 
    }),
    enabled: isLoaded,
  });

  // Fetch popular courses to pad recommendations if needed
  const { data: popularResponse } = useQuery({
    queryKey: ['popular-courses-wishlist'],
    queryFn: () => CourseService.getAll({ sort: 'popularity', limit: 8 }),
    enabled: isLoaded,
  });

  const mapToCourseCardProps = (course: any): CourseCardProps => ({
    id: course.id,
    slug: course.slug || course.id,
    title: course.title,
    instructor: course.teacher?.name || course.instructor || "Unknown Instructor",
    thumbnailUrl: course.thumbnailUrl || "/placeholder-course.jpg",
    rating: course.rating || 0,
    ratingCount: course.ratingCount || 0,
    students: course.enrollments || course.students || 0,
    price: typeof course.price === 'number' ? course.price : 0,
    discountPrice: course.discountPrice,
    isPremium: course.isPremium ?? (course.price > 0),
    isBestseller: course.isBestseller ?? (course.rating >= 4.0 && (course.enrollments || 0) > 10),
    category: course.category?.name || course.category || "General",
    categorySlug: course.category?.slug || "",
    description: course.shortDescription || course.description || "",
  });

  const rawRecommendedCourses = recommendedResponse?.courses || recommendedResponse || [];

  const isExcluded = (courseId: string) => 
    wishlist.some((item) => item.id === courseId) || 
    enrolledCourses.some((enrolled) => enrolled.id === courseId);

  // Map API response to CourseCardProps and filter out already wishlisted or enrolled
  let recommendedCourses = (Array.isArray(rawRecommendedCourses) ? rawRecommendedCourses : [])
    .map(mapToCourseCardProps)
    .filter((course) => !isExcluded(course.id));

  // If we have between 1 to 3 valid recommendations, pad with popular courses
  if (recommendedCourses.length > 0 && recommendedCourses.length < 4 && popularResponse) {
    const rawPopular = popularResponse.courses || popularResponse || [];
    const popularCourses = (Array.isArray(rawPopular) ? rawPopular : [])
      .map(mapToCourseCardProps)
      .filter((course) => !isExcluded(course.id) && !recommendedCourses.some(rec => rec.id === course.id));
      
    recommendedCourses = [...recommendedCourses, ...popularCourses].slice(0, 4);
  } else if (recommendedCourses.length >= 4) {
    recommendedCourses = recommendedCourses.slice(0, 4);
  } else {
    // If it's zero, we display nothing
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
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Button variant="ghost" size="sm" asChild className="gap-2">
            <Link href="/courses">
              <ArrowLeft className="h-4 w-4" />
              Back to Courses
            </Link>
          </Button>
        </div>
        
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Wishlist</h1>
            <p className="text-muted-foreground">
              {wishlistCount} {wishlistCount === 1 ? 'course' : 'courses'} saved for later
            </p>
          </div>
          
          {wishlistCount > 0 && (
            <Button variant="outline" asChild className="gap-2 rounded-sm">
              <Link href="/courses">
                <Plus className="h-4 w-4" />
                Add More
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Main Content */}
      {wishlistCount > 0 ? (
        <>
          <div className="mb-8">
            <Card className="p-6 rounded-sm shadow-none bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold mb-1">Ready to learn?</h3>
                  <p className="text-sm text-muted-foreground">
                    Start your learning journey with courses you're interested in
                  </p>
                </div>
                <Button asChild className="rounded-sm">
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

          {/* Clear Wishlist Option */}
          <div className="mt-12 pt-8 border-t">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold mb-1">Manage your wishlist</h3>
                <p className="text-sm text-muted-foreground">
                  Courses are automatically removed when you enroll
                </p>
              </div>
              <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                Clear All
              </Button>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-16">
          <div className="h-20 w-20 rounded-sm border border-border bg-muted flex items-center justify-center mx-auto mb-6">
            <Heart className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Your wishlist is empty</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            Save courses you're interested in to find them easily later
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" className="rounded-sm">
              <Link href="/courses">Browse Courses</Link>
            </Button>
            <Button variant="outline" asChild className="rounded-sm">
              <Link href="/courses?filter=popular">View Popular</Link>
            </Button>
          </div>
        </div>
      )}

      {/* Recommendations */}
      {recommendedCourses.length > 0 && (
        <div className="mt-16 pt-12 border-t">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">You Might Also Like</h2>
              <p className="text-muted-foreground">Based on your interests</p>
            </div>
            <Button variant="ghost" size="sm" asChild>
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