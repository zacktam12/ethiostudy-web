"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Circle } from "lucide-react";
import NoteTaking from "./NoteTaking";
import { CurriculumItem } from "@/lib/mock-courses";

interface LearningTabsProps {
  lesson: CurriculumItem;
  currentTimestamp: number;
  duration: number;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

export default function LearningTabs({ 
  lesson, 
  currentTimestamp, 
  duration,
  isCompleted, 
  onToggleComplete 
}: LearningTabsProps) {
  return (
    <Card className="border-none bg-transparent shadow-none">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
          <TabsTrigger
            value="overview"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="notes"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
          >
            Notes
          </TabsTrigger>
          <TabsTrigger
            value="resources"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
          >
            Resources
          </TabsTrigger>
          <TabsTrigger
            value="article"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
          >
            Article
          </TabsTrigger>
        </TabsList>
        <div className="py-6">
          <TabsContent value="overview">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">{lesson.title}</h2>
                <Button
                  variant={isCompleted ? "outline" : "default"}
                  onClick={onToggleComplete}
                  disabled={!isCompleted && currentTimestamp < duration * 0.95}
                  className="gap-2"
                  title={!isCompleted && currentTimestamp < duration * 0.95 ? "Finish at least 95% of the video to mark as complete" : ""}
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
              <p className="text-muted-foreground">
                In this lesson, we will cover the fundamental concepts of {lesson.title}. 
                We'll explore key techniques and best practices to help you master this topic.
              </p>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold">Learning Objectives</h3>
                <ul className="list-inside list-disc text-sm text-muted-foreground space-y-1">
                  <li>Understand the core principles of {lesson.title}</li>
                  <li>Learn how to apply these concepts in real-world scenarios</li>
                  <li>Master advanced techniques for practical implementation</li>
                </ul>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="notes">
            <NoteTaking lessonId={lesson.id} currentTimestamp={currentTimestamp} />
          </TabsContent>
          <TabsContent value="resources">
            <div className="flex flex-col gap-4">
              <h3 className="font-semibold">Downloadable Resources</h3>
              <div className="flex flex-col gap-2">
                {[1, 2].map((i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 cursor-pointer transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="rounded bg-primary/10 p-2">
                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">Resource_{i}_Slides.pdf</span>
                        <span className="text-[10px] text-muted-foreground">2.4 MB</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
          <TabsContent value="article">
            <div className="prose prose-slate max-w-none">
              {lesson.article ? (
                <div className="flex flex-col gap-4">
                  <h3 className="text-lg font-semibold">Lesson Article</h3>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {lesson.article}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4 text-center py-8">
                  <p className="text-muted-foreground">No article content available for this lesson.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </Card>
  );
}
