import { useQuery } from "@tanstack/react-query";
import { SectionService } from "@/services/section.service";

export const useGetSection = (sectionId: string) => {
  return useQuery({
    queryKey: ["section", sectionId],
    queryFn: () => SectionService.get(sectionId),
    enabled: !!sectionId,
  });
};
