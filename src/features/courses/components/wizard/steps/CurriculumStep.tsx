"use strict";
"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { LayoutList, Plus, Eye, Edit3, Clock, Layers, BookOpen } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  restrictToVerticalAxis,
} from "@dnd-kit/modifiers";
import { SortableSection } from "./curriculum/SortableSection";
import { CoursePreview } from "./curriculum/CoursePreview";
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
import { useState } from "react";

import { useCreateSection } from "@/features/courses/hooks/sections/useCreateSection";
import { useDeleteSection } from "@/features/courses/hooks/sections/useDeleteSection";
import { useReorderSections } from "@/features/courses/hooks/sections/useReorderSections";
import { useParams } from "next/navigation";
import { useDeleteLesson } from "@/features/courses/hooks/lessons/useDeleteLesson";

export function CurriculumStep({ courseId: propCourseId }: { courseId?: string }) {
  const { control, getValues } = useFormContext();
  
  const { fields: sectionFields, append: appendSection, remove: removeSection, move: moveSection } = useFieldArray({
    control,
    name: "sections",
    keyName: "fieldId"
  });

  const { mutateAsync: createSection, isPending: isCreating } = useCreateSection();
  const { mutateAsync: deleteSection, isPending: isDeleting } = useDeleteSection();
  const { mutateAsync: deleteLesson } = useDeleteLesson();
  const { mutateAsync: reorderSections, isPending: isReordering } = useReorderSections();
  const params = useParams();
  const courseId = propCourseId || (params?.courseId as string);
  const [deleteSectionIndex, setDeleteSectionIndex] = useState<number | null>(null);

  const handleCreateSection = async () => {
      if (!courseId) return;
      try {
          const order = sectionFields.length + 1;
          const newSection = await createSection({ courseId, data: { title: "New Section", order } });
          appendSection(newSection); // Appends to UI immediately
      } catch (error) {
          // Toast handled in hook
      }
  };

  const handleDeleteSection = (index: number) => {
      setDeleteSectionIndex(index);
  };

  const confirmDeleteSection = async () => {
      if (deleteSectionIndex === null) return;
      
      const section = getValues(`sections.${deleteSectionIndex}`);
      if (!section.id) return; 

      try {
          if (section.lessons && section.lessons.length > 0) {
              await Promise.all(section.lessons.map((lesson: any) => 
                  lesson.id ? deleteLesson(lesson.id) : Promise.resolve()
              ));
          }
          await deleteSection(section.id);
          removeSection(deleteSectionIndex);
          setDeleteSectionIndex(null);
      } catch (error) {
          // handled
      }
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor)
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    
    if (active.id !== over?.id) {
        const oldIndex = sectionFields.findIndex((item: any) => item.fieldId === active.id);
        const newIndex = sectionFields.findIndex((item: any) => item.fieldId === over?.id);
        
        // Optimistic update
        moveSection(oldIndex, newIndex);
        
        // API Call
        // Better to construct the new array manually from indices.
        const reorderedList = [...sectionFields];
        const [movedItem] = reorderedList.splice(oldIndex, 1);
        reorderedList.splice(newIndex, 0, movedItem);
        
        const updates = reorderedList.map((section: any, index) => ({
            id: section.id,
            order: index + 1
        }));
        
        reorderSections(updates);
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Premium Header Card */}
      <Card className="border-0 shadow-md bg-gradient-to-br from-primary/10 via-background to-background relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <LayoutList className="w-48 h-48" />
        </div>
        <CardHeader className="p-6 sm:p-8 pb-6">
          <CardTitle className="text-2xl sm:text-3xl font-bold flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/20 rounded-xl">
                  <LayoutList className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                </div>
                Course Curriculum
            </div>
            {/* Glassmorphism Metrics Widget */}
             <div className="flex flex-wrap items-center gap-2 sm:gap-4 bg-background/50 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-lg border border-primary/10 w-fit">
                <div className="flex items-center gap-1 sm:gap-2">
                    <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary/70" />
                    <span className="text-xs sm:text-sm font-medium">{sectionFields.length} Sections</span>
                </div>
                <Separator orientation="vertical" className="h-4 hidden sm:block bg-primary/20" />
                <div className="flex items-center gap-1 sm:gap-2">
                    <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary/70" />
                    <span className="text-xs sm:text-sm font-medium">
                        {control._formValues.sections?.reduce((acc: number, section: any) => acc + (section.lessons?.length || 0), 0) || 0} Lessons
                    </span>
                </div>
                <Separator orientation="vertical" className="h-4 hidden sm:block bg-primary/20" />
                <div className="flex items-center gap-1 sm:gap-2">
                    <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary/70" />
                    <span className="text-xs sm:text-sm font-medium">
                        {Math.round(control._formValues.sections?.reduce((acc: number, section: any) => acc + (section.lessons?.reduce((lAcc: number, lecture: any) => lAcc + (lecture.duration || 0), 0), 0), 0) || 0)} min
                    </span>
                </div>
             </div>
          </CardTitle>
          <CardDescription className="text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            Build your course structure with sections and lessons. Group your knowledge logically, then add videos, text lectures, and quizzes to create an engaging learning experience.
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="edit" className="w-full">
        <div className="flex items-center justify-between mb-6">
            <TabsList className="grid w-[300px] grid-cols-2">
                <TabsTrigger value="edit" className="flex items-center gap-2">
                    <Edit3 className="w-4 h-4" /> Edit
                </TabsTrigger>
                <TabsTrigger value="preview" className="flex items-center gap-2">
                    <Eye className="w-4 h-4" /> Preview
                </TabsTrigger>
            </TabsList>
        </div>

        <TabsContent value="edit" className="space-y-6">
            <Card className="border border-border/50 shadow-sm">
              <CardContent className="p-3 sm:p-6 space-y-6 pt-6">
                <div className="space-y-6">
                    <DndContext 
                        sensors={sensors} 
                        collisionDetection={closestCenter} 
                        onDragEnd={handleDragEnd} 
                        modifiers={[restrictToVerticalAxis]}
                    >
                        <Accordion type="multiple" defaultValue={sectionFields.map((_, i) => `item-${i}`)} className="w-full space-y-4">
                            <SortableContext items={sectionFields.map((f: any) => f.fieldId)} strategy={verticalListSortingStrategy}>
                                {sectionFields.map((section: any, sectionIndex) => (
                                    <SortableSection 
                                        key={section.fieldId} 
                                        section={section} 
                                        sectionIndex={sectionIndex} 
                                        removeSection={handleDeleteSection} 
                                    />
                                ))}
                            </SortableContext>
                        </Accordion>
                    </DndContext>

                    {sectionFields.length === 0 && (
                        <div className="text-center py-12 border-2 border-dashed border-muted rounded-lg bg-muted/10">
                            <div className="mx-auto w-12 h-12 bg-muted/30 rounded-full flex items-center justify-center mb-4">
                                <LayoutList className="w-6 h-6 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-medium text-foreground">Start Building Your Curriculum</h3>
                            <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
                                Your course needs at least one section. Sections group your lessons into logical chapters.
                            </p>
                        </div>
                    )}

                    <Button
                        type="button"
                        variant="outline"
                        className="w-full border-dashed py-6 text-primary border-primary/20 hover:bg-primary/5 hover:text-primary hover:border-primary/50"
                        onClick={handleCreateSection}
                        disabled={isCreating}
                    >
                        <Plus className="mr-2 h-4 w-4" /> {isCreating ? "Adding..." : "Add Section"}
                    </Button>
                </div>
              </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="preview">
            <CoursePreview />
        </TabsContent>
      </Tabs>
      
      <AlertDialog open={deleteSectionIndex !== null} onOpenChange={() => setDeleteSectionIndex(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this section and all lessons within it. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
                onClick={confirmDeleteSection} 
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
