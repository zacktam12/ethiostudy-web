import { CourseCreationWizard } from "@/features/courses/components/wizard/CourseCreationWizard";
import RoleGuard from "@/features/auth/components/RoleGuard";

export default function NewCoursePage() {
  return (
    <RoleGuard allowedRoles={["TEACHER", "ADMIN"]}>
      <CourseCreationWizard />
    </RoleGuard>
  );
}
