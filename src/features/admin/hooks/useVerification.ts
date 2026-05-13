import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { toast } from "sonner";

export const useVerification = (id: string) => {
  return useQuery({
    queryKey: ["admin-teacher-verification", id],
    queryFn: () => AdminService.getVerificationById(id),
    enabled: !!id,
  });
};

export const useApproveVerification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, notes }: { id: string, notes?: string }) => AdminService.approveTeacher(id, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-pending-verifications"] });
      queryClient.invalidateQueries({ queryKey: ["admin-teacher-verification"] });
      queryClient.invalidateQueries({ queryKey: ["teacher-profile"] });
      toast.success("Instructor application approved!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to approve application");
    },
  });
};

export const useRejectVerification = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, notes }: { id: string, notes?: string }) => AdminService.rejectTeacher(id, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-pending-verifications"] });
      queryClient.invalidateQueries({ queryKey: ["admin-teacher-verification"] });
      queryClient.invalidateQueries({ queryKey: ["teacher-profile"] });
      toast.error("Instructor application rejected.");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to reject application");
    },
  });
};
