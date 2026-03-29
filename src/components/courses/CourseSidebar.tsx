"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlayCircle, Download, FileText, Smartphone, Award, Infinity, Link as LinkIcon, HelpCircle, Loader2, ArrowRight } from "lucide-react";

import { CourseImage } from "@/components/ui/course-image";
import { Course } from "@/features/courses/types";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import ReactPlayer from 'react-player';
import { getFileUrl } from "@/lib/utils";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useInitializePayment } from "@/features/payments/hooks/useInitializePayment";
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
  const initializePayment = useInitializePayment();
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

  let downloadableCount = 0;
  let linkCount = 0;

  course.sections?.forEach((section: any) => {
    section.lessons?.forEach((lesson: any) => {
      if (lesson.resources && Array.isArray(lesson.resources)) {
        lesson.resources.forEach((res: any) => {
          const rType = (res.type || res.fileType || '').toUpperCase();
          const rUrl = res.url || res.fileUrl || '';
          const isFile = rType === 'FILE' || rType === 'PDF' || rType === 'DOCUMENT' || rUrl.startsWith('/');
          if (isFile) {
            downloadableCount++;
          } else {
            linkCount++;
          }
        });
      }
    });
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Video Preview */}
      <div className="relative aspect-video w-full bg-black rounded-lg overflow-hidden shrink-0">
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
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center hover:bg-black/60 transition-colors">
                <span className="bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full font-semibold border border-white/30">
                  ▶ Preview this course
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sticky Card Container */}
      <div className="sticky top-24">
        <Card className="overflow-hidden border shadow-lg">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-1">
              <h3 className="text-3xl font-bold">
                {course.currency} {course.price > 0 ? course.price.toLocaleString() : 'Free'}
              </h3>
              {course.discountPrice && course.discountPrice > course.price && (
                <p className="text-muted-foreground line-through text-sm">
                  {course.currency} {course.discountPrice.toLocaleString()}
                </p>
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
                <Link href={`/auth/login?redirect=/courses/${course.slug}`}>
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
              // Paid course - initialize payment
              <Button 
                className="w-full h-12 text-md font-bold" 
                size="lg"
                onClick={() => initializePayment.mutate({ courseId: course.id })}
                disabled={initializePayment.isPending}
              >
                {initializePayment.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Enroll Now - ${course.currency} ${course.price.toLocaleString()}`
                )}
              </Button>
            ) : (
              // Free course - show enroll button with modal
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
                  <PlayCircle className="h-4 w-4 shrink-0" />
                  <span>{course.totalDuration || 'Hours of'} on-demand video</span>
                </li>
                <li className="flex items-center gap-3">
                  <FileText className="h-4 w-4 shrink-0" />
                  <span>{course.totalLessons || 0} lessons</span>
                </li>
                {(course.totalQuizzes || 0) > 0 && (
                  <li className="flex items-center gap-3">
                    <HelpCircle className="h-4 w-4 shrink-0" />
                    <span>{course.totalQuizzes} {course.totalQuizzes === 1 ? 'quiz' : 'quizzes'}</span>
                  </li>
                )}
                {downloadableCount > 0 && (
                  <li className="flex items-center gap-3">
                    <Download className="h-4 w-4 shrink-0" />
                    <span>{downloadableCount} downloadable {downloadableCount === 1 ? 'resource' : 'resources'}</span>
                  </li>
                )}
                {linkCount > 0 && (
                  <li className="flex items-center gap-3">
                    <LinkIcon className="h-4 w-4 shrink-0" />
                    <span>{linkCount} external {linkCount === 1 ? 'link' : 'links'}</span>
                  </li>
                )}
                <li className="flex items-center gap-3">
                  <Smartphone className="h-4 w-4 shrink-0" />
                  <span>Access on mobile</span>
                </li>
                <li className="flex items-center gap-3">
                  <Infinity className="h-4 w-4 shrink-0" />
                  <span>Full lifetime access</span>
                </li>
                <li className="flex items-center gap-3">
                  <Award className="h-4 w-4 shrink-0" />
                  <span>Certificate of completion</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enrollment Confirmation Modal for Free Courses */}
      <EnrollmentConfirmationModal
        course={course}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={() => {
          enrollMutation.mutate(course.id, {
            onSuccess: () => {
              setShowModal(false);
              router.push(`/learn/${course.id}`);
            },
          });
        }}
        isLoading={enrollMutation.isPending}
      />
    </div>
  );
}
