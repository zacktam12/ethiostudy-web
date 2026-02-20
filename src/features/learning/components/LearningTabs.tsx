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
  HelpCircle
} from "lucide-react";
import NoteTaking from "./NoteTaking";
import QASection from "./QASection";
import { CurriculumItem, QAQuestion } from "@/lib/mock-courses";
import { cn } from "@/lib/utils";

interface LearningTabsProps {
  lesson: CurriculumItem;
  sectionQuestions: QAQuestion[];
  courseQuestions: QAQuestion[];
  currentTimestamp: number;
  duration: number;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

export default function LearningTabs({ 
  lesson, 
  sectionQuestions,
  courseQuestions,
  currentTimestamp, 
  duration,
  isCompleted, 
  onToggleComplete 
}: LearningTabsProps) {
  const progressPercentage = Math.min((currentTimestamp / duration) * 100, 100);
  const canMarkComplete = isCompleted || currentTimestamp >= duration * 0.95;

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="mb-6 flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Video className="h-4 w-4" />
            <span className="capitalize">{lesson.type}</span>
            <span className="text-muted-foreground/30">•</span>
            <Clock className="h-4 w-4" />
            <span>{lesson.duration}</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">{lesson.title}</h1>
        </div>

        <Button
          variant={isCompleted ? "outline" : "default"}
          onClick={onToggleComplete}
          disabled={!canMarkComplete}
          className={cn(
            "gap-2 transition-all",
            isCompleted && "border-primary/20 bg-primary/10 text-primary hover:bg-primary/20"
          )}
          title={!canMarkComplete ? "Watch at least 95% of the video to mark as complete" : ""}
        >
          {isCompleted ? (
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
        <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0 h-auto">
          <TabsTrigger
            value="overview"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary"
          >
            <BookOpen className="h-4 w-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="notes"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary"
          >
            <PenTool className="h-4 w-4 mr-2" />
            Notes
          </TabsTrigger>
          <TabsTrigger
            value="resources"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary"
          >
            <FileText className="h-4 w-4 mr-2" />
            Resources
          </TabsTrigger>
          <TabsTrigger
            value="qa"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary"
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
              className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary"
            >
              <File className="h-4 w-4 mr-2" />
              Article
            </TabsTrigger>
          )}
        </TabsList>

        <div className="py-6">
          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="bg-muted/30 rounded-xl p-6 border border-border">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                Learning Objectives
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Understand the core principles of {lesson.title}</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Learn practical applications in real-world scenarios</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>Master advanced techniques and best practices</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">About this lesson</h3>
              <p className="text-muted-foreground leading-relaxed">
                In this lesson, we will explore the fundamental concepts of {lesson.title}. 
                You'll learn key techniques and best practices through practical examples 
                and real-world scenarios. By the end of this lesson, you'll have a solid 
                understanding of how to apply these concepts in your own projects.
              </p>
            </div>

            {/* Key Points */}
            <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
              <h3 className="font-semibold text-foreground mb-3">Key Takeaways</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span className="text-sm text-muted-foreground">Practical examples included</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span className="text-sm text-muted-foreground">Step-by-step guidance</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span className="text-sm text-muted-foreground">Common pitfalls explained</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span className="text-sm text-muted-foreground">Best practices highlighted</span>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Notes Tab */}
          <TabsContent value="notes">
            <NoteTaking lessonId={lesson.id} currentTimestamp={currentTimestamp} />
          </TabsContent>

          {/* Q&A Tab */}
          <TabsContent value="qa">
            <QASection 
              lessonQuestions={lesson.questions || []}
              sectionQuestions={sectionQuestions}
              courseQuestions={courseQuestions}
            />
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Lesson Materials</h3>
                {lesson.resources && lesson.resources.length > 0 && (
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download All
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3">
                {!lesson.resources || lesson.resources.length === 0 ? (
                  <div className="text-center py-12 border border-dashed rounded-xl border-border bg-muted/10">
                    <FileDown className="h-8 w-8 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">No resources available for this lesson.</p>
                  </div>
                ) : (
                  lesson.resources.map((resource) => (
                    <div 
                      key={resource.id} 
                      className="group flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary hover:shadow-sm transition-all cursor-pointer bg-card"
                      onClick={() => window.open(resource.url, "_blank")}
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2.5 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors">
                          {resource.type === 'file' ? (
                            <FileDown className="h-5 w-5 text-primary" />
                          ) : (
                            <ExternalLink className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {resource.title}
                          </p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-muted-foreground/70">
                              {resource.type === 'file' ? 'File' : 'External Link'}
                            </span>
                            {resource.fileSize && (
                              <>
                                <span className="text-muted-foreground/30 text-xs">•</span>
                                <span className="text-xs text-muted-foreground/70">{resource.fileSize}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100">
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

              {/* Additional Resources */}
              <div className="mt-6 p-4 bg-muted/30 rounded-xl border border-border">
                <h4 className="text-sm font-medium text-foreground mb-2">Additional Resources</h4>
                <p className="text-xs text-muted-foreground/70">
                  These materials are supplementary and will help reinforce your learning.
                  Feel free to download and reference them later.
                </p>
              </div>
            </div>
          </TabsContent>

          {/* Article Tab */}
          {lesson.article && (
            <TabsContent value="article">
              <div className="prose prose-slate max-w-none dark:prose-invert">
                <div className="bg-card rounded-xl border border-border p-8">
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b">
                    <div className="p-2.5 rounded-lg bg-primary/5">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Lesson Article</h3>
                      <p className="text-sm text-muted-foreground">Comprehensive written guide for this lesson</p>
                    </div>
                  </div>
                  
                  <div className="text-foreground/90 leading-relaxed space-y-4">
                    {lesson.article.split('\n').map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          )}
        </div>
      </Tabs>
    </div>
  );
}