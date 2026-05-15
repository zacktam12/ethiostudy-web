import React from "react";
import Link from "next/link";
import { Loader2, AlertCircle, Lock, BookOpen, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CourseStatus } from "./types";

export function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex justify-center my-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
      {Array.from({ length: 3 }).map((_, i) => (
        <Card key={i} className="p-6 border-border/50">
          <div className="animate-pulse flex items-center justify-between">
            <div className="space-y-3 w-1/3">
              <div className="h-5 bg-muted rounded w-full"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
            </div>
            <div className="flex gap-4">
               <div className="h-8 w-24 bg-muted rounded"></div>
               <div className="h-8 w-8 bg-muted rounded"></div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

export function EmptyState({ filter }: { filter: CourseStatus }) {
  return (
    <Card className="border-dashed border-2 border-border/60 bg-transparent flex flex-col items-center justify-center p-12 mt-8 text-center min-h-[300px]">
      <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
        <BookOpen className="h-8 w-8 text-muted-foreground/60" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">
        {filter !== "All" ? `No ${filter} courses found` : "You haven't created any courses yet."}
      </h3>
      <p className="text-muted-foreground text-sm max-w-sm mb-6">
        {filter !== "All" ? `You don't have any courses with the status "${filter}". Try changing your filters.` : "Start earning by sharing your knowledge. Create your first course in minutes."}
      </p>
      <Button asChild className="bg-primary hover:bg-primary/90">
        <Link href="/instructor/courses/create">
          <Plus className="mr-2 h-4 w-4" /> Create Course
        </Link>
      </Button>
    </Card>
  );
}

export function ErrorUI({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16 flex flex-col items-center justify-center text-center">
      <AlertCircle className="h-12 w-12 text-destructive mb-4" />
      <h2 className="text-2xl font-bold tracking-tight text-foreground mb-2">Failed to load courses.</h2>
      <p className="text-muted-foreground max-w-md mx-auto mb-6">We encountered an error while trying to fetch your courses database. Please ensure you have an active connection.</p>
      <Button onClick={onRetry} variant="outline" className="gap-2">
        Try Again
      </Button>
    </div>
  );
}

export function UnauthorizedUI() {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-20 h-20 bg-red-100 dark:bg-red-500/10 rounded-full flex items-center justify-center mb-6 border-4 border-white dark:border-background shadow-sm">
        <Lock className="h-10 w-10 text-red-500 dark:text-red-400" />
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-foreground mb-3">Unauthorized Access</h1>
      <p className="text-muted-foreground max-w-md mx-auto mb-8 text-lg">
        You do not have permission to view this page. This area is restricted to approved Instructors only.
      </p>
      <div className="flex gap-4">
        <Button asChild variant="default" size="lg">
          <Link href="/">Back to Home</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
           <Link href="/teacher-apply/form">Become an Instructor</Link>
        </Button>
      </div>
    </div>
  );
}
