import { useQuery } from "@tanstack/react-query";
import { TeacherService } from "@/services/teacher.services";

export function useTeacherProfile(teacherId: string) {
  return useQuery({
    queryKey: ["teacher-profile", teacherId],
    queryFn: () => TeacherService.getTeacherProfile(teacherId),
    enabled: !!teacherId,
  });
}
