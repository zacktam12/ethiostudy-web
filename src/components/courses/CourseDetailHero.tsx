"use client";

import { Badge } from "@/components/ui/badge";
import { Star, Globe, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Course } from "@/lib/mock-courses";

interface CourseDetailHeroProps {
  course: Course;
}

export function CourseDetailHero({ course }: CourseDetailHeroProps) {
  return (
    <div className="bg-course-hero-bg text-course-hero-text py-8 md:py-12 border-b">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl space-y-4">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-primary mb-4 font-medium">
            <Link href="/" className="hover:text-primary/80 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/courses" className="hover:text-primary/80 transition-colors">Courses</Link>
            <span>/</span>
            <span >{course.category}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            {course.title}
          </h1>

          <p className="text-lg md:text-xl text-course-hero-subtext">
            {course.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm mt-4">
            <div className="flex items-center gap-1">
                <Badge variant="secondary" className="bg-yellow-200 text-yellow-900 hover:bg-yellow-300 font-bold rounded-sm px-1.5 py-0.5">
                    Bestseller
                </Badge>
            </div>
            
            <div className="flex items-center gap-1 text-yellow-400">
              <span className="font-bold">{course.rating}</span>
              <div className="flex">
                 {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`h-4 w-4 ${star <= Math.round(course.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/40'}`} />
                 ))}
              </div>
            </div>
            
            <span className="underline decoration-primary/50 text-course-hero-subtext">({course.ratingCount.toLocaleString()} ratings)</span>
            <span className="text-course-hero-text">{course.instructorDetails.students.toLocaleString()} students</span>
          </div>

           <div className="flex flex-wrap items-center gap-4 text-sm pt-2 text-course-hero-text">
             <span>Created by <span className="underline decoration-primary text-primary cursor-pointer">{course.instructor}</span></span>
           </div>

           <div className="flex flex-wrap items-center gap-4 text-sm pt-2 text-course-hero-subtext">
              <div className="flex items-center gap-1">
                 <AlertCircle className="h-4 w-4" />
                 <span>Last updated {course.lastUpdated}</span>
              </div>
              <div className="flex items-center gap-1">
                  <Globe className="h-4 w-4" />
                  <span>{course.language}</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
