"use client";

import { useState } from "react";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { useCourses } from "@/features/courses/hooks/useCourses";
import { CourseGrid } from "@/components/courses/CourseGrid";
import Link from "next/link";

export default function CoursePathways() {
  const { data: categoriesData } = useCategories();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", name: "Top Courses", slug: "all" },
    ...(categoriesData || []).map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
    })),
  ].slice(0, 6); // Show max 6 tabs to prevent overflow

  const { data: coursesData, isLoading } = useCourses({
    limit: 8,
    categoryId: activeCategory === "all" ? undefined : activeCategory,
  });

  const courses = coursesData?.courses || [];

  const mapToCardProps = (course: any) => ({
    id: course.id,
    slug: course.slug,
    title: course.title,
    instructor:
      course.instructor || course.teacher?.name || "EthioStudy Instructor",
    thumbnailUrl: course.thumbnailUrl || "/images/course.png",
    rating: course.rating || 0,
    ratingCount: course.ratingCount || 0,
    price:
      typeof course.price === "number"
        ? course.price
        : course.price
          ? Number(course.price)
          : 0,
    discountPrice:
      course.discountPrice !== undefined
        ? course.discountPrice === null
          ? undefined
          : Number(course.discountPrice)
        : course.discount_price
          ? Number(course.discount_price)
          : undefined,
    currency: course.currency || "ETB",
    isPremium: course.isPremium ?? course.price > 0,
    isBestseller:
      course.isBestseller ??
      ((course.rating || 0) >= 4.0 &&
        (course.enrollments || course.students || 0) > 10),
    category: course.category?.name || course.category || "General",
    description:
      course.shortDescription || course.subtitle || course.description || "",
    students: course.enrollments || course.students || 0,
  });

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-8">
          A broad selection of courses
        </h2>

        <div className="flex flex-wrap gap-6 mb-8 border-b border-border pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.slug)}
              className={`pb-2 text-base font-bold transition-colors ${activeCategory === cat.slug ? "text-foreground border-b-2 border-black" : "text-gray-500 hover:text-foreground"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-muted animate-pulse w-full border border-border"
              ></div>
            ))}
          </div>
        ) : (
          <div className="mb-8">
            <CourseGrid courses={courses.slice(0, 4).map(mapToCardProps)} />
          </div>
        )}

        <div className="flex justify-start">
          <Link
            href="/courses"
            className="inline-flex items-center justify-center border border-gray-800 text-foreground bg-background hover:bg-muted h-12 px-6 font-bold"
          >
            Explore all courses
          </Link>
        </div>
      </div>
    </div>
  );
}
