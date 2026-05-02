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
  const [previewVideo, setPreviewVideo] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const handlePreview = (url: string, title: string) => {
    setPreviewVideo({ url, title });
  };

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
          <p className="text-muted-foreground">
            The course you are looking for does not exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 pb-20 md:pb-0">
      <CourseDetailHero course={course} />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-4 md:py-8">
        {/* Mobile Video Preview - Shown only on small screens before the content */}
        <div className="lg:hidden mb-6 -mx-4 px-0">
          <CourseSidebar
            course={course}
            shouldPause={!!previewVideo}
            isMobilePreview
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12 items-start">
          <div className="lg:col-span-2 space-y-8 md:space-y-10">
            {course.learningOutcomes && course.learningOutcomes.length > 0 && (
              <div className="border border-border p-5 md:p-6 rounded-xl bg-card shadow-sm">
                <h2 className="text-xl md:text-2xl font-bold mb-4">
                  What you'll learn
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3">
                  {course.learningOutcomes.map((objective, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm md:text-base text-foreground/90 leading-tight">
                        {objective}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <CourseCurriculum
              curriculum={course.sections}
              onPreview={handlePreview}
            />

            {course.requirements && course.requirements.length > 0 && (
              <div className="space-y-4 pt-4">
                <h2 className="text-xl md:text-2xl font-bold">Requirements</h2>
                <ul className="space-y-2 list-none">
                  {course.requirements.map((req, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-sm md:text-base text-muted-foreground"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-4 pt-4">
              <h2 className="text-xl md:text-2xl font-bold">Description</h2>
              <p className="text-sm md:text-base leading-relaxed text-muted-foreground whitespace-pre-line mb-4">
                {course.description}
              </p>
            </div>

            {course.teacher && (
              <InstructorSection instructor={course.teacher} />
            )}

            <div id="reviews" className="pt-4">
              <CourseRatingsSection courseId={course.id} />
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-1">
            <CourseSidebar course={course} shouldPause={!!previewVideo} />
          </div>
        </div>
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border p-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-2xl font-black text-foreground">
            {course.currency} {course.discountPrice || course.price}
          </span>
          {course.discountPrice && course.price > course.discountPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {course.currency} {course.price}
            </span>
          )}
        </div>
        <div className="flex-1 max-w-[200px]">
          <CourseSidebar course={course} isStickyCTA />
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
