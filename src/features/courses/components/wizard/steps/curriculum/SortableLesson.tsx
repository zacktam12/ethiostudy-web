"use strict";
"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { GripVertical, Trash2, Video, FileText, Clock, Edit } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { LessonEditor } from "./LessonEditor";
import { useDeleteLesson } from "@/features/courses/hooks/lessons/useDeleteLesson";
import { useFormContext } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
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

interface SortableLessonProps {
  lesson: any;
  lessonIndex: number;
  sectionIndex: number;
  removeLesson: (index: number) => void;
}

export function SortableLesson({ lesson, lessonIndex, sectionIndex, removeLesson }: SortableLessonProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lesson.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };
  
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const { watch } = useFormContext();
  
  const { mutateAsync: deleteLesson } = useDeleteLesson();

  const lessonId = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.id`);

  const handleDelete = async () => {
    if (!lessonId) return;
    try {
      await deleteLesson(lessonId);
      removeLesson(lessonIndex);
      setIsDeleteDialogOpen(false);
    } catch (error) {
      // Error handled by hook
    }
  };
  const title = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.title`) || "Untitled Lecture";
  const type = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.type`);
  const duration = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.duration`);
  const isFree = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.isFree`);

  const getTypeIcon = () => {
    return <Video className="w-4 h-4" />;
  }

  const getTypeColor = () => {
    return "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950";
  }

  return (
    <div ref={setNodeRef} style={style}>
      <div className={cn(
        "border rounded-xl transition-all duration-200 group",
        isOpen 
          ? "bg-background border-primary/20 shadow-md ring-1 ring-primary/5" 
          : "bg-muted/20 border-transparent hover:bg-background hover:border-primary/20 hover:shadow-sm"
      )}>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 p-2 sm:p-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div 
              {...attributes} 
              {...listeners} 
              className="cursor-grab text-muted-foreground/40 hover:text-foreground transition-colors p-2 -ml-1 shrink-0 active:scale-110"
            >
              <GripVertical className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            
            <div 
              className="flex-1 flex items-center gap-3 sm:gap-4 min-w-0 cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
            >
              <div className={cn(
                "p-2.5 rounded-lg transition-all shrink-0", 
                isOpen ? "bg-primary/10 text-primary scale-110" : "bg-background border border-border/50 text-muted-foreground group-hover:text-primary group-hover:border-primary/20"
              )}>
                {getTypeIcon()}
              </div>
              
              <div className="flex-1 min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-muted-foreground/60 group-hover:text-primary/60 transition-colors">
                    Lesson {lessonIndex + 1}
                  </span>
                  {isFree && (
                    <Badge variant="outline" className="text-[9px] sm:text-[10px] h-4 px-1.5 border-green-200 text-green-600 bg-green-50 font-bold">
                      FREE
                    </Badge>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 sm:gap-4">
                    <span className={cn(
                      "text-xs sm:text-sm font-semibold truncate transition-colors",
                      isOpen ? "text-primary" : "text-foreground/90 group-hover:text-foreground"
                    )}>
                      {title}
                    </span>
                    {duration > 0 && (
                       <span className="text-[9px] sm:text-[10px] text-muted-foreground/70 flex items-center gap-1 whitespace-nowrap bg-background px-2 py-0.5 rounded-full border border-border/50 shrink-0 font-medium">
                          <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          {duration}m
                        </span>
                    )}
                </div>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-1 sm:hidden">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                  "h-9 w-9",
                  isOpen ? "text-primary bg-primary/5" : "text-muted-foreground"
                )}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsDeleteDialogOpen(true)}
                className="h-9 w-9 text-muted-foreground/50 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-auto">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="h-8 px-3 text-xs font-medium hover:bg-primary/5 hover:text-primary"
            >
              {isOpen ? "Close" : "Edit"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsDeleteDialogOpen(true)}
              className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Editor Panel */}
        {isOpen && (
          <div className="border-t border-border/50 p-4 bg-muted/5 rounded-b-xl">
            <LessonEditor sectionIndex={sectionIndex} lessonIndex={lessonIndex} />
          </div>
        )}
      </div>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Lesson?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{title}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}