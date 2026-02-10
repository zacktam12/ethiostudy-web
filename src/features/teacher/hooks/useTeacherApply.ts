import { useMutation } from "@tanstack/react-query";
import { TeacherService } from "@/services/teacher.services";
import { TeacherApplicationRequest, TeacherApplicationResponse } from "../types";
import { toast } from "sonner"; // Assuming sonner is used, if not we'll swap to whatever toast is available.
// Checking imports later, but usually standard in these stacks.

export const useTeacherApply = () => {
  return useMutation<TeacherApplicationResponse, Error, TeacherApplicationRequest>({
    mutationFn: TeacherService.applyForTeacher,
    onSuccess: (data) => {
      toast.success(data.message || "Application submitted successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit application");
    },
  });
};
