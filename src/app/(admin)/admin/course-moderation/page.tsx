"use client";

import FilterBar from "./components/FilterBar";
import CourseModerationTable from "./components/CourseModerationTable";
import { FileClock, Info, Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useAdminCourses } from "@/features/admin/hooks/useAdminCourses";
import { useState } from "react";

export default function CourseModerationPage() {
  const [status, setStatus] = useState("PENDING_REVIEW");

  const { data, isLoading, error } = useAdminCourses({ 
    status: status === "ALL" ? undefined : status 
  });

  const handleClearFilters = () => {
    setStatus("PENDING_REVIEW");
  };

  return (
    <div className="container mx-auto space-y-6 sm:px-4 md:px-0 pb-12">
      <div className="flex flex-col md:flex-row items-start justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Course Moderation</h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-xl">
            Manage and review incoming course submissions for quality assurance.
          </p>
        </div>
        <div className="w-full md:w-72 shrink-0">
          <Card className="pt-3 md:pt-4 w-full border-border shadow-sm overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="pb-1 md:pb-2">
              <CardTitle className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {status === "PENDING_REVIEW" ? "Pending Courses" : "Total Courses"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <FileClock className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                </div>
                <span className="text-2xl md:text-3xl font-bold text-foreground">
                  {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : data?.pagination.total || 0}
                </span>
              </div>
              <p className="text-[10px] md:text-xs text-muted-foreground mt-1.5 font-medium">
                {status === "PENDING_REVIEW" ? "Ready for review" : "In current filter"}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <FilterBar 
        status={status}
        onStatusChange={setStatus}
        onClear={handleClearFilters}
      />

      {isLoading ? (
        <div className="flex items-center justify-center p-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : error ? (
        <div className="p-10 text-center text-destructive bg-destructive/5 rounded-xl border border-destructive/20 mx-4 md:mx-0">
          <p className="font-bold">Failed to load courses</p>
          <p className="text-sm opacity-80">{(error as any).message}</p>
        </div>
      ) : (
        <CourseModerationTable data={data?.courses || []} />
      )}

      <div className="mt-8 p-4 md:p-6 bg-muted/30 border border-border/50 rounded-xl flex flex-col sm:flex-row items-start gap-4 mx-4 md:mx-0">
        <div className="mt-1 p-2 rounded-lg bg-primary/5">
          <Info className="h-4 w-4 md:h-5 md:w-5 text-primary" />
        </div>
        <div>
          <h4 className="text-sm md:text-base font-bold text-foreground mb-1">Moderation Guideline Reminder</h4>
          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
            Please ensure all video content has clear audio and matches the course title. 
            Courses with missing assessments should be flagged for improvement.
          </p>
        </div>
      </div>
    </div>
  );
}
