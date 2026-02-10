"use client";

import { useState, useEffect } from "react";
import { EnrolledCourse } from "../types";
import { MOCK_COURSES } from "@/lib/mock-courses";

const ENROLLED_COURSES_KEY = "ethiostudy-enrolled-v2";

export function useMyLearning() {
  const [enrolledCourses, setEnrolledCourses] = useState<EnrolledCourse[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCourses = () => {
      const stored = localStorage.getItem(ENROLLED_COURSES_KEY);
      
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setEnrolledCourses(parsed);
            setIsLoading(false);
            return;
          }
        } catch (e) {
          console.error("Failed to parse enrolled courses", e);
        }
      }

      // Seed with random mock data if empty
      const shuffled = [...MOCK_COURSES].sort(() => 0.5 - Math.random());
      const selectedCount = Math.floor(Math.random() * 6) + 4; // 4 to 9 courses
      const selectedCourses = shuffled.slice(0, selectedCount);

      const displayCourses = selectedCourses.map((course) => {
        const progress = Math.floor(Math.random() * 101); // 0 to 100
        const totalLessons = Math.floor(Math.random() * 50) + 10;
        const completedLessons = Math.round((progress / 100) * totalLessons);
        
        let currentLesson = "Introduction";
        if (progress > 0 && progress < 100) {
             currentLesson = `Lesson ${Math.floor(completedLessons) + 1}: Deep Dive`;
        } else if (progress === 100) {
            currentLesson = "Completed";
        }

        return {
          ...course,
          progress,
          totalLessons,
          completedLessons,
          lastAccessed: new Date().toISOString(),
          currentLesson,
          categoryColor: "text-primary" 
        } as EnrolledCourse;
      });

      setEnrolledCourses(displayCourses);
      localStorage.setItem(ENROLLED_COURSES_KEY, JSON.stringify(displayCourses));
      setIsLoading(false);
    };

    // Simulate network delay for realistic feel
    const timer = setTimeout(loadCourses, 600);
    return () => clearTimeout(timer);
  }, []);

  return { enrolledCourses, isLoading };
}
