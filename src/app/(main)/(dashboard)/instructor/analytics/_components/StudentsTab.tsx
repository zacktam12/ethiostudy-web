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
      <Card className="pt-6 border-border/50 shadow-sm w-full">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-blue-500/10">
              <Users className="h-4 w-4 text-blue-500" />
            </div>
            <CardTitle className="text-lg font-semibold">Student Growth</CardTitle>
          </div>
          <CardDescription>New enrollments over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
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
