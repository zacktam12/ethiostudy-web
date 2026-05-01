"use client";

import React from "react";
import { Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart, Line, Tooltip, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { TeacherAnalyticsData } from "@/features/teacher/types";

export function StudentsTab({ analyticsData }: { analyticsData: TeacherAnalyticsData }) {
  const chartData = (analyticsData.enrollmentTrend || []).map(d => ({ month: d.date, students: d.count }));

  return (
    <div className="space-y-6">
      <Card className="pt-2 sm:pt-6 border-border/50 shadow-sm w-full">
        <CardHeader className="p-4 sm:p-6 pb-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 rounded-md bg-blue-500/10 shrink-0">
              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500" />
            </div>
            <CardTitle className="text-sm sm:text-base font-semibold truncate">Student Growth</CardTitle>
          </div>
          <CardDescription className="text-xs sm:text-sm">New enrollments over time</CardDescription>
        </CardHeader>
        <CardContent className="p-2 sm:p-6 sm:pt-0">
          <div className="h-[200px] sm:h-[250px] w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#888888' }} dy={8} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#888888' }} dx={-8} />
                <Tooltip />
                <Line type="monotone" dataKey="students" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
