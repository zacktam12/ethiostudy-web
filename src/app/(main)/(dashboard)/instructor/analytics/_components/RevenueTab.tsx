"use client";

import React from "react";
import { 
  TrendingUp, 
  ArrowUpRight, 
  MoreHorizontal, 
  PieChart as PieChartIcon, 
  BookOpen, 
  Star 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AreaChart, Area, Tooltip, ResponsiveContainer, XAxis, YAxis, PieChart, Pie, Cell } from "recharts";
import { CustomTooltip } from "./CustomTooltip";
import { formatCurrency } from "@/utils/format.utils";
import { TeacherAnalyticsData } from "@/features/teacher/types";

export function RevenueTab({ analyticsData }: { analyticsData: TeacherAnalyticsData }) {
  const revenueTrend = analyticsData.revenueTrend || [];
  const chartData = revenueTrend.map(d => ({ name: d.date, value: d.revenue }));
  
  // Prepare pie chart for course breakdown
  const pieColors = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'];
  const statsTotalRevenue = analyticsData.stats?.totalRevenue ?? analyticsData.totalRevenue ?? 0;
  const totalRevenue = statsTotalRevenue || 1; // avoid division by 0
  
  const courseStats = analyticsData.courseStats || [];
  const courseBreakdown = courseStats
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5) // top 5
    .map((c, i) => ({
      name: c.title,
      value: Number(((c.revenue / totalRevenue) * 100).toFixed(1)),
      amount: c.revenue,
      color: pieColors[i % pieColors.length]
    }));

  const comparison = analyticsData.comparison || { revenueGrowthRate: 0 };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="pt-2 sm:pt-6 lg:col-span-2 border-border/50 shadow-sm hover:shadow-md transition-all">
          <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-2 flex flex-row items-center justify-between gap-2">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 rounded-md bg-emerald-500/10 shrink-0">
                  <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-500" />
                </div>
                <CardTitle className="text-sm sm:text-base font-semibold truncate">Revenue Trends</CardTitle>
              </div>
              <CardDescription className="text-xs sm:text-sm">Revenue performance over time</CardDescription>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px] sm:text-xs">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                {comparison.revenueGrowthRate > 0 ? "+" : ""}{comparison.revenueGrowthRate}% <span className="hidden sm:inline ml-1">growth</span>
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-2 sm:p-6 sm:pt-0">
            <div className="h-[200px] sm:h-[300px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevTrend" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#888888' }} 
                    dy={10} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#888888' }}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(128,128,128,0.2)' }} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    fill="url(#colorRevTrend)" 
                    activeDot={{ r: 6, fill: "#10b981", stroke: "white", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="pt-2 sm:pt-6 border-border/50 shadow-sm hover:shadow-md transition-all">
          <CardHeader className="p-4 sm:p-6 pb-2">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 rounded-md bg-purple-500/10 shrink-0">
                <PieChartIcon className="h-4 w-4 sm:h-5 sm:w-5 text-purple-500" />
              </div>
              <CardTitle className="text-sm sm:text-base font-semibold truncate">Course Breakdown</CardTitle>
            </div>
            <CardDescription className="text-xs sm:text-sm">Top revenue distribution by course</CardDescription>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 sm:pt-0">
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={courseBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    {courseBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3 mt-4">
              {courseBreakdown.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground truncate w-24" title={item.name}>{item.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-foreground">{item.value}%</span>
                    <span className="text-xs text-muted-foreground">{formatCurrency(item.amount)}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="pt-2 sm:pt-6 border-border/50 shadow-sm">
        <CardHeader className="p-4 sm:p-6 flex flex-row items-center justify-between gap-4">
          <div className="min-w-0">
            <CardTitle className="text-sm sm:text-lg font-semibold truncate">Top Performing Courses</CardTitle>
            <CardDescription className="text-xs sm:text-sm hidden sm:block">Best selling courses by revenue</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2 shrink-0">
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="p-0 sm:p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/30">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Course</th>
                  <th className="px-4 py-3 text-left font-semibold">Revenue</th>
                  <th className="px-4 py-3 text-left font-semibold">Students</th>
                  <th className="px-4 py-3 text-left font-semibold">Rating</th>
                </tr>
              </thead>
              <tbody>
                {courseStats.sort((a,b) => b.revenue - a.revenue).map((course, i) => (
                  <tr key={course.courseId} className="border-b border-border/30 hover:bg-muted/10 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{course.title}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 font-bold text-foreground">{formatCurrency(course.revenue)}</td>
                    <td className="px-4 py-4">{course.enrollments}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                        <span>{course.rating.toFixed(1)}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
