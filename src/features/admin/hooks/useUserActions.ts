import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { toast } from "sonner";

export const useSuspendUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => AdminService.suspendUser(id),
    onSuccess: (data) => {
      toast.success(data?.message || "User suspended successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to suspend user");
    },
  });
};

export const useUnsuspendUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => AdminService.unsuspendUser(id),
    onSuccess: (data) => {
      toast.success(data?.message || "User unsuspended successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to unsuspend user");
    },
  });
};

export const usePromoteUserToAdmin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => AdminService.promoteUserToAdmin(id),
    onSuccess: (data) => {
      toast.success(data?.message || "User promoted to admin successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || "Failed to promote user to admin",
      );
    },
  });
};
