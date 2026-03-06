import { useQuery } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";

export const useAdminCourses = (params?: Record<string, any>) => {
  return useQuery({
    queryKey: ["admin-courses", params],
    queryFn: () => AdminService.getAllCourses(params),
  });
};
