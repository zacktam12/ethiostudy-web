"use client";

import FilterBar from "./components/FilterBar";
import CourseModerationTable from "./components/CourseModerationTable";
import { FileClock, Info, Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useAdminCourses } from "@/features/admin/hooks/useAdminCourses";
import { useState, useEffect } from "react";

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
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Course Moderation</h1>
          <p className="text-muted-foreground">
            Manage and review incoming course submissions for quality assurance.
          </p>
        </div>
        <div className="w-96">
          <Card className="pt-6 w-full border-border shadow-sm overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {status === "PENDING_REVIEW" ? "Pending Courses" : "Total Courses"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <FileClock className="h-6 w-6 text-primary" />
                <span className="text-3xl font-bold text-foreground">
                  {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : data?.pagination.total || 0}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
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

      <div className="mt-8 p-6 bg-muted/50 border border-border rounded-xl flex items-start gap-4">
        <div className="mt-1">
          <Info className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h4 className="font-bold text-foreground mb-1">Moderation Guideline Reminder</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Please ensure all video content has clear audio and matches the course title. 
            Courses with missing assessments should be flagged for improvement.
          </p>
        </div>
      </div>
    </div>
  );
}
