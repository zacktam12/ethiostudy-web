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
  isMobilePreview,
  isStickyCTA,
}: {
  course: Course;
  shouldPause?: boolean;
  isMobilePreview?: boolean;
  isStickyCTA?: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  const { isAuthenticated } = useAuth();
  const initializePayment = useInitializePayment();
  const enrollMutation = useEnrollCourse();
  const { data: enrollmentData, isLoading: isCheckingEnrollment, refetch: refetchEnrollment } =
    useEnrollmentStatus(course.id);
  const { isInCart } = useCart();
  const addToCartMutation = useAddToCart();
  const removeFromCartMutation = useRemoveFromCart();
  const Player = ReactPlayer as any;

  const hasDiscount =
    !!course.discountPrice && course.discountPrice < course.price;
  const discountPercentage = hasDiscount
    ? Math.round(((course.price - course.discountPrice!) / course.price) * 100)
    : 0;

  // Check if user is already enrolled
  const isEnrolled = enrollmentData?.data?.enrolled || false;
  const enrollmentStatus = enrollmentData?.data?.status || null;
  const isPendingPayment = enrollmentStatus === "pending_payment";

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

  if (isMobilePreview) {
    return (
      <div className="flex flex-col gap-6">
        <div className="relative aspect-video w-full bg-black md:rounded-lg overflow-hidden shrink-0 shadow-md">
          {mounted && showPlayer && (
            <Player
              src={getFileUrl(course.previewVideoUrl) || ""}
              width="100%"
              height="100%"
              controls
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
                sizes="100vw"
                priority
              />
              {course.previewVideoUrl && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center hover:bg-black/50 transition-colors">
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-16 w-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white">
                      <PlayCircle className="h-8 w-8 fill-white/10" />
                    </div>
                    <span className="text-white font-bold text-sm drop-shadow-md">
                      Preview Course
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="px-4 flex flex-col gap-4">
          {!isEnrolled && !isPendingPayment && course.price > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-black text-foreground">
                  {course.currency} {course.discountPrice || course.price}
                </span>
                {course.discountPrice &&
                  course.price > course.discountPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      {course.currency} {course.price}
                    </span>
                  )}
              </div>
              <Button
                className="w-full h-12 text-md font-bold rounded-xl"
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
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : isInCart(course.id) ? (
                  "Remove from Cart"
                ) : (
                  "Add to Cart"
                )}
              </Button>
            </div>
          )}

          <p className="font-bold text-base text-foreground pt-2">
            This course includes:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
            
            <li className="flex items-center gap-3">
              <FileText className="h-4 w-4 shrink-0 text-primary" />
              <span>{course.totalLessons || 0} lessons</span>
            </li>
            {(course.totalQuizzes || 0) > 0 && (
              <li className="flex items-center gap-3">
                <HelpCircle className="h-4 w-4 shrink-0 text-primary" />
                <span>
                  {course.totalQuizzes}{" "}
                  {course.totalQuizzes === 1 ? "quiz" : "quizzes"}
                </span>
              </li>
            )}
            <li className="flex items-center gap-3">
              <Smartphone className="h-4 w-4 shrink-0 text-primary" />
              <span>Access on mobile</span>
            </li>
            <li className="flex items-center gap-3">
              <Infinity className="h-4 w-4 shrink-0 text-primary" />
              <span>Full lifetime access</span>
            </li>
            <li className="flex items-center gap-3">
              <Award className="h-4 w-4 shrink-0 text-primary" />
              <span>Certificate of completion</span>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  if (isStickyCTA) {
    return (
      <div className="w-full">
        {!isAuthenticated ? (
          <Button className="w-full h-11 text-sm font-bold rounded-xl" asChild>
            <Link href={`/auth/login?redirect=/courses/${course.slug}`}>
              Login to Enroll
            </Link>
          </Button>
        ) : isCheckingEnrollment ? (
          <Button className="w-full h-11 text-sm font-bold rounded-xl" disabled>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Checking...
          </Button>
        ) : isEnrolled && enrollmentStatus === 'active' ? (
          <Button className="w-full h-11 text-sm font-bold rounded-xl" asChild>
            <Link href={`/learn/${course.id}`}>Start Learning</Link>
          </Button>
        ) : isPendingPayment ? (
          <div className="space-y-2">
             <Button className="w-full h-11 text-sm font-bold rounded-xl bg-amber-500 hover:bg-amber-600 text-white" disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
             </Button>
             <Button 
                variant="outline" 
                size="sm" 
                className="w-full h-9 text-[10px] font-bold uppercase tracking-wider border-amber-200 text-amber-700 hover:bg-amber-50"
                onClick={() => initializePayment.mutate({ courseId: course.id })}
                disabled={initializePayment.isPending}
             >
                Retry Payment
             </Button>
          </div>
        ) : course.price > 0 ? (
          <Button
            className="w-full h-11 text-sm font-bold rounded-xl"
            onClick={() => initializePayment.mutate({ courseId: course.id })}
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
        ) : (
          <Button
            className="w-full h-11 text-sm font-bold rounded-xl"
            onClick={() => setShowModal(true)}
          >
            Enroll Now - Free
          </Button>
        )}
      </div>
    );
  }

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
        <Card className="overflow-hidden border shadow-lg">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-3xl font-bold">
                  {course.currency}{" "}
                  {hasDiscount
                    ? course.discountPrice?.toLocaleString()
                    : course.price > 0
                      ? course.price.toLocaleString()
                      : "Free"}
                </span>
                {hasDiscount && (
                  <span className="text-muted-foreground line-through text-lg">
                    {course.currency} {course.price.toLocaleString()}
                  </span>
                )}
                {hasDiscount && (
                  <span className="text-destructive font-bold text-sm bg-destructive/10 px-2 py-0.5 rounded">
                    {discountPercentage}% off
                  </span>
                )}
              </div>
            </div>

            {!isAuthenticated ? (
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
              <Button
                className="w-full h-12 text-md font-bold"
                size="lg"
                disabled
              >
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Checking...
              </Button>
            ) : isEnrolled && enrollmentStatus === 'active' ? (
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
            ) : isPendingPayment ? (
               <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-col items-center text-center gap-2">
                     <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
                     <h4 className="font-bold text-amber-900 text-sm">Payment Processing</h4>
                     <p className="text-xs text-amber-700">
                        We're verifying your transaction with Chapa. This page will update automatically once confirmed.
                     </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      variant="outline"
                      className="h-12 font-bold border-amber-200 text-amber-700 hover:bg-amber-50"
                      onClick={() => refetchEnrollment()}
                    >
                      Refresh
                    </Button>
                    <Button 
                      className="h-12 font-bold bg-amber-500 hover:bg-amber-600 text-white"
                      onClick={() => initializePayment.mutate({ courseId: course.id })}
                      disabled={initializePayment.isPending}
                    >
                      {initializePayment.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        "Retry"
                      )}
                    </Button>
                  </div>
               </div>
            ) : course.price > 0 ? (
              <div className="flex flex-col gap-3">
                <Button
                  className="w-full h-12 text-md font-bold"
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
                  className="w-full h-12 text-md font-bold"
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
                    className="w-full h-12 text-md font-bold shadow-sm"
                    asChild
                  >
                    <Link href="/cart">
                      Go to Cart
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                )}
              </div>
            ) : (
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
