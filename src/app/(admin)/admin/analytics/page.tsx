"use client";

import React, { useState, useEffect } from "react";
import { Loader2, Activity, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { PlatformStatsSection } from "./components/PlatformStatsSection";
import { TimeRangeSelector } from "./components/TimeRangeSelector";
import { RevenueTrendChart } from "./components/RevenueTrendChart";
import { EnrollmentTrendChart } from "./components/EnrollmentTrendChart";
import { RevenueDistribution } from "./components/RevenueDistribution";
import { PopularCoursesTable } from "./components/PopularCoursesTable";
import { TopTeachersSection } from "./components/TopTeachersSection";
import { adminAnalyticsMock } from "./mocks/adminAnalyticsMock";

export default function AdminAnalyticsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("monthly");
  const data = adminAnalyticsMock.data;

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [timeRange]);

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

  return (
    <div className="w-full max-w-7xl mx-auto pb-12 space-y-8 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">Platform Analytics</h1>
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800">
              <Activity className="h-3 w-3 mr-1" />
              Live
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Comprehensive overview of your platform's performance metrics
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-9 gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <TimeRangeSelector value={timeRange} onValueChange={setTimeRange} />
        </div>
      </div>

      {/* KPI Cards */}
      <PlatformStatsSection stats={data.platformStats} />

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RevenueTrendChart data={data.revenueTrend} totalRevenue={data.platformStats.totalRevenue} />
        <TopTeachersSection teachers={data.topTeachers} />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-1 lg:col-span-2">
          <EnrollmentTrendChart data={data.enrollmentTrend} />
        </div>
        <RevenueDistribution stats={data.platformStats} />
      </div>

      {/* Popular Courses Table */}
      <PopularCoursesTable courses={data.popularCourses} />

      {/* Footer Note */}
      <div className="text-center text-xs text-muted-foreground/60 pt-4">
        Last updated: {new Date().toLocaleString()} • Data refreshes every 5 minutes
      </div>
    </div>
  );
}