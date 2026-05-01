"use client";

import { useCourse } from "@/features/courses/hooks/useCourse";
import { CourseCurriculum } from "@/components/courses/CourseCurriculum";
import { Skeleton } from "@/components/ui/skeleton";
import { Check, Edit, Plus } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { PreviewModal } from "@/components/courses/PreviewModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CourseImage } from "@/components/ui/course-image";
import Link from "next/link";
import { StatusBadge } from "../_components/StatusBadge";

export default function InstructorCourseDetailPage() {
  const { courseId } = useParams() as { courseId: string };
  const router = useRouter();
  const [previewVideo, setPreviewVideo] = useState<{url: string, title: string} | null>(null);

  const handlePreview = (url: string, title: string) => {
    setPreviewVideo({ url, title });
  };

  const { data: course, isLoading, isError } = useCourse(courseId);

  if (isLoading) {
    return (
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-pulse">
         <div className="h-12 w-full bg-muted rounded-lg" />
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
            <div className="lg:col-span-2 space-y-6">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
            <div className="lg:col-span-1">
                <Skeleton className="h-96 w-full" />
            </div>
         </div>
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="w-full h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-2">Course not found</h2>
        <p className="text-muted-foreground mb-6">The course you are looking for does not exist or you don't have access.</p>
        <Button onClick={() => router.push('/instructor/courses')}>Back to My Courses</Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto  sm:px-3 lg:px-4 py-4 sm:py-8 space-y-5 sm:space-y-8 pb-16 sm:pb-20 overflow-x-hidden">
      
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2 font-medium flex-wrap">
             <Link href="/instructor/courses" className="hover:text-foreground hover:underline transition-colors shrink-0">Courses</Link>
             <span className="shrink-0">/</span>
             <Link href={`/instructor/courses/${course.id}`} className="text-primary hover:underline transition-colors truncate max-w-[200px] sm:max-w-none">{course.title}</Link>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
             <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-foreground truncate max-w-full">{course.title}</h1>
             <div className="shrink-0">
               <StatusBadge status={course.status as any} />
             </div>
          </div>
        </div>
        
        <div className="flex items-stretch sm:items-center gap-3 pt-2 md:pt-0 md:w-auto">
           {course.status === 'PUBLISHED' && (
               <Button variant="outline" className="h-10 px-4 font-semibold text-muted-foreground border-border hover:bg-muted" asChild>
                   <Link href={`/instructor/courses/${course.id}/analytics`}>
                      View Analytics
                   </Link>
               </Button>
           )}
           {['DRAFT', 'PUBLISHED', 'REJECTED'].includes(course.status as string) && (
               <Button className="h-10 px-4 font-semibold bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                   <Link href={`/instructor/courses/${course.id}/edit`}>
                      <Edit className="h-4 w-4 mr-2 shrink-0" /> {course.status === 'DRAFT' ? 'Complete Course' : 'Edit Course'}
                   </Link>
               </Button>
           )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
    
        <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">Course Overview & Description</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line text-sm sm:text-base">
                    {course.description || course.shortDescription || "No description provided."}
                </p>
            </div>

            {course.learningOutcomes && course.learningOutcomes.length > 0 && (
                <div className="space-y-4 bg-primary/5 p-4 sm:p-6 rounded-xl border border-primary/10">
                    <h3 className="text-base sm:text-lg font-bold text-foreground">Learning Outcomes</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                        {course.learningOutcomes.map((outcome, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-foreground/90">
                                <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                                    <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                                </div>
                                <span className="leading-relaxed text-sm sm:text-base">{outcome}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            
            {course.requirements && course.requirements.length > 0 && (
                <div className="space-y-3 sm:space-y-4">
                    <h3 className="text-base sm:text-lg font-bold text-foreground">Course Requirements</h3>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm sm:text-base leading-relaxed">
                        {course.requirements.map((req, i) => (
                            <li key={i}>{req}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>

        <div className="lg:col-span-1 space-y-6">
            <Card className="overflow-hidden shadow-sm border-muted">
                <div className="relative aspect-video w-full bg-muted group">
                    <CourseImage 
                        src={course.thumbnailUrl} 
                        alt={course.title} 
                        fill 
                        className="object-cover" 
                    />
                    {course.previewVideoUrl ? (
                        <div 
                            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                            onClick={() => handlePreview(course.previewVideoUrl!, `Preview: ${course.title}`)}
                        >
                            <span className="bg-white/20 backdrop-blur-md rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-white font-medium flex items-center gap-2 text-[11px] sm:text-sm">
                                ▶ Play Promo Video
                            </span>
                        </div>
                    ) : (
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[11px] sm:text-sm font-medium">
                            <span>No Promo Video</span>
                        </div>
                    )}
                </div>
                <CardContent className="p-4 sm:p-5 flex flex-col gap-3 sm:gap-4">
                     <div className="flex justify-between items-center text-sm border-b pb-2 sm:pb-3">
                         <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px] sm:text-xs">Price</span>
                         <span className="font-bold text-foreground text-sm sm:text-base">{course.price > 0 ? `${course.currency} ${course.price}` : 'Free'}</span>
                     </div>
                     <div className="flex justify-between items-center text-sm border-b pb-2 sm:pb-3">
                         <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px] sm:text-xs">Category</span>
                         <span className="font-medium text-foreground text-xs sm:text-sm">{course.category.name}</span>
                     </div>
                     <div className="flex justify-between items-center text-sm">
                         <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px] sm:text-xs">Level</span>
                         <span className="font-medium text-foreground text-xs sm:text-sm">{course.gradeLevel}</span>
                     </div>
                </CardContent>
            </Card>
        </div>
      </div>

    <div className="pt-8 border-t">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4 sm:gap-0">
                 <h2 className="text-xl sm:text-2xl font-bold text-foreground">Course Curriculum</h2>
                 {['DRAFT', 'PUBLISHED', 'REJECTED'].includes(course.status as string) && (
                     <Button variant="outline" className="w-full sm:w-auto text-primary border-primary/30 font-bold hover:text-primary/90 hover:bg-primary/5 tracking-wide bg-background" asChild>
                         <Link href={`/instructor/courses/${course.id}/edit`}>
                             <Plus className="h-4 w-4 mr-1.5" strokeWidth={3} /> Add Content
                         </Link>
                     </Button>
                 )}
            </div>
            <div className="p-4 sm:p-6 bg-card rounded-xl shadow-sm border overflow-hidden max-w-4xl">
                <CourseCurriculum curriculum={course.sections} onPreview={handlePreview} />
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
