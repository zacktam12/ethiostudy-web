"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import CoursePlayerLayout from "@/features/learning/components/CoursePlayerLayout";
import LessonSidebar from "@/features/learning/components/LessonSidebar";
import VideoPlayer from "@/features/learning/components/VideoPlayer";
import QuizTaking from "@/features/learning/components/QuizTaking";
import LearningTabs from "@/features/learning/components/LearningTabs";
import { CurriculumItem, QAQuestion, CurriculumSection } from "@/lib/mock-courses";
import { useLearningCourse } from "@/features/learning/hooks/useLearningCourse";
import { useLearningSections } from "@/features/learning/hooks/useLearningSections";
import { useMarkLessonComplete } from "@/features/learning/hooks/useMarkLessonComplete";
import { useEnrollmentStatus } from "@/features/courses/hooks/useEnrollmentStatus";
import { useEnrollmentProgress } from "@/features/learning/hooks/useEnrollmentProgress";
import { Loader2 } from "lucide-react";
import { cn, getFileUrl } from "@/lib/utils";

// Helper to format seconds to MM:SS
const formatDuration = (seconds?: number) => {
  if (!seconds) return "00:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

export default function LearnPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.courseId as string;
  
  // 1. ALL DATA HOOKS
  const { data: course, isLoading: isCourseLoading, isError: isCourseError } = useLearningCourse(courseId);
  const { data: rawSections, isLoading: isSectionsLoading } = useLearningSections(courseId);
  const { mutate: markComplete, isPending: isMarkingComplete } = useMarkLessonComplete();
  const { data: enrollmentStatus, isLoading: isEnrollmentLoading } = useEnrollmentStatus(courseId);
  
  const enrollment = enrollmentStatus?.data?.enrollment;
  const enrollmentId = enrollment?.id;
  const isEnrolled = enrollmentStatus?.data?.isEnrolled;
  const status = enrollmentStatus?.data?.status;

  const { data: progressData, isLoading: isProgressLoading } = useEnrollmentProgress(enrollmentId, !!enrollmentId);

  // 2. ALL STATE HOOKS
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [currentTimestamp, setCurrentTimestamp] = useState(0);
  const [duration, setDuration] = useState(0);
  const [lessonProgress, setLessonProgress] = useState<Record<string, number>>({});

  // 3. ALL MEMO HOOKS
  const sections: CurriculumSection[] = useMemo(() => {
    if (!rawSections) return [];
    
    return rawSections.map((section: any) => {
      const lectures: CurriculumItem[] = (section.lessons || []).map((lesson: any) => ({
        id: lesson.id,
        title: lesson.title,
        duration: formatDuration(lesson.duration),
        type: (lesson.videoUrl || lesson.fileUrl) ? "video" : (lesson.article ? "article" : "video"),
        description: lesson.description,
        videoUrl: getFileUrl(
  lesson.videoUrl ||
  lesson.fileUrl ||
  lesson.video?.url ||
  lesson.resources?.find((r: any) =>
    r.fileType?.includes("video")
  )?.fileUrl
),
        article: lesson.article,
        isFreePreview: lesson.isFree,
        resources: lesson.resources?.map((r: any) => ({
          ...r,
          url: r.fileUrl,
          type: r.fileType === 'link' ? 'link' : 'file'
        })) || []
      }));

      if (section.quiz) {
        lectures.push({
          id: section.quiz.id,
          title: section.quiz.title,
          duration: section.quiz.timeLimit ? `${section.quiz.timeLimit} min` : "Quiz",
          type: "quiz",
          quiz: {
            id: section.quiz.id,
            questions: section.quiz.questions?.map((q: any) => {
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
                explanation: q.explanation
              };
            }) || [],
            timeLimit: section.quiz.timeLimit,
            passScore: section.quiz.passScore || 70
          }
        });
      }
      
      return {
        id: section.id,
        title: section.title,
        description: section.description,
        lectures
      };
    });
  }, [rawSections]);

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
    return sections.find(sec =>
      sec.lectures.some(l => l.id === activeLessonId)
    ) ?? sections[0];
  }, [activeLessonId, sections]);

  const totalLessons = useMemo(() => {
    return sections.reduce((acc, section) => acc + section.lectures.length, 0);
  }, [sections]);

  const progress = useMemo(() => {
    return progressData?.data?.progress ?? (totalLessons > 0 ? Math.round((completedLessonIds.length / totalLessons) * 100) : 0);
  }, [progressData, totalLessons, completedLessonIds]);

  // 4. ALL EFFECT HOOKS
  useEffect(() => {
    if (sections.length > 0 && !activeLessonId) {
      const firstSectionWithLectures = sections.find(s => s.lectures.length > 0);
      if (firstSectionWithLectures && firstSectionWithLectures.lectures.length > 0) {
        setActiveLessonId(firstSectionWithLectures.lectures[0].id);
      }
    }
  }, [sections, activeLessonId]);

  useEffect(() => {
    if (progressData?.data?.lessons) {
      const completedIds = progressData.data.lessons
        .filter((l: any) => l.status === "COMPLETED")
        .map((l: any) => l.lessonId);
      setCompletedLessonIds(completedIds);
    }
  }, [progressData]);

  useEffect(() => {
    if (Object.keys(lessonProgress).length > 0 && courseId) {
        localStorage.setItem(`course_timestamp_${courseId}`, JSON.stringify(lessonProgress));
    }
  }, [lessonProgress, courseId]);

  useEffect(() => {
    setCurrentTimestamp(0);
  }, [activeLessonId]);

  // 5. CALLBACK HANDLERS
  const handleLessonSelect = (lessonId: string) => {
    setActiveLessonId(lessonId);
  };

  const handleTimeUpdate = (seconds: number) => {
    setCurrentTimestamp(seconds);
    if (!activeLessonId) return;
    setLessonProgress(prev => ({
      ...prev,
      [activeLessonId]: seconds
    }));
  };

  const handleDuration = (d: number) => {
    setDuration(d);
  };

  const handleLessonEnded = () => {
    if (activeLessonId && !completedLessonIds.includes(activeLessonId)) {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
      if (currentTimestamp / duration >= 0.9) {
        markComplete({ 
          lessonId: activeLessonId,
          watchedDuration: Math.floor(duration) 
        });
      }
    }
  };

  const handleToggleComplete = () => {
    if (!activeLessonId) return;
    if (completedLessonIds.includes(activeLessonId)) {
      setCompletedLessonIds(completedLessonIds.filter(id => id !== activeLessonId));
    } else {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
      if (currentTimestamp / duration >= 0.9) {
        markComplete({ 
          lessonId: activeLessonId, 
          watchedDuration: Math.round(currentTimestamp) 
        });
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
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        if (lecture.id === activeLessonId) {
          foundCurrent = true;
        }
      }
    }
  };

  const handleQuizComplete = (score: number, passed: boolean) => {
    if (passed && activeLessonId && !completedLessonIds.includes(activeLessonId)) {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
    }
  };

  // 6. CONSOLIDATED EARLY RETURNS
  if (isEnrollmentLoading || isCourseLoading || isSectionsLoading || (!!enrollmentId && isProgressLoading)) {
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
        <p className="text-muted-foreground mt-2">The course you are looking for does not exist or you don't have permission to view it.</p>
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
  if (!isEnrolled || normalizedStatus !== "ACTIVE") {
    const isPending = normalizedStatus === "PENDING_PAYMENT";
    return (
      <div className="flex flex-col h-screen w-full items-center justify-center bg-background p-6">
        <div className="max-w-md text-center space-y-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Loader2 className={cn("h-10 w-10 text-primary", isPending && "animate-spin")} />
          </div>
          <h1 className="text-3xl font-bold">
            {isPending ? "Payment Pending" : "Access Denied"}
          </h1>
          <p className="text-muted-foreground text-lg">
            {isPending 
              ? "Your payment is currently being processed. You will gain access to the course content as soon as it is approved."
              : "You are not actively enrolled in this course. Please enroll to access the learning materials."}
          </p>
          <button 
            onClick={() => router.push(`/courses/${courseId}`)}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Go to Course Details
          </button>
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
          <div className="p-4 text-sm text-muted-foreground">No content available for this course yet.</div>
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
      sidebar={
        <LessonSidebar
          sections={sections}
          activeLessonId={activeLessonId || ""}
          onLessonSelect={handleLessonSelect}
          completedLessonIds={completedLessonIds}
        />
      }
    >
      <div className="flex flex-col gap-8">
        {activeLesson.type === 'quiz' && activeLesson.quiz ? (
          <QuizTaking 
            key={activeLessonId} 
            quiz={activeLesson.quiz as any} 
            onComplete={handleQuizComplete} 
            onContinue={goToNextLesson}
          />
        ) : (
          <VideoPlayer
            key={activeLessonId}
            url={activeLesson.videoUrl || ""}
            onTimeUpdate={handleTimeUpdate}
            onDuration={handleDuration}
            onEnded={handleLessonEnded}
            startTime={activeLessonId ? (lessonProgress[activeLessonId] || 0) : 0}
          />
        )}
        
        {activeLesson.type !== 'quiz' && (
          <LearningTabs 
              lesson={activeLesson}
              courseId={course.id}
              sectionId={activeSection?.id || ""}
              currentTimestamp={currentTimestamp}
              duration={duration}
              isCompleted={activeLessonId ? completedLessonIds.includes(activeLessonId) : false}
              onToggleComplete={handleToggleComplete}
              isMarkingComplete={isMarkingComplete}
          />
        )}
      </div>
    </CoursePlayerLayout>
  );
}

