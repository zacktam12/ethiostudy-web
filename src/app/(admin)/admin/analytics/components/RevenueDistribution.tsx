"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPlatformStats } from "@/features/admin/types/analytics";
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer
} from "recharts";
import { useState } from "react";
import { ChevronDown, Percent, CircleDollarSign } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface RevenueDistributionProps {
  stats: AdminPlatformStats;
}

export function RevenueDistribution({ stats }: RevenueDistributionProps) {
  const [activeIndex, setActiveIndex] = useState<number | undefined>(undefined);
  
  const data = [
    { 
      name: "Teacher Earnings", 
      value: stats.totalTeacherEarnings, 
      color: "#10b981",
      gradient: "from-emerald-400 to-emerald-600",
      icon: "👨‍🏫"
    },
    { 
      name: "Platform Fees", 
      value: stats.totalPlatformFees, 
      color: "#9ca3af", // using a fixed hex or 'currentColor' wrapper
      gradient: "from-gray-400 to-gray-600",
      icon: "🏢"
    }
  ];

  const total = stats.totalRevenue;
  const earningsPercentage = ((stats.totalTeacherEarnings / total) * 100).toFixed(1);
  const feesPercentage = ((stats.totalPlatformFees / total) * 100).toFixed(1);

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(undefined);
  };


  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border rounded-lg shadow-lg p-3 min-w-[160px]">
          <p className="text-xs font-medium text-muted-foreground mb-1">
            {payload[0].name}
          </p>
          <p className="text-sm font-bold text-foreground">
            {formatCurrency(payload[0].value)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {((payload[0].value / total) * 100).toFixed(1)}% of total
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="col-span-1 shadow-sm border-border/50 bg-card h-full flex flex-col hover:shadow-md transition-all duration-200">
      <CardHeader className="pb-2 pt-4 px-5 flex-row items-center justify-between border-b border-border/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-emerald-500/10">
            <CircleDollarSign className="h-4 w-4 text-emerald-500" />
          </div>
          <div>
            <CardTitle className="text-sm font-medium">Revenue Distribution</CardTitle>
            <p className="text-[10px] text-muted-foreground mt-0.5">Teacher vs Platform split</p>
          </div>
        </div>
       
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-5">
        {/* Total Revenue Overview */}
        <div className="mb-4 pb-3 border-b border-border/5">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] text-muted-foreground">Total Revenue</span>
            <span className="text-sm font-bold">{formatCurrency(total)}</span>
          </div>
          <div className="flex items-center gap-2 mt-1.5">
            <div className="flex-1 h-1.5 bg-muted/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 rounded-full" 
                style={{ width: `${earningsPercentage}%` }}
              />
            </div>
            <span className="text-[10px] font-medium text-emerald-500">{earningsPercentage}%</span>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="relative h-[160px] w-full my-4 flex justify-center items-center">
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={65}
                paddingAngle={2}
                stroke="none"
                dataKey="value"
                onMouseEnter={onPieEnter}
                onMouseLeave={onPieLeave}
                animationDuration={800}
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.color}
                    className="transition-all duration-300 hover:opacity-90"
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          
          {/* Center Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <Percent className="h-5 w-5 text-muted-foreground mx-auto mb-0.5 opacity-50" />
              <div className="text-xs font-bold">{earningsPercentage}%</div>
            </div>
          </div>
        </div>

        {/* Legend with Percentages */}
        <div className="mt-4 pt-3 border-t border-border/10">
          <div className="grid grid-cols-2 gap-3">
            {data.map((item, index) => {
              const percentage = index === 0 ? earningsPercentage : feesPercentage;
              const value = index === 0 ? stats.totalTeacherEarnings : stats.totalPlatformFees;
              
              return (
                <div 
                  key={item.name}
                  className={`
                    p-2 rounded-lg transition-all duration-200
                    ${activeIndex === index ? 'bg-muted/20 scale-105' : 'hover:bg-muted/10'}
                  `}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(undefined)}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <div 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[10px] font-medium text-muted-foreground">
                      {item.name.split(' ')[0]}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-bold">{percentage}%</span>
                    <span className="text-[9px] text-muted-foreground">
                      {formatCurrency(value)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}