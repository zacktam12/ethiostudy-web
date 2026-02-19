"use client";

import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { EnrolledCourse } from "../types";

export function useMyLearning() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["my-learning"],
    queryFn: async () => {
      const result: any = await CourseService.getEnrollments();
      console.log("getEnrollments result:", result);
      
      let enrollments: any[] = [];
      
      // Handle { success: true, data: { enrollments: [...] } }
      if (result?.data?.enrollments && Array.isArray(result.data.enrollments)) {
        enrollments = result.data.enrollments;
      } 
      // Handle { enrollments: [...] }
      else if (result?.enrollments && Array.isArray(result.enrollments)) {
        enrollments = result.enrollments;
      } 
      // Handle array directly
      else if (Array.isArray(result)) {
        enrollments = result;
      } else {
        console.warn("Unexpected response format from getEnrollments:", result);
      }
      
      const courses: EnrolledCourse[] = enrollments.map((enrollment: any) => {
        // Handle if enrollment is the course itself or wraps a course
        const courseData = enrollment.course || enrollment;
        
        return {
            id: courseData.id,
            title: courseData.title,
            thumbnailUrl: courseData.thumbnailUrl || "/placeholder-course.jpg",
            category: courseData.category?.name || "General",
            description: courseData.description || "",
            instructor: courseData.teacher?.name || "Unknown Instructor",
            // EnrolledCourse specific fields
            progress: enrollment.progress || 0,
            completedLessons: 0, // Backend TODO
            totalLessons: courseData.sections?.reduce((acc: number, sec: any) => acc + (sec.lessons?.length || 0), 0) || 0,
            lastAccessed: enrollment.lastAccessedAt || new Date().toISOString(),
            currentLesson: "Start Learning", // Backend TODO
            categoryColor: "text-primary",
            categoryId: courseData.categoryId || courseData.category?.id
        } as EnrolledCourse;
      });

      console.log("Parsed courses:", courses);
      return courses;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });

  return { 
    enrolledCourses: data || [], 
    isLoading,
    error 
  };
}
