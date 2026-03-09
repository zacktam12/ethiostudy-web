"use strict";
"use client";

import { useFormContext } from "react-hook-form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Video, HelpCircle, Clock, Eye, PlayCircle, Lock, Link as LinkIcon, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

export function CoursePreview() {
  const { watch } = useFormContext();
  const sections = watch("sections") || [];

  return (
    <div className="space-y-6">
       <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold mb-4">Course Curriculum Preview</h3>
          
          {sections.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
                No sections added yet. Go back to the Edit tab to add content.
            </div>
          ) : (
            <Accordion type="single" collapsible className="w-full space-y-4">
                {sections.map((section: any, idx: number) => (
                    <AccordionItem key={section.id || idx} value={`section-${idx}`} className="border border-border rounded-lg px-4 bg-background/50">
                        <AccordionTrigger className="hover:no-underline py-4">
                            <span className="font-semibold text-left">{section.title || `Section ${idx + 1}`}</span>
                            <span className="ml-auto mr-4 text-xs text-muted-foreground font-normal">
                                {(section.lessons?.length || 0) + (section.quiz ? 1 : 0)} Lectures
                            </span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4 pt-0">
                            {section.description && (
                                <p className="text-sm text-muted-foreground px-1 pb-3">{section.description}</p>
                            )}
                            <div className="space-y-1">
                                {section.lessons && section.lessons.map((lesson: any, lIdx: number) => (
                                    <div key={lesson.id || lIdx} className="flex items-center p-3 rounded-md hover:bg-muted/50 transition-colors group">
                                        <div className="mr-3 text-muted-foreground group-hover:text-primary transition-colors flex gap-1">
                                            <PlayCircle className="w-4 h-4" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <p className="text-sm font-medium truncate">{lesson.title || "Untitled Lecture"}</p>

                                            </div>
                                            {lesson.description && (
                                                <p className="text-xs text-muted-foreground truncate opacity-80">{lesson.description}</p>
                                            )}
                                            {lesson.resources && lesson.resources.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mt-1.5">
                                                    {lesson.resources.map((res: any, rIdx: number) => {
                                                        const rType = (res.type || res.fileType || '').toUpperCase();
                                                        const rUrl = res.url || res.fileUrl || '';
                                                        const isFile = rType === 'FILE' || rType === 'PDF' || rType === 'DOCUMENT' || rUrl.startsWith('/');
                                                        return (
                                                            <a 
                                                                key={rIdx} 
                                                                href={rUrl} 
                                                                target="_blank" 
                                                                rel="noopener noreferrer"
                                                                className="flex items-center gap-1 text-[10px] bg-muted px-2 py-1 rounded-md text-muted-foreground border border-border/50 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                                                            >
                                                                {isFile ? <FileText className="w-3 h-3" /> : <LinkIcon className="w-3 h-3" />}
                                                                <span className="truncate max-w-[120px]">{res.title}</span>
                                                            </a>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                        
                                        <div className="flex items-center gap-3 text-xs text-muted-foreground ml-4">
                                            {lesson.isFree && (
                                                <span className="flex items-center gap-1 text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20 px-2 py-0.5 rounded-full">
                                                    <Eye className="w-3 h-3" /> Free
                                                </span>
                                            )}
                                            {lesson.duration > 0 && (
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> {lesson.duration}m
                                                </span>
                                            )}
                                            {!lesson.isFree && (
                                                <Lock className="w-3 h-3 opacity-50" />
                                            )}
                                        </div>
                                    </div>
                                ))}
                                
                                {section.quiz && (
                                     <div className="flex items-center p-3 rounded-md hover:bg-muted/50 transition-colors group border-t border-border/50 mt-2">
                                        <div className="mr-3 text-muted-foreground group-hover:text-primary transition-colors flex gap-1">
                                            <HelpCircle className="w-4 h-4" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <p className="text-sm font-medium truncate">{section.quiz.title || "Section Quiz"}</p>
                                                <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded border border-primary/20">Quiz</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground truncate opacity-80">
                                                {section.quiz.questions?.length || 0} Questions
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-muted-foreground ml-4">
                                            {section.quiz.timeLimit ? (
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> {section.quiz.timeLimit}m
                                                </span>
                                            ) : (
                                                 <span className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> No Limit
                                                </span>
                                            )}
                                            <span className="flex items-center gap-1 border-l pl-3 border-border/50">
                                                To Pass: {section.quiz.passScore}%
                                            </span>
                                        </div>
                                     </div>
                                )}

                                {(!section.lessons || section.lessons.length === 0) && !section.quiz && (
                                    <p className="text-sm text-muted-foreground pl-10 py-2">No lectures in this section.</p>
                                )}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
          )}
       </div>
    </div>
  );
}
