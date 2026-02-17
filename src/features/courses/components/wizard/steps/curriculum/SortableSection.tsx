"use strict";
"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { GripVertical, Trash2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { SortableLesson } from "./SortableLesson";
import { useFieldArray } from "react-hook-form";
import { Plus } from "lucide-react";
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

export function SortableSection({ section, sectionIndex, removeSection }: SortableSectionProps) {
  const { control, getValues } = useFormContext();
  const { mutateAsync: updateSection } = useUpdateSection();
  const defaultValueRef = useRef<string>("");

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
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const { fields: lessonFields, append: appendLesson, remove: removeLesson, move: moveLesson } = useFieldArray({
    control,
    name: `sections.${sectionIndex}.lessons`,
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor)
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    
    if (active.id !== over?.id) {
      const oldIndex = lessonFields.findIndex((item) => item.id === active.id);
      const newIndex = lessonFields.findIndex((item) => item.id === over?.id);
      moveLesson(oldIndex, newIndex);
    }
  }

  return (
    <div ref={setNodeRef} style={style}>
      <AccordionItem 
        value={`item-${sectionIndex}`} 
        className="border rounded-lg bg-card data-[state=open]:shadow-sm transition-shadow"
      >
        <div className="flex items-center gap-2 p-4">
          <div 
            {...attributes} 
            {...listeners} 
            className="cursor-grab text-muted-foreground hover:text-foreground transition-colors"
          >
            <GripVertical className="h-5 w-5" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="secondary" className="text-xs">
                Section {sectionIndex + 1}
              </Badge>
              {lessonFields.length > 0 && (
                <span className="text-xs text-muted-foreground">
                  {lessonFields.length} {lessonFields.length === 1 ? 'lesson' : 'lessons'}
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
                      placeholder="Section title"
                      className="font-medium border-0 p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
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
          
          <div className="flex items-center gap-1">
            <AccordionTrigger className="hover:no-underline py-0 px-2" />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => removeSection(sectionIndex)}
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <AccordionContent className="pb-4 px-4">
          <div className="space-y-4 pt-4 border-t">
            <FormField
              control={control}
              name={`sections.${sectionIndex}.description`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">Description (Optional)</FormLabel>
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
                  items={lessonFields.map(f => f.id)} 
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
                onClick={() => {
                   appendLesson({
                      id: crypto.randomUUID(), // Temp ID for DnD
                      title: "New Lesson",
                      type: "VIDEO",
                      isFree: false,
                      duration: 0,
                      content: ""
                   });
                }}
                className="w-full mt-2"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Lesson
              </Button>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </div>
  );
}