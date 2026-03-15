"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Star, 
  Users, 
  DollarSign, 
  BookOpen, 
  CheckCircle, 
  TrendingUp, 
  Loader2, 
  AlertCircle,
  Calendar,
  Clock,
  Award,
  MessageCircle,
  Eye,
  Share2,
  Download,
  Activity,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AreaChart, Area, BarChart, Bar, Tooltip, ResponsiveContainer, XAxis, YAxis } from "recharts";

import { useCourseAnalytics } from "@/features/teacher/hooks/useCourseAnalytics";
import { AnalyticsTimeRange } from "@/features/teacher/types";
import { formatCurrency } from "@/utils/format.utils";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { formatNotificationDate } from "@/utils/notification.utils";
import { getAvatarUrl } from "@/lib/utils";
import { StatWidget } from "../../_components/StatWidget";

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border/50 rounded-xl shadow-lg p-3 text-xs">
        <p className="font-medium text-foreground mb-1">{label}</p>
        <p className="text-primary">
          Value: <span className="font-bold">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function CourseAnalyticsPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.courseId as string;
  
  const [timeRange, setTimeRange] = useState<AnalyticsTimeRange>("30days");
  const [activeTab, setActiveTab] = useState("overview");

  const { data: analyticsData, isLoading, isError } = useCourseAnalytics(courseId, { timeRange });
  const { notifications } = useNotifications();

  if (isLoading) {
    return (
      <div className="w-full h-[70vh] flex flex-col items-center justify-center animate-in fade-in">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
          <Loader2 className="h-12 w-12 animate-spin text-primary relative" />
        </div>
        <p className="text-muted-foreground mt-6 font-medium">Loading analytics dashboard...</p>
        <p className="text-xs text-muted-foreground/60 mt-2">Preparing your course performance data</p>
      </div>
    );
  }

  if (isError || !analyticsData) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-16">
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="flex flex-col items-center justify-center text-center py-16">
            <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
              <AlertCircle className="h-10 w-10 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-2">Failed to load Course Data</h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              We couldn't load the analytics for this course. Please try again later.
            </p>
            <div className="flex gap-4">
              <Button onClick={() => router.push("/instructor/courses")} variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" /> Back to My Courses
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { course, stats, comparison, enrollmentTrend, revenueTrend, ratingsDistribution } = analyticsData;

  const courseNotifications = notifications.filter(
    n => n.type === 'COURSE' && n.data?.courseId === courseId
  );
  const recentReviews = courseNotifications.slice(0, 5).map(n => ({
    id: n.id,
    studentName: n.data?.studentName || "Student",
    studentAvatar: n.data?.studentAvatar || null,
    rating: n.data?.rating || 5,
    comment: n.message,
    date: formatNotificationDate(n.createdAt),
  }));

  // Map backend trend data to recharts expected format
  const chartEnrollmentData = enrollmentTrend.map(d => ({ day: d.date, value: d.count }));
  const chartRevenueData = revenueTrend.map(d => ({ week: d.date, value: d.revenue }));

  const getRatingColor = (star: number) => {
    switch (star) {
      case 5: return "bg-amber-500";
      case 4: return "bg-amber-500/80";
      case 3: return "bg-amber-500/60";
      case 2: return "bg-amber-500/40";
      default: return "bg-amber-500/20";
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-2 pb-8 space-y-8 animate-in fade-in duration-300">
      
      {/* 1️⃣ Page Header with Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            size="icon" 
            className="h-10 w-10 rounded-full border-border/50 hover:bg-primary/5 hover:text-primary transition-all"
            asChild
          >
            <Link href="/instructor/courses">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">{course.title}</h1>
              <Badge variant="outline" className={`
                ${course.status === 'PUBLISHED' 
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' 
                  : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                }
              `}>
                {course.status}
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                Created {new Date(course.createdAt).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                Last updated {new Date(course.updatedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Time Range Selector */}
          <Select value={timeRange} onValueChange={(val: AnalyticsTimeRange) => setTimeRange(val)}>
            <SelectTrigger className="w-[140px] h-10 bg-background border-border/50">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="year">This year</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>

          {/* Export Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="h-10 w-10 border-border/50">
                <Download className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="text-xs gap-2">
                <Download className="h-3.5 w-3.5" />
                Export as CSV
              </DropdownMenuItem>
              <DropdownMenuItem className="text-xs gap-2">
                <Download className="h-3.5 w-3.5" />
                Export as PDF
              </DropdownMenuItem>
              <DropdownMenuItem className="text-xs gap-2">
                <Share2 className="h-3.5 w-3.5" />
                Share Report
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button className="h-10 gap-2 bg-primary hover:bg-primary/90">
            <Eye className="h-4 w-4" />
            Preview Course
          </Button>
        </div>
      </div>

      {/* 2️⃣ Quick Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatWidget 
          label="Total Enrollments" 
          value={stats.totalEnrollments.toLocaleString()} 
          icon={<Users className="h-4 w-4 text-blue-500" />} 
          bg="bg-blue-500/10"
          description={comparison.enrollmentGrowthRate ? `${comparison.enrollmentGrowthRate > 0 ? '+' : ''}${comparison.enrollmentGrowthRate}% growth` : "vs last month"}
        />
        <StatWidget 
          label="Avg Rating" 
          value={stats.averageRating.toFixed(1)} 
          icon={<Star className="h-4 w-4 text-amber-500 fill-amber-500" />} 
          bg="bg-amber-500/10"
          description={`from ${stats.totalReviews} reviews`}
        />
        <StatWidget 
          label="Total Revenue" 
          value={formatCurrency(stats.totalRevenue)} 
          icon={<DollarSign className="h-4 w-4 text-emerald-500" />} 
          bg="bg-emerald-500/10"
          description={comparison.revenueGrowthRate ? `${comparison.revenueGrowthRate > 0 ? '+' : ''}${comparison.revenueGrowthRate}% growth` : "total"}
        />
        <StatWidget 
          label="Total Lessons" 
          value={stats.totalLessons.toString()} 
          icon={<BookOpen className="h-4 w-4 text-purple-500" />} 
          bg="bg-purple-500/10"
          description={`${stats.completedLessons} completed`}
        />
        <StatWidget 
          label="Completion Rate" 
          value={`${stats.completionRate.toFixed(1)}%`} 
          icon={<CheckCircle className="h-4 w-4 text-indigo-500" />} 
          bg="bg-indigo-500/10"
          description="overall"
        />
      </div>

      {/* 3️⃣ Main Analytics Tabs */}
      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-muted/40 p-1 rounded-xl border border-border/50">
          <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2">
            <Activity className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="reviews" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2">
            <MessageCircle className="h-4 w-4" />
            Reviews
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Enrollment Trend Card */}
            <Card className="pt-6 border-border/50 shadow-sm hover:shadow-md transition-all">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10">
                      <Users className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold">Enrollment Growth</CardTitle>
                      <CardDescription>Daily enrollments over time</CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {comparison.enrollmentGrowthRate > 0 ? "+" : ""}{comparison.enrollmentGrowthRate}% vs last period
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[250px] w-full mt-2">
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={chartEnrollmentData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorEnrollment" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis 
                        dataKey="day" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fill: '#888888' }}
                        dy={8}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fill: '#888888' }}
                        dx={-8}
                      />
                      <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(128, 128, 128, 0.2)', strokeWidth: 2 }} />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#3b82f6" 
                        strokeWidth={2.5}
                        fillOpacity={1} 
                        fill="url(#colorEnrollment)" 
                        activeDot={{ r: 6, fill: "#3b82f6", stroke: "rgba(255,255,255,0.8)", strokeWidth: 2 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Revenue Trend Card */}
            <Card className="pt-6 border-border/50 shadow-sm hover:shadow-md transition-all">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10">
                      <DollarSign className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold">Revenue Trend</CardTitle>
                      <CardDescription>Daily revenue performance</CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {comparison.revenueGrowthRate > 0 ? "+" : ""}{comparison.revenueGrowthRate}% vs last period
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[250px] w-full mt-2">
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={chartRevenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <XAxis 
                        dataKey="week" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fill: '#888888' }}
                        dy={8}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fill: '#888888' }}
                        dx={-8}
                        tickFormatter={(value) => `ETB ${value}`}
                      />
                      <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(128, 128, 128, 0.1)' }} />
                      <Bar 
                        dataKey="value" 
                        fill="#10b981" 
                        radius={[6, 6, 0, 0]} 
                        barSize={32}
                        className="hover:opacity-80 transition-opacity cursor-pointer"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>


        </TabsContent>

        <TabsContent value="reviews" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <Card className="pt-6 border-border/50 shadow-sm h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/10">
                      <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold">Ratings Distribution</CardTitle>
                      <CardDescription>Breakdown of student ratings</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {ratingsDistribution.map((row) => (
                      <div key={row.rating} className="flex items-center gap-3 text-sm group">
                        <span className="flex items-center w-8 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                          {row.rating} <Star className="h-3 w-3 ml-0.5 fill-current" />
                        </span>
                        <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
                          <div 
                            className={`h-full ${getRatingColor(row.rating)} rounded-full transition-all duration-500 group-hover:scale-x-105 origin-left`} 
                            style={{ width: `${row.percentage}%` }} 
                          />
                        </div>
                        <div className="flex items-center gap-2 w-20 justify-end">
                          <span className="font-medium text-foreground">{row.percentage.toFixed(0)}%</span>
                          <span className="text-xs text-muted-foreground">({row.count})</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-amber-500" />
                      <span className="text-sm font-medium">Overall Rating</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center">
                        {Array(5).fill(0).map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < Math.floor(stats.averageRating) ? 'text-amber-500 fill-amber-500' : 'text-muted-foreground'}`} />
                        ))}
                      </div>
                      <span className="text-lg font-bold text-foreground">{stats.averageRating.toFixed(1)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card className="pt-6 border-border/50 shadow-sm h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-pink-500/10">
                    <MessageCircle className="h-5 w-5 text-pink-500" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold">Recent Reviews</CardTitle>
                    <CardDescription>Latest feedback from your students</CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentReviews?.length > 0 ? recentReviews.map((review) => (
                  <div key={review.id} className="flex gap-4 p-4 rounded-xl bg-muted/40 hover:bg-muted/60 transition-colors">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={getAvatarUrl(review.studentAvatar)} alt={review.studentName} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {review.studentName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">{review.studentName}</span>
                          <div className="flex text-amber-500">
                            {Array(5).fill(0).map((_, i) => (
                              <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-current' : 'text-muted'}`} />
                            ))}
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">{review.date}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{review.comment}</p>
                    </div>
                  </div>
                )) : (
                  <div className="text-sm text-muted-foreground text-center py-6">No reviews yet for this time range.</div>
                )}
              </div>
            </CardContent>
          </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}