import { useQuery } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";

export const useUsers = (params?: Record<string, any>) => {
  return useQuery({
    queryKey: ["admin-users", params],
    queryFn: () => AdminService.getAllUsers(params),
  });
};
