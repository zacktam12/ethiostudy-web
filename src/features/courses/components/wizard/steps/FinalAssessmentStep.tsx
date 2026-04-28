"use client";

import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, GraduationCap, PlusCircle } from "lucide-react";
import { QuizBuilder } from "./curriculum/QuizBuilder";
import { useCreateSection } from "@/features/courses/hooks/sections/useCreateSection";
import { toast } from "sonner";

type FinalAssessmentStepProps = {
  courseId?: string;
};

export function FinalAssessmentStep({ courseId }: FinalAssessmentStepProps) {
  const { control, watch } = useFormContext();
  const sections = watch("sections") || [];
  const { fields: sectionFields, append: appendSection } = useFieldArray({
    control,
    name: "sections",
    keyName: "fieldId",
  });
  const { mutateAsync: createSection, isPending: isCreatingSection } =
    useCreateSection();

  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [finalSectionId, setFinalSectionId] = useState<string | null>(null);

  const finalSectionIndex = sections.findIndex((section: any) => {
    if (section?.id && section.id === finalSectionId) return true;
    const quizType =
      section?.quiz?.type || (section?.quiz ? "SECTION_QUIZ" : undefined);
    if (quizType === "FINAL_EXAM") return true;
    const normalizedTitle = (section?.title || "").toLowerCase();
    return (
      normalizedTitle.includes("final exam") ||
      normalizedTitle.includes("final examination")
    );
  });

  const finalSection =
    finalSectionIndex >= 0 ? sections[finalSectionIndex] : undefined;

  const totalFinalExams = sections.filter((section: any) => {
    const quizType =
      section?.quiz?.type || (section?.quiz ? "SECTION_QUIZ" : undefined);
    return quizType === "FINAL_EXAM";
  }).length;

  const handleCreateFinalSection = async () => {
    if (!courseId) {
      toast.error("Save the course first before adding the final exam.");
      return;
    }

    if (finalSection) {
      setIsQuizOpen(true);
      return;
    }

    try {
      const nextOrder = sectionFields.length + 1;
      const newSection = await createSection({
        courseId,
        data: {
          title: "Final Examination",
          description: "Dedicated final exam section",
          order: nextOrder,
        },
      });

      appendSection({
        ...newSection,
        lessons: newSection.lessons || [],
        quiz: undefined,
      } as any);
      setFinalSectionId(newSection.id);
      setIsQuizOpen(true);
    } catch {
      // handled by hook
    }
  };

  if (!sections.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Final Assessment</CardTitle>
          <CardDescription>
            Add at least one section first, then configure your final exam from
            this step.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/20 bg-primary/5 pt-6">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <GraduationCap className="h-5 w-5" />
            Final Assessment Studio
          </CardTitle>
          <CardDescription>
            Final exams are managed separately from section quizzes. A final
            exam is required for certificate eligibility.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3 text-sm">
          <Badge variant="secondary">Sections: {sections.length}</Badge>
          <Badge variant="secondary">
            Final Exams Configured: {totalFinalExams}
          </Badge>
        </CardContent>
      </Card>

      <Card className="pt-6">
        <CardHeader>
          <CardTitle className="text-base">Final Exam Section</CardTitle>
          <CardDescription>
            The final exam is created as its own dedicated section at the end of
            the curriculum.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {finalSection ? (
            <div className="rounded-lg border bg-card p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1">
                  <p className="font-medium">
                    Final Section: {finalSection.title || "Final Examination"}
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                    Final exam section is ready.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Badge>Final Exam</Badge>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setIsQuizOpen(true)}
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    {finalSection.quiz
                      ? "Edit Final Exam"
                      : "Create Final Exam"}
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed bg-muted/20 p-4 space-y-3">
              <p className="text-sm text-muted-foreground">
                The final exam will be created as a new section at the end of
                the course.
              </p>
              <Button
                type="button"
                onClick={handleCreateFinalSection}
                disabled={isCreatingSection || !courseId}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                {isCreatingSection
                  ? "Creating..."
                  : "Create Final Exam Section"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {finalSection && finalSectionIndex >= 0 && (
        <>
          <Separator />
          <Card className="pt-6">
            <CardHeader>
              <CardTitle className="text-base">
                Final Exam Editor: Section {finalSectionIndex + 1}
              </CardTitle>
              <CardDescription>
                Build and publish the final exam. This quiz is locked to
                FINAL_EXAM automatically.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <QuizBuilder
                sectionId={finalSection.id}
                sectionIndex={finalSectionIndex}
                isOpen={isQuizOpen}
                onClose={() => setIsQuizOpen(false)}
                forcedQuizType="FINAL_EXAM"
              />
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
