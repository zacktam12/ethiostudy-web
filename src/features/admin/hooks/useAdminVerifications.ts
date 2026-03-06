import { useQuery } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";

export const useAdminVerifications = (params?: Record<string, any>) => {
  return useQuery({
    queryKey: ["admin-pending-verifications", params],
    queryFn: () => AdminService.getPendingVerifications(params),
  });
};
