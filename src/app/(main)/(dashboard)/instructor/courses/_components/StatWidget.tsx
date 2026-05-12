import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Trend } from "./types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function StatWidget({ label, value, icon, trend, trendValue, bg, description }: { label: string, value: string, icon: React.ReactNode, trend?: Trend, trendValue?: string, bg: string, description?: string }) {
  return (
    <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground ">
      <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
        <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent className="z-10 relative">
        <div className="text-lg sm:text-2xl font-bold text-foreground">{value}</div>
        <div className="flex items-center mt-1 gap-1.5 flex-wrap">
          {trend && (
             <span className={cn(
               "text-xs font-medium flex items-center",
               trend === "up" ? "text-emerald-600 dark:text-emerald-400" : trend === "down" ? "text-red-600 dark:text-red-400" : "text-muted-foreground"
             )}>
               {trend === "up" && <TrendingUp className="h-3 w-3 mr-1" />}
               {trend === "down" && <TrendingDown className="h-3 w-3 mr-1" />}
               {trend === "stable" && <Minus className="h-3 w-3 mr-1" />}
               {trendValue || "Stable"}
             </span>
          )}
          {description && (
            <span className="text-xs text-muted-foreground font-medium">{description}</span>
          )}
        </div>
      </CardContent>
      <div className={cn("absolute right-6 top-6 p-3 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform", bg)}>
        {icon}
      </div>
    </Card>
  );
}
