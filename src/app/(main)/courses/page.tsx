import { Suspense } from "react";
import { CourseFilters } from "@/components/courses/CourseFilters";
import { CourseGrid } from "@/components/courses/CourseGrid";
import { CourseHero } from "@/components/courses/CourseHero";
import { MOCK_COURSES } from "@/lib/mock-courses";
import { CategoryList } from "@/features/categories/components/CategoryList";

import { Pagination } from "@/components/common/Pagination";

interface PageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function CoursesPage({ searchParams }: PageProps) {
  // 1. Get filter params
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;
  const category = typeof searchParams.category === "string" ? searchParams.category : undefined;
  const level = typeof searchParams.level === "string" ? searchParams.level : undefined;
  const price = typeof searchParams.price === "string" ? searchParams.price : undefined;
  const rating = typeof searchParams.rating === "string" ? searchParams.rating : undefined;

  // 2. Filter mock courses (in a real app, this would be a DB query)
  let filteredCourses = [...MOCK_COURSES];

  if (search) {
    const searchLower = search.toLowerCase();
    filteredCourses = filteredCourses.filter(
      (course) =>
        course.title.toLowerCase().includes(searchLower) ||
        course.instructor.toLowerCase().includes(searchLower) ||
        course.category?.toLowerCase().includes(searchLower)
    );
  }

  if (category) {
    filteredCourses = filteredCourses.filter((course) => course.category === category);
  }

  if (level) {
    if (level === "All Levels") {
        // No filter
    } else {
        filteredCourses = filteredCourses.filter((course) => course.level === level);
    }
  }

  if (price) {
      if (price === "Free") {
          filteredCourses = filteredCourses.filter(c => c.currentPrice === 0);
      } else if (price === "Paid") {
          filteredCourses = filteredCourses.filter(c => c.currentPrice > 0);
      }
  }

  if (rating) {
      const ratingValue = parseFloat(rating.split(' ')[0]);
      if (!isNaN(ratingValue)) {
          filteredCourses = filteredCourses.filter(c => c.rating >= ratingValue);
      }
  }

  // 3. Derived Lists (for curated sections)
  const hasFilters = !!(search || category || level || price || rating);
  
  const trendingCourses = [...MOCK_COURSES]
    .sort((a, b) => b.ratingCount - a.ratingCount)
    .slice(0, 4);
    
  const featuredCourses = MOCK_COURSES
    .filter(c => c.isBestseller || c.isPremium)
    .slice(0, 4);
    
  const newCourses = [...MOCK_COURSES]
    .reverse()
    .slice(0, 4);

  // 4. Pagination Logic
  const ITEMS_PER_PAGE = 8;
  const currentPage = typeof searchParams.page === "string" ? Number(searchParams.page) : 1;
  const totalPages = Math.ceil(filteredCourses.length / ITEMS_PER_PAGE);
  
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-muted/50 pb-20 text-foreground">
      <CourseHero />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-5 space-y-8">
         <Suspense fallback={<div className="w-full h-12 bg-muted rounded-lg animate-pulse" />}>
          <CourseFilters totalResults={filteredCourses.length} />
         </Suspense>
         
         <div className="space-y-12">
            {!hasFilters && (
              <>
                <section className="border-t border-border pt-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-foreground">Trending Courses</h2>
                  </div>
                  <CourseGrid courses={trendingCourses} />
                </section>

                <section className="border-t border-border pt-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-foreground">Featured Courses</h2>
                  </div>
                  <CourseGrid courses={featuredCourses} />
                </section>

                <section className="border-t border-border pt-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-foreground">New Courses</h2>
                  </div>
                  <CourseGrid courses={newCourses} />
                </section>

                <div className="border-t border-border pt-8">
                   <h2 className="text-2xl font-bold text-foreground mb-6">All Courses</h2>
                </div>
              </>
            )}

            <div className="space-y-8">
               <CourseGrid courses={paginatedCourses} />
               <Suspense fallback={null}>
                 <Pagination currentPage={currentPage} totalPages={totalPages} />
               </Suspense>
            </div>
         </div>
      </div>
    </div>
  );
}
