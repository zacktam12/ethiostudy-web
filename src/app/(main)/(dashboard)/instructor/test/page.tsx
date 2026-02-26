"use client";

import React from "react";
import {
  ArrowUp,
  ArrowDown,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Download,
  TrendingUp,
  Users,
  Star,
  DollarSign,
  Calendar,
  ChevronRight,
  MessageCircle,
  Clock,
  Filter,
  Plus
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

// Stats Card Component
const StatsCard = ({
  title,
  value,
  change,
  trend,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ElementType;
  color: string;
}) => (
  <Card className="border-gray-200 hover:border-gray-300 transition-all hover:shadow-md">
    <CardContent className="p-6">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
            <span
              className={cn(
                "text-xs font-medium flex items-center",
                trend === "up" ? "text-green-600" : "text-red-600"
              )}
            >
              {trend === "up" ? (
                <ArrowUp className="h-3 w-3 mr-0.5" />
              ) : (
                <ArrowDown className="h-3 w-3 mr-0.5" />
              )}
              {change}
            </span>
          </div>
        </div>
        <div className={cn("p-3 rounded-xl", color)}>
          <Icon className="h-5 w-5 text-white" />
        </div>
      </div>
    </CardContent>
  </Card>
);

// Chart Component
const EarningsChart = () => (
  <Card className="border-gray-200 col-span-2">
    <CardHeader className="flex flex-row items-center justify-between pb-4">
      <div>
        <CardTitle className="text-lg font-semibold text-gray-900">
          Earnings Overview
        </CardTitle>
        <CardDescription>Income from the last 50 days</CardDescription>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Download Report</DropdownMenuItem>
          <DropdownMenuItem>View Details</DropdownMenuItem>
          <DropdownMenuItem>Export as PDF</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </CardHeader>
    <CardContent>
      <div className="h-64 w-full">
        {/* Chart Bars */}
        <div className="flex items-end justify-between h-48 gap-2 mt-4">
          {[
            { label: "Week 1", value: 8000, color: "bg-blue-500" },
            { label: "Week 2", value: 15000, color: "bg-blue-500" },
            { label: "Week 3", value: 22000, color: "bg-blue-500" },
            { label: "Week 4", value: 28000, color: "bg-blue-500" },
          ].map((week, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="relative w-full flex justify-center">
                <div
                  className={cn("w-12 rounded-t-lg transition-all hover:opacity-80", week.color)}
                  style={{ height: `${(week.value / 30000) * 180}px` }}
                />
              </div>
              <span className="text-xs text-gray-500 font-medium">
                {week.label}
              </span>
            </div>
          ))}
        </div>
        
        {/* Y-axis labels */}
        <div className="flex justify-between mt-6 pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-400">$0</span>
          <span className="text-xs text-gray-400">$10k</span>
          <span className="text-xs text-gray-400">$20k</span>
          <span className="text-xs text-gray-400">$30k</span>
        </div>
      </div>
    </CardContent>
  </Card>
);

// Feedback Component
const FeedbackCard = ({
  name,
  avatar,
  comment,
  course,
  time,
  rating = 5,
}: {
  name: string;
  avatar?: string;
  comment: string;
  course: string;
  time: string;
  rating?: number;
}) => (
  <div className="p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-all hover:shadow-sm bg-white">
    <div className="flex gap-3">
      <Avatar className="h-10 w-10">
        <AvatarImage src={avatar} />
        <AvatarFallback className="bg-primary/10 text-primary">
          {name.charAt(0)}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-semibold text-sm text-gray-900">{name}</span>
            <div className="flex items-center gap-1 mt-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3 w-3",
                    i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                  )}
                />
              ))}
            </div>
          </div>
          <span className="text-xs text-gray-400 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {time}
          </span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">{comment}</p>
        <div className="flex items-center gap-2 pt-1">
          <Badge variant="outline" className="text-xs bg-gray-50">
            {course}
          </Badge>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-primary">
            Reply
          </Button>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-gray-400">
            <MessageCircle className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  </div>
);

// Course Row Component
const CourseRow = ({
  course,
  price,
  students,
  status,
  lastUpdated,
  level,
}: {
  course: string;
  description: string;
  price: string;
  students: string;
  status: "Published" | "Draft";
  lastUpdated: string;
  level: string;
}) => (
  <TableRow className="hover:bg-gray-50/50 transition-colors">
    <TableCell>
      <div className="space-y-1">
        <div className="font-medium text-gray-900">{course}</div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[10px] bg-gray-50">
            {level}
          </Badge>
          <span className="text-[10px] text-gray-400 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {lastUpdated}
          </span>
        </div>
      </div>
    </TableCell>
    <TableCell className="font-medium text-gray-900">{price}</TableCell>
    <TableCell className="text-gray-600">{students}</TableCell>
    <TableCell>
      <Badge
        className={cn(
          "capitalize",
          status === "Published"
            ? "bg-green-100 text-green-700 hover:bg-green-200 border-0"
            : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border-0"
        )}
      >
        {status}
      </Badge>
    </TableCell>
    <TableCell>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-primary">
          <Eye className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-blue-500">
          <Edit className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-red-500">
          <Trash2 className="h-4 w-4" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuItem>Archive</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </TableCell>
  </TableRow>
);

export default function TeacherDashboard() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
            <p className="text-gray-500 mt-1">Here is an overview of your performance and courses.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Calendar className="h-4 w-4" />
              Last 30 Days
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              New Course
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Revenue"
            value="ETB 45,200"
            change="+15% this month"
            trend="up"
            icon={DollarSign}
            color="bg-green-500"
          />
          <StatsCard
            title="Total Enrollments"
            value="1,250"
            change="+5% this week"
            trend="up"
            icon={TrendingUp}
            color="bg-blue-500"
          />
          <StatsCard
            title="Active Students"
            value="850"
            change="+12% vs last month"
            trend="up"
            icon={Users}
            color="bg-purple-500"
          />
          <StatsCard
            title="Avg. Rating"
            value="4.8"
            change="24 new reviews"
            trend="up"
            icon={Star}
            color="bg-yellow-500"
          />
        </div>

        {/* Chart and Feedback Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <EarningsChart />

          {/* Recent Feedback */}
          <Card className="border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <div>
                <CardTitle className="text-lg font-semibold text-gray-900">
                  Recent Feedback
                </CardTitle>
                <CardDescription>Latest reviews from students</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-xs gap-1">
                View All
                <ChevronRight className="h-3 w-3" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <FeedbackCard
                name="Selamawit T."
                comment="The section on calculus was very clear. Thank you!"
                course="Introduction to Mathematics"
                time="2h ago"
                rating={5}
              />
              <FeedbackCard
                name="Dawit A."
                comment="Good content but needs more practice exercises for the final exam..."
                course="Physics Grade 12"
                time="5h ago"
                rating={4}
              />
              <FeedbackCard
                name="Hana M."
                comment="Can you upload the slides?"
                course="Chemistry Basics"
                time="1d ago"
                rating={5}
              />
            </CardContent>
          </Card>
        </div>

        {/* Recent Courses */}
        <Card className="border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900">
                Your Recent Courses
              </CardTitle>
              <CardDescription>Manage and track your course performance</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50/50 hover:bg-gray-50/50">
                  <TableHead className="font-semibold text-gray-600">COURSE</TableHead>
                  <TableHead className="font-semibold text-gray-600">PRICE</TableHead>
                  <TableHead className="font-semibold text-gray-600">STUDENTS</TableHead>
                  <TableHead className="font-semibold text-gray-600">STATUS</TableHead>
                  <TableHead className="font-semibold text-gray-600">ACTIONS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <CourseRow
                  course="Introduction to Mathematics"
                  description="Grade 11"
                  price="ETB 450"
                  students="234 Enrolled"
                  status="Published"
                  lastUpdated="Updated 2 days ago"
                  level="Grade 11"
                />
                <CourseRow
                  course="Physics Grade 12 - Mechanics"
                  description="Grade 12"
                  price="ETB 600"
                  students="120 Enrolled"
                  status="Published"
                  lastUpdated="Updated 5 days ago"
                  level="Grade 12"
                />
                <CourseRow
                  course="Chemistry Basics"
                  description="University Prep"
                  price="Free"
                  students="-"
                  status="Draft"
                  lastUpdated="Created yesterday"
                  level="University Prep"
                />
              </TableBody>
            </Table>

            {/* View All Link */}
            <div className="mt-6 text-center">
              <Button variant="ghost" className="text-primary hover:text-primary/80 gap-2">
                View All Courses
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}