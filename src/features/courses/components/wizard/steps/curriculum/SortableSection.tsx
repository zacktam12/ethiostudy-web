"use strict";
"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { GripVertical, Trash2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableLesson } from "./SortableLesson";
import { useFieldArray } from "react-hook-form";
import { Plus, Loader2, HelpCircle } from "lucide-react";
import { useCreateLesson } from "@/features/courses/hooks/lessons/useCreateLesson";
import { useReorderLessons } from "@/features/courses/hooks/lessons/useReorderLessons";
import { useDeleteQuiz } from "@/features/courses/hooks/quizzes/useDeleteQuiz";
import { QuizBuilder } from "./QuizBuilder";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";

interface SortableSectionProps {
  section: any;
  sectionIndex: number;
  removeSection: (index: number) => void;
}

import { useRef, useState } from "react";
import { useUpdateSection } from "@/features/courses/hooks/sections/useUpdateSection";
import { useQueryClient } from "@tanstack/react-query";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function SortableSection({
  section,
  sectionIndex,
  removeSection,
}: SortableSectionProps) {
  const { control, getValues, watch, setValue } = useFormContext();
  const { mutateAsync: updateSection } = useUpdateSection();
  const queryClient = useQueryClient();
  const { mutateAsync: createLesson, isPending: isCreating } =
    useCreateLesson();
  const { mutateAsync: deleteQuiz, isPending: isDeletingQuiz } =
    useDeleteQuiz();
  const defaultValueRef = useRef<string>("");
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const quiz = watch(`sections.${sectionIndex}.quiz`);
  const normalizedQuizType = quiz?.type || (quiz ? "SECTION_QUIZ" : undefined);
  const hasSectionQuiz = !!quiz && normalizedQuizType !== "FINAL_EXAM";
  const hasFinalExam = !!quiz && normalizedQuizType === "FINAL_EXAM";
  const quizQuestions = watch(`sections.${sectionIndex}.quiz.questions`) || [];
  const isFinalExamSection = normalizedQuizType === "FINAL_EXAM";

  const handleFocus = (field: "title" | "description") => {
    defaultValueRef.current = getValues(`sections.${sectionIndex}.${field}`);
  };

  const handleUpdate = async (field: "title" | "description") => {
    if (!section.id) return;
    const value = getValues(`sections.${sectionIndex}.${field}`);

    // Prevent unnecessary API calls
    if (value === defaultValueRef.current) return;

    try {
      await updateSection({ id: section.id, data: { [field]: value } });
      defaultValueRef.current = value; // Update ref to new value
    } catch (error) {
      // handled
    }
  };
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id, disabled: isFinalExamSection });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const {
    fields: lessonFields,
    append: appendLesson,
    remove: removeLesson,
    move: moveLesson,
  } = useFieldArray({
    control,
    name: `sections.${sectionIndex}.lessons`,
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor),
  );

  const { mutateAsync: reorderLessons } = useReorderLessons();

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = lessonFields.findIndex((item) => item.id === active.id);
      const newIndex = lessonFields.findIndex((item) => item.id === over?.id);

      // Get current data BEFORE move
      const currentLessonsData = getValues(`sections.${sectionIndex}.lessons`);
      const updatedLessonsData = [...currentLessonsData];
      const [movedItem] = updatedLessonsData.splice(oldIndex, 1);
      updatedLessonsData.splice(newIndex, 0, movedItem);

      // Update UI first
      moveLesson(oldIndex, newIndex);

      // Send payload based on our manual calculation
      const reorderPayload = updatedLessonsData.map(
        (lesson: any, index: number) => ({
          id: lesson.id,
          order: index + 1,
        }),
      );

      // Call API
      try {
        reorderLessons(reorderPayload);
      } catch (e) {
        // Revert? Complex with field array. relying on toast error.
      }
    }
  }

  return (
    <div ref={setNodeRef} style={style}>
      <AccordionItem
        value={`item-${sectionIndex}`}
        className="group border border-border rounded-xl bg-card transition-all duration-200 hover:border-primary/20 hover:shadow-sm"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 sm:p-4 bg-muted/10 rounded-xl group-data-[state=open]:rounded-b-none transition-all duration-200">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div
              {...attributes}
              {...listeners}
              className="cursor-grab text-muted-foreground/50 hover:text-foreground transition-colors p-2 -ml-2 shrink-0 active:scale-110"
            >
              <GripVertical className="h-5 w-5" />
            </div>

            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className="text-[9px] sm:text-[10px] font-bold tracking-wider uppercase bg-background text-primary/70 border-primary/20 px-1.5 h-4 sm:h-5"
                >
                  Section {sectionIndex + 1}
                </Badge>
                {lessonFields.length > 0 && (
                  <span className="text-[9px] sm:text-[10px] text-muted-foreground font-semibold px-2 py-0.5 rounded-full bg-background border border-border/50">
                    {lessonFields.length}{" "}
                    {lessonFields.length === 1 ? "lesson" : "lessons"}
                  </span>
                )}
              </div>

              <FormField
                control={control}
                name={`sections.${sectionIndex}.title`}
                render={({ field }) => (
                  <FormItem className="space-y-0">
                    <FormControl>
                      <Input
                        placeholder="Enter Section Title..."
                        className="text-base sm:text-lg font-bold border-0 p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent placeholder:text-muted-foreground/40 truncate w-full py-1"
                        {...field}
                        value={field.value || ""}
                        onFocus={() => handleFocus("title")}
                        onBlur={(e) => {
                          field.onBlur();
                          handleUpdate("title");
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex items-center gap-1 sm:hidden">
              <AccordionTrigger className="hover:no-underline py-0 px-2 text-muted-foreground h-10 w-10 flex items-center justify-center" />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeSection(sectionIndex)}
                className="h-10 w-10 text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-1 shrink-0 ml-auto">
            <AccordionTrigger className="hover:no-underline py-0 px-2 text-muted-foreground hover:text-foreground transition-colors" />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => removeSection(sectionIndex)}
              className="h-8 w-8 text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <AccordionContent className="pb-3 sm:pb-4 px-3 sm:px-4">
          <div className="space-y-4 pt-4 border-t">
            <FormField
              control={control}
              name={`sections.${sectionIndex}.description`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">
                    Description (Optional)
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="What will students learn in this section?"
                      className="resize-none min-h-[80px]"
                      {...field}
                      value={field.value || ""}
                      onFocus={() => handleFocus("description")}
                      onBlur={(e) => {
                        field.onBlur();
                        handleUpdate("description");
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-3">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
                modifiers={[restrictToVerticalAxis]}
              >
                <SortableContext
                  items={lessonFields.map((f) => f.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {lessonFields.map((lesson, lessonIndex) => (
                    <SortableLesson
                      key={lesson.id}
                      lesson={lesson}
                      lessonIndex={lessonIndex}
                      sectionIndex={sectionIndex}
                      removeLesson={removeLesson}
                    />
                  ))}
                </SortableContext>
              </DndContext>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={async () => {
                  try {
                    const newLesson = await createLesson({
                      sectionId: section.id,
                      data: {
                        title: "New Lesson",
                        type: "VIDEO",
                        sectionId: section.id,
                        order: (lessonFields.length || 0) + 1,
                      },
                    });
                    if (newLesson) {
                      appendLesson(newLesson);
                    }
                  } catch (error) {
                    // Error handled by hook
                  }
                }}
                className="w-full mt-2 border-dashed"
                disabled={isCreating}
              >
                {isCreating ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4 mr-2" />
                )}
                Add Lesson
              </Button>

              {/* Quiz Section */}
              <div className="mt-8 pt-6 border-t border-border/50">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm font-semibold flex items-center gap-2">
                      <span className="bg-primary/10 text-primary p-1 rounded-md">
                        <HelpCircle className="w-4 h-4" />
                      </span>
                      Section Quiz
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {hasSectionQuiz
                        ? `${quizQuestions.length} questions defined.`
                        : hasFinalExam
                          ? "Final exam is attached to this section and managed in Final Assessment step."
                          : "Test student knowledge at the end of this section."}
                    </p>
                  </div>

                  {!hasSectionQuiz && !hasFinalExam ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-8"
                      onClick={() => setIsQuizOpen(true)}
                    >
                      <Plus className="w-3.5 h-3.5 mr-2" />
                      Add Quiz
                    </Button>
                  ) : hasSectionQuiz ? (
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant={isQuizOpen ? "secondary" : "ghost"}
                        size="sm"
                        className="h-8"
                        onClick={() => setIsQuizOpen(!isQuizOpen)}
                      >
                        {isQuizOpen ? "Close Quiz" : "Edit Quiz"}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        disabled={isDeletingQuiz}
                        onClick={() => setIsDeleteDialogOpen(true)}
                      >
                        {isDeletingQuiz ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  ) : (
                    <Badge variant="secondary" className="text-xs">
                      Managed in Final Assessment
                    </Badge>
                  )}
                </div>

                {(hasSectionQuiz || isQuizOpen) && (
                  <QuizBuilder
                    sectionId={section.id}
                    sectionIndex={sectionIndex}
                    isOpen={isQuizOpen}
                    onClose={() => {
                      setIsQuizOpen(false);
                      // Cleanup empty quiz if user just closed without adding anything
                      const currentQuiz = getValues(
                        `sections.${sectionIndex}.quiz`,
                      );
                      if (
                        currentQuiz &&
                        !currentQuiz.title &&
                        (!currentQuiz.questions ||
                          currentQuiz.questions.length === 0)
                      ) {
                        setValue(`sections.${sectionIndex}.quiz`, undefined);
                      }
                    }}
                  />
                )}

                <AlertDialog
                  open={isDeleteDialogOpen}
                  onOpenChange={setIsDeleteDialogOpen}
                >
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Quiz</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to delete this quiz? This action
                        cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={async () => {
                          setIsDeleteDialogOpen(false);
                          setIsQuizOpen(false); // Close UI immediately for snappier feel

                          // If the quiz is saved in backend, delete it there
                          if (quiz?.id) {
                            try {
                              await deleteQuiz(quiz.id);
                            } catch (error) {
                              setIsQuizOpen(true); // Re-open on failure
                              return; // errors are toasted in hook
                            }
                          }
                          // Remove quiz locally and clear draft cache
                          setValue(`sections.${sectionIndex}.quiz`, undefined);
                          queryClient.removeQueries({
                            queryKey: ["quizDraft", section.id],
                          });
                        }}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </div>
  );
}
