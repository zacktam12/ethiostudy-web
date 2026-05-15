"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import CoursePlayerLayout from "@/features/learning/components/CoursePlayerLayout";
import LessonSidebar from "@/features/learning/components/LessonSidebar";
import VideoPlayer from "@/features/learning/components/VideoPlayer";
import QuizTaking from "@/features/learning/components/QuizTaking";
import LearningTabs from "@/features/learning/components/LearningTabs";
import {
  CurriculumItem,
  QAQuestion,
  CurriculumSection,
} from "@/lib/mock-courses";
import { useLearningCourse } from "@/features/learning/hooks/useLearningCourse";
import { useLearningSections } from "@/features/learning/hooks/useLearningSections";
import { useMarkLessonComplete } from "@/features/learning/hooks/useMarkLessonComplete";
import { useEnrollmentStatus, useCheckEnrollment } from "@/features/courses/hooks/useEnrollmentStatus";
import { useEnrollmentProgress } from "@/features/learning/hooks/useEnrollmentProgress";
import { useCourseRatings } from "@/features/ratings/hooks/useCourseRatings";
import { useCreateRating } from "@/features/ratings/hooks/useCreateRating";
import { useUpdateRating } from "@/features/ratings/hooks/useUpdateRating";
import { useDeleteRating } from "@/features/ratings/hooks/useDeleteRating";
import { useMyRating } from "@/features/ratings/hooks/useMyRating";
import { LearningService } from "@/services/learning.service";
import { useQuizAttemptsByQuizIds } from "@/features/learning/hooks/useQuizAttemptsByQuizIds";
import { useInitializePayment } from "@/features/payments/hooks/useInitializePayment";
import CourseRatingModal from "@/features/learning/components/CourseRatingModal";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { Loader2, Trash2, AlertTriangle } from "lucide-react";
import { cn, getFileUrl } from "@/lib/utils";

// Helper to format seconds to MM:SS
const formatDuration = (seconds?: number) => {
  if (!seconds) return "00:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
};

export default function LearnPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.courseId as string;

  // 1. ALL DATA HOOKS
  const {
    data: course,
    isLoading: isCourseLoading,
    isError: isCourseError,
  } = useLearningCourse(courseId);
  const { data: rawSections, isLoading: isSectionsLoading } =
    useLearningSections(courseId);
  const { mutate: markComplete, isPending: isMarkingComplete } =
    useMarkLessonComplete();
  const { data: enrollmentStatus, isLoading: isEnrollmentLoading, refetch: refetchStatus } =
    useCheckEnrollment(courseId);
  const initializePayment = useInitializePayment();

  const enrollmentData = enrollmentStatus?.data;
  const isEnrolled = enrollmentData?.isEnrolled;
  const enrollment = enrollmentData?.enrollment;
  const enrollmentId = enrollment?.id || enrollment?._id || enrollment?.enrollmentId;
  const status = enrollmentData?.status;

  const { data: progressData, isLoading: isProgressLoading } =
    useEnrollmentProgress(enrollmentId, !!enrollmentId);
  const { data: ratingsData } = useCourseRatings(courseId);
  const { data: myRatingData } = useMyRating(courseId);
  const { mutate: createRating, isPending: isCreating } =
    useCreateRating(courseId);
  const { mutate: updateRating, isPending: isUpdating } = useUpdateRating();
  const { mutate: deleteRating } = useDeleteRating();

  const userRating = Array.isArray(myRatingData)
    ? myRatingData[0]
    : myRatingData;
  const hasRated = !!userRating;

  // 2. ALL STATE HOOKS
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [currentTimestamp, setCurrentTimestamp] = useState(0);
  const [duration, setDuration] = useState(0);
  const [lessonProgress, setLessonProgress] = useState<Record<string, number>>(
    {},
  );
  const [optimisticProgress, setOptimisticProgress] = useState<number | null>(
    null,
  );
  const [isGeneratingCertificate, setIsGeneratingCertificate] = useState(false);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [ratingToDeleteId, setRatingToDeleteId] = useState<string | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const handleDeleteRating = (ratingId: string) => {
    setRatingToDeleteId(ratingId);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!ratingToDeleteId) return;

    deleteRating(ratingToDeleteId, {
      onSuccess: () => {
        setIsDeleteDialogOpen(false);
        setRatingToDeleteId(null);
      },
    });
  };

  const handleRatingSubmit = (rating: number, feedback: string) => {
    if (!rating) return;
    const payload = {
      rating: Number(rating),
      comment: feedback ? feedback.trim() : undefined,
    };

    if (hasRated && userRating) {
      updateRating(
        { ratingId: userRating.id, payload },
        {
          onSuccess: () => setIsRatingModalOpen(false),
        },
      );
    } else {
      createRating(payload, {
        onSuccess: () => setIsRatingModalOpen(false),
      });
    }
  };

  // 3. ALL MEMO HOOKS
  const sections: CurriculumSection[] = useMemo(() => {
    if (!rawSections) return [];

    return rawSections.map((section: any) => {
      const lectures: CurriculumItem[] = (section.lessons || []).map(
        (lesson: any) => ({
          id: lesson.id,
          title: lesson.title,
          duration: formatDuration(lesson.duration),
          type:
            lesson.videoUrl || lesson.fileUrl
              ? "video"
              : lesson.article
                ? "article"
                : "video",
          description: lesson.description,
          videoUrl: getFileUrl(
            lesson.videoUrl ||
              lesson.fileUrl ||
              lesson.video?.url ||
              lesson.resources?.find((r: any) => r.fileType?.includes("video"))
                ?.fileUrl,
          ),
          article: lesson.article,
          isFreePreview: lesson.isFree,
          resources:
            lesson.resources?.map((r: any) => ({
              ...r,
              url: r.fileUrl,
              type: r.fileType === "link" ? "link" : "file",
            })) || [],
        }),
      );

      if (section.quiz) {
        lectures.push({
          id: section.quiz.id,
          title: section.quiz.title,
          duration: section.quiz.timeLimit
            ? `${section.quiz.timeLimit} min`
            : "Quiz",
          type: "quiz",
          quiz: {
            id: section.quiz.id,
            questions:
              section.quiz.questions?.map((q: any) => {
                let options: string[] = [];
                let correctAnswer = 0;

                if (q.choices && Array.isArray(q.choices)) {
                  options = q.choices.map((c: any) => c.text || "");
                  correctAnswer = q.choices.findIndex((c: any) => c.isCorrect);
                  if (correctAnswer === -1) correctAnswer = 0;
                } else if (q.options) {
                  options = q.options;
                  correctAnswer = q.correctAnswer || 0;
                }

                return {
                  id: q.id,
                  question: q.question,
                  options,
                  choices: q.choices,
                  correctAnswer,
                  explanation: q.explanation,
                };
              }) || [],
            timeLimit: section.quiz.timeLimit,
            passScore: section.quiz.passScore || 70,
            type: section.quiz.type,
          },
        });
      }

      return {
        id: section.id,
        title: section.title,
        description: section.description,
        lectures,
      };
    });
  }, [rawSections]);

  const quizIds = useMemo(
    () =>
      sections
        .map((section) => {
          const quiz = section.lectures.find(
            (lecture) => lecture.type === "quiz",
          )?.quiz;
          if (!quiz || quiz.type === "PRACTICE") return undefined;
          return quiz.id;
        })
        .filter((quizId): quizId is string => !!quizId),
    [sections],
  );

  const quizAttemptStates = useQuizAttemptsByQuizIds(quizIds);

  const activeLesson = useMemo(() => {
    if (!activeLessonId || sections.length === 0) return null;
    for (const section of sections) {
      const lesson = section.lectures.find((l) => l.id === activeLessonId);
      if (lesson) {
        console.log("DEBUG: Active Lesson data:", lesson);
        return lesson;
      }
    }
    return null;
  }, [activeLessonId, sections]);

  const activeSection = useMemo(() => {
    if (!activeLessonId || sections.length === 0) return null;
    return (
      sections.find((sec) =>
        sec.lectures.some((l) => l.id === activeLessonId),
      ) ?? sections[0]
    );
  }, [activeLessonId, sections]);

  const totalLessons = useMemo(() => {
    return sections.reduce(
      (acc, section) =>
        acc +
        section.lectures.filter((lecture) => lecture.type !== "quiz").length,
      0,
    );
  }, [sections]);

  const totalQuizItems = useMemo(
    () =>
      sections.reduce((acc, section) => {
        const quiz = section.lectures.find(
          (lecture) => lecture.type === "quiz",
        )?.quiz;
        if (!quiz) return acc;
        return quiz.type === "PRACTICE" ? acc : acc + 1;
      }, 0),
    [sections],
  );

  const completedQuizCount = useMemo(
    () =>
      Object.values(quizAttemptStates).filter((quizState) => quizState.passed)
        .length,
    [quizAttemptStates],
  );

  const computedProgress = useMemo(() => {
    const totalRequiredItems = totalLessons + totalQuizItems;
    if (totalRequiredItems === 0) return 0;
    return Math.round(
      ((completedLessonIds.length + completedQuizCount) / totalRequiredItems) *
        100,
    );
  }, [
    totalLessons,
    totalQuizItems,
    completedLessonIds.length,
    completedQuizCount,
  ]);

  const progress = useMemo(() => {
    const backendProgress = progressData?.data?.progress ?? progressData?.progress ?? 0;
    
    if (optimisticProgress !== null) {
      return Math.max(optimisticProgress, backendProgress);
    }

    return Math.max(backendProgress, computedProgress);
  }, [optimisticProgress, progressData, computedProgress]);

  
  useEffect(() => {
    if (progress === 100 && !hasRated) {
      const alreadyShown = localStorage.getItem(`rated_prompt_${courseId}`);
      if (!alreadyShown) {
        setIsRatingModalOpen(true);
        localStorage.setItem(`rated_prompt_${courseId}`, "true");
      }
    }
  }, [progress, courseId, hasRated, isRatingModalOpen]);

  useEffect(() => {
    if (courseId) {
      const savedProgress = localStorage.getItem(`course_timestamp_${courseId}`);
      if (savedProgress) {
        try {
          setLessonProgress(JSON.parse(savedProgress));
        } catch (e) {
          console.error("Failed to parse saved lesson progress", e);
        }
      }
    }
  }, [courseId]);

  useEffect(() => {
    if (activeLessonId && courseId) {
      localStorage.setItem(`last_lesson_${courseId}`, activeLessonId);
    }
  }, [activeLessonId, courseId]);

  useEffect(() => {
    if (sections.length > 0 && !activeLessonId) {
      const savedLessonId = localStorage.getItem(`last_lesson_${courseId}`);
      const lessonExists = sections.some((s) =>
        s.lectures.some((l) => l.id === savedLessonId),
      );

      if (savedLessonId && lessonExists) {
        setActiveLessonId(savedLessonId);
      } else {
        const firstSectionWithLectures = sections.find(
          (s) => s.lectures.length > 0,
        );
        if (
          firstSectionWithLectures &&
          firstSectionWithLectures.lectures.length > 0
        ) {
          setActiveLessonId(firstSectionWithLectures.lectures[0].id);
        }
      }
    }
  }, [sections, activeLessonId, courseId]);

  useEffect(() => {
    const lessons = progressData?.data?.lessons ?? progressData?.lessons;
    if (lessons) {
      const completedIds = lessons
        .filter((l: any) => l.status === "COMPLETED")
        .map((l: any) => l.lessonId);
      setCompletedLessonIds(completedIds);
    }
  }, [progressData]);

  useEffect(() => {
    if (typeof progressData?.data?.progress === "number") {
      setOptimisticProgress(progressData.data.progress);
    }
  }, [progressData?.data?.progress]);

  useEffect(() => {
    if (Object.keys(lessonProgress).length > 0 && courseId) {
      localStorage.setItem(
        `course_timestamp_${courseId}`,
        JSON.stringify(lessonProgress),
      );
    }
  }, [lessonProgress, courseId]);

  useEffect(() => {
    setCurrentTimestamp(0);
  }, [activeLessonId]);

  // 5. CALLBACK HANDLERS
  const handleLessonSelect = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setIsMobileSidebarOpen(false);
  };

  const handleTimeUpdate = (seconds: number) => {
    setCurrentTimestamp(seconds);
    if (!activeLessonId) return;
    setLessonProgress((prev) => ({
      ...prev,
      [activeLessonId]: seconds,
    }));
  };

  const handleDuration = (d: number) => {
    setDuration(d);
  };

  const handleLessonEnded = () => {
    if (activeLessonId && !completedLessonIds.includes(activeLessonId)) {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
      if (duration > 0 && currentTimestamp / duration >= 0.9) {
        markComplete(
          {
            lessonId: activeLessonId,
            watchedDuration: Math.floor(duration),
          },
          {
            onSuccess: (response: any) => {
              const nextProgress = response?.data?.newProgress;
              if (typeof nextProgress === "number") {
                setOptimisticProgress(nextProgress);
              }
            },
          },
        );
      }
    }
  };

  const handleToggleComplete = () => {
    if (!activeLessonId) return;
    if (completedLessonIds.includes(activeLessonId)) {
      setCompletedLessonIds(
        completedLessonIds.filter((id) => id !== activeLessonId),
      );
    } else {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
      if (duration > 0 && currentTimestamp / duration >= 0.9) {
        markComplete(
          {
            lessonId: activeLessonId,
            watchedDuration: Math.round(currentTimestamp),
          },
          {
            onSuccess: (response: any) => {
              const nextProgress = response?.data?.newProgress;
              if (typeof nextProgress === "number") {
                setOptimisticProgress(nextProgress);
              }
            },
          },
        );
      }
    }
  };

  const goToNextLesson = () => {
    if (!activeLessonId || sections.length === 0) return;

    let foundCurrent = false;
    for (const section of sections) {
      for (const lecture of section.lectures) {
        if (foundCurrent) {
          setActiveLessonId(lecture.id);
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        if (lecture.id === activeLessonId) {
          foundCurrent = true;
        }
      }
    }
  };

  const handleQuizComplete = (
    score: number,
    passed: boolean,
    newProgress?: number,
  ) => {
    if (
      passed &&
      activeLessonId &&
      !completedLessonIds.includes(activeLessonId)
    ) {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
    }

    if (typeof newProgress === "number") {
      setOptimisticProgress(newProgress);
    }
  };

  const handleGetCertificate = async () => {
    if (!enrollmentId) {
      toast.error("Enrollment not found for this course.");
      return;
    }

    try {
      setIsGeneratingCertificate(true);
      const response: any =
        await LearningService.getCertificateByEnrollment(enrollmentId);
      const certificateUrl =
        response?.data?.certificateUrl ||
        response?.data?.url ||
        response?.certificateUrl ||
        response?.url;

      if (certificateUrl) {
        window.open(certificateUrl, "_blank", "noopener,noreferrer");
        toast.success("Certificate generated successfully.");
      } else {
        toast.success(response?.message || "Certificate request completed.");
      }
    } catch (error: any) {
      if (error?.response?.status === 403) {
        toast.error(
          error?.response?.data?.message ||
            "You must pass the final exam before getting your certificate.",
        );
        return;
      }

      toast.error(
        error?.response?.data?.message ||
          "Failed to generate certificate. Please try again.",
      );
    } finally {
      setIsGeneratingCertificate(false);
    }
  };

  // 6. CONSOLIDATED EARLY RETURNS
  if (
    isEnrollmentLoading ||
    isCourseLoading ||
    isSectionsLoading ||
    (!!enrollmentId && isProgressLoading)
  ) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isCourseError || !course) {
    return (
      <div className="flex flex-col h-screen w-full items-center justify-center bg-background p-6 text-center">
        <h2 className="text-2xl font-bold">Course not found</h2>
        <p className="text-muted-foreground mt-2">
          The course you are looking for does not exist or you don't have
          permission to view it.
        </p>
        <button
          onClick={() => router.push("/my-learning")}
          className="mt-6 px-6 py-2 bg-primary text-primary-foreground rounded-lg"
        >
          Back to My Learning
        </button>
      </div>
    );
  }

  const normalizedStatus = status?.toUpperCase();
  const hasLearningAccess =
    normalizedStatus === "ACTIVE" || normalizedStatus === "COMPLETED";

  if (!isEnrolled || !hasLearningAccess) {
    const isPending = normalizedStatus === "PENDING_PAYMENT";
    return (
      <div className="flex flex-col h-screen w-full items-center justify-center bg-background p-6">
        <div className="max-w-md text-center space-y-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Loader2
              className={cn(
                "h-10 w-10 text-primary",
                isPending && "animate-spin",
              )}
            />
          </div>
          <h1 className="text-3xl font-bold">
            {isPending ? "Payment Pending" : "Access Denied"}
          </h1>
          <p className="text-muted-foreground text-lg">
            {isPending
              ? "Your payment is currently being processed. You will gain access to the course content as soon as it is approved."
              : "You are not actively enrolled in this course. Please enroll to access the learning materials."}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {isPending && (
              <button
                onClick={() => initializePayment.mutate({ courseId })}
                disabled={initializePayment.isPending}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 order-first sm:order-none"
              >
                {initializePayment.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Retry Payment"
                )}
              </button>
            )}
            <button
              onClick={() => refetchStatus()}
              className="px-6 py-3 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 transition-colors flex items-center justify-center gap-2"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              Refresh Status
            </button>
            <button
              onClick={() => router.push(`/courses/${courseId}`)}
              className="px-6 py-3 bg-muted text-muted-foreground rounded-lg font-medium hover:bg-muted/80 transition-colors"
            >
              Go to Course Details
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (sections.length === 0 || !activeLesson) {
    return (
      <CoursePlayerLayout
        courseTitle={course.title}
        progress={0}
        sidebar={
          <div className="p-4 text-sm text-muted-foreground">
            No content available for this course yet.
          </div>
        }
      >
        <div className="flex h-[50vh] items-center justify-center">
          <p className="text-muted-foreground">No content to display.</p>
        </div>
      </CoursePlayerLayout>
    );
  }

  // 7. FINAL MAIN RETURN
  return (
    <CoursePlayerLayout
      courseTitle={course.title}
      progress={progress}
      hasRated={hasRated}
      onRatingClick={() => setIsRatingModalOpen(true)}
      isSidebarCollapsed={isSidebarCollapsed}
      onToggleSidebarCollapse={() =>
        setIsSidebarCollapsed((current) => !current)
      }
      isMobileSidebarOpen={isMobileSidebarOpen}
      onMobileSidebarToggle={setIsMobileSidebarOpen}
      sidebar={
        <LessonSidebar
          sections={sections}
          activeLessonId={activeLessonId || ""}
          onLessonSelect={handleLessonSelect}
          completedLessonIds={completedLessonIds}
          quizAttemptStates={quizAttemptStates}
          overallProgress={progress}
          collapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed((current) => !current)}
          onCertificateClick={handleGetCertificate}
          isGeneratingCertificate={isGeneratingCertificate}
        />
      }
    >
      <div className="flex flex-col gap-8">
        {activeLesson.type === "quiz" && activeLesson.quiz ? (
          <QuizTaking
            key={activeLessonId}
            quiz={activeLesson.quiz as any}
            onComplete={handleQuizComplete}
            onContinue={goToNextLesson}
            onCertificateClick={handleGetCertificate}
            overallProgress={progress}
          />
        ) : (
          <VideoPlayer
            key={activeLessonId}
            url={activeLesson.videoUrl || ""}
            onTimeUpdate={handleTimeUpdate}
            onDuration={handleDuration}
            onEnded={handleLessonEnded}
            startTime={activeLessonId ? lessonProgress[activeLessonId] || 0 : 0}
          />
        )}

        {activeLesson.type !== "quiz" && (
          <LearningTabs
            lesson={activeLesson}
            courseId={course.id}
            sectionId={activeSection?.id || ""}
            currentTimestamp={currentTimestamp}
            duration={duration}
            isCompleted={
              activeLessonId
                ? completedLessonIds.includes(activeLessonId)
                : false
            }
            onToggleComplete={handleToggleComplete}
            isMarkingComplete={isMarkingComplete}
            onEditRating={() => setIsRatingModalOpen(true)}
            onRateClick={() => setIsRatingModalOpen(true)}
            onDeleteRating={handleDeleteRating}
          />
        )}
      </div>

      <CourseRatingModal
        key={userRating?.id || "new"}
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
        onSubmit={handleRatingSubmit}
        isSubmitting={isCreating || isUpdating}
        initialRating={Number(
          userRating?.rating ??
            (userRating as any)?.score ??
            (userRating as any)?.value ??
            (userRating as any)?.stars ??
            0,
        )}
        initialFeedback={userRating?.comment ?? ""}
      />

      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent className="sm:max-w-[400px] border-none shadow-2xl p-0 overflow-hidden rounded-3xl">
          <div className="p-8">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="p-3 rounded-2xl bg-destructive/10 text-destructive">
                <AlertTriangle className="h-8 w-8" />
              </div>

              <AlertDialogHeader className="space-y-2">
                <AlertDialogTitle className="text-xl font-bold tracking-tight">
                  Delete Review?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-sm text-balance leading-relaxed">
                  Are you sure you want to delete your review? This action
                  cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
            </div>
          </div>

          <AlertDialogFooter className="p-4 bg-muted/30 border-t flex flex-col sm:flex-row gap-2">
            <AlertDialogCancel className="w-full sm:w-auto font-semibold px-8 rounded-xl border-none hover:bg-muted">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="w-full sm:w-auto font-semibold px-8 rounded-xl bg-destructive hover:bg-destructive/90 text-white border-none"
            >
              Delete Review
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </CoursePlayerLayout>
  );
}
