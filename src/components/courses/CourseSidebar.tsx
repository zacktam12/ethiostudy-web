"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  PlayCircle,
  Download,
  FileText,
  Smartphone,
  Award,
  Infinity,
  Link as LinkIcon,
  HelpCircle,
  Loader2,
  ArrowRight,
  Trash2,
} from "lucide-react";

import { CourseImage } from "@/components/ui/course-image";
import { Course } from "@/features/courses/types";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

import { getFileUrl } from "@/lib/utils";
// Dynamically import ReactPlayer to avoid hydration mismatch
const ReactPlayer = dynamic(() => import("react-player"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-black/10">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  ),
});
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useInitializePayment } from "@/features/payments/hooks/useInitializePayment";
import { useEnrollCourse } from "@/features/courses/hooks/useEnrollCourse";
import { useEnrollmentStatus } from "@/features/courses/hooks/useEnrollmentStatus";
import { EnrollmentConfirmationModal } from "./EnrollmentConfirmationModal";
import { useCart } from "@/features/cart/hooks/useCart";
import { useAddToCart } from "@/features/cart/hooks/useAddToCart";
import { useRemoveFromCart } from "@/features/cart/hooks/useRemoveFromCart";

export function CourseSidebar({
  course,
  shouldPause,
}: {
  course: Course;
  shouldPause?: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  const { isAuthenticated } = useAuth();
  const initializePayment = useInitializePayment();
  const enrollMutation = useEnrollCourse();
  const { data: enrollmentData, isLoading: isCheckingEnrollment } =
    useEnrollmentStatus(course.id);
  const { isInCart } = useCart();
  const addToCartMutation = useAddToCart();
  const removeFromCartMutation = useRemoveFromCart();
  // Cast to any to avoid React 19 type conflicts
  const Player = ReactPlayer as any;

  const hasDiscount =
    !!course.discountPrice && course.discountPrice < course.price;
  const discountPercentage = hasDiscount
    ? Math.round(((course.price - course.discountPrice!) / course.price) * 100)
    : 0;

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
          const rType = (res.type || res.fileType || "").toUpperCase();
          const rUrl = res.url || res.fileUrl || "";
          const isFile =
            rType === "FILE" ||
            rType === "PDF" ||
            rType === "DOCUMENT" ||
            rUrl.startsWith("/");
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
            config={
              {
                file: {
                  attributes: {
                    controlsList: "nodownload",
                    controlslist: "nodownload",
                    onContextMenu: (e: React.SyntheticEvent) =>
                      e.preventDefault(),
                  },
                },
              } as any
            }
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

      <div className="sticky top-24">
        <Card className="overflow-hidden border-border/50 shadow-xl rounded-3xl bg-card">
          <CardContent className="p-8 space-y-6">
            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-3xl lg:text-4xl font-extrabold tracking-tight">
                  {course.currency}{" "}
                  {hasDiscount
                    ? course.discountPrice?.toLocaleString()
                    : course.price > 0
                      ? course.price.toLocaleString()
                      : "Free"}
                </span>
                {hasDiscount && (
                  <span className="text-muted-foreground line-through text-xl font-medium">
                    {course.currency} {course.price.toLocaleString()}
                  </span>
                )}
                {hasDiscount && (
                  <span className="text-rose-700 font-extrabold text-xs uppercase tracking-widest bg-rose-100 px-2 py-1 rounded-md">
                    {discountPercentage}% off
                  </span>
                )}
              </div>
            </div>

            {/* Enrollment Button Logic */}
            {!isAuthenticated ? (
              <Button
                className="w-full h-14 text-lg font-bold rounded-full shadow-sm hover:scale-[1.02] transition-transform"
                size="lg"
                asChild
              >
                <Link href={`/auth/login?redirect=/courses/${course.slug}`}>
                  Login to Enroll
                </Link>
              </Button>
            ) : isCheckingEnrollment ? (
              <Button
                className="w-full h-14 text-lg font-bold rounded-full shadow-sm hover:scale-[1.02] transition-transform"
                size="lg"
                disabled
              >
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Checking...
              </Button>
            ) : isEnrolled ? (
              <Button
                className="w-full h-14 text-lg font-bold rounded-full shadow-sm hover:scale-[1.02] transition-transform"
                size="lg"
                asChild
              >
                <Link href={`/learn/${course.id}`}>
                  Start Learning
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            ) : course.price > 0 ? (
              // Paid course - Add to/Remove from Cart
              <div className="flex flex-col gap-3">
                <Button
                  className="w-full h-14 text-lg font-bold rounded-full shadow-sm hover:scale-[1.02] transition-transform"
                  size="lg"
                  onClick={() =>
                    initializePayment.mutate({ courseId: course.id })
                  }
                  disabled={initializePayment.isPending}
                >
                  {initializePayment.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Buy Now"
                  )}
                </Button>

                <Button
                  className="w-full h-14 text-lg font-bold rounded-full shadow-sm hover:-translate-y-0.5 transition-transform border-border/50"
                  size="lg"
                  variant={isInCart(course.id) ? "destructive" : "outline"}
                  onClick={() => {
                    if (isInCart(course.id)) {
                      removeFromCartMutation.mutate(course.id);
                    } else {
                      addToCartMutation.mutate(course.id);
                    }
                  }}
                  disabled={
                    addToCartMutation.isPending ||
                    removeFromCartMutation.isPending
                  }
                >
                  {addToCartMutation.isPending ||
                  removeFromCartMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : isInCart(course.id) ? (
                    <>
                      Remove from Cart
                      <Trash2 className="ml-2 h-4 w-4" />
                    </>
                  ) : (
                    "Add to Cart"
                  )}
                </Button>

                {isInCart(course.id) && (
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full h-14 text-lg font-bold shadow-sm rounded-full bg-muted/50 hover:bg-muted"
                    asChild
                  >
                    <Link href="/cart">
                      Go to Cart
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                )}
              </div>
            ) : (
              // Free course - show enroll button with modal
              <Button
                className="w-full h-14 text-lg font-bold rounded-full shadow-sm hover:scale-[1.02] transition-transform"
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
                  <span>
                    {course.totalDuration || "Hours of"} on-demand video
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <FileText className="h-4 w-4 shrink-0" />
                  <span>{course.totalLessons || 0} lessons</span>
                </li>
                {(course.totalQuizzes || 0) > 0 && (
                  <li className="flex items-center gap-3">
                    <HelpCircle className="h-4 w-4 shrink-0" />
                    <span>
                      {course.totalQuizzes}{" "}
                      {course.totalQuizzes === 1 ? "quiz" : "quizzes"}
                    </span>
                  </li>
                )}
                {downloadableCount > 0 && (
                  <li className="flex items-center gap-3">
                    <Download className="h-4 w-4 shrink-0" />
                    <span>
                      {downloadableCount} downloadable{" "}
                      {downloadableCount === 1 ? "resource" : "resources"}
                    </span>
                  </li>
                )}
                {linkCount > 0 && (
                  <li className="flex items-center gap-3">
                    <LinkIcon className="h-4 w-4 shrink-0" />
                    <span>
                      {linkCount} external {linkCount === 1 ? "link" : "links"}
                    </span>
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
