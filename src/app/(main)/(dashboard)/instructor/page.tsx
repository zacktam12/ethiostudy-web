"use client";

import { useState } from "react";
import RoleGuard from "@/features/auth/components/RoleGuard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical, DollarSign, TrendingUp, ChevronRight, Download, FileText, Calendar, Users, Star, ChevronLeft, BookOpen, Trash2, Archive, Copy, BarChart, Edit, Eye, Clock, PlayCircle, Filter, Loader2, Activity, MessageCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Link from "next/link";
import { CourseImage } from "@/components/ui/course-image";
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { useTeacherAnalytics } from "@/features/teacher/hooks/useTeacherAnalytics";
import { formatCurrency, formatNumber } from "@/utils/format.utils";
import { getTimeRangeDates } from "@/utils/date.utils";
import { AnalyticsTimeRange } from "@/features/teacher/types";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { formatNotificationDate } from "@/utils/notification.utils";

// Fetching real notifications directly from the hook inside the component.
export default function InstructorDashboard() {
  const [chartPeriod, setChartPeriod] = useState<"Weekly" | "30 Days" | "Year" | "Custom">("30 Days");
  const [courseFilter, setCourseFilter] = useState<"All" | "Published" | "Drafts">("All");
  
  const { notifications } = useNotifications();
  const recentFeedback = notifications
    .filter(n => n.type === 'COURSE' && n.data?.rating)
    .slice(0, 3)
    .map((n, idx) => ({
      id: n.id,
      student: n.data?.studentName || "Student",
      course: n.data?.courseTitle || "Course Update",
      rating: n.data?.rating || 5, 
      comment: n.message,
      time: formatNotificationDate(n.createdAt),
    }));

  const [tempCustomDate, setTempCustomDate] = useState({
    start: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  });
  
  const [customDate, setCustomDate] = useState({
    start: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  });

  const handleApplyCustomDate = () => {
    setCustomDate(tempCustomDate);
  };

  const timeRangeMap: Record<string, AnalyticsTimeRange> = {
    "Weekly": "7days",
    "30 Days": "30days",
    "Year": "year"
  };

  let startDate: string | undefined;
  let endDate: string | undefined;

  if (chartPeriod === "Custom") {
    startDate = customDate.start;
    endDate = customDate.end;
  } else {
    const dates = getTimeRangeDates(timeRangeMap[chartPeriod] || "7days");
    startDate = dates.startDate;
    endDate = dates.endDate;
  }
  
  const { data: analyticsData, isLoading } = useTeacherAnalytics({
    startDate,
    endDate,
    groupBy: chartPeriod === "Year" ? "monthly" : "daily"
  });

  if (isLoading || !analyticsData) {
    return (
      <div className="w-full h-[70vh] flex flex-col items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="text-muted-foreground mt-4 font-medium">Loading your dashboard...</p>
      </div>
    );
  }

  const stats = analyticsData.stats || {
    totalRevenue: analyticsData.totalRevenue || 0,
    totalEnrollments: analyticsData.totalEnrollments || 0,
    totalStudents: analyticsData.totalStudents || 0,
    averageRating: analyticsData.averageRating || 0,
  };

  const filteredCourses = (analyticsData.courseStats || []).filter(course => {
    // Backend doesn't explicitly return course status in `courseStats` for TeacherAnalytics API,
    // We assume they're generally published if they have enrollments/revenue, or we mock it.
    // For now we treat them all as "Published" if revenue > 0 else "Draft" for demo if not provided.
    const mockStatus = course.revenue > 0 ? "Published" : "Draft";
    if (courseFilter === "All") return true;
    if (courseFilter === "Published") return mockStatus === "Published";
    if (courseFilter === "Drafts") return mockStatus === "Draft";
    return true;
  });

  const chartData = (analyticsData.revenueTrend || []).map((d) => ({
    name: d.date,
    total: d.revenue
  }));

  const comparison = analyticsData.comparison || {
    enrollmentGrowthRate: 0,
    revenueGrowthRate: 0,
    previousPeriodEnrollments: 0,
    previousPeriodRevenue: 0
  };

  return (
    <RoleGuard allowedRoles={["TEACHER", "INSTRUCTOR"]}>
      <div className="space-y-10 pb-16 pt-8 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-in fade-in">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">Dashboard Overview</h1>
            <p className="text-muted-foreground mt-1 font-medium">Here is an overview of your performance and courses.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Period Dropdown Selector */}
            <Select value={chartPeriod} onValueChange={(val: any) => setChartPeriod(val)}>
              <SelectTrigger className="w-[140px] bg-muted/60 border-border/50 text-xs h-9">
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Weekly" className="text-xs">Weekly</SelectItem>
                <SelectItem value="30 Days" className="text-xs">Last 30 Days</SelectItem>
                <SelectItem value="Year" className="text-xs">This Year</SelectItem>
                <SelectItem value="Custom" className="text-xs">Custom Range</SelectItem>
              </SelectContent>
            </Select>

            {chartPeriod === "Custom" && (
              <div className="flex items-center gap-2 bg-muted/30 p-1.5 rounded-lg border border-border/50 text-xs">
                <input 
                  type="date"
                  value={tempCustomDate.start}
                  onChange={(e) => setTempCustomDate(prev => ({ ...prev, start: e.target.value }))}
                  className="bg-transparent border-none outline-none text-muted-foreground cursor-pointer"
                />
                <span className="text-muted-foreground">-</span>
                <input 
                  type="date"
                  value={tempCustomDate.end}
                  onChange={(e) => setTempCustomDate(prev => ({ ...prev, end: e.target.value }))}
                  className="bg-transparent border-none outline-none text-muted-foreground cursor-pointer"
                />
                <Button 
                  size="sm" 
                  onClick={handleApplyCustomDate} 
                  className="h-6 px-2 text-[10px] ml-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Apply
                </Button>
              </div>
            )}

            <Button asChild className="bg-primary hover:bg-primary/80 text-primary-foreground shadow-sm transition-all duration-200">
              <Link href="/instructor/courses/create">
                <Plus className="mr-2 h-4 w-4" /> Create New Course
              </Link>
            </Button>
          </div>
        </div>

        {/* Overview Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="pt-6 border-border/50 rounded-2xl shadow-sm relative overflow-hidden group hover:shadow-md hover:border-primary/30 transition-all duration-300 bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-bold text-muted-foreground">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-3xl font-extrabold text-foreground tracking-tight">{formatCurrency(stats.totalRevenue)}</div>
              <div className="flex items-center mt-2.5">
                <Badge variant="outline" className={`${comparison.revenueGrowthRate >= 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'} text-[10px] font-bold tracking-widest uppercase`}>
                  <TrendingUpIcon className={`h-3 w-3 mr-1.5 ${comparison.revenueGrowthRate < 0 && 'rotate-180'}`} />
                  {comparison.revenueGrowthRate > 0 ? '+' : ''}{comparison.revenueGrowthRate}% vs last period
                </Badge>
              </div>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-emerald-600 bg-emerald-500/10 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
              <DollarSign className="h-6 w-6" />
            </div>
          </Card> 

          <Card className="pt-6 border-border/50 rounded-2xl shadow-sm relative overflow-hidden group hover:shadow-md hover:border-primary/30 transition-all duration-300 bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-bold text-muted-foreground">Total Enrollments</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-3xl font-extrabold text-foreground tracking-tight">{formatNumber(stats.totalEnrollments)}</div>
              <div className="flex items-center mt-2.5">
                <Badge variant="outline" className={`${comparison.enrollmentGrowthRate >= 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'} text-[10px] font-bold tracking-widest uppercase`}>
                  <TrendingUpIcon className={`h-3 w-3 mr-1.5 ${comparison.enrollmentGrowthRate < 0 && 'rotate-180'}`} />
                  {comparison.enrollmentGrowthRate > 0 ? '+' : ''}{comparison.enrollmentGrowthRate}% vs last period
                </Badge>
              </div>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-blue-600 bg-blue-500/10 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
              <TrendingUp className="h-6 w-6" />
            </div>
          </Card>

          <Card className="pt-6 border-border/50 rounded-2xl shadow-sm relative overflow-hidden group hover:shadow-md hover:border-primary/30 transition-all duration-300 bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-bold text-muted-foreground">Active Students</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-3xl font-extrabold text-foreground tracking-tight">{formatNumber(stats.totalStudents)}</div>
              <div className="flex items-center mt-2.5">
                  <Badge variant="outline" className="bg-muted text-muted-foreground border-border/50 text-[10px] font-bold tracking-widest uppercase">
                    Total unique students
                  </Badge>
              </div>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-purple-600 bg-purple-500/10 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
              <Users className="h-6 w-6" />
            </div>
          </Card>

          <Card className="pt-6 border-border/50 rounded-2xl shadow-sm relative overflow-hidden group hover:shadow-md hover:border-primary/30 transition-all duration-300 bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-bold text-muted-foreground">Avg. Rating</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-3xl font-extrabold text-foreground tracking-tight flex items-center gap-3">
                {stats.averageRating.toFixed(1)} 
                <span className="flex gap-1 mt-0.5">
                  {Array(5).fill(0).map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(stats.averageRating) ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/20'}`} />
                  ))}
                </span>
              </div>
              <div className="flex items-center mt-2.5">
                  <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-500/20 text-[10px] font-bold tracking-widest uppercase">
                    Across all courses
                  </Badge>
              </div>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-amber-600 bg-amber-500/10 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
              <Star className="h-6 w-6 fill-amber-500/20" />
            </div>
          </Card>
        </div>

        {/* Main Charts & Feedback Grid */}
        <div className="grid gap-6 md:grid-cols-7 lg:grid-cols-8">
          
          {/* Earnings Chart */}
<Card className="pt-6 md:col-span-4 lg:col-span-5 border-border/50 rounded-2xl shadow-sm bg-card text-card-foreground hover:shadow-md transition-shadow">
  <CardHeader className="flex flex-row items-center justify-between pb-2">
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-xl bg-primary/10">
          <TrendingUp className="h-4 w-4 text-primary" />
        </div>
        <CardTitle className="text-lg font-extrabold text-foreground">Earnings Overview</CardTitle>
      </div>
      <p className="text-sm text-muted-foreground/80 ml-8">
        Income from the last {chartPeriod.toLowerCase()}
      </p>
    </div>
    
    <div className="flex items-center gap-2">
      {/* More Options Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem className="text-xs">
            <Download className="h-3.5 w-3.5 mr-2" />
            Download CSV
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </CardHeader>

  <CardContent className="pl-0 pb-0">
    {/* Summary Stats */}
    <div className="flex items-center gap-6 px-6 mb-4">
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground">Total Earnings</span>
          <span className="text-xl font-bold text-foreground">{formatCurrency(stats.totalRevenue)}</span>
        </div>
        <Badge variant="outline" className={`${comparison.revenueGrowthRate >= 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'} text-xs`}>
          <TrendingUp className={`h-3 w-3 mr-1 ${comparison.revenueGrowthRate < 0 && 'rotate-180'}`} />
          {comparison.revenueGrowthRate > 0 ? '+' : ''}{comparison.revenueGrowthRate}%
        </Badge>
      </div>
    </div>

    {/* Chart Area */}
    <div className="h-[280px] w-full mt-2 relative">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 30, left: 0, bottom: 20 }}
        >
          <defs>
            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          
          <XAxis 
            dataKey="name" 
            stroke="currentColor" 
            className="text-muted-foreground text-xs"
            tickLine={false} 
            axisLine={false}
            tick={{ fill: 'currentColor', fontSize: 11 }}
            dy={10}
          />
          
          <YAxis 
            stroke="currentColor" 
            className="text-muted-foreground text-xs"
            tickLine={false} 
            axisLine={false}
            tickFormatter={(value: number) => `ETB ${value.toLocaleString()}`}
            tick={{ fill: 'currentColor', fontSize: 11 }}
            dx={-10}
          />
          
          <Tooltip 
            cursor={{ stroke: '#10b981', strokeWidth: 1, strokeDasharray: '5 5' }}
            contentStyle={{ 
              borderRadius: '10px', 
              border: '1px solid hsl(var(--border))', 
              boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', 
              backgroundColor: 'hsl(var(--card))', 
              color: 'hsl(var(--card-foreground))',
              padding: '8px 12px',
              fontSize: '12px',
              fontWeight: 500
            }}
            labelStyle={{ color: 'hsl(var(--muted-foreground))', fontSize: '11px', marginBottom: '4px' }}
            itemStyle={{ color: '#10b981', fontSize: '13px', fontWeight: 600 }}
          />
          
          <Area 
            type="monotone" 
            dataKey="total" 
            stroke="#10b981" 
            strokeWidth={2.5}
            fillOpacity={1} 
            fill="url(#colorTotal)" 
            activeDot={{ 
              r: 6, 
              fill: "#10b981", 
              stroke: "hsl(var(--background))", 
              strokeWidth: 3,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </CardContent>
</Card>

          {/* Recent Feedback List */}
          <Card className="pt-6 md:col-span-3 lg:col-span-3 border-border/50 rounded-2xl shadow-sm flex flex-col bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-border/30 mx-6 px-0 mb-4">
              <CardTitle className="text-lg font-extrabold text-foreground">Recent Feedback</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-primary hover:text-primary/80 hover:bg-primary/5 h-8 px-3 rounded-full font-bold">
                View All
              </Button>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto px-6 pb-6">
              <div className="space-y-5">
                {recentFeedback.length > 0 ? (
                  recentFeedback.map((feedback) => (
                    <div key={feedback.id} className="flex gap-4 group p-3 -mx-3 rounded-xl hover:bg-muted/30 transition-colors cursor-pointer">
                      <Avatar className="h-10 w-10 border border-border/50 shadow-sm shrink-0 rounded-xl">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${feedback.student}`} alt={feedback.student} />
                        <AvatarFallback className="bg-primary/10 text-primary font-bold rounded-xl">
                          {feedback.student.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1 w-full min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold leading-none text-foreground truncate group-hover:text-primary transition-colors">
                            {feedback.student}
                          </p>
                          <div className="flex gap-0.5 ml-2 shrink-0">
                             {Array(5).fill(0).map((_, i) => (
                               <Star key={i} className={`h-3 w-3 ${i < feedback.rating ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/20'}`} />
                             ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed font-medium">
                          &ldquo;{feedback.comment}&rdquo;
                        </p>
                        <p className="text-[10px] text-muted-foreground/70 mt-1 truncate font-bold uppercase tracking-widest">
                          {feedback.course} • {feedback.time}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center py-12 text-center space-y-2 opacity-60">
                    <MessageCircle className="h-8 w-8 text-muted-foreground/40" />
                    <p className="text-xs text-muted-foreground">No recent feedback yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Course Table Section */}
<Card className="pt-6 border-border/50 rounded-2xl shadow-sm bg-card text-card-foreground hover:shadow-md transition-all duration-300">
  <CardHeader className="flex flex-row items-center justify-between px-6 pb-6 border-b border-border/30 mb-2">
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-xl bg-blue-500/10">
          <BookOpen className="h-4 w-4 text-blue-600" />
        </div>
        <CardTitle className="text-lg font-extrabold text-foreground">Your Recent Courses</CardTitle>
      </div>
    </div>

    <div className="flex items-center gap-3">
      {/* Filter Tabs */}
      <div className="flex bg-muted/40 rounded-lg p-1 border border-border/50">
        {[
          { label: "All", value: "All" },
          { label: "Published", value: "Published" },
          { label: "Drafts", value: "Drafts" },
        ].map((filter) => (
          <button
            key={filter.value}
            onClick={() => setCourseFilter(filter.value as "All" | "Published" | "Drafts")}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all
              ${courseFilter === filter.value 
                ? "bg-primary text-primary-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground hover:bg-background/50"
              }
            `}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1">
        <Link href="/instructor/courses/create">
        <Button size="sm" className="h-9 gap-2 bg-primary hover:bg-primary/90 rounded-full px-5 text-sm font-bold shadow-sm">
          <Plus className="h-4 w-4" />
          New Course
        </Button>
        </Link>
      </div>
    </div>
  </CardHeader>

  <CardContent className="px-0 pb-0">
    <div className="overflow-x-auto">
      <Table>
        <TableHeader className="bg-muted/30 border-y border-border/50">
          <TableRow className="border-border/50 hover:bg-transparent">
            <TableHead className="w-[400px] text-xs font-semibold text-muted-foreground tracking-wider pl-6">
              <div className="flex items-center gap-2">
                <BookOpen className="h-3.5 w-3.5" />
                COURSE
              </div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground tracking-wider">
              <div className="flex items-center gap-2">
                <DollarSign className="h-3.5 w-3.5" />
                REVENUE
              </div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground tracking-wider">
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5" />
                STUDENTS
              </div>
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground tracking-wider">
              <div className="flex items-center gap-2">
                <Activity className="h-3.5 w-3.5" />
                STATUS
              </div>
            </TableHead>
            <TableHead className="text-right text-xs font-semibold text-muted-foreground tracking-wider pr-6">
              ACTIONS
            </TableHead>
          </TableRow>
        </TableHeader>
        
        <TableBody>
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => {
              const mockStatus = course.revenue > 0 ? "Published" : "Draft";
              return (
              <TableRow 
                key={course.courseId} 
                className="border-border/30 hover:bg-muted/30 transition-colors group"
              >
                <TableCell className="font-medium py-4 pl-6">
                  <div className="flex items-center gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Link href={`/instructor/courses/${course.courseId}/analytics`} className="hover:underline">
                          <h4 className="text-sm font-semibold text-foreground truncate">
                            {course.title}
                          </h4>
                        </Link>
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-0.5 flex items-center gap-2">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span>{course.rating.toFixed(1)}</span>
                      </p>
                    </div>
                  </div>
                </TableCell>
                
                <TableCell className="py-4">
                  <span className="text-sm font-semibold text-foreground">{formatCurrency(course.revenue)}</span>
                </TableCell>
                
                <TableCell className="py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">{formatNumber(course.enrollments)}</span>
                    <span className="text-[10px] text-muted-foreground">enrolled</span>
                  </div>
                </TableCell>
                
                <TableCell className="py-4">
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-200/50">
                    {mockStatus}
                  </Badge>
                </TableCell>
                
                <TableCell className="text-right py-4 pr-6">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-emerald-500" asChild>
                      <Link href={`/instructor/courses/${course.courseId}/edit`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-amber-500" asChild>
                      <Link href={`/instructor/courses/${course.courseId}/analytics`}>
                        <BarChart className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )})
          ) : (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                No courses matched your filters.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  </CardContent>
</Card>

      </div>
    </RoleGuard>
  );
}

function TrendingUpIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-trending-up ${props.className}`}>
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}