"use client";

import { useMyLearning } from "@/features/my-learning/hooks/useMyLearning";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Search, Filter, PlayCircle, CheckCircle } from "lucide-react";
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

  const inProgressCourses = enrolledCourses.filter(c => c.progress > 0 && c.progress < 100);
  const completedCourses = enrolledCourses.filter(c => c.progress === 100);

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Learning</h1>
        <p className="text-muted-foreground">
          Track your progress and continue learning
        </p>
      </div>

      {/* Stats Summary */}
      {enrolledCourses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 rounded-sm shadow-none border-border hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Courses</p>
                <p className="text-2xl font-bold">{enrolledCourses.length}</p>
              </div>
              <BookOpen className="h-5 w-5 text-muted-foreground" />
            </div>
          </Card>
          
          <Card className="p-6 rounded-sm shadow-none border-border hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold">{inProgressCourses.length}</p>
              </div>
              <PlayCircle className="h-5 w-5 text-primary" />
            </div>
          </Card>
          
          <Card className="p-6 rounded-sm shadow-none border-border hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{completedCourses.length}</p>
              </div>
              <CheckCircle className="h-5 w-5 text-primary" />
            </div>
          </Card>
        </div>
      )}

      {/* Main Content */}
      {enrolledCourses.length > 0 ? (
        <Tabs defaultValue="all" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <TabsList>
                <TabsTrigger value="all">
                  All ({enrolledCourses.length})
                </TabsTrigger>
                <TabsTrigger value="in-progress">
                  In Progress ({inProgressCourses.length})
                </TabsTrigger>
                <TabsTrigger value="completed">
                  Completed ({completedCourses.length})
                </TabsTrigger>
            </TabsList>
            
            <div className="flex gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search courses..." className="pl-9 rounded-sm" />
              </div>
              <Button variant="outline" size="icon" className="rounded-sm">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <TabsContent value="all" className="m-0">
            <div className="grid gap-4">
              {enrolledCourses.map(course => (
                <EnrolledCourseListCard key={course.id} course={course} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="in-progress" className="m-0">
            {inProgressCourses.length > 0 ? (
              <div className="grid gap-4">
                {inProgressCourses.map(course => (
                  <EnrolledCourseListCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="h-16 w-16 rounded-sm border border-border bg-muted flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No courses in progress</h3>
                <p className="text-muted-foreground mb-4">Start a course to track your progress here</p>
                <Button asChild className="rounded-sm">
                  <Link href="/courses">Browse Courses</Link>
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed" className="m-0">
            {completedCourses.length > 0 ? (
              <div className="grid gap-4">
                {completedCourses.map(course => (
                  <EnrolledCourseListCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="h-16 w-16 rounded-sm border border-border bg-muted flex items-center justify-center mx-auto mb-4">
                  <div className="h-8 w-8 text-muted-foreground">🏆</div>
                </div>
                <h3 className="text-lg font-semibold mb-2">No completed courses yet</h3>
                <p className="text-muted-foreground">Keep learning to complete your first course!</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      ) : (
        <div className="text-center py-16">
          <div className="h-20 w-20 rounded-sm border border-border bg-muted flex items-center justify-center mx-auto mb-6">
            <BookOpen className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Start Learning</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            You haven't enrolled in any courses yet. Browse our catalog to find courses that interest you.
          </p>
          <Button asChild size="lg" className="rounded-sm">
            <Link href="/courses">Browse Courses</Link>
          </Button>
        </div>
      )}
    </div>
  );
}