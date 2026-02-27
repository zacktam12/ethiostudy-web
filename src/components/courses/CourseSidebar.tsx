"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlayCircle, Download, FileText, Smartphone, Award, Infinity, Loader2, ArrowRight } from "lucide-react";
import { CourseImage } from "@/components/ui/course-image";
import { Course } from "@/features/courses/types";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import ReactPlayer from 'react-player';
import { getFileUrl } from "@/lib/utils";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useEnrollCourse } from "@/features/courses/hooks/useEnrollCourse";
import { useEnrollmentStatus } from "@/features/courses/hooks/useEnrollmentStatus";
import { EnrollmentConfirmationModal } from "./EnrollmentConfirmationModal";

export function CourseSidebar({ course, shouldPause }: { course: Course; shouldPause?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();
  
  const { isAuthenticated } = useAuth();
  const enrollMutation = useEnrollCourse();
  const { data: enrollmentData, isLoading: isCheckingEnrollment } = useEnrollmentStatus(course.id);
  
  // Check if user is already enrolled
  const isEnrolled = enrollmentData?.data?.isEnrolled || false;

  useEffect(() => {
     setMounted(true);
  }, []);

  useEffect(() => {
    if (shouldPause) {
        setIsPlaying(false);
    }
  }, [shouldPause]);

  return (
    <Card className="sticky top-24 overflow-hidden border-0 shadow-xl z-20">
      {/* Video Preview */}
      <div className="relative aspect-video w-full bg-black">
  {mounted && showPlayer && (
    <ReactPlayer
      src={getFileUrl(course.previewVideoUrl) || ""}
      width="100%"
      height="100%"
      controls
      config={{
        file: {
            attributes: {
                controlsList: 'nodownload',
                controlslist: 'nodownload',
                onContextMenu: (e: React.SyntheticEvent) => e.preventDefault()
            }
        }
      } as any}
      playing={isPlaying}
      onPlay={() => setIsPlaying(true)}
      onPause={() => setIsPlaying(false)}
    />
  )}

  {!showPlayer && (
    <div
      className="absolute inset-0 cursor-pointer"
      onClick={() => {
        if (course.previewVideoUrl) {
            setShowPlayer(true);
            setIsPlaying(true);
        }
      }}
    >
      <CourseImage
        src={course.thumbnailUrl}
        className="w-full h-full object-cover"
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        priority
      />
      {course.previewVideoUrl && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-transparent text-white px-5 py-2 rounded-full font-semibold">
              ▶ Preview this course
            </span>
          </div>
      )}
    </div>
  )}
</div>


      <CardContent className="p-6 space-y-6">
        <div className="space-y-1">
            <h3 className="text-3xl font-bold">{course.currency} {course.price > 0 ? course.price : 'Free'}</h3>
             {course.discountPrice && course.discountPrice > course.price && (
                 <p className="text-muted-foreground line-through text-sm">{course.currency} {course.discountPrice}</p>
             )}
        </div>

        {/* Enrollment Button Logic */}
        {!isAuthenticated ? (
          // Not logged in - show login button
          <Button 
            className="w-full h-12 text-md font-bold" 
            size="lg"
            asChild
          >
            <Link href={`/auth/login?redirect=/courses/${course.id}`}>
              Login to Enroll
            </Link>
          </Button>
        ) : isCheckingEnrollment ? (
          // Loading enrollment status
          <Button 
            className="w-full h-12 text-md font-bold" 
            size="lg"
            disabled
          >
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Checking...
          </Button>
        ) : isEnrolled ? (
          // Already enrolled - show start learning button
          <Button 
            className="w-full h-12 text-md font-bold" 
            size="lg"
            asChild
          >
            <Link href={`/learn/${course.id}`}>
              Start Learning
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        ) : course.price > 0 ? (
          // Paid course - will be handled by payment integration
          <Button 
            className="w-full h-12 text-md font-bold" 
            size="lg"
            disabled
          >
            Enroll Now - {course.currency} {course.price}
          </Button>
        ) : (
          // Free course - show enroll button
          <Button 
            className="w-full h-12 text-md font-bold" 
            size="lg"
            onClick={() => setShowModal(true)}
          >
            Enroll Now - Free
          </Button>
        )}

        <div className="space-y-4 pt-4">
           <p className="font-bold text-sm">This course includes:</p>
           <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                  <PlayCircle className="h-4 w-4" />
                  <span>{course.totalDuration} on-demand video</span>
              </li>
              <li className="flex items-center gap-3">
                  <FileText className="h-4 w-4" />
                  <span>{course.totalLessons} lessons</span>
              </li>
              <li className="flex items-center gap-3">
                   <Download className="h-4 w-4" />
                   <span>Downloadable resources</span>
              </li>
               <li className="flex items-center gap-3">
                   <Smartphone className="h-4 w-4" />
                   <span>Access on mobile</span>
              </li>
              <li className="flex items-center gap-3">
                   <Infinity className="h-4 w-4" />
                   <span>Full lifetime access</span>
              </li>
              <li className="flex items-center gap-3">
                   <Award className="h-4 w-4" />
                   <span>Certificate of completion</span>
              </li>
           </ul>
        </div>
      </CardContent>

      {/* Enrollment Confirmation Modal */}
      <EnrollmentConfirmationModal
        course={course}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={() => {
          enrollMutation.mutate(course.id, {
            onSuccess: () => {
              setShowModal(false);
              // Redirect to learning page after successful enrollment
              router.push(`/learn/${course.id}`);
            },
          });
        }}
        isLoading={enrollMutation.isPending}
      />
    </Card>
  );
}
