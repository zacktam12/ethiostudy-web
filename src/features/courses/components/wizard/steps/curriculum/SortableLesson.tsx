"use strict";
"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { GripVertical, Trash2, Video, FileText, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { LessonEditor } from "./LessonEditor";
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
  
  const handleDelete = async () => {
      // Local removal only
      removeLesson(lessonIndex);
      setIsDeleteDialogOpen(false);
  };
  const title = watch(`sections.${sectionIndex}.lectures.${lessonIndex}.title`) || "Untitled Lecture";
  const type = watch(`sections.${sectionIndex}.lectures.${lessonIndex}.type`);
  const duration = watch(`sections.${sectionIndex}.lectures.${lessonIndex}.duration`);
  const isFree = watch(`sections.${sectionIndex}.lectures.${lessonIndex}.isFree`);

  const getTypeIcon = () => {
    switch(type) {
      case "VIDEO": return <Video className="w-4 h-4" />;
      case "ARTICLE": return <FileText className="w-4 h-4" />;
      default: return <Video className="w-4 h-4" />;
    }
  }

  const getTypeColor = () => {
    switch(type) {
      case "VIDEO": return "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950";
      case "ARTICLE": return "text-orange-600 bg-orange-50 dark:text-orange-400 dark:bg-orange-950";
      default: return "text-muted-foreground bg-muted";
    }
  }

  return (
    <div ref={setNodeRef} style={style}>
      <div className={cn(
        "border rounded-lg bg-card transition-all",
        isOpen ? "shadow-sm border-primary/20" : "hover:border-border"
      )}>
        {/* Header */}
        <div className="flex items-center gap-2 p-3">
          <div 
            {...attributes} 
            {...listeners} 
            className="cursor-grab text-muted-foreground hover:text-foreground transition-colors p-1"
          >
            <GripVertical className="h-4 w-4" />
          </div>
          
          <div 
            className="flex-1 flex items-center gap-3 min-w-0 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className={cn("p-2 rounded-md", getTypeColor())}>
              {getTypeIcon()}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground font-mono">
                  {lessonIndex + 1}.
                </span>
                <span className="text-sm font-medium truncate">
                  {title}
                </span>
              </div>
              
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-muted-foreground">
                  {type === "VIDEO" ? "Video" : "Article"}
                </span>
                {duration > 0 && (
                  <>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {duration} min
                    </span>
                  </>
                )}
                {isFree && (
                  <>
                    <span className="text-muted-foreground">•</span>
                    <Badge variant="outline" className="text-xs h-5 px-1.5 border-green-200 text-green-600 dark:border-green-800 dark:text-green-400">
                      Free
                    </Badge>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="h-8 px-3 text-xs font-normal"
            >
              {isOpen ? "Close" : "Edit"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsDeleteDialogOpen(true)}
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Editor Panel */}
        {isOpen && (
          <div className="border-t p-4 bg-muted/5">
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