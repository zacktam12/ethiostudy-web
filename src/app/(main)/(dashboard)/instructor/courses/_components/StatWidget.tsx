import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Trend } from "./types";

export function StatWidget({ label, value, icon, trend, trendValue, bg, description }: { label: string, value: string, icon: React.ReactNode, trend?: Trend, trendValue?: string, bg: string, description?: string }) {
  return (
    <div className="p-5 rounded-2xl border border-border/50 bg-card text-card-foreground shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 flex flex-col justify-between group">
      <div className="flex items-start justify-between">
        <span className="text-sm font-bold text-muted-foreground">{label}</span>
        <div className={cn("p-3 rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center", bg)}>{icon}</div>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <span className="text-3xl font-extrabold text-foreground tracking-tight">{value}</span>
        {trend && (
           <span className={cn(
             "flex items-center text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border",
             trend === "up" ? "text-emerald-700 bg-emerald-50 border-emerald-200" : trend === "down" ? "text-rose-700 bg-rose-50 border-rose-200" : "text-muted-foreground bg-muted border-border/50"
           )}>
             {trend === "up" && <TrendingUp className="h-3 w-3 mr-1" />}
             {trend === "down" && <TrendingDown className="h-3 w-3 mr-1" />}
             {trend === "stable" && <Minus className="h-3 w-3 mr-1" />}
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
