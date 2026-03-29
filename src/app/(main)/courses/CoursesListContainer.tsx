"use client";

import { useSearchParams } from "next/navigation";
import { useCourses } from "@/features/courses/hooks/useCourses";
import { CourseFilters } from "@/components/courses/CourseFilters";
import { CourseGrid } from "@/components/courses/CourseGrid";
import { Pagination } from "@/components/common/Pagination";
import { Loader2 } from "lucide-react";
import { Suspense } from "react";

export default function CoursesListContainer() {
  const searchParams = useSearchParams();

  // Extract query params
  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 8;
  const search = searchParams.get("search") || undefined;
  const category = searchParams.get("category") || undefined;
  const level = searchParams.get("level") || undefined;
  const priceParam = searchParams.get("price");
  const rating = Number(searchParams.get("rating")?.split(' ')[0]) || undefined;
  const sort = searchParams.get("sort") || undefined;
  
  let price: string | undefined = undefined;
  let minPrice: number | undefined = undefined;
  let maxPrice: number | undefined = undefined;

  // Handle Free/Paid logic
  if (priceParam === "Free") {
      maxPrice = 0;
  } else if (priceParam === "Paid") {
      minPrice = 1; // Assuming 1 is minimum paid price
  } else if (priceParam) {
      price = priceParam;
  }

  const { data, isLoading, isError, error } = useCourses({
    page,
    limit,
    search,
    categoryId: category,
    level,
    price,
    minPrice,
    maxPrice,
    rating,
    sort,
  });

  const courses = data?.courses || [];
  const totalCourses = data?.pagination?.total || 0;
  const totalPages = data?.pagination?.totalPages || 1;

  const mapToCardProps = (course: any) => ({
    id: course.id,
    slug: course.slug,
    title: course.title,
    // Handle both 'instructor' string and 'teacher' object
    instructor: course.instructor || course.teacher?.name || "Unknown Instructor",
    thumbnailUrl: course.thumbnailUrl || "/placeholder-course.jpg",
    rating: course.rating || 0,
    ratingCount: course.ratingCount || 0,
    price: typeof course.price === 'number' ? course.price : (course.price ? Number(course.price) : 0),
    discountPrice: course.discountPrice !== undefined ? (course.discountPrice === null ? undefined : Number(course.discountPrice)) : (course.discount_price ? Number(course.discount_price) : undefined),
    currency: course.currency,
    // Derived or existing flags
    isPremium: course.isPremium ?? (course.price > 0),
    isBestseller: course.isBestseller ?? (course.rating >= 4.0 && (course.enrollments || course.students || 0) > 10),
    category: course.category?.name || course.category || "General",
    // Prioritize shortDescription, then subtitle, then description
    description: course.shortDescription || course.subtitle || course.description || "",
    students: course.enrollments || course.students || 0
  });

  if (isError) {
      return (
          <div className="text-center py-20 text-red-500">
              <p>Error loading courses. Please try again later.</p>
          </div>
      )
  }

  return (
    <div className="space-y-8">
      <Suspense fallback={<div className="h-10 bg-muted animate-pulse rounded-md" />}>
        <CourseFilters totalResults={totalCourses} />
      </Suspense>

      {/* Loading State or Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="h-[300px] bg-muted animate-pulse rounded-xl" />
            ))}
        </div>
      ) : (
        <CourseGrid courses={courses.map(mapToCardProps)} />
      )}

      {/* Pagination */}
      {!isLoading && totalPages > 1 && (
         <Pagination currentPage={page} totalPages={totalPages} />
      )}
    </div>
  );
}
