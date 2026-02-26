import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Trend } from "./types";

export function StatWidget({ label, value, icon, trend, trendValue, bg, description }: { label: string, value: string, icon: React.ReactNode, trend?: Trend, trendValue?: string, bg: string, description?: string }) {
  return (
    <div className="p-4 rounded-xl border border-border/50 bg-background flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <div className={cn("p-1.5 rounded-lg", bg)}>{icon}</div>
      </div>
      <div className="mt-3 flex items-end justify-between">
        <span className="text-xl font-bold text-foreground">{value}</span>
        {trend && (
           <span className={cn(
             "flex items-center text-[10px] font-medium leading-none mb-1",
             trend === "up" ? "text-emerald-500" : trend === "down" ? "text-red-500" : "text-slate-400"
           )}>
             {trend === "up" && <TrendingUp className="h-3 w-3 mr-0.5" />}
             {trend === "down" && <TrendingDown className="h-3 w-3 mr-0.5" />}
             {trend === "stable" && <Minus className="h-3 w-3 mr-0.5" />}
             {trendValue || "Stable"}
           </span>
        )}
      </div>
      {description && (
        <span className="text-[10px] text-muted-foreground mt-1.5">{description}</span>
      )}
    </div>
  );
}
