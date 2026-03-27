import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { toast } from "sonner";
import { api } from "@/lib/api";

export const useApproveTeacher = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, notes }: { id: string; notes?: string }) => 
      AdminService.approveTeacher(id, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-pending-verifications"] });
      toast.success("Teacher approved successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to approve teacher");
    },
  });
};

export const useRejectTeacher = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, notes }: { id: string; notes?: string }) => 
      AdminService.rejectTeacher(id, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-pending-verifications"] });
      toast.success("Teacher rejected successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to reject teacher");
    },
  });
};

export const useUnpublishCourse = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => AdminService.unpublishCourse(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-courses"] });
      toast.success("Course unpublished successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to unpublish course");
    },
  });
};

export const useDeleteCourse = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => AdminService.deleteCourse(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-courses"] });
      toast.success("Course deleted successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to delete course");
    },
  });
};

export const usePublishCourse = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.post(`/courses/${id}/publish`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-courses"] });
      queryClient.invalidateQueries({ queryKey: ["course"] });
      toast.success("Course published successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to publish course");
    },
  });
};

export const useApproveCourse = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, notes }: { id: string; notes?: string }) => 
      AdminService.approveCourse(id, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-courses"] });
      queryClient.invalidateQueries({ queryKey: ["course"] });
      toast.success("Course approved successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to approve course");
    },
  });
};

export const useRejectCourse = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, notes }: { id: string; notes?: string }) => 
      AdminService.rejectCourse(id, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-courses"] });
      queryClient.invalidateQueries({ queryKey: ["course"] });
      toast.success("Course rejected successfully");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to reject course");
    },
  });
};
