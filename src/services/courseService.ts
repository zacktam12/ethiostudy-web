import { MOCK_COURSES, Course } from "@/lib/mock-courses";

export const getCourseBySlug = async (slug: string): Promise<Course | undefined> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  return MOCK_COURSES.find((course) => course.slug === slug);
};

export const getCourseById = async (id: string): Promise<Course | undefined> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return MOCK_COURSES.find((course) => course.id === id);
};
