"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TopTeacher } from "@/features/admin/types/analytics";
import { useEffect, useState } from "react";
import { formatCurrency } from "@/lib/utils";

interface TopTeachersSectionProps {
  teachers: TopTeacher[];
}

export function TopTeachersSection({ teachers }: TopTeachersSectionProps) {
  const [animatedWidths, setAnimatedWidths] = useState<number[]>([]);
  
  const sortedTeachers = [...teachers]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 6);
  
  const maxRevenue = Math.max(...sortedTeachers.map(t => t.revenue));

  // Calculate percentages
  const percentages = sortedTeachers.map(teacher => {
    if (maxRevenue === 0) return 0;
    return (teacher.revenue / maxRevenue) * 100;
  });

  // Animate the bars on mount
  useEffect(() => {
    setAnimatedWidths(new Array(sortedTeachers.length).fill(0));
    
    // Trigger animation after mount
    const timeout = setTimeout(() => {
      setAnimatedWidths(percentages);
    }, 100);

    return () => clearTimeout(timeout);
  }, [teachers]);

  // If no data, show empty state
  if (!sortedTeachers.length || maxRevenue === 0) {
    return (
      <Card className="pt-6 col-span-1 shadow-sm border-border/50 bg-card flex flex-col h-full">
        <CardHeader className="pb-4 border-b border-border/10">
          <CardTitle className="text-sm font-medium">Instructor Performance</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 flex-1 flex items-center justify-center">
          <p className="text-sm text-muted-foreground">No instructor data available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="pt-6 col-span-1 shadow-sm border-border/50 bg-card flex flex-col h-full hover:shadow-md transition-all duration-200">
      <CardHeader className="pb-4 border-b border-border/10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">Instructor Performance</CardTitle>
          <span className="text-[10px] text-muted-foreground bg-muted/30 px-2 py-1 rounded-full">
            Top {sortedTeachers.length}
          </span>
        </div>
      </CardHeader>
      
      <CardContent className="pt-6 flex-1 flex flex-col gap-4">
        {sortedTeachers.map((teacher, index) => {
          const percentage = percentages[index];
          const animatedWidth = animatedWidths[index] || 0;
          
          return (
            <div key={teacher.teacherId} className="flex flex-col gap-1.5 w-full group">
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium truncate pr-4">
                  {teacher.name}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-emerald-500">
                    {formatCurrency(teacher.revenue)}
                  </span>
                  <span className="text-xs font-bold text-muted-foreground min-w-[40px] text-right">
                    {Math.round(percentage)}%
                  </span>
                </div>
              </div>
              
              {/* Progress Bar Container - Fixed the rounded issue */}
              <div className="relative w-full h-2.5 bg-muted/30 rounded-full overflow-hidden">
                {/* Progress Bar - Now visible with proper width */}
                <div 
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${animatedWidth}%` }}
                >
                  {/* Shimmer effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
              </div>
            </div>
          );
        })}

        {/* Scale Indicators */}
        <div className="mt-4 pt-4 border-t border-border/10">
          <div className="flex justify-between text-[9px] text-muted-foreground mb-1">
            <span>0%</span>
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </div>
          
          {/* Mini scale bar for reference */}
          <div className="w-full h-1 bg-gradient-to-r from-emerald-500/20 via-emerald-500/40 to-emerald-500 rounded-full mt-2" />
          
          {/* Revenue summary */}
          <div className="flex justify-between text-[8px] text-muted-foreground mt-3">
            <span>Highest: {formatCurrency(maxRevenue)}</span>
            <span>Total: {formatCurrency(sortedTeachers.reduce((sum, t) => sum + t.revenue, 0))}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}