

import { Course } from "@/lib/mock-courses";

export interface EnrolledCourse extends Course {
  progress: number;
  completedLessons: number;
  totalLessons: number;
  lastAccessed: string;
  currentLesson: string; // Title of the current lesson
  categoryColor?: string; // Optional for UI mapping
  categoryId?: string;
  status: string;
}
