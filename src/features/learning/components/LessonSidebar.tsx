"use client";

import React from "react";
import { 
  CheckCircle, 
  Circle, 
  Lock, 
  PlayCircle, 
  HelpCircle, 
  ChevronRight,
  FileText,
  Clock
} from "lucide-react";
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
  // Calculate total progress
  const totalLessons = sections.reduce(
    (acc, section) => acc + section.lectures.length,
    0
  );
  const completedCount = completedLessonIds.length;
  return (
    <div className="flex h-full flex-col bg-background border-r">

      {/* Sections List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
        <Accordion 
          type="multiple" 
          defaultValue={[sections[0]?.id]} 
          className="w-full"
        >
          {sections.map((section, index) => {
            // Calculate section progress
            const sectionCompleted = section.lectures.filter(
              l => completedLessonIds.includes(l.id)
            ).length;
            const sectionProgress = Math.round(
              (sectionCompleted / section.lectures.length) * 100
            );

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
                        {sectionCompleted}/{section.lectures.length}
                      </span>
                    </div>
                    
                    <span className="text-sm font-semibold leading-tight text-foreground">
                      {section.title}
                    </span>

                    {/* Section Progress Bar */}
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
                    {section.lectures.map((lecture, lectureIndex) => {
                      const isActive = activeLessonId === lecture.id;
                      const isCompleted = completedLessonIds.includes(lecture.id);
                      const isQuiz = lecture.type === "quiz";
                      
                      // Determine icon based on type and status
                      const getIcon = () => {
                        if (isCompleted) {
                          return <CheckCircle className="h-4 w-4 text-green-500" />;
                        }
                        if (isActive) {
                          return <PlayCircle className="h-4 w-4 text-primary" />;
                        }
                        if (isQuiz) {
                          return <FileText className="h-4 w-4 text-gray-400" />;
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
                            isActive && "bg-primary/5 border-l-2 border-primary",
                            isQuiz && "bg-purple-500/5 hover:bg-purple-500/10",
                            isQuiz && isActive && "bg-purple-500/20 border-l-2 border-purple-500"
                          )}
                        >
                          {/* Icon */}
                          <div className={cn(
                            "mt-0.5 transition-transform",
                            isQuiz && "group-hover:scale-105"
                          )}>
                            {getIcon()}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <span
                              className={cn(
                                "text-sm font-medium block truncate",
                                isActive ? "text-primary" : "text-foreground/90",
                                isQuiz && "text-purple-600 dark:text-purple-400"
                              )}
                            >
                              {lecture.title}
                            </span>
                            
                            {/* Metadata */}
                            <div className="flex items-center gap-3 mt-1">
                              <div className="flex items-center gap-1 text-xs text-gray-400">
                                {lecture.type === "video" ? (
                                  <PlayCircle className="h-3 w-3" />
                                ) : lecture.type === "quiz" ? (
                                  <FileText className="h-3 w-3" />
                                ) : (
                                  <HelpCircle className="h-3 w-3" />
                                )}
                                <span className="capitalize">{lecture.type}</span>
                              </div>
                              
                              {lecture.duration && (
                                <div className="flex items-center gap-1 text-xs text-gray-400">
                                  <Clock className="h-3 w-3" />
                                  <span>{lecture.duration}</span>
                                </div>
                              )}

                              {isQuiz && (
                                <span className="text-[10px] font-medium px-1.5 py-0.5 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded">
                                  Assessment
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Active indicator */}
                          {isActive && (
                            <div className="absolute inset-y-0 right-0 w-0.5 bg-primary" />
                          )}

                          {/* Hover arrow */}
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
      </div>
    </div>
  );
}