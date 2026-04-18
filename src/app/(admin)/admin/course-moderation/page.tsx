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
    <div className="container mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Course Moderation</h1>
          <p className="text-muted-foreground mt-2 font-medium">
            Manage and review incoming course submissions for quality assurance.
          </p>
        </div>
        <div className="w-72">
          <Card className="pt-4 w-full border-border/50 shadow-sm rounded-2xl overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-card text-card-foreground">
            <CardHeader pb-2>
              <CardTitle className="text-xs font-extrabold text-muted-foreground uppercase tracking-widest">
                {status === "PENDING_REVIEW" ? "Pending Courses" : "Total Courses"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <FileClock className="h-6 w-6 text-primary" />
                <span className="text-3xl font-extrabold text-foreground tracking-tight tabular-nums">
                  {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : data?.pagination.total || 0}
                </span>
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-1">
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
        <div className="p-10 text-center text-destructive bg-destructive/5 rounded-xl border border-destructive/20">
          <p className="font-bold">Failed to load courses</p>
          <p className="text-sm opacity-80">{(error as any).message}</p>
        </div>
      ) : (
        <CourseModerationTable data={data?.courses || []} />
      )}

      <div className="mt-8 p-8 bg-primary/5 border border-primary/10 rounded-2xl flex items-start gap-5 shadow-sm">
        <div className="mt-1 bg-primary/10 rounded-lg p-2">
          <Info className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h4 className="font-extrabold text-foreground mb-1 uppercase tracking-wider text-xs">Moderation Guideline Reminder</h4>
          <p className="text-sm text-muted-foreground leading-relaxed font-medium">
            Please ensure all video content has clear audio and matches the course title. 
            Courses with missing assessments should be flagged for improvement.
          </p>
        </div>
      </div>
    </div>
  );
}
