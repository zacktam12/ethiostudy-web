"use client";

import { Calendar, ChevronDown } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface TimeRangeSelectorProps {
  value: string;
  onValueChange: (value: string) => void;
}

export function TimeRangeSelector({ value, onValueChange }: TimeRangeSelectorProps) {
  const ranges = [
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
    { value: "yearly", label: "Yearly" },
  ];

  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-[160px] h-9 bg-background border-border/50 hover:bg-muted/50 transition-colors">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <SelectValue placeholder="Select Range" />
        </div>
      </SelectTrigger>
      <SelectContent align="end">
        {ranges.map((range) => (
          <SelectItem 
            key={range.value} 
            value={range.value}
            className="cursor-pointer"
          >
            {range.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}