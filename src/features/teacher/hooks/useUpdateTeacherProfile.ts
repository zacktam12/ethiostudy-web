import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TeacherService } from "@/services/teacher.services";
import { UpdateTeacherProfileRequest } from "../types";
import { toast } from "sonner";
import { USER_QUERY_KEY } from "@/features/auth/hooks/useCurrentUser";

export function useUpdateTeacherProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateTeacherProfileRequest) => TeacherService.updateTeacherProfile(data),
    onSuccess: () => {
      toast.success("Profile updated successfully");
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update profile");
    },
  });
}
