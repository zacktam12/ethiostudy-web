"use client";

import { useCourse } from "@/features/courses/hooks/useCourse";
import { CourseCreationWizard } from "@/features/courses/components/wizard/CourseCreationWizard";
import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";
import { CourseFormValues } from "@/features/courses/schemas";
import RoleGuard from "@/features/auth/components/RoleGuard";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { useGetSections } from "@/features/courses/hooks/sections/useGetSections";
import { getFileUrl } from "@/lib/utils";

export default function EditCoursePage() {
  const params = useParams();
  const courseId = params.courseId as string;
  const { data: course, isLoading, isError } = useCourse(courseId);
  const { data: sections, isLoading: isSectionsLoading } =
    useGetSections(courseId);
  const { user, isLoading: isAuthLoading } = useAuth();

  if (isLoading || isAuthLoading || isSectionsLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-destructive">Failed to load course.</p>
      </div>
    );
  }

  const isOwner = user?.teacherProfile?.id === course.teacher?.id;

  if (!isOwner) {
    return (
      <div className="flex h-screen items-center justify-center flex-col gap-4">
        <p className="text-destructive font-medium">
          You do not have permission to edit this course.
        </p>
        <p className="text-sm text-muted-foreground">
          This course belongs to another instructor ({course.teacher?.name}).
        </p>
      </div>
    );
  }

  const normalizeEducationLevel = (level: string) => {
    if (!level) return "GENERAL";
    const upper = level.toUpperCase();
    if (upper === "HIGH_SCHOOL") return "HIGH_SCHOOL";
    if (upper === "UNIVERSITY") return "UNIVERSITY";
    return "GENERAL";
  };

  const getMediaUrl = (path: string | null | undefined) => {
    if (!path) return undefined;
    if (path.startsWith("http")) return path;
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3002/api/v1";
    const baseUrl = apiUrl.replace("/api/v1", "");
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${baseUrl}${cleanPath}`;
  };

  const initialData: Partial<CourseFormValues> = {
    title: course.title || "",
    shortDescription: course.shortDescription || "",
    category:
      typeof course.category === "object"
        ? course.category?.id
        : course.categoryId || course.category || "",
    language: Array.isArray(course.language)
      ? course.language
      : course.language
        ? [course.language]
        : [],
    educationalLevel: normalizeEducationLevel(course.educationalLevel),
    gradeLevel: course.gradeLevel || "",
    description: course.description || "",
    price: Number(course.price || 0),
    discountPrice: Number(course.discountPrice || 0),
    isPublished: course.status === "PUBLISHED" || course.isPublished === true,
    objectives: course.learningOutcomes || [],
    requirements: course.requirements || [],
    sections:
      sections
        ?.sort((a: any, b: any) => {
          const orderDiff = (a.order || 0) - (b.order || 0);
          if (orderDiff !== 0) return orderDiff;
          return (a.id || "").localeCompare(b.id || "");
        })
        .map((s: any) => ({
          id: s.id,
          title: s.title,
          description: s.description || "",
          lessons:
            s.lessons
              ?.sort((a: any, b: any) => {
                const orderDiff = (a.order || 0) - (b.order || 0);
                if (orderDiff !== 0) return orderDiff;
                return (a.id || "").localeCompare(b.id || "");
              })
              .map((l: any) => ({
                id: l.id,
                title: l.title,
                description: l.description || "",
                duration: l.duration || 0,
                isFree: l.isFree || l.isPreview || false,
                type: l.type || "VIDEO",
                content: getMediaUrl(l.content || l.videoUrl || ""),
                article: l.article || l.articleContent || "",
                resources:
                  l.resources?.map((r: any) => ({
                    id: r.id,
                    title: r.title,
                    url: r.url || r.fileUrl || "",
                    type: (r.type || r.fileType || "FILE").toUpperCase(),
                  })) || [],
                order: l.order,
              })) || [],
          quiz: s.quiz
            ? ({
                id: s.quiz.id,
                sectionId: s.quiz.sectionId,
                title: s.quiz.title,
                type: s.quiz.type || "SECTION_QUIZ",
                mode: "MANUAL",
                description: s.quiz.description,
                isPublished: s.quiz.isPublished,
                timeLimit: s.quiz.timeLimit,
                passScore: s.quiz.passScore,
                questions: s.quiz.questions || [],
              } as any)
            : undefined,
        })) || [],
    thumbnail: course.thumbnailUrl || course.thumbnail || "",
    promoVideo: course.previewVideoUrl || course.promoVideo || "",
    welcomeMessage: course.welcomeMessage || "",
    congratulationsMessage: course.congratulationsMessage || "",
  };

  return (
    <RoleGuard allowedRoles={["TEACHER", "ADMIN"]}>
      <CourseCreationWizard
        mode="update"
        courseId={courseId}
        initialData={initialData}
        courseStatus={course.status}
      />
    </RoleGuard>
  );
}
