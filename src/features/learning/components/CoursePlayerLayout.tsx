"use client";

import React, { useState } from "react";
import { ChevronLeft, Menu, X, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import CourseRatingModal from "./CourseRatingModal";
import { ModeToggle } from "@/components/common/ThemeToggle";

interface CoursePlayerLayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
  courseTitle: string;
  progress: number;
}

export default function CoursePlayerLayout({
  children,
  sidebar,
  courseTitle,
  progress,
}: CoursePlayerLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);

  const handleRatingSubmit = (rating: number, feedback: string) => {
    console.log("Rating submitted:", { rating, feedback });
    // In a real app, you would send this to the backend
    setIsRatingModalOpen(false);
  };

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
          {progress > 25 && (
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex items-center gap-2 text-primary hover:text-primary hover:bg-primary/5"
              onClick={() => setIsRatingModalOpen(true)}
            >
              <Star className="h-4 w-4 fill-primary" />
              Leave a Rating
            </Button>
          )}

          <ModeToggle />

          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Course Sidebar - Desktop */}
        <aside
          className={`
            fixed inset-y-0 right-0 z-50 w-full transform bg-background transition-transform duration-300 ease-in-out lg:static lg:block lg:w-80 lg:translate-x-0 lg:border-l
            ${isSidebarOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          {sidebar}
        </aside>

        {/* Video Player & Lesson Content Area */}
        <main className="flex-1 overflow-y-auto bg-muted/10">
          <div className="mx-auto max-w-5xl p-4 lg:p-8">
            {children}
          </div>
        </main>
      </div>

      <CourseRatingModal
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
        onSubmit={handleRatingSubmit}
      />
    </div>
  );
}
