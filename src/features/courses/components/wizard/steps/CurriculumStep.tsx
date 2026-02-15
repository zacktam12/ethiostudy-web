"use strict";
"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { LayoutList, Plus, Eye, Edit3, Clock, Layers, BookOpen } from "lucide-react";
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

export function CurriculumStep() {
  const { control } = useFormContext();
  
  const { fields: sectionFields, append: appendSection, remove: removeSection, move: moveSection } = useFieldArray({
    control,
    name: "sections",
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor)
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    
    if (active.id !== over?.id) {
        const oldIndex = sectionFields.findIndex((item) => item.id === active.id);
        const newIndex = sectionFields.findIndex((item) => item.id === over?.id);
        moveSection(oldIndex, newIndex);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      <div className="flex items-center justify-between">
         <div className="space-y-1">
            <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <LayoutList className="w-6 h-6 text-primary" />
                Course Curriculum
            </h3>
            <p className="text-sm text-muted-foreground">
              Build your course structure with sections and lessons.
            </p>
         </div>
         <div className="flex items-center gap-4 bg-muted/50 px-4 py-2 rounded-lg border border-border">
            <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{sectionFields.length} Sections</span>
            </div>
            <Separator orientation="vertical" className="h-4" />
            <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">
                    {control._formValues.sections?.reduce((acc: number, section: any) => acc + (section.lectures?.length || 0), 0) || 0} Lessons
                </span>
            </div>
            <Separator orientation="vertical" className="h-4" />
            <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">
                    {Math.round(control._formValues.sections?.reduce((acc: number, section: any) => acc + (section.lectures?.reduce((lAcc: number, lecture: any) => lAcc + (lecture.duration || 0), 0) || 0), 0) || 0)} min Total
                </span>
            </div>
         </div>
      </div>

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
            <div className="bg-card rounded-xl border border-border p-6 space-y-6">
                <div className="space-y-6">
                    <DndContext 
                        sensors={sensors} 
                        collisionDetection={closestCenter} 
                        onDragEnd={handleDragEnd} 
                        modifiers={[restrictToVerticalAxis]}
                    >
                        <Accordion type="multiple" defaultValue={sectionFields.map((_, i) => `item-${i}`)} className="w-full space-y-4">
                            <SortableContext items={sectionFields.map(f => f.id)} strategy={verticalListSortingStrategy}>
                                {sectionFields.map((section, sectionIndex) => (
                                    <SortableSection 
                                        key={section.id} 
                                        section={section} 
                                        sectionIndex={sectionIndex} 
                                        removeSection={removeSection} 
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
                        onClick={() => appendSection({ title: "", lectures: [] })}
                    >
                        <Plus className="mr-2 h-4 w-4" /> Add Section
                    </Button>
                </div>
            </div>
        </TabsContent>

        <TabsContent value="preview">
            <CoursePreview />
        </TabsContent>
      </Tabs>
    </div>
  );
}
