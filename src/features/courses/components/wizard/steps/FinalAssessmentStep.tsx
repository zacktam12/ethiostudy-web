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
import { CheckCircle2, GraduationCap, PlusCircle, List } from "lucide-react";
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
      <Card className="border-0 shadow-sm bg-gradient-to-br from-background to-muted/30">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-4">
          <div className="p-4 bg-primary/10 rounded-full mb-2">
            <GraduationCap className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">Build Your Curriculum First</CardTitle>
          <CardDescription className="text-base max-w-md">
            You need to create at least one course section before you can configure a Final Assessment. Head back to the Curriculum step to get started!
          </CardDescription>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Premium Header Card */}
      <Card className="border-0 shadow-md bg-gradient-to-br from-primary/10 via-background to-background relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <GraduationCap className="w-48 h-48" />
        </div>
        <CardHeader className="p-6 sm:p-8 pb-4">
          <CardTitle className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
            <div className="p-2.5 bg-primary/20 rounded-xl">
              <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            </div>
            Final Assessment Studio
          </CardTitle>
          <CardDescription className="text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            Design a comprehensive final exam to test your students' knowledge. A completed final exam is required for students to earn their certificate of completion.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 sm:p-8 pt-0 flex flex-wrap items-center gap-3">
          <Badge variant="outline" className="bg-background/50 backdrop-blur-sm border-primary/20 px-3 py-1 text-sm font-medium">
            <List className="h-3.5 w-3.5 mr-1.5 inline-block text-primary" />
            {sections.length} Curriculum Sections
          </Badge>
          <Badge variant="outline" className="bg-background/50 backdrop-blur-sm border-emerald-500/30 px-3 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5 mr-1.5 inline-block text-emerald-500" />
            {totalFinalExams > 0 ? "Assessment Configured" : "Assessment Required"}
          </Badge>
        </CardContent>
      </Card>

      {/* Editor Card */}
      <Card className="border border-border/50 shadow-sm overflow-hidden">
        <div className="bg-muted/30 px-6 py-4 border-b border-border/50">
          <CardTitle className="text-lg font-semibold">Final Exam Configuration</CardTitle>
          <CardDescription className="text-sm">
            The final exam will be appended as the last dedicated section of your course.
          </CardDescription>
        </div>
        <CardContent className="p-6 sm:p-8">
          {finalSection ? (
            <div className="rounded-xl border border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-5 sm:p-6 transition-all hover:shadow-md">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-0">Final Exam Module</Badge>
                  </div>
                  <h3 className="text-xl font-bold">
                    {finalSection.title || "Final Examination"}
                  </h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    Final exam section has been successfully initialized.
                  </p>
                </div>

                <Button
                  type="button"
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm w-full sm:w-auto"
                  onClick={() => setIsQuizOpen(true)}
                >
                  <PlusCircle className="mr-2 h-5 w-5" />
                  {finalSection.quiz ? "Manage Exam Questions" : "Build Exam Content"}
                </Button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border-2 border-dashed border-primary/20 bg-primary/5 p-8 sm:p-10 text-center space-y-4 transition-all hover:bg-primary/10 hover:border-primary/30">
              <div className="mx-auto w-12 h-12 bg-background rounded-full flex items-center justify-center shadow-sm">
                <PlusCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">No Final Exam Created</h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Click below to instantly generate a dedicated final exam section at the end of your curriculum.
                </p>
              </div>
              <Button
                type="button"
                size="lg"
                className="mt-2 w-full sm:w-auto"
                onClick={handleCreateFinalSection}
                disabled={isCreatingSection || !courseId}
              >
                {isCreatingSection ? "Initializing..." : "Generate Final Exam Section"}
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
