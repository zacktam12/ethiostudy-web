import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { CourseQueryParams, CoursesResponse } from "../types";

export const useCourses = (params: CourseQueryParams) => {
  return useQuery({
    queryKey: ["courses", params],
    queryFn: () => CourseService.getAll(params),
    placeholderData: (previousData) => previousData, // Keep previous data while fetching new page
  });
};
