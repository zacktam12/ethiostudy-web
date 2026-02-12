"use client";

import RoleGuard from "@/features/auth/components/RoleGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, MoreVertical, Star, Users } from "lucide-react";
import Link from "next/link";

export default function InstructorCoursesPage() {
  return (
    <RoleGuard allowedRoles={['TEACHER', 'ADMIN']}>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
            <Link href="/instructor/courses/new">
            <Button className="bg-[#20B486] hover:bg-[#188e6b]">
                Create New Course
            </Button>
            </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Mock Course Card 1 */}
            <Card>
                <div className="aspect-video w-full bg-slate-200 relative overflow-hidden rounded-t-lg">
                    {/* Placeholder for course image */}
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                        Course Image
                    </div>
                </div>
                <CardHeader>
                    <CardTitle className="line-clamp-1">Introduction to Web Development</CardTitle>
                    <CardDescription className="line-clamp-2">Learn the basics of HTML, CSS, and JavaScript.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>120 Students</span>
                        </div>
                        <div className="flex items-center gap-1">
                             <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                             <span>4.5</span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button variant="outline" size="sm">Edit Content</Button>
                    <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                </CardFooter>
            </Card>

             {/* Mock Course Card 2 */}
             <Card>
                <div className="aspect-video w-full bg-slate-200 relative overflow-hidden rounded-t-lg">
                     <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                        Course Image
                    </div>
                </div>
                <CardHeader>
                    <CardTitle className="line-clamp-1">Advanced React Patterns</CardTitle>
                    <CardDescription className="line-clamp-2">Master hooks, context, and performance optimization.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>85 Students</span>
                        </div>
                        <div className="flex items-center gap-1">
                             <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                             <span>4.9</span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button variant="outline" size="sm">Edit Content</Button>
                    <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                </CardFooter>
            </Card>
        </div>
      </div>
    </RoleGuard>
  );
}
