"use client";

import React, { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import CoursePlayerLayout from "@/features/learning/components/CoursePlayerLayout";
import LessonSidebar from "@/features/learning/components/LessonSidebar";
import VideoPlayer from "@/features/learning/components/VideoPlayer";
import QuizTaking from "@/features/learning/components/QuizTaking";
import LearningTabs from "@/features/learning/components/LearningTabs";
import { MOCK_LEARNING_COURSE } from "@/features/learning/mockData";
import { CurriculumItem, QAQuestion } from "@/lib/mock-courses";

export default function LearnPage() {
  const params = useParams();
  const courseId = params.courseId as string;
  
  // In a real app, we would fetch the course data here
  const course = MOCK_LEARNING_COURSE;
  
  const [activeLessonId, setActiveLessonId] = useState(course.curriculum[0].lectures[0].id);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [currentTimestamp, setCurrentTimestamp] = useState(0);
  const [duration, setDuration] = useState(0);
  const [lessonProgress, setLessonProgress] = useState<Record<string, number>>({});

  // Initialize progress from localStorage
  React.useEffect(() => {
    const savedProgress = localStorage.getItem(`course_progress_${courseId}`);
    if (savedProgress) {
        setLessonProgress(JSON.parse(savedProgress));
    }
  }, [courseId]);

  // Save progress to localStorage whenever it changes
  React.useEffect(() => {
    if (Object.keys(lessonProgress).length > 0) {
        localStorage.setItem(`course_progress_${courseId}`, JSON.stringify(lessonProgress));
    }
  }, [lessonProgress, courseId]);

  const activeLesson = useMemo(() => {
    for (const section of course.curriculum) {
      const lesson = section.lectures.find((l) => l.id === activeLessonId);
      if (lesson) return lesson;
    }
    return course.curriculum[0].lectures[0];
  }, [activeLessonId, course.curriculum]);

  const activeSection = useMemo(() => {
    return course.curriculum.find(sec =>
      sec.lectures.some(l => l.id === activeLessonId)
    ) ?? course.curriculum[0];
  }, [activeLessonId, course.curriculum]);

  const sectionQuestions = useMemo<QAQuestion[]>(() => {
    return activeSection.lectures.flatMap(l => l.questions ?? []);
  }, [activeSection]);

  const courseQuestions = useMemo<QAQuestion[]>(() => {
    return course.curriculum.flatMap(sec =>
      sec.lectures.flatMap(l => l.questions ?? [])
    );
  }, [course.curriculum]);

  const totalLessons = useMemo(() => {
    return course.curriculum.reduce((acc, section) => acc + section.lectures.length, 0);
  }, [course.curriculum]);

  const progress = Math.round((completedLessonIds.length / totalLessons) * 100);

  const handleLessonSelect = (lessonId: string) => {
    setActiveLessonId(lessonId);
  };

  React.useEffect(() => {
    setCurrentTimestamp(0);
  }, [activeLessonId]);

  const handleProgress = (p: number) => {
    // Current timestamp in seconds (p is percentage * 100, wait, VideoPlayer onProgress receives percentage * 100)
    // Actually VideoPlayer onProgress sends played * 100
  };

  const handleTimeUpdate = (seconds: number) => {
    setCurrentTimestamp(seconds);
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
    if (!completedLessonIds.includes(activeLessonId)) {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
    }
  };

  const handleToggleComplete = () => {
    if (completedLessonIds.includes(activeLessonId)) {
      setCompletedLessonIds(completedLessonIds.filter(id => id !== activeLessonId));
    } else {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
    }
  };

  const handleQuizComplete = (score: number, passed: boolean) => {
    console.log("Quiz completed:", { score, passed });
    if (passed && !completedLessonIds.includes(activeLessonId)) {
      setCompletedLessonIds([...completedLessonIds, activeLessonId]);
    }
  };

  return (
    <CoursePlayerLayout
      courseTitle={course.title}
      progress={progress}
      sidebar={
        <LessonSidebar
          sections={course.curriculum}
          activeLessonId={activeLessonId}
          onLessonSelect={handleLessonSelect}
          completedLessonIds={completedLessonIds}
        />
      }
    >
      <div className="flex flex-col gap-8">
        {activeLesson.type === 'quiz' && activeLesson.quiz ? (
          <QuizTaking 
            key={activeLessonId} 
            quiz={activeLesson.quiz} 
            onComplete={handleQuizComplete} 
          />
        ) : (
          <VideoPlayer
            key={activeLessonId}
            url={activeLesson.videoUrl || "https://www.youtube.com/watch?v=dQw4w9WgXcQ"}
            onTimeUpdate={handleTimeUpdate}
            onDuration={handleDuration}
            onEnded={handleLessonEnded}
            startTime={lessonProgress[activeLessonId] || 0}
          />
        )}
        
        {activeLesson.type !== 'quiz' && (
          <LearningTabs 
              lesson={activeLesson}
              sectionQuestions={sectionQuestions}
              courseQuestions={courseQuestions}
              currentTimestamp={currentTimestamp}
              duration={duration}
              isCompleted={completedLessonIds.includes(activeLessonId)}
              onToggleComplete={handleToggleComplete}
          />
        )}
      </div>
    </CoursePlayerLayout>
  );
}
