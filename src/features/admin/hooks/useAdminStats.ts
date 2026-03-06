import { useQuery } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";

export const useAdminStats = () => {
  return useQuery({
    queryKey: ["admin-stats"],
    queryFn: () => AdminService.getStats(),
  });
};
