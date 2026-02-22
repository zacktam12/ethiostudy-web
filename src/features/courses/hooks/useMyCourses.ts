import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";

export interface MyCourse {
  id: string;
  title: string;
  status: string;
  enrollments: number;
  rating: number;
  revenue: number;
  createdAt: string;
}

export interface MyCoursesResponse {
  courses: MyCourse[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface MyCoursesParams {
  status?: string;
  page: number;
  limit: number;
}

export const useMyCourses = (params: MyCoursesParams) => {
  return useQuery<MyCoursesResponse>({
    queryKey: ["my-courses", params],
    queryFn: () => CourseService.getMyCourses(params),
    placeholderData: (previousData) => previousData,
  });
};
