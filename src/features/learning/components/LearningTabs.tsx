"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle, 
  Circle, 
  BookOpen, 
  FileText, 
  Download,
  Clock,
  Target,
  FileDown,
  File,
  Video,
  PenTool,
  ExternalLink,
  HelpCircle,
  Loader2,
  Star
} from "lucide-react";
import { CurriculumItem } from "@/lib/mock-courses";
import { cn } from "@/lib/utils";
import { useGetSection } from "@/features/courses/hooks/sections/useGetSection";
import NoteTaking from "./NoteTaking";
import QASection from "./QASection";
import CourseRatingsSection from "@/features/ratings/components/CourseRatingsSection";

interface LearningTabsProps {
  lesson: CurriculumItem;
  courseId: string;
  sectionId: string;
  currentTimestamp: number;
  duration: number;
  isCompleted: boolean;
  onToggleComplete: () => void;
  isMarkingComplete?: boolean;
  onEditRating?: () => void;
  onRateClick?: () => void;
  onDeleteRating?: (ratingId: string) => void;
}

export default function LearningTabs({ 
  lesson, 
  courseId,
  sectionId,
  currentTimestamp, 
  duration,
  isCompleted, 
  onToggleComplete,
  isMarkingComplete,
  onEditRating,
  onRateClick,
  onDeleteRating
}: LearningTabsProps) {
  const { data: sectionData } = useGetSection(sectionId);
  const section = (sectionData as any)?.data || sectionData;

  const progressPercentage = Math.min((currentTimestamp / duration) * 100, 100);
  const canMarkComplete = isCompleted || currentTimestamp >= duration * 0.95;

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Video className="h-4 w-4" />
            <span className="capitalize">{lesson.type}</span>
            <span className="text-muted-foreground/30">•</span>
            <Clock className="h-4 w-4" />
            <span>{lesson.duration}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground leading-tight">{lesson.title}</h1>
        </div>

        <Button
          variant={isCompleted ? "outline" : "default"}
          onClick={onToggleComplete}
          disabled={!canMarkComplete || isMarkingComplete}
          className={cn(
            "w-full sm:w-auto gap-2 transition-all shrink-0",
            isCompleted && "border-primary/20 bg-primary/10 text-primary hover:bg-primary/20"
          )}
          title={!canMarkComplete ? "Watch at least 95% of the video to mark as complete" : ""}
        >
          {isMarkingComplete ? (
             <Loader2 className="h-4 w-4 animate-spin" />
          ) : isCompleted ? (
            <>
              <CheckCircle className="h-4 w-4" />
              Completed
            </>
          ) : (
            <>
              <Circle className="h-4 w-4" />
              Mark as Complete
            </>
          )}
        </Button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium text-primary">{Math.round(progressPercentage)}%</span>
        </div>
        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300 rounded-full"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0 h-auto overflow-x-auto no-scrollbar flex-nowrap">
          <TabsTrigger
            value="overview"
            className="rounded-none border-b-2 border-transparent px-4 sm:px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary whitespace-nowrap text-sm"
          >
            <BookOpen className="h-4 w-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="notes"
            className="rounded-none border-b-2 border-transparent px-4 sm:px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary whitespace-nowrap text-sm"
          >
            <PenTool className="h-4 w-4 mr-2" />
            Notes
          </TabsTrigger>
          <TabsTrigger
            value="resources"
            className="rounded-none border-b-2 border-transparent px-4 sm:px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary whitespace-nowrap text-sm"
          >
            <FileText className="h-4 w-4 mr-2" />
            Resources
          </TabsTrigger>
          <TabsTrigger
            value="qa"
            className="rounded-none border-b-2 border-transparent px-4 sm:px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary whitespace-nowrap text-sm"
          >
            <HelpCircle className="h-4 w-4 mr-2" />
            Q&A
            {lesson.questions && lesson.questions.length > 0 && (
              <span className="ml-2 bg-primary/10 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {lesson.questions.length}
              </span>
            )}
          </TabsTrigger>
          {lesson.article && (
            <TabsTrigger
              value="article"
              className="rounded-none border-b-2 border-transparent px-4 sm:px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary whitespace-nowrap text-sm"
            >
              <File className="h-4 w-4 mr-2" />
              Article
            </TabsTrigger>
          )}
          <TabsTrigger
            value="reviews"
            className="rounded-none border-b-2 border-transparent px-4 sm:px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary whitespace-nowrap text-sm"
          >
            <Star className="h-4 w-4 mr-2" />
            Reviews
          </TabsTrigger>
        </TabsList>

        <div className="py-6 sm:py-8">
          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 sm:space-y-8">
            <div className="bg-muted/30 rounded-xl p-4 sm:p-6 border border-border">
              <h3 className="font-bold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                Section: {section?.title || "Overview"}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {section?.description || "No description available for this section."}
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-bold text-foreground">About this lesson</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {lesson.description || "In this lesson, we will explore the core concepts and practical applications of " + lesson.title + "."}
              </p>
            </div>
          </TabsContent>

          {/* Notes Tab */}
          <TabsContent value="notes">
            <NoteTaking lessonId={lesson.id} currentTimestamp={currentTimestamp} />
          </TabsContent>

          {/* Q&A Tab */}
          <TabsContent value="qa">
            <QASection 
              lessonId={lesson.id}
              sectionId={sectionId}
              courseId={courseId}
            />
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="mt-0 outline-none">
            <div className="bg-card rounded-2xl border border-border p-5 sm:p-8">
              {/* Article-style Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10">
                    <FileDown className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Lesson Materials</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">Downloadable resources and useful links</p>
                  </div>
                </div>
                {lesson.resources && lesson.resources.length > 0 && (
                  <Button variant="outline" size="sm" className="h-10 px-4 rounded-xl font-bold text-xs uppercase tracking-wider gap-2">
                    <Download className="h-3.5 w-3.5" />
                    Download All
                  </Button>
                )}
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-3">
                  {!lesson.resources || lesson.resources.length === 0 ? (
                    <div className="text-center py-12 border border-dashed rounded-2xl border-border bg-muted/10">
                      <FileDown className="h-8 w-8 text-muted-foreground/30 mx-auto mb-3" />
                      <p className="text-sm font-bold text-muted-foreground uppercase tracking-wide">No resources yet</p>
                      <p className="text-xs text-muted-foreground/60 mt-1">Materials for this lesson will appear here.</p>
                    </div>
                  ) : (
                    lesson.resources.map((resource) => (
                      <div 
                        key={resource.id} 
                        className="group flex items-center justify-between p-4 rounded-xl border border-border/50 hover:border-primary/30 hover:bg-primary/[0.02] transition-all cursor-pointer bg-muted/20"
                        onClick={() => window.open(resource.url, "_blank")}
                      >
                        <div className="flex items-center gap-4">
                          <div className="p-2.5 rounded-lg bg-background border border-border/50 group-hover:border-primary/20 transition-colors">
                            {resource.type === 'file' ? (
                              <FileDown className="h-5 w-5 text-primary" />
                            ) : (
                              <ExternalLink className="h-5 w-5 text-primary" />
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors">
                              {resource.title}
                            </p>
                            <div className="flex items-center gap-3 mt-0.5">
                              <span className="text-[10px] sm:text-xs text-muted-foreground/50 uppercase font-bold tracking-widest">
                                {resource.type === 'file' ? 'File' : 'Link'}
                              </span>
                              {resource.fileSize && (
                                <>
                                  <span className="text-muted-foreground/20 text-[10px]">•</span>
                                  <span className="text-[10px] sm:text-xs text-muted-foreground/50 font-medium">{resource.fileSize}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="sm:opacity-0 group-hover:opacity-100 h-10 w-10 text-muted-foreground/50 group-hover:text-primary transition-all">
                          {resource.type === 'file' ? (
                            <Download className="h-4 w-4" />
                          ) : (
                            <ExternalLink className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    ))
                  )}
                </div>

                {/* Additional Info / Pro Tip */}
                <div className="p-4 sm:p-5 bg-primary/5 rounded-2xl border border-primary/10">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-lg bg-primary/10">
                      <BookOpen className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-primary mb-1 uppercase tracking-[0.15em]">Learning Guide</h4>
                      <p className="text-[11px] sm:text-xs text-muted-foreground/80 leading-relaxed font-medium">
                        These materials are supplementary and will help reinforce your learning.
                        Feel free to download and reference them later for better retention.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Article Tab */}
          {lesson.article && (
            <TabsContent value="article">
              <div className="prose prose-slate max-w-none dark:prose-invert">
                <div className="bg-card rounded-xl border border-border p-5 sm:p-8">
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b">
                    <div className="p-2.5 rounded-lg bg-primary/5">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">Lesson Article</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">Comprehensive written guide for this lesson</p>
                    </div>
                  </div>
                  
                  <div className="text-sm sm:text-base text-foreground/90 leading-relaxed space-y-4">
                    {lesson.article.split('\n').map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          )}
          
          <TabsContent value="reviews">
            <div className="bg-card rounded-2xl border border-border p-4 sm:p-8">
              <CourseRatingsSection 
                courseId={courseId} 
                onEdit={onEditRating} 
                onDelete={onDeleteRating}
                onRateClick={onRateClick}
              />
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}