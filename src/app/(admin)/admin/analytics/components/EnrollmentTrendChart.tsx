"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendData } from "@/features/admin/types/analytics";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  ReferenceLine
} from "recharts";
import { TrendingUp, TrendingDown, Calendar, Users, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface EnrollmentTrendChartProps {
  data: TrendData[];
  comparison?: { enrollmentGrowthRate: number };
  timeRange?: string;
}

export function EnrollmentTrendChart({ data, comparison, timeRange = "monthly" }: EnrollmentTrendChartProps) {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  
  // Take last 7 days and format dates
  const recentData = data.slice(-7).map((item, index) => ({
    ...item,
    formattedDate: new Date(item.date).toLocaleDateString("en-US", { 
      day: "2-digit", 
      month: "short" 
    }),
    dayName: new Date(item.date).toLocaleDateString("en-US", { weekday: 'short' }),
    shortDate: new Date(item.date).toLocaleDateString("en-US", { day: "2-digit" }),
    fill: index === 6 ? "#3b82f6" : "#3b82f6" // Can make last bar highlighted
  }));

  const totalThisWeek = recentData.reduce((acc, curr) => acc + (curr.count || 0), 0);
  const averageDaily = Math.round(totalThisWeek / recentData.length) || 0;
  const peakDay = Math.max(...recentData.map(d => d.count || 0));
  const growthRate = comparison?.enrollmentGrowthRate || 0;

  const timeText = timeRange === 'daily' ? 'yesterday' : 
                   timeRange === 'weekly' ? 'last week' : 
                   timeRange === 'yearly' ? 'last year' : 'last month';
  const rangeText = timeRange === 'daily' ? 'Last day' : 
                    timeRange === 'weekly' ? 'Last 7 days' : 
                    timeRange === 'yearly' ? 'Last year' : 'Last 30 days';
  const currentText = timeRange === 'daily' ? 'today' : 
                      timeRange === 'weekly' ? 'this week' : 
                      timeRange === 'yearly' ? 'this year' : 'this month';

  const isPositiveGrowth = growthRate >= 0;
  const growthColor = isPositiveGrowth ? 'text-emerald-500' : 'text-rose-500';
  const growthBg = isPositiveGrowth ? 'bg-emerald-500/10' : 'bg-rose-500/10';
  const TrendIcon = isPositiveGrowth ? TrendingUp : TrendingDown;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-background border border-border rounded-lg shadow-lg p-3 min-w-[160px]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">{data.formattedDate}</span>
            <Badge variant="outline" className="text-[8px] h-4">
              {data.dayName}
            </Badge>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Enrollments</span>
              <span className="text-sm font-bold text-blue-500">
                {payload[0].value.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-muted-foreground">vs Average</span>
              <span className={payload[0].value > averageDaily ? "text-emerald-500" : "text-rose-500"}>
                {payload[0].value > averageDaily ? '+' : ''}
                {Math.round(((payload[0].value - averageDaily) / averageDaily) * 100)}%
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="col-span-1 lg:col-span-2 shadow-sm border-border/50 bg-card h-full flex flex-col hover:shadow-md transition-all duration-200">
      <CardHeader className="pb-2 pt-4 px-5 border-b border-border/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-blue-500/10">
              <Users className="h-4 w-4 text-blue-500" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-sm font-medium">Enrollment Trends</CardTitle>
                <Badge variant="secondary" className="text-[8px] h-4 px-1">
                  <Calendar className="h-2.5 w-2.5 mr-0.5" />
                  {rangeText}
                </Badge>
              </div>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                Daily new student enrollments
              </p>
            </div>
          </div>
          <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full ${growthBg}`}>
            <TrendIcon className={`h-3 w-3 ${growthColor}`} />
            <span className={`text-xs font-semibold ${growthColor}`}>
              {growthRate > 0 ? '+' : ''}{growthRate}%
            </span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-5">
        {/* Stats Overview */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-muted/20 rounded-lg p-2">
            <span className="text-[9px] text-muted-foreground uppercase tracking-wider block">Total</span>
            <span className="text-lg font-bold">{totalThisWeek}</span>
            <span className="text-[8px] text-muted-foreground block">{currentText}</span>
          </div>
          <div className="bg-muted/20 rounded-lg p-2">
            <span className="text-[9px] text-muted-foreground uppercase tracking-wider block">Daily avg</span>
            <span className="text-lg font-bold">{averageDaily}</span>
            <span className="text-[8px] text-muted-foreground block">students</span>
          </div>
          <div className="bg-muted/20 rounded-lg p-2">
            <span className="text-[9px] text-muted-foreground uppercase tracking-wider block">Peak</span>
            <span className="text-lg font-bold">{peakDay}</span>
            <span className="text-[8px] text-muted-foreground block">in one day</span>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="flex-1 w-full relative min-h-[140px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={recentData} 
              margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
              barSize={28}
              onMouseLeave={() => setHoveredBar(null)}
            >
              <CartesianGrid 
                strokeDasharray="3 3" 
                vertical={false} 
                className="stroke-border" 
                opacity={0.2}
              />
              <XAxis 
                dataKey="shortDate" 
                stroke="currentColor" 
                className="text-muted-foreground"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <Tooltip content={<CustomTooltip />} cursor={false} />
              <ReferenceLine 
                y={averageDaily} 
                className="stroke-muted-foreground" 
                strokeDasharray="3 3" 
                strokeOpacity={0.5}
                label={{ 
                  value: 'Avg', 
                  position: 'right', 
                  fontSize: 8,
                  fill: 'currentColor',
                  className: 'fill-muted-foreground'
                }} 
              />
              <Bar 
                dataKey="count" 
                radius={[6, 6, 0, 0]}
                onMouseEnter={(_, index) => setHoveredBar(index)}
              >
                {recentData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`}
                    fill={hoveredBar === index ? "#60a5fa" : "#3b82f6"}
                    className="transition-all duration-200"
                    style={{
                      filter: hoveredBar === index ? 'brightness(1.1)' : 'none',
                      transform: hoveredBar === index ? 'scaleY(1.02)' : 'scaleY(1)',
                      transformOrigin: 'bottom'
                    }}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Day Labels */}
        <div className="flex justify-between mt-2 px-1">
          {recentData.map((item, index) => (
            <div 
              key={index} 
              className={`
                text-[8px] font-medium transition-colors
                ${hoveredBar === index ? 'text-blue-500' : 'text-muted-foreground'}
              `}
            >
              {item.dayName}
            </div>
          ))}
        </div>

        {/* Performance Insight */}
        <div className="mt-4 pt-3 border-t border-border/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <ArrowUpRight className="h-3.5 w-3.5 text-blue-500" />
            <span className="text-[10px] text-muted-foreground">
              {peakDay} enrollments on peak day
            </span>
          </div>
          <Badge variant="outline" className={`text-[8px] ${
            isPositiveGrowth ? 'text-emerald-500 border-emerald-500/20 bg-emerald-500/5' : 'text-rose-500 border-rose-500/20 bg-rose-500/5'
          }`}>
            vs {timeText} {growthRate > 0 ? '+' : ''}{growthRate}%
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}