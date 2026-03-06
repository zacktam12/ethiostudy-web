"use client";

import React, { useState } from "react";
import { 
  DollarSign, 
  Users, 
  BookOpen, 
  Star, 
  CheckCircle,
  Download,
  Calendar,
  Activity,
  BarChart,
  PlayCircle,
  Loader2,
  Wallet,
  ChevronDown,
  Share2,
  RefreshCw,
  AlertCircle
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { StatWidget } from "../courses/_components/StatWidget";
import { RevenueTab } from "./_components/RevenueTab";
import { StudentsTab } from "./_components/StudentsTab";
import { RatingsTab } from "./_components/RatingsTab";
import { PayoutsTab } from "./_components/PayoutsTab";
import { useTeacherAnalytics } from "@/features/teacher/hooks/useTeacherAnalytics";
import { formatCurrency } from "@/utils/format.utils";
import { getTimeRangeDates } from "@/utils/date.utils";
import { AnalyticsTimeRange } from "@/features/teacher/types";

export default function PerformanceAnalysisPage() {
  const [timeRange, setTimeRange] = useState<AnalyticsTimeRange>("30days");
  
  const { startDate, endDate } = getTimeRangeDates(timeRange);
  
  const { data: analyticsData, isLoading, isError, refetch } = useTeacherAnalytics({
    startDate,
    endDate,
    groupBy: timeRange === "7days" || timeRange === "30days" ? "daily" : "monthly"
  });

  if (isLoading) {
    return (
      <div className="w-full h-[70vh] flex flex-col items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
          <Loader2 className="h-12 w-12 animate-spin text-primary relative" />
        </div>
        <p className="text-muted-foreground mt-6 font-medium">Loading performance data...</p>
        <p className="text-xs text-muted-foreground/60 mt-2">Preparing your analytics dashboard</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-16">
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="flex flex-col items-center justify-center text-center py-16">
            <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
              <AlertCircle className="h-10 w-10 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-2">Failed to load performance data</h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              We couldn't load your analytics. Please try again.
            </p>
            <Button onClick={() => refetch()} className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 flex flex-col items-center justify-center min-h-[70vh]">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
          <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl flex items-center justify-center relative">
            <BarChart className="h-12 w-12 text-primary/60" />
          </div>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground mt-8 mb-2">No performance data available yet</h2>
        <p className="text-muted-foreground max-w-md text-center mb-8">
          Once your students start enrolling and interacting with your courses, your performance metrics will appear here.
        </p>
      </div>
    );
  }

  const stats = analyticsData.stats || {
    totalRevenue: analyticsData.totalRevenue || 0,
    totalEnrollments: analyticsData.totalEnrollments || 0,
    totalStudents: analyticsData.totalStudents || 0,
    averageRating: analyticsData.averageRating || 0,
  };

  const comparison = analyticsData.comparison || {
    enrollmentGrowthRate: 0,
    revenueGrowthRate: 0,
    previousPeriodEnrollments: 0,
    previousPeriodRevenue: 0
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-2 pb-8 space-y-8 animate-in fade-in duration-300">
      
      {/* 1️⃣ Page Header with Enhanced Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">Performance Analysis</h1>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Activity className="h-3 w-3 mr-1" />
              Live Data
            </Badge>
          </div>
          <p className="text-muted-foreground">Track your course performance, revenue, and student engagement metrics</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Date Range Selector */}
          <Select value={timeRange} onValueChange={(val: AnalyticsTimeRange) => setTimeRange(val)}>
            <SelectTrigger className="w-[160px] h-10 bg-background border-border/50">
              <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="year">Past year</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>

          {/* Export Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-10 gap-2 border-border/50">
                <Download className="h-4 w-4" />
                Export
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem className="text-xs gap-2">
                <Download className="h-3.5 w-3.5" />
                Export as PDF
              </DropdownMenuItem>
              <DropdownMenuItem className="text-xs gap-2">
                <Download className="h-3.5 w-3.5" />
                Export as CSV
              </DropdownMenuItem>
              <DropdownMenuItem className="text-xs gap-2">
                <Share2 className="h-3.5 w-3.5" />
                Share Report
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button onClick={() => refetch()} className="h-10 gap-2 bg-primary hover:bg-primary/90">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* 2️⃣ Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatWidget 
          label="Total Revenue" 
          value={formatCurrency(stats.totalRevenue)} 
          icon={<DollarSign className="h-5 w-5 text-emerald-500" />}
          trend={comparison.revenueGrowthRate >= 0 ? "up" : "down"} 
          trendValue={`${comparison.revenueGrowthRate > 0 ? '+' : ''}${comparison.revenueGrowthRate}%`} 
          bg="bg-emerald-500/10"
          description="vs last period"
        />
        <StatWidget 
          label="Active Students" 
          value={stats.totalStudents.toString()} 
          icon={<Users className="h-5 w-5 text-blue-500" />}
          trend={comparison.enrollmentGrowthRate >= 0 ? "up" : "down"} 
          trendValue={`${comparison.enrollmentGrowthRate > 0 ? '+' : ''}${comparison.enrollmentGrowthRate}%`} 
          bg="bg-blue-500/10"
          description={`enrolled in period`}
        />
        <StatWidget 
          label="Avg. Rating" 
          value={stats.averageRating.toFixed(1)} 
          icon={<Star className="h-5 w-5 text-amber-500 fill-amber-500" />}
          trend="stable" 
          trendValue="0" 
          bg="bg-amber-500/10"
          description="overall rating"
        />
        <StatWidget 
          label="Total Enrollments" 
          value={stats.totalEnrollments.toString()} 
          icon={<CheckCircle className="h-5 w-5 text-indigo-500" />}
          trend="stable" 
          trendValue="0" 
          bg="bg-indigo-500/10"
          description="across courses"
        />
      </div>

      {/* 3️⃣ Tabs Navigation */}
      <Tabs defaultValue="revenue" className="space-y-6">
        <TabsList className="bg-muted/40 p-1 rounded-xl border border-border/50 overflow-x-auto flex flex-nowrap justify-start h-auto">
          <TabsTrigger value="revenue" className="whitespace-nowrap rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2 py-2.5 px-4">
            <DollarSign className="h-4 w-4" /> Revenue
          </TabsTrigger>
          <TabsTrigger value="students" className="whitespace-nowrap rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2 py-2.5 px-4">
            <Users className="h-4 w-4" /> Students
          </TabsTrigger>
          <TabsTrigger value="ratings" className="whitespace-nowrap rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2 py-2.5 px-4">
            <Star className="h-4 w-4" /> Ratings & Reviews
          </TabsTrigger>
          <TabsTrigger value="payouts" className="whitespace-nowrap rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2 py-2.5 px-4">
            <Wallet className="h-4 w-4" /> Payouts
          </TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="mt-0 pt-2">
          <RevenueTab analyticsData={analyticsData} />
        </TabsContent>

        <TabsContent value="students" className="mt-0 pt-2">
          <StudentsTab analyticsData={analyticsData} />
        </TabsContent>

        <TabsContent value="ratings" className="mt-0 pt-2">
          <RatingsTab analyticsData={analyticsData} />
        </TabsContent>

        <TabsContent value="payouts" className="mt-0 pt-2">
          <PayoutsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}