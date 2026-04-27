"use client";

import { useCourse } from "@/features/courses/hooks/useCourse";
import { CourseDetailHero } from "@/components/courses/CourseDetailHero";
import { CourseSidebar } from "@/components/courses/CourseSidebar";
import { CourseCurriculum } from "@/components/courses/CourseCurriculum";
import { InstructorSection } from "@/components/courses/InstructorSection";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Check } from "lucide-react";
import { PreviewModal } from "@/components/courses/PreviewModal";
import CourseRatingsSection from "@/features/ratings/components/CourseRatingsSection";

export default function CourseDetailPage() {
  const { slug } = useParams() as { slug: string };
  const [previewVideo, setPreviewVideo] = useState<{url: string, title: string} | null>(null);

  const handlePreview = (url: string, title: string) => {
    setPreviewVideo({ url, title });
  };

  // Assuming slug acts as ID in this context as per user request
  const { data: course, isLoading, isError } = useCourse(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
         <div className="h-[400px] w-full bg-muted animate-pulse" />
         <div className="container mx-auto px-6 py-8">
            <div className="max-w-4xl space-y-8">
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-64 w-full" />
            </div>
         </div>
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Course not found</h2>
          <p className="text-muted-foreground">The course you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      {/* Hero Section */}
      <CourseDetailHero course={course} />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-8">
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12 items-start">          
          {/* Main Content (Left Column) */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* What you'll learn */}
            {course.learningOutcomes && course.learningOutcomes.length > 0 && (
                <div className="border border-border p-6 rounded-lg bg-card">
                <h2 className="text-2xl font-bold mb-4">What you'll learn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                    {course.learningOutcomes.map((objective, index) => (
                    <div key={index} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground/90">{objective}</span>
                    </div>
                    ))}
                </div>
                </div>
            )}

            {/* Course Content */}
            <CourseCurriculum curriculum={course.sections} onPreview={handlePreview} />

            {/* Requirements */}
            {course.requirements && course.requirements.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold">Requirements</h2>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        {course.requirements.map((req, i) => (
                            <li key={i}>{req}</li>
                        ))}
                    </ul>
                </div>
            )}

             {/* Description */}
             <div className="space-y-4">
                <h2 className="text-2xl font-bold">Description</h2>
                <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line mb-4">
                    {course.description}
                </p>
             </div>

            {/* Instructor */}
            {course.teacher && <InstructorSection instructor={course.teacher} />}

            {/* Student Feedback */}
            <div id="reviews">
              <CourseRatingsSection courseId={course.id} />
            </div>

          </div>

          {/* Sidebar (Right Column) */}
         <div className="lg:col-span-1">
  <CourseSidebar course={course} shouldPause={!!previewVideo} />
</div>

        </div>
      </div>

      <PreviewModal 
        isOpen={!!previewVideo} 
        onClose={() => setPreviewVideo(null)} 
        videoUrl={previewVideo?.url || ""} 
        title={previewVideo?.title || ""} 
        courseId={course.id}
        price={course.price}
      />
    </div>
  );
}
