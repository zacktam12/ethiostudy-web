"use client";

import React from "react";
import {
  CheckCircle,
  Circle,
  PlayCircle,
  HelpCircle,
  ChevronRight,
  ChevronDown,
  FileText,
  Clock,
  PanelLeftClose,
  PanelLeftOpen,
  Award,
  Loader2,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CurriculumSection } from "@/lib/mock-courses";
import { QuizAttemptSummary } from "@/features/learning/types";

type QuizAttemptState = {
  attempts: QuizAttemptSummary[];
  latestAttempt: QuizAttemptSummary | null;
  attempted: boolean;
  passed: boolean;
};

interface LessonSidebarProps {
  sections: CurriculumSection[];
  activeLessonId: string;
  onLessonSelect: (lessonId: string) => void;
  completedLessonIds: string[];
  quizAttemptStates?: Record<string, QuizAttemptState>;
  overallProgress?: number;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onCertificateClick?: () => void;
  isGeneratingCertificate?: boolean;
}

export default function LessonSidebar({
  sections,
  activeLessonId,
  onLessonSelect,
  completedLessonIds,
  quizAttemptStates = {},
  overallProgress,
  collapsed = false,
  onToggleCollapse,
  onCertificateClick,
  isGeneratingCertificate = false,
}: LessonSidebarProps) {
  const totalLessons = sections.reduce(
    (acc, section) =>
      acc +
      section.lectures.filter((lecture) => lecture.type !== "quiz").length,
    0,
  );
  const completedCount = completedLessonIds.length;
  const totalQuizItems = sections.reduce((acc, section) => {
    const quiz = section.lectures.find((lecture) => lecture.type === "quiz");
    if (!quiz) return acc;
    const quizType = quiz.quiz?.type || "SECTION_QUIZ";
    return quizType === "PRACTICE" ? acc : acc + 1;
  }, 0);
  const completedQuizCount = Object.values(quizAttemptStates).filter(
    (quizState) => quizState.passed,
  ).length;
  const totalRequiredItems = totalLessons + totalQuizItems;
  const computedProgress =
    totalRequiredItems > 0
      ? Math.round(
          ((completedCount + completedQuizCount) / totalRequiredItems) * 100,
        )
      : 0;
  const progressValue =
    typeof overallProgress === "number"
      ? Math.max(overallProgress, computedProgress)
      : computedProgress;

  const getSectionProgress = (section: CurriculumSection) => {
    const sectionQuiz = section.lectures.find(
      (lecture) => lecture.type === "quiz",
    );
    const sectionQuizId = sectionQuiz?.quiz?.id;
    const sectionQuizState = sectionQuizId
      ? quizAttemptStates[sectionQuizId]
      : undefined;
    const mandatoryQuizCount =
      sectionQuiz && (sectionQuiz.quiz?.type || "SECTION_QUIZ") !== "PRACTICE"
        ? 1
        : 0;
    const sectionLessonCount = section.lectures.filter(
      (lecture) => lecture.type !== "quiz",
    ).length;
    const sectionCompletedLessons = section.lectures.filter(
      (lecture) =>
        lecture.type !== "quiz" && completedLessonIds.includes(lecture.id),
    ).length;
    const sectionCompleted =
      sectionCompletedLessons + (sectionQuizState?.passed ? 1 : 0);
    const sectionTotal = sectionLessonCount + mandatoryQuizCount;
    const sectionProgress = Math.round(
      sectionTotal > 0 ? (sectionCompleted / sectionTotal) * 100 : 0,
    );

    return {
      sectionCompleted,
      sectionTotal,
      sectionProgress,
      sectionQuizState,
    };
  };

  return (
    <div className="flex h-full flex-col bg-background border-r">
      {onToggleCollapse && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="hidden lg:flex h-8 w-8 text-muted-foreground text-right border border-border rounded-full absolute top-4 -right-4 z-10 bg-background"
          onClick={onToggleCollapse}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </Button>
      )}

      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
        {collapsed ? (
          <div className="p-3 space-y-2">
            {sections.map((section, index) => {
              const { sectionProgress, sectionQuizState } =
                getSectionProgress(section);
              const firstLecture = section.lectures[0];
              const quiz = section.lectures.find(
                (lecture) => lecture.type === "quiz",
              );
              const quizPassed = !!sectionQuizState?.passed;
              const quizAttempted = !!sectionQuizState?.attempted;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() =>
                    firstLecture && onLessonSelect(firstLecture.id)
                  }
                  className={cn(
                    "w-full rounded-xl border p-3 text-left transition-colors hover:bg-muted/50",
                    firstLecture?.id === activeLessonId &&
                      "border-primary bg-primary/5",
                    quizPassed && "border-green-500/30 bg-green-500/5",
                    quizAttempted &&
                      !quizPassed &&
                      "border-amber-500/30 bg-amber-500/5",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {index + 1}
                      </p>
                      <p className="truncate text-sm font-medium text-foreground">
                        {section.title}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      {quizPassed ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : quizAttempted ? (
                        <Clock className="h-4 w-4 text-amber-500" />
                      ) : (
                        <Circle className="h-4 w-4" />
                      )}
                    </div>
                  </div>
                  <div className="mt-2 h-1 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary/60 transition-all duration-300"
                      style={{ width: `${sectionProgress}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <Accordion
            type="multiple"
            defaultValue={[sections[0]?.id]}
            className="w-full"
          >
            {sections.map((section, index) => {
              const { sectionCompleted, sectionTotal, sectionProgress } =
                getSectionProgress(section);

              return (
                <AccordionItem
                  key={section.id}
                  value={section.id}
                  className="border-b last:border-b-0"
                >
                  <AccordionTrigger className="px-5 py-4 hover:bg-muted/50 hover:no-underline group transition-colors">
                    <div className="flex flex-col items-start gap-1.5 text-left w-full">
                      <div className="flex items-center justify-between w-full">
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Section {index + 1}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {sectionCompleted}/{sectionTotal}
                        </span>
                      </div>

                      <span className="text-sm font-semibold leading-tight text-foreground">
                        {section.title}
                      </span>

                      <div className="w-full h-1 bg-muted rounded-full mt-2 overflow-hidden">
                        <div
                          className="h-full bg-primary/60 transition-all duration-300"
                          style={{ width: `${sectionProgress}%` }}
                        />
                      </div>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="pb-0">
                    <div className="flex flex-col">
                      {section.lectures.map((lecture) => {
                        const isActive = activeLessonId === lecture.id;
                        const isCompleted = completedLessonIds.includes(
                          lecture.id,
                        );
                        const isQuiz = lecture.type === "quiz";
                        const quizState = lecture.quiz?.id
                          ? quizAttemptStates[lecture.quiz.id]
                          : undefined;
                        const quizPassed = !!quizState?.passed;
                        const quizAttempted = !!quizState?.attempted;

                        const getIcon = () => {
                          if (isQuiz && quizPassed) {
                            return (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            );
                          }
                          if (isQuiz && quizAttempted) {
                            return <Clock className="h-4 w-4 text-amber-500" />;
                          }
                          if (isCompleted) {
                            return (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            );
                          }
                          if (isActive) {
                            return (
                              <PlayCircle className="h-4 w-4 text-primary" />
                            );
                          }
                          if (isQuiz) {
                            return (
                              <FileText className="h-4 w-4 text-gray-400" />
                            );
                          }
                          return <Circle className="h-4 w-4 text-gray-300" />;
                        };

                        return (
                          <button
                            key={lecture.id}
                            onClick={() => onLessonSelect(lecture.id)}
                            className={cn(
                              "group relative flex items-start gap-3 px-5 py-4 text-left transition-all",
                              "hover:bg-muted/50 border-l-2 border-transparent",
                              isActive &&
                                "bg-primary/5 border-l-2 border-primary",
                              isQuiz &&
                                "bg-purple-500/5 hover:bg-purple-500/10",
                              isQuiz &&
                                isActive &&
                                "bg-purple-500/20 border-l-2 border-purple-500",
                              isQuiz &&
                                quizPassed &&
                                "bg-green-500/5 border-l-2 border-green-500/40",
                            )}
                          >
                            <div
                              className={cn(
                                "mt-0.5 transition-transform",
                                isQuiz && "group-hover:scale-105",
                              )}
                            >
                              {getIcon()}
                            </div>

                            <div className="flex-1 min-w-0">
                              <span
                                className={cn(
                                  "text-sm font-medium block truncate",
                                  isActive
                                    ? "text-primary"
                                    : "text-foreground/90",
                                  isQuiz &&
                                    (quizPassed
                                      ? "text-green-600 dark:text-green-400"
                                      : "text-purple-600 dark:text-purple-400"),
                                )}
                              >
                                {lecture.title}
                              </span>

                              <div className="flex items-center gap-3 mt-1">
                                <div className="flex items-center gap-1 text-xs text-gray-400">
                                  {lecture.type === "video" ? (
                                    <PlayCircle className="h-3 w-3" />
                                  ) : lecture.type === "quiz" ? (
                                    <FileText className="h-3 w-3" />
                                  ) : (
                                    <HelpCircle className="h-3 w-3" />
                                  )}
                                  <span className="capitalize">
                                    {lecture.type}
                                  </span>
                                </div>

                                {lecture.duration && (
                                  <div className="flex items-center gap-1 text-xs text-gray-400">
                                    <Clock className="h-3 w-3" />
                                    <span>{lecture.duration}</span>
                                  </div>
                                )}

                                {isQuiz && (
                                  <span
                                    className={cn(
                                      "text-[10px] font-medium px-1.5 py-0.5 rounded",
                                      quizPassed
                                        ? "bg-green-500/10 text-green-600 dark:text-green-400"
                                        : quizAttempted
                                          ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                                          : "bg-purple-500/10 text-purple-600 dark:text-purple-400",
                                    )}
                                  >
                                    {lecture.quiz?.type === "FINAL_EXAM"
                                      ? "Final Exam"
                                      : "Assessment"}
                                  </span>
                                )}
                              </div>
                            </div>

                            {isActive && (
                              <div className="absolute inset-y-0 right-0 w-0.5 bg-primary" />
                            )}

                            {!isActive && (
                              <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        )}
      </div>

      {progressValue >= 100 && onCertificateClick && (
        <div className={cn(
          "p-4 border-t bg-muted/5 mt-auto",
          collapsed && "flex justify-center px-2"
        )}>
          <Button
            variant="default"
            className={cn(
              "w-full flex items-center gap-2 font-semibold shadow-sm transition-all hover:shadow-md",
              collapsed ? "h-10 w-10 p-0 rounded-full" : "rounded-xl py-6"
            )}
            onClick={onCertificateClick}
            disabled={isGeneratingCertificate}
            title="View Certificate"
          >
            {isGeneratingCertificate ? (
              <Loader2 className={cn("animate-spin", collapsed ? "h-5 w-5" : "h-4 w-4")} />
            ) : (
              <>
                <Award className={cn(collapsed ? "h-5 w-5" : "h-4 w-4")} />
                {!collapsed && (
                  <>
                    <span className="inline">View Certificate</span>
                  </>
                )}
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
