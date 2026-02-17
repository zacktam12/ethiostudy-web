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
    category,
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
        <CourseGrid courses={courses} />
      )}

      {/* Pagination */}
      {!isLoading && totalPages > 1 && (
         <Pagination currentPage={page} totalPages={totalPages} />
      )}
    </div>
  );
}
