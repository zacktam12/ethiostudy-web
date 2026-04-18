"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Filter, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useMyCourses, MyCourse } from "@/features/courses/hooks/useMyCourses";
import { CourseStatus } from "./_components/types";
import { EmptyState, LoadingSkeleton } from "./_components/DashboardStates";
import { CourseCard } from "./_components/CourseCard";

export default function MyCoursesDashboard() {
  // Use "TEACHER" to simulate authorized view, change to anything else to see Unauthorized UI
  const mockUserRole = "TEACHER"; 
  
  const [filter, setFilter] = useState<CourseStatus>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // As per API details limit: 10

  // 1️⃣ & 2️⃣ & 3️⃣ Connect API + Pagination + Filter
  const { 
    data, 
    isLoading: queryLoading, 
    isError: queryError, 
    refetch 
  } = useMyCourses({
    page: currentPage,
    limit: itemsPerPage,
    ...(filter !== "All" && { status: filter.toUpperCase().replace(' ', '_') })
  });

  const isLoading = queryLoading;
  const isError = queryError;
  const courses: MyCourse[] = data?.courses || [];
  const pagination = data?.pagination;
  const totalPages = pagination?.totalPages || 1;
  const totalItems = pagination?.total || 0;

  useEffect(() => {
    // Reset page when filter changes
    setCurrentPage(1);
  }, [filter]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-8 space-y-10 animate-in fade-in">
      {/* 1️⃣ Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground">My Courses</h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Manage your courses and view detailed performance metrics.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* 2️⃣ Status Filter Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-[160px] justify-between shadow-sm rounded-xl border-border/50 font-bold">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Filter className="h-4 w-4" />
                  {filter}
                </span>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[160px]">
              {["All", "Draft", "Published", "Pending Review", "Rejected"].map((status) => (
                <DropdownMenuItem 
                  key={status} 
                  onClick={() => { setFilter(status as CourseStatus); setCurrentPage(1); }}
                  className={cn(filter === status && "bg-muted font-medium")}
                >
                  {status}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm rounded-full px-6 font-bold transition-all hover:-translate-y-0.5">
            <Link href="/instructor/courses/create">
              <Plus className="mr-2 h-4 w-4" /> Create Course
            </Link>
          </Button>
        </div>
      </div>

      {isLoading ? (
        <LoadingSkeleton />
      ) : courses.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <div className="space-y-6">
          {/* 3️⃣ Course List */}
          {courses.map((course: MyCourse) => (
            <CourseCard 
              key={course.id}
              course={course as any}
            />
          ))}

          {/* Pagination UI */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-border pt-6 mt-6">
              <span className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-semibold text-foreground">{Math.min(currentPage * itemsPerPage, totalItems)}</span> of <span className="font-semibold text-foreground">{totalItems}</span> courses
              </span>
              <div className="flex items-center gap-2">
                <Button 
                   variant="outline" 
                   size="sm" 
                   onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                   disabled={currentPage === 1}
                   className="gap-1 h-8 px-3"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous
                </Button>
                
                <div className="flex gap-1 bg-muted/40 p-1 rounded-md border border-border/50">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <Button
                      key={i}
                      variant={currentPage === i + 1 ? "default" : "ghost"}
                      size="sm"
                      className={cn("h-6 w-6 p-0 text-xs", currentPage === i + 1 ? "shadow-sm" : "hover:bg-background")}
                      onClick={() => setCurrentPage(i + 1)}
                    >
                      {i + 1}
                    </Button>
                  ))}
                </div>

                <Button 
                   variant="outline" 
                   size="sm" 
                   onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                   disabled={currentPage === totalPages}
                   className="gap-1 h-8 px-3"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
