"use client";

import React from "react";
import { 
  TrendingUp, 
  ArrowUpRight, 
  MoreHorizontal, 
  ArrowDownRight, 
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
import {
  mockRevenueTrendLine,
  mockCourseBreakdown,
  mockMonthlyComparison,
  mockTopCourses,
} from "./mockAnalysisData";
import { CustomTooltip } from "./CustomTooltip";

export function RevenueTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="pt-6 lg:col-span-2 border-border/50 shadow-sm hover:shadow-md transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-emerald-500/10">
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                </div>
                <CardTitle className="text-lg font-semibold">Revenue Trends</CardTitle>
              </div>
              <CardDescription>Monthly revenue performance over time</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +15.3% growth
              </Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                  <DropdownMenuItem>Download Data</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockRevenueTrendLine} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
                    tickFormatter={(value) => `$${value}k`}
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

            <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-border/30">
              {mockMonthlyComparison.map((item, i) => (
                <div key={i} className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">{item.month}</p>
                  <p className="text-lg font-bold text-foreground">{item.revenue}</p>
                  <span className={`text-xs flex items-center justify-center gap-1 ${item.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {item.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {item.percentage}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="pt-6 border-border/50 shadow-sm hover:shadow-md transition-all">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-purple-500/10">
                <PieChartIcon className="h-4 w-4 text-purple-500" />
              </div>
              <CardTitle className="text-lg font-semibold">Course Breakdown</CardTitle>
            </div>
            <CardDescription>Revenue distribution by course</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockCourseBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    {mockCourseBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3 mt-4">
              {mockCourseBreakdown.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-foreground">{item.value}%</span>
                    <span className="text-xs text-muted-foreground">${item.amount}k</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="pt-6 border-border/50 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold">Top Performing Courses</CardTitle>
            <CardDescription>Best selling courses by revenue</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/30">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Course</th>
                  <th className="px-4 py-3 text-left font-semibold">Revenue</th>
                  <th className="px-4 py-3 text-left font-semibold">Students</th>
                  <th className="px-4 py-3 text-left font-semibold">Rating</th>
                  <th className="px-4 py-3 text-left font-semibold">Growth</th>
                </tr>
              </thead>
              <tbody>
                {mockTopCourses.map((course, i) => (
                  <tr key={i} className="border-b border-border/30 hover:bg-muted/10 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{course.name}</p>
                          <p className="text-xs text-muted-foreground">{course.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 font-bold text-foreground">{course.revenue}</td>
                    <td className="px-4 py-4">{course.students}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                        <span>{course.rating}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Badge className="bg-green-50 text-green-700 border-green-200">
                        <ArrowUpRight className="h-3 w-3 mr-1" />
                        {course.growth}
                      </Badge>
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
