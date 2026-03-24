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
  
  const { data: course, isLoading: isCourseLoading, isError: isCourseError } = useLearningCourse(courseId);
  const { data: rawSections, isLoading: isSectionsLoading } = useLearningSections(courseId);
  const { mutate: markComplete, isPending: isMarkingComplete } = useMarkLessonComplete();
  
  const { data: enrollmentStatus } = useEnrollmentStatus(courseId);
  const enrollment = enrollmentStatus?.data?.enrollment;
  const enrollmentId = enrollment?.id;
  
  const { data: progressData, isLoading: isProgressLoading } = useEnrollmentProgress(enrollmentId, !!enrollmentId);

  
  // Transform backend sections to match CurriculumSection format
  const sections: CurriculumSection[] = useMemo(() => {
    if (!rawSections) return [];
    
    return rawSections.map((section: any) => {
      const lectures: CurriculumItem[] = (section.lessons || []).map((lesson: any) => ({
        id: lesson.id,
        title: lesson.title,
        duration: formatDuration(lesson.duration),
        type: lesson.videoUrl ? "video" : (lesson.article ? "article" : "video"),
        description: lesson.description,
        videoUrl: lesson.videoUrl,
        article: lesson.article,
        isFreePreview: lesson.isFree,
        resources: lesson.resources?.map((r: any) => ({
          ...r,
          url: r.fileUrl,
          type: r.fileType === 'link' ? 'link' : 'file'
        })) || []
      }));

      // Add quiz as a lecture if it exists in the section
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
                choices: q.choices, // Pass the full choices array for ID access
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

  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [currentTimestamp, setCurrentTimestamp] = useState(0);
  const [duration, setDuration] = useState(0);
  const [lessonProgress, setLessonProgress] = useState<Record<string, number>>({});

  // Initialize active lesson when sections load
  useEffect(() => {
    if (sections.length > 0 && !activeLessonId) {
      const firstSectionWithLectures = sections.find(s => s.lectures.length > 0);
      if (firstSectionWithLectures && firstSectionWithLectures.lectures.length > 0) {
        setActiveLessonId(firstSectionWithLectures.lectures[0].id);
      }
    }
  }, [sections, activeLessonId]);

  // Initialize progress from API
  useEffect(() => {
    if (progressData?.data?.lessons) {
      const completedIds = progressData.data.lessons
        .filter((l: any) => l.status === "COMPLETED")
        .map((l: any) => l.lessonId);
      setCompletedLessonIds(completedIds);
    }
  }, [progressData]);

  // Save lesson progress locally for resume playback (timestamp only)
  useEffect(() => {
    if (Object.keys(lessonProgress).length > 0 && courseId) {
        localStorage.setItem(`course_timestamp_${courseId}`, JSON.stringify(lessonProgress));
    }
  }, [lessonProgress, courseId]);

  const activeLesson = useMemo(() => {
    if (!activeLessonId || sections.length === 0) return null;
    for (const section of sections) {
      const lesson = section.lectures.find((l) => l.id === activeLessonId);
      if (lesson) return lesson;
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

  const progress = progressData?.data?.progress ?? (totalLessons > 0 ? Math.round((completedLessonIds.length / totalLessons) * 100) : 0);

  const handleLessonSelect = (lessonId: string) => {
    setActiveLessonId(lessonId);
  };

  useEffect(() => {
    setCurrentTimestamp(0);
  }, [activeLessonId]);

  const handleTimeUpdate = (seconds: number) => {
    setCurrentTimestamp(seconds);
    if (!activeLessonId) return;
    // Save progress regularly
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
      markComplete({ 
        lessonId: activeLessonId, 
        watchedDuration: duration 
      });
    }
  };

  const handleToggleComplete = () => {
    if (!activeLessonId) return;
    if (completedLessonIds.includes(activeLessonId)) {
      setCompletedLessonIds(completedLessonIds.filter(id => id !== activeLessonId));
      // Optionally handle un-complete if API exists, but for now we just toggle local state
    } else {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
      markComplete({ 
        lessonId: activeLessonId, 
        watchedDuration: currentTimestamp 
      });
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
    console.log("Quiz completed:", { score, passed });
    if (passed && activeLessonId && !completedLessonIds.includes(activeLessonId)) {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
    }
  };

  if (isCourseLoading || isSectionsLoading || (!!enrollmentId && isProgressLoading)) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isCourseError || !course) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold">Course Not Found</h2>
        <p className="text-muted-foreground">The course you are looking for does not exist or you do not have access.</p>
        <button className="btn btn-primary bg-primary text-primary-foreground px-4 py-2 rounded-md" onClick={() => router.push('/my-learning')}>Go Back</button>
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

