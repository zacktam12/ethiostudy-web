"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Star,
  Award,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { ModeToggle } from "@/components/common/ThemeToggle";
import { cn } from "@/lib/utils";

interface CoursePlayerLayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
  courseTitle: string;
  progress: number;
  hasRated?: boolean;
  onRatingClick?: () => void;
  onCertificateClick?: () => void;
  isGeneratingCertificate?: boolean;
  isSidebarCollapsed?: boolean;
  onToggleSidebarCollapse?: () => void;
  isMobileSidebarOpen?: boolean;
  onMobileSidebarToggle?: (open: boolean) => void;
}

export default function CoursePlayerLayout({
  children,
  sidebar,
  courseTitle,
  progress,
  hasRated = false,
  onRatingClick,
  onCertificateClick,
  isGeneratingCertificate = false,
  isSidebarCollapsed = false,
  onToggleSidebarCollapse,
  isMobileSidebarOpen = false,
  onMobileSidebarToggle,
}: CoursePlayerLayoutProps) {

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      {/* Header */}
      <header className="flex h-16 items-center justify-between border-b px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/my-learning">
              <ChevronLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div className="flex flex-col">
            <h1 className="text-sm font-semibold lg:text-base truncate max-w-[200px] md:max-w-md">
              {courseTitle}
            </h1>
            <div className="flex items-center gap-2">
              <Progress value={progress} className="h-1.5 w-24 md:w-32" />
              <span className="text-[10px] text-muted-foreground md:text-xs">
                {progress}% Complete
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {progress >= 100 && onCertificateClick && (
            <Button
              variant="secondary"
              size="sm"
              className="hidden md:flex items-center gap-2"
              onClick={onCertificateClick}
              disabled={isGeneratingCertificate}
            >
              {isGeneratingCertificate ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Award className="h-4 w-4" />
                  Get Certificate
                </>
              )}
            </Button>
          )}

          {!hasRated && (
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex items-center gap-2 text-primary hover:text-primary hover:bg-primary/5"
              onClick={onRatingClick}
              disabled={progress < 25}
              title={
                progress < 25
                  ? "Complete at least 25% of the course to rate"
                  : ""
              }
            >
              <Star
                className={cn(
                  "h-4 w-4",
                  progress >= 25 ? "fill-primary" : "text-muted-foreground",
                )}
              />
              Leave a Rating
            </Button>
          )}

          <ModeToggle />

          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => onMobileSidebarToggle?.(!isMobileSidebarOpen)}
          >
            {isMobileSidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Video Player & Lesson Content Area */}
        <main className="flex-1 overflow-y-auto bg-muted/10">
          <div className="mx-auto max-w-5xl p-4 lg:p-8">{children}</div>
        </main>

        {/* Backdrop for mobile sidebar */}
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => onMobileSidebarToggle?.(false)}
          />
        )}

        {/* Course Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 right-0 z-50 w-[85%] sm:w-80 transform bg-background transition-transform duration-300 ease-in-out border-l shadow-2xl lg:shadow-none lg:static lg:block lg:translate-x-0",
            isSidebarCollapsed ? "lg:w-20" : "lg:w-80",
            isMobileSidebarOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex h-full flex-col">
            {/* Mobile Sidebar Close Button */}
            <div className="flex items-center justify-between p-4 border-b lg:hidden">
              <span className="font-semibold">Course Content</span>
              <Button variant="ghost" size="icon" onClick={() => onMobileSidebarToggle?.(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-hidden">
              {sidebar}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
