"use client";

import React from "react";
import { CheckCircle2, Circle, Lock, PlayCircle, HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { CurriculumSection, CurriculumItem } from "@/lib/mock-courses";

interface LessonSidebarProps {
  sections: CurriculumSection[];
  activeLessonId: string;
  onLessonSelect: (lessonId: string) => void;
  completedLessonIds: string[];
}

export default function LessonSidebar({
  sections,
  activeLessonId,
  onLessonSelect,
  completedLessonIds,
}: LessonSidebarProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b p-4">
        <h2 className="font-semibold">Course Content</h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        <Accordion type="multiple" defaultValue={[sections[0]?.id]} className="w-full">
          {sections.map((section, index) => (
            <AccordionItem key={section.id} value={section.id} className="border-b">
              <AccordionTrigger className="px-4 py-3 hover:bg-muted/50 hover:no-underline">
                <div className="flex flex-col items-start gap-1 text-left">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Section {index + 1}
                  </span>
                  <span className="text-sm font-semibold leading-tight">
                    {section.title}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-0">
                <div className="flex flex-col">
                  {section.lectures.map((lecture) => {
                    const isActive = activeLessonId === lecture.id;
                    const isCompleted = completedLessonIds.includes(lecture.id);
                    
                    return (
                      <button
                        key={lecture.id}
                        onClick={() => onLessonSelect(lecture.id)}
                        className={cn(
                          "flex items-start gap-3 px-6 py-3 text-left transition-colors hover:bg-muted",
                          isActive && "bg-primary/5 border-r-2 border-primary"
                        )}
                      >
                        <div className="mt-0.5">
                          {isCompleted ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                          ) : isActive ? (
                            <PlayCircle className="h-4 w-4 text-primary" />
                          ) : (
                            <Circle className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex flex-1 flex-col gap-1">
                          <span
                            className={cn(
                              "text-sm font-medium leading-tight",
                              isActive && "text-primary"
                            )}
                          >
                            {lecture.title}
                          </span>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            {lecture.type === "video" ? (
                              <PlayCircle className="h-3 w-3" />
                            ) : (
                              <HelpCircle className="h-3 w-3" />
                            )}
                            <span>{lecture.duration}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
