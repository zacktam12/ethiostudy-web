"use client";

import { CourseGrid } from "@/components/courses/CourseGrid";
import { useWishlist } from "@/features/wishlist/hooks/useWishlist";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingBag, ArrowLeft, Plus } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";

import { MOCK_COURSES } from "@/lib/mock-courses";
import { CourseCard } from "@/components/dashboard/CourseCard";
import { useMyLearning } from "@/features/my-learning/hooks/useMyLearning";

import { AuthGuard } from "@/features/auth/components/AuthGuard";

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

  // Filter out courses that are already in wishlist or enrolled
  const recommendedCourses = MOCK_COURSES.filter(
    (course) => 
      !wishlist.some((item) => item.id === course.id) && 
      !enrolledCourses.some((enrolled) => enrolled.id === course.id)
  ).slice(0, 4);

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
            <Button variant="outline" asChild className="gap-2">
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
            <Card className="p-6 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold mb-1">Ready to learn?</h3>
                  <p className="text-sm text-muted-foreground">
                    Start your learning journey with courses you're interested in
                  </p>
                </div>
                <Button asChild>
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
          <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <Heart className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Your wishlist is empty</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            Save courses you're interested in to find them easily later
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg">
              <Link href="/courses">Browse Courses</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/courses?filter=popular">View Popular</Link>
            </Button>
          </div>
          
          {/* Quick Stats */}
          <div className="mt-12 pt-8 border-t">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 text-center">
                <div className="text-2xl font-bold text-primary mb-2">500+</div>
                <p className="text-sm text-muted-foreground">Courses Available</p>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-2xl font-bold text-primary mb-2">4.8★</div>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-2xl font-bold text-primary mb-2">95%</div>
                <p className="text-sm text-muted-foreground">Student Satisfaction</p>
              </Card>
            </div>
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