"use client";

import { Activity, useState } from "react";
import RoleGuard from "@/features/auth/components/RoleGuard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical, DollarSign, TrendingUp, ChevronRight, Download, FileText, Calendar, Users, Star, ChevronLeft, BookOpen, Trash2, Archive, Copy, BarChart, Edit, Eye, Clock, PlayCircle, Filter } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Link from "next/link";
import { CourseImage } from "@/components/ui/course-image";
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

// Mock Data
const earningsDataDaily = [
  { name: "Mon", total: 120 },
  { name: "Tue", total: 300 },
  { name: "Wed", total: 250 },
  { name: "Thu", total: 400 },
  { name: "Fri", total: 350 },
  { name: "Sat", total: 500 },
  { name: "Sun", total: 450 },
];

const earningsData30Days = [
  { name: "Week 1", total: 1000 },
  { name: "Week 2", total: 1200 },
  { name: "Week 3", total: 900 },
  { name: "Week 4", total: 1500 },
];

const earningsDataYear = [
  { name: "Q1", total: 1000 },
  { name: "Q2", total: 1500 },
  { name: "Q3", total: 1200 },
  { name: "Q4", total: 2000 },
];

const recentFeedback = [
  {
    id: 1,
    student: "Selamawit T.",
    course: "Introduction to Mathematics",
    rating: 5,
    comment: "The section on calculus was very clear. Thank you!",
    time: "2h ago",
  },
  {
    id: 2,
    student: "Dawit A.",
    course: "Physics Grade 12",
    rating: 4,
    comment: "Good content but needs more practice exercises for the final exam.",
    time: "5h ago",
  },
  {
    id: 3,
    student: "Hana M.",
    course: "Chemistry Basics",
    rating: 5,
    comment: "Can you upload the slides?",
    time: "1d ago",
  },
];

const recentCourses = [
  {
    id: "1",
    title: "Introduction to Mathematics",
    subtitle: "Grade 11 • Updated 2 days ago",
    price: "ETB 450",
    students: "234 Enrolled",
    status: "Published",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
  },
  {
    id: "2",
    title: "Physics Grade 12 - Mechanics",
    subtitle: "Grade 12 • Updated 5 days ago",
    price: "ETB 600",
    students: "120 Enrolled",
    status: "Published",
    image: "https://images.unsplash.com/photo-1603126859563-305f6e80b8fc?w=800&q=80",
  },
  {
    id: "3",
    title: "Chemistry Basics",
    subtitle: "University Prep • Created yesterday",
    price: "Free",
    students: "-",
    status: "Draft",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80",
  },
];

export default function InstructorDashboard() {
  const [chartPeriod, setChartPeriod] = useState<"Daily" | "30 Days" | "Year">("Daily");
  const [courseFilter, setCourseFilter] = useState<"All" | "Published" | "Drafts">("All");

  const filteredCourses = recentCourses.filter(course => {
    if (courseFilter === "All") return true;
    if (courseFilter === "Published") return course.status === "Published";
    if (courseFilter === "Drafts") return course.status === "Draft";
    return true;
  });

  const chartData = chartPeriod === "Daily" ? earningsDataDaily : chartPeriod === "30 Days" ? earningsData30Days : earningsDataYear;

  return (
    <RoleGuard allowedRoles={["TEACHER", "INSTRUCTOR"]}>
      <div className="space-y-6 pb-12 w-full mx-auto px-2">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard Overview</h1>
            <p className="text-muted-foreground mt-1">Here is an overview of your performance and courses.</p>
          </div>
          <Button asChild className="bg-primary  hover:bg-primary/80 text-primary-foreground shadow-sm transition-all duration-200">
            <Link href="/instructor/courses/create">
              <Plus className="mr-2 h-4 w-4" /> Create New Course
            </Link>
          </Button>
        </div>

        {/* Overview Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className=" pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">ETB 45,200</div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center">
                <TrendingUpIcon className="h-3 w-3 mr-1" />
                +15% this month
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-green-500 rounded-lg flex items-center justify-center">
              <DollarSign className="h-5 w-5" />
            </div>
          </Card> 

          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Enrollments</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">1,250</div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center">
                 <TrendingUpIcon className="h-3 w-3 mr-1" />
                 +5% this week
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-blue-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-5 w-5" />
            </div>
          </Card>

          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Students</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">850</div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center">
                  <TrendingUpIcon className="h-3 w-3 mr-1" />
                  +12% vs last month
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-purple-500 rounded-lg flex items-center justify-center">
              <Users className="h-5 w-5" />
            </div>
          </Card>

          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Rating</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">4.8 <span className="text-yellow-400 text-sm align-middle leading-none">★★★★★</span></div>
              <p className="text-xs text-muted-foreground mt-1">24 new reviews</p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-yellow-500 rounded-lg flex items-center justify-center">
              <Star className="h-5 w-5" />
            </div>
          </Card>
        </div>

        {/* Main Charts & Feedback Grid */}
        <div className="grid gap-6 md:grid-cols-7 lg:grid-cols-8">
          
          {/* Earnings Chart */}
<Card className="pt-6 md:col-span-4 lg:col-span-5 border-border/50 shadow-sm bg-card text-card-foreground hover:shadow-md transition-shadow">
  <CardHeader className="flex flex-row items-center justify-between pb-2">
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-md bg-primary/10">
          <TrendingUp className="h-4 w-4 text-primary" />
        </div>
        <CardTitle className="text-lg font-semibold text-foreground">Earnings Overview</CardTitle>
      </div>
      <p className="text-sm text-muted-foreground/80 ml-8">
        Income from the last {chartPeriod.toLowerCase()}
      </p>
    </div>
    
    <div className="flex items-center gap-2">
      {/* Period Selector */}
      <div className="flex bg-muted/60 rounded-lg p-1 border border-border/50">
        <button 
          onClick={() => setChartPeriod("Daily")}
          className={`
            px-3 py-1.5 text-xs font-medium rounded-md transition-all
            ${chartPeriod === "Daily" 
              ? "bg-primary text-primary-foreground shadow-sm" 
              : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            }
          `}
        >
          Daily
        </button>
        <button 
          onClick={() => setChartPeriod("30 Days")}
          className={`
            px-3 py-1.5 text-xs font-medium rounded-md transition-all
            ${chartPeriod === "30 Days" 
              ? "bg-primary text-primary-foreground shadow-sm" 
              : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            }
          `}
        >
          30 Days
        </button>
        <button 
          onClick={() => setChartPeriod("Year")}
          className={`
            px-3 py-1.5 text-xs font-medium rounded-md transition-all
            ${chartPeriod === "Year" 
              ? "bg-primary text-primary-foreground shadow-sm" 
              : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            }
          `}
        >
          Year
        </button>
      </div>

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
          <DropdownMenuItem className="text-xs">
            <FileText className="h-3.5 w-3.5 mr-2" />
            View Report
          </DropdownMenuItem>
          <DropdownMenuItem className="text-xs">
            <Calendar className="h-3.5 w-3.5 mr-2" />
            Custom Range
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
          <span className="text-xl font-bold text-foreground">$45,200</span>
        </div>
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
          <TrendingUp className="h-3 w-3 mr-1" />
          +15.3%
        </Badge>
      </div>
      <div className="w-px h-8 bg-border/50" />
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground">Average</span>
          <span className="text-lg font-semibold text-foreground">$1,506/day</span>
        </div>
      </div>
    </div>

    {/* Chart Area */}
    <div className="h-[280px] w-full mt-2 relative">
      {/* Grid Lines */}
      <div className="absolute inset-0 pointer-events-none">
        {[0, 1, 2, 3].map((i) => (
          <div 
            key={i} 
            className="absolute w-full border-t border-dashed border-border/20"
            style={{ bottom: `${i * 25}%` }}
          />
        ))}
      </div>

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
            tickFormatter={(value: number) => `$${value.toLocaleString()}`}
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
              className: "drop-shadow-md"
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>

    {/* Footer Stats */}
    <div className="border-t border-border/50 mt-4 px-6 py-3 bg-muted/10 rounded-b-lg">
      <div className="text-right text-xs">
        <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-primary">
          View Details
          <ChevronRight className="h-3 w-3" />
        </Button>
      </div>
    </div>
  </CardContent>
</Card>

          {/* Recent Feedback List */}
          <Card className="pt-6 md:col-span-3 lg:col-span-3 border-border shadow-sm flex flex-col bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold text-foreground">Recent Feedback</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 h-8 px-2 font-medium">
                View All
              </Button>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto px-6 pb-6">
              <div className="space-y-6 mt-2">
                {recentFeedback.map((feedback) => (
                  <div key={feedback.id} className="flex gap-4">
                    <Avatar className="h-10 w-10 border-2 border-background shadow-sm shrink-0">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${feedback.student}`} alt={feedback.student} />
                      <AvatarFallback className="bg-emerald-100 text-emerald-700 font-medium">
                        {feedback.student.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1 w-full min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium leading-none text-foreground truncate">
                          {feedback.student}
                        </p>
                        <div className="flex text-yellow-400 text-[10px] ml-2 shrink-0">
                           {Array(5).fill(0).map((_, i) => (
                             <Star key={i} className={`h-3 w-3 ${i < feedback.rating ? 'fill-current' : 'text-muted'}`} />
                           ))}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {feedback.comment}
                      </p>
                      <p className="text-[10px] text-muted-foreground/70 mt-1 truncate">
                        {feedback.course} • {feedback.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Course Table Section */}
<Card className="pt-6 border-border/50 shadow-sm bg-card text-card-foreground hover:shadow-md transition-all duration-300">
  <CardHeader className="flex flex-row items-center justify-between px-6 pb-4">
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-md bg-blue-500/10">
          <BookOpen className="h-4 w-4 text-blue-500" />
        </div>
        <CardTitle className="text-lg font-semibold text-foreground">Your Recent Courses</CardTitle>
      </div>
      <p className="text-xs text-muted-foreground/80 ml-8">
        Manage and track your course performance
      </p>
    </div>

    <div className="flex items-center gap-3">
      {/* Filter Tabs */}
      <div className="flex bg-muted/40 rounded-lg p-1 border border-border/50">
        {[
          { label: "All", value: "All", count: recentCourses.length },
          { label: "Published", value: "Published", count: recentCourses.filter(c => c.status === "Published").length },
          { label: "Drafts", value: "Drafts", count: recentCourses.filter(c => c.status === "Draft").length },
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
            <span className={`
              text-[10px] px-1.5 py-0.5 rounded-full
              ${courseFilter === filter.value 
                ? "bg-white/20 text-white" 
                : "bg-muted text-muted-foreground"
              }
            `}>
              {filter.count}
            </span>
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <Filter className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <Download className="h-4 w-4" />
        </Button>
        <Link href="/instructor/courses/create">
        <Button size="sm" className="h-8 gap-1 bg-primary hover:bg-primary/90 text-xs font-medium">
        
          <Plus className="h-3.5 w-3.5" />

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
                PRICE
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
            filteredCourses.map((course) => (
              <TableRow 
                key={course.id} 
                className="border-border/30 hover:bg-muted/30 transition-colors group"
              >
                <TableCell className="font-medium py-4 pl-6">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-border/50 shadow-sm bg-gradient-to-br from-muted to-muted/50 group-hover:shadow-md transition-all">
                      <CourseImage 
                        src={course.image} 
                        alt={course.title} 
                        fill 
                        className="object-cover group-hover:scale-105 transition-transform duration-300" 
                      />
                      {/* Play Icon Overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <PlayCircle className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold text-foreground truncate">
                          {course.title}
                        </h4>
                        <Badge variant="outline" className="text-[9px] px-1.5 py-0 h-4 bg-muted/50 border-border/50">
                          {course.level}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-0.5 flex items-center gap-2">
                        <span>{course.subtitle}</span>
                        <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                        <Clock className="h-3 w-3" />
                        <span>Updated {course.lastUpdated}</span>
                      </p>
                    </div>
                  </div>
                </TableCell>
                
                <TableCell className="py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">{course.price}</span>
                    {course.originalPrice && (
                      <span className="text-[10px] text-muted-foreground line-through">
                        {course.originalPrice}
                      </span>
                    )}
                  </div>
                </TableCell>
                
                <TableCell className="py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">{course.students}</span>
                    <span className="text-[10px] text-muted-foreground">enrolled</span>
                  </div>
                </TableCell>
                
                <TableCell className="py-4">
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant="secondary" 
                      className={`
                        font-medium text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5
                        ${course.status === 'Published' 
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50' 
                          : 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border border-amber-200/50 dark:border-amber-800/50'
                        }
                      `}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${course.status === 'Published' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                      {course.status}
                    </Badge>
                    
                    {course.status === 'Published' && (
                      <Badge variant="outline" className="text-[9px] px-1.5 py-0 h-5 bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400">
                        Live
                      </Badge>
                    )}
                  </div>
                </TableCell>
                
                <TableCell className="text-right py-4 pr-6">
                  <div className="flex items-center justify-end gap-1">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-muted-foreground hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/50"
                      title="Preview Course"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-muted-foreground hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                      title="Edit Course"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-muted-foreground hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/50"
                      title="Analytics"
                    >
                      <BarChart className="h-4 w-4" />
                    </Button>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem className="text-xs gap-2">
                          <Copy className="h-3.5 w-3.5" />
                          Duplicate Course
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs gap-2">
                          <Archive className="h-3.5 w-3.5" />
                          Archive
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-xs gap-2 text-red-600">
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete Course
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-12">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-muted-foreground/50" />
                  </div>
                  <h4 className="text-sm font-medium text-foreground">No courses found</h4>
                  <p className="text-xs text-muted-foreground max-w-xs">
                    {courseFilter !== "All" 
                      ? `You don't have any ${courseFilter.toLowerCase()} courses yet.` 
                      : "Get started by creating your first course."}
                  </p>
                  <Button size="sm" className="mt-2 gap-2">
                    <Plus className="h-4 w-4" />
                    Create New Course
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>

    {/* Footer with Pagination/View All */}
    {filteredCourses.length > 0 && (
      <div className="flex items-center justify-between px-6 py-4 border-t border-border/50 bg-muted/10 rounded-b-lg">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Showing</span>
          <span className="font-medium text-foreground">1-{Math.min(filteredCourses.length, 5)}</span>
          <span>of</span>
          <span className="font-medium text-foreground">{filteredCourses.length}</span>
          <span>courses</span>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-primary text-primary-foreground">
            1
          </Button>
          <Button variant="outline" size="sm" className="h-8 w-8 p-0">
            2
          </Button>
          <Button variant="outline" size="sm" className="h-8 w-8 p-0">
            3
          </Button>
          <Button variant="outline" size="sm" className="h-8 w-8 p-0">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <Button 
          variant="ghost" 
          className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 h-8 px-4 gap-1"
        >
          View All Courses
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    )}
  </CardContent>
</Card>

      </div>
    </RoleGuard>
  );
}

function TrendingUpIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-trending-up"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}