"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LineChart, 
  Line, 
  XAxis, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { adminAnalyticsMock } from "@/app/(admin)/admin/analytics/mocks/adminAnalyticsMock";
import { ChevronDown } from "lucide-react";

export function DashboardRevenueChart() {
  // Use mock data to ensure the chart is always visible for the design mockup
  const data = adminAnalyticsMock.data.revenueTrend;
  
  // Format dates strictly for the XAxis like "May 01"
  const formattedData = data.map(item => ({
    ...item,
    formattedDate: new Date(item.date).toLocaleDateString("en-US", { month: "short", day: "2-digit" })
  }));

  // We only show a few labels on the X-axis per the mockup (Start, mid, end)
  const ticks = [
    formattedData[0]?.formattedDate,
    formattedData[Math.floor(formattedData.length / 3)]?.formattedDate,
    formattedData[Math.floor(formattedData.length * 2 / 3)]?.formattedDate,
    formattedData[formattedData.length - 1]?.formattedDate
  ].filter(Boolean);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border rounded-lg shadow-sm p-2 text-xs">
          <p className="font-medium text-muted-foreground mb-1">{label}</p>
          <p className="font-bold text-orange-500">
            ETB {payload[0].value.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="border-border/50 shadow-sm rounded-2xl bg-card">
      <CardHeader className="flex flex-row items-center justify-between pb-0 pt-6 px-8">
        <div>
          <CardTitle className="text-lg font-bold">Revenue Trends</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">Last 30 days performance</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground bg-muted border border-border/50 px-3 py-1.5 rounded-md cursor-pointer hover:bg-muted/80 transition-colors">
          Last 30 Days
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent className="px-6 pb-6 pt-8">
        <div className="h-[220px] w-full">
          {formattedData.length > 0 ? (
            <div style={{ width: '100%', height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                  <XAxis 
                    dataKey="formattedDate" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickMargin={12}
                    ticks={ticks}
                    interval="preserveStartEnd"
                  />
                  <Tooltip 
                    content={<CustomTooltip />} 
                    cursor={{ stroke: 'hsl(var(--muted))', strokeWidth: 1, strokeDasharray: '4 4' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#f97316" // Orange
                    strokeWidth={3}
                    dot={false}
                    activeDot={{ r: 5, strokeWidth: 0, fill: "#f97316", className: "animate-pulse" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
             <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">
               No revenue data available
             </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
