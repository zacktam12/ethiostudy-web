"use client";

import { useMyLearning } from "@/features/my-learning/hooks/useMyLearning";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  BookOpen,
  Search,
  Filter,
  PlayCircle,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { EnrolledCourseListCard } from "@/components/dashboard/EnrolledCourseListCard";
import { AuthGuard } from "@/features/auth/components/AuthGuard";

export default function MyLearningPage() {
  return (
    <AuthGuard>
      <MyLearningContent />
    </AuthGuard>
  );
}

function MyLearningContent() {
  const { enrolledCourses, isLoading } = useMyLearning();

  const isCompletedCourse = (course: { progress: number; status?: string }) => {
    const normalizedStatus = String(course.status || "").toUpperCase();
    return normalizedStatus === "COMPLETED" || Number(course.progress) >= 100;
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="space-y-4">
            <div className="h-8 w-64 bg-muted rounded" />
            <div className="h-4 w-96 bg-muted rounded" />
          </div>
          <div className="h-10 w-full bg-muted rounded" />
          <div className="grid gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const inProgressCourses = enrolledCourses.filter(
    (c) => c.progress > 0 && !isCompletedCourse(c),
  );
  const completedCourses = enrolledCourses.filter((c) => isCompletedCourse(c));

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-8 space-y-10 animate-in fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-2">
          My Learning
        </h1>
        <p className="text-muted-foreground font-medium">
          Track your progress and continue learning
        </p>
      </div>

      {/* Stats Summary */}
      {enrolledCourses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 rounded-2xl shadow-sm border-border/50 hover:shadow-md hover:border-primary/30 transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                  Total Courses
                </p>
                <p className="text-3xl font-extrabold tracking-tight mt-1">
                  {enrolledCourses.length}
                </p>
              </div>
              <div className="p-3 bg-muted rounded-2xl group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                <BookOpen className="h-6 w-6 text-muted-foreground" />
              </div>
            </div>
          </Card>

          <Card className="p-6 rounded-2xl shadow-sm border-border/50 hover:shadow-md hover:border-primary/30 transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                  In Progress
                </p>
                <p className="text-3xl font-extrabold tracking-tight mt-1">
                  {inProgressCourses.length}
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-2xl group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500">
                <PlayCircle className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6 rounded-2xl shadow-sm border-border/50 hover:shadow-md hover:border-primary/30 transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                  Completed
                </p>
                <p className="text-3xl font-extrabold tracking-tight mt-1">
                  {completedCourses.length}
                </p>
              </div>
              <div className="p-3 bg-emerald-500/10 rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Main Content */}
      {enrolledCourses.length > 0 ? (
        <Tabs defaultValue="all" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <TabsList className="bg-muted/40 p-1 rounded-xl border border-border/50">
              <TabsTrigger
                value="all"
                className="rounded-lg data-[state=active]:shadow-sm px-4 py-2 font-bold"
              >
                All ({enrolledCourses.length})
              </TabsTrigger>
              <TabsTrigger
                value="in-progress"
                className="rounded-lg data-[state=active]:shadow-sm px-4 py-2 font-bold"
              >
                In Progress ({inProgressCourses.length})
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="rounded-lg data-[state=active]:shadow-sm px-4 py-2 font-bold"
              >
                Completed ({completedCourses.length})
              </TabsTrigger>
            </TabsList>

            <div className="flex gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search courses..."
                  className="pl-9 rounded-full border-border/50 bg-card focus-visible:ring-primary h-10 shadow-sm"
                />
              </div>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full h-10 w-10 border-border/50 bg-card shadow-sm hover:border-primary/50 hover:bg-muted/30"
              >
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <TabsContent value="all" className="m-0">
            <div className="grid gap-4">
              {enrolledCourses.map((course) => (
                <EnrolledCourseListCard key={course.id} course={course} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="in-progress" className="m-0">
            {inProgressCourses.length > 0 ? (
              <div className="grid gap-4">
                {inProgressCourses.map((course) => (
                  <EnrolledCourseListCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-muted/20 border border-dashed border-border rounded-3xl">
                <div className="h-20 w-20 rounded-2xl border border-border/50 bg-background flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <PlayCircle className="h-10 w-10 text-muted-foreground/60" />
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-2">
                  No courses in progress
                </h3>
                <p className="text-muted-foreground font-medium mb-6">
                  Start a course to track your progress here
                </p>
                <Button
                  asChild
                  className="rounded-full px-8 font-bold shadow-sm hover:-translate-y-0.5 transition-transform"
                >
                  <Link href="/courses">Browse Courses</Link>
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed" className="m-0">
            {completedCourses.length > 0 ? (
              <div className="grid gap-4">
                {completedCourses.map((course) => (
                  <EnrolledCourseListCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-muted/20 border border-dashed border-border rounded-3xl">
                <div className="h-20 w-20 rounded-2xl border border-border/50 bg-background flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <div className="h-10 w-10 text-5xl flex items-center justify-center">
                    🏆
                  </div>
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-2">
                  No completed courses yet
                </h3>
                <p className="text-muted-foreground font-medium">
                  Keep learning to complete your first course!
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      ) : (
        <div className="text-center py-20 bg-muted/10 border border-dashed border-border rounded-3xl mt-8">
          <div className="h-24 w-24 rounded-3xl border border-border/50 bg-background flex items-center justify-center mx-auto mb-8 shadow-sm">
            <BookOpen className="h-12 w-12 text-muted-foreground/60" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight mb-3">
            Start Learning
          </h2>
          <p className="text-muted-foreground font-medium max-w-md mx-auto mb-10 leading-relaxed">
            You haven't enrolled in any courses yet. Browse our catalog to find
            courses that interest you.
          </p>
          <Button
            asChild
            size="lg"
            className="rounded-full px-10 font-bold shadow-sm hover:-translate-y-0.5 transition-all duration-300 border-border/50"
          >
            <Link href="/courses">Browse Courses</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
