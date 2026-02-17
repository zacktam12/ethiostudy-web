import { useQuery } from "@tanstack/react-query";
import { SectionService } from "@/services/section.service";

export const useGetSections = (courseId: string) => {
  return useQuery({
    queryKey: ["sections", courseId],
    queryFn: () => SectionService.getAll(courseId),
    enabled: !!courseId,
    select: (data) => data.sections,
  });
};
