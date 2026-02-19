import { Suspense } from "react";
import { CourseHero } from "@/components/courses/CourseHero";
import CoursesListContainer from "./CoursesListContainer";

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-muted/50 pb-20 text-foreground">
      <CourseHero />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-5 space-y-8">
         <Suspense fallback={<div className="w-full h-96 bg-muted animate-pulse rounded-xl" />}>
           <CoursesListContainer />
         </Suspense>
      </div>
    </div>
  );
}

