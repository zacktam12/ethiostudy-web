"use client";

import { useState } from "react";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { useCourses } from "@/features/courses/hooks/useCourses";
import { CourseGrid } from "@/components/courses/CourseGrid";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CoursePathways() {
  const { data: categoriesData } = useCategories();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", name: "Featured Courses", slug: "all" },
    ...(categoriesData || []).map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
    })),
  ].slice(0, 6); 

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
    shortDescription:
      course.shortDescription || course.subtitle || course.description || "",
    students: course.enrollments || course.students || 0,
    enrollments: course.enrollments || course.students || 0,
  });

  return (
    <div className="py-20 md:py-28 bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase mb-3 bg-primary/10 px-3 py-1.5 rounded-full">
              Discover Programs
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Featured Courses
            </h2>
          </div>
          
          <Link
            href="/courses"
            className="hidden md:inline-flex items-center text-sm font-bold text-primary hover:text-primary/80 transition-colors group"
          >
            View All Courses
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-4 mb-10 border-b border-border">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.slug)}
              className={`pb-4 text-sm font-bold tracking-wide transition-colors border-b-2 -mb-[1px] ${
                activeCategory === cat.slug 
                  ? "text-foreground border-primary" 
                  : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] bg-muted animate-pulse w-full rounded-2xl border border-border"
              ></div>
            ))}
          </div>
        ) : (
          <div className="mb-12">
            <CourseGrid courses={courses.slice(0, 4).map(mapToCardProps)} />
          </div>
        )}

        <div className="flex justify-center md:hidden mt-8">
          <Link
            href="/courses"
            className="inline-flex items-center justify-center bg-primary text-primary-foreground hover:opacity-90 h-14 px-8 font-bold w-full uppercase text-sm transition-opacity"
          >
            View All Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
