import React from "react";
import { Badge } from "@/components/ui/badge";
import { CourseStatus } from "./types";

export function StatusBadge({ status }: { status: CourseStatus }) {
  switch (status?.toUpperCase()) {
    case "PUBLISHED":
      return <Badge className="bg-emerald-50 text-emerald-700 border-none shadow-none hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 font-medium px-2 py-0 h-5 text-[10px]">Published</Badge>;
    case "DRAFT":
      return <Badge className="bg-slate-100 text-slate-700 border-none shadow-none hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 font-medium px-2 py-0 h-5 text-[10px]">Draft</Badge>;
    case "PENDING_REVIEW":
    case "PENDING REVIEW":
      return <Badge className="bg-amber-50 text-amber-700 border-none shadow-none hover:bg-amber-100 dark:bg-amber-500/10 dark:text-amber-400 font-medium px-2 py-0 h-5 text-[10px]">Pending Review</Badge>;
    case "REJECTED":
      return <Badge className="bg-red-50 text-red-700 border-none shadow-none hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 font-medium px-2 py-0 h-5 text-[10px]">Rejected</Badge>;
    default:
      return null;
  }
}
