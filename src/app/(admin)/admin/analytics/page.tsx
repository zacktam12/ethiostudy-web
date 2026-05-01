"use client";

import React, { useState, useMemo } from "react";
import { Loader2, Activity, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { PlatformStatsSection } from "./components/PlatformStatsSection";
import { TimeRangeSelector } from "./components/TimeRangeSelector";
import { RevenueTrendChart } from "./components/RevenueTrendChart";
import { EnrollmentTrendChart } from "./components/EnrollmentTrendChart";
import { RevenueDistribution } from "./components/RevenueDistribution";
import { PopularCoursesTable } from "./components/PopularCoursesTable";
import { TopTeachersSection } from "./components/TopTeachersSection";
import { useAdminAnalytics } from "@/features/admin/hooks/useAdminAnalytics";

export default function AdminAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("monthly");

  const dateParams = useMemo(() => {
    const today = new Date();
    const endDate = today.toISOString().split('T')[0];
    let startDate = new Date();
    
    if (timeRange === "weekly") {
      startDate.setDate(today.getDate() - 7);
    } else if (timeRange === "monthly") {
      startDate.setMonth(today.getMonth() - 1);
    } else if (timeRange === "yearly") {
      startDate.setFullYear(today.getFullYear() - 1);
    } else if (timeRange === "daily") {
      startDate.setDate(today.getDate() - 1);
    }
    
    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate
    };
  }, [timeRange]);

  const { data, isLoading, isFetching, error } = useAdminAnalytics(dateParams.startDate, dateParams.endDate, timeRange);

  if (isLoading) {
    return (
      <div className="w-full h-[70vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
            <Loader2 className="h-12 w-12 animate-spin text-primary relative" />
          </div>
          <div>
            <p className="text-muted-foreground font-medium">Loading platform analytics...</p>
            <p className="text-xs text-muted-foreground/60 mt-1">This may take a moment</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="w-full h-[70vh] flex flex-col items-center justify-center space-y-4">
        <div className="text-rose-500 rounded-full bg-rose-500/10 p-4">
          <Activity className="h-8 w-8" />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold">Failed to load analytics</p>
          <p className="text-sm text-muted-foreground mt-1">Please try again later or check your connection</p>
        </div>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto pb-12 space-y-8 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pt-4 md:pt-0">
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">Platform Analytics</h1>
            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-[10px] font-black uppercase px-2 py-0.5 tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </Badge>
          </div>
          <p className="text-xs md:text-sm text-muted-foreground font-medium">
            Real-time performance metrics and platform growth insights.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 md:gap-3 w-full lg:w-auto">
          {isFetching && !isLoading && (
            <div className="flex items-center gap-2 text-primary px-3 py-1 bg-primary/5 rounded-full border border-primary/10 mr-auto lg:mr-0">
               <Loader2 className="h-3 w-3 animate-spin" />
               <span className="text-[10px] font-black uppercase tracking-tighter">Updating</span>
            </div>
          )}
          <div className="flex items-center gap-2 w-full sm:w-auto">
             
             <div className="flex-1 sm:flex-none">
                <TimeRangeSelector value={timeRange} onValueChange={setTimeRange} />
             </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className={cn("transition-opacity duration-200", isFetching && !isLoading ? "opacity-60 pointer-events-none" : "opacity-100")}>
        <PlatformStatsSection stats={data.platformStats} timeRange={timeRange} />
      </div>

      {/* Charts Row 1 */}
      <div className={cn("grid grid-cols-1 lg:grid-cols-3 gap-6 transition-opacity duration-200", isFetching && !isLoading ? "opacity-60 pointer-events-none" : "opacity-100")}>
        <RevenueTrendChart data={data.revenueTrend} totalRevenue={data.platformStats.totalRevenue} comparison={data.platformStats.comparison} />
        <TopTeachersSection teachers={data.topTeachers} />
      </div>

      {/* Charts Row 2 */}
      <div className={cn("grid grid-cols-1 lg:grid-cols-3 gap-6 transition-opacity duration-200", isFetching && !isLoading ? "opacity-60 pointer-events-none" : "opacity-100")}>
        <div className="col-span-1 lg:col-span-2">
          <EnrollmentTrendChart data={data.enrollmentTrend} comparison={data.platformStats.comparison} timeRange={timeRange} />
        </div>
        <RevenueDistribution stats={data.platformStats} />
      </div>

      {/* Popular Courses Table */}
      <div className={cn("transition-opacity duration-200", isFetching && !isLoading ? "opacity-60 pointer-events-none" : "opacity-100")}>
        <PopularCoursesTable courses={data.popularCourses} />
      </div>

      {/* Footer Note */}
      <div className="text-center text-xs text-muted-foreground/60 pt-4">
        Last updated: {new Date().toLocaleString()} • Data refreshes every 5 minutes
      </div>
    </div>
  );
}