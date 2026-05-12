"use client";

import { ColumnDef } from "@tanstack/react-table";
import { AdminCourse } from "@/features/admin/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, CheckCircle2, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { DataTable } from "@/components/common/DataTable";
import { format } from "date-fns";
import { getFileUrl } from "@/lib/utils";

const columns: ColumnDef<AdminCourse>[] = [
  {
    accessorKey: "title",
    header: "COURSE TITLE",
    cell: ({ row }) => {
      const course = row.original;
      return (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-muted rounded overflow-hidden flex-shrink-0 flex items-center justify-center border border-border/50">
             {(course.thumbnailUrl || course.thumbnail) ? (
               <img 
                 src={getFileUrl(course.thumbnailUrl || course.thumbnail)} 
                 alt={course.title} 
                 className="w-full h-full object-cover" 
               />
             ) : (
               <span className="text-[10px] font-bold text-muted-foreground/50">ES</span>
             )}
          </div>
          <div>
            <div className="font-bold text-foreground line-clamp-1">{course.title}</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-tight">ID: {course.id.substring(0, 8)}</div>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "teacher.name",
    header: "INSTRUCTOR",
    cell: ({ row }) => {
      const teacher = row.original.teacher;
      return (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-primary shadow-sm overflow-hidden shrink-0">
             {teacher.name.split(' ').map((n: string) => n[0]).join('')}
          </div>
          <div className="flex flex-col">
            <span className="text-foreground font-medium text-sm leading-none">{teacher.name}</span>
            <span className="text-[10px] text-muted-foreground">{teacher.email}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "category",
    header: "CATEGORY",
    cell: ({ row }) => {
      const category = row.original.category;
      return (
        <Badge variant="outline" className="bg-muted/50 text-muted-foreground border-border/50 px-2 py-0.5 font-bold text-[9px] tracking-widest uppercase">
          {category}
        </Badge>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: "SUBMITTED",
    cell: ({ row }) => {
      const date = new Date(row.original.createdAt);
      return (
        <div>
          <div className="text-foreground font-medium text-sm">{format(date, "MMM dd, yyyy")}</div>
          <div className="text-[10px] text-muted-foreground uppercase">{format(date, "hh:mm a")}</div>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "STATUS",
    cell: ({ row }) => {
      const status = row.original.status.toLowerCase();
      
      const statusConfig: Record<string, { label: string, color: string, pulse?: boolean }> = {
        pending: { label: "Pending-Review", color: "amber", pulse: true },
        approved: { label: "Approved", color: "emerald" },
        rejected: { label: "Rejected", color: "destructive" },
        draft: { label: "Draft", color: "slate" },
      };

      const config = statusConfig[status] || { label: row.original.status, color: "slate" };

      const colorClasses: Record<string, string> = {
        amber: "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-200/50 dark:border-amber-800/50",
        emerald: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-800/50",
        destructive: "bg-destructive/10 text-destructive border-destructive/20",
        slate: "bg-muted text-muted-foreground border-border",
      };

      const dotClasses: Record<string, string> = {
        amber: "bg-amber-500",
        emerald: "bg-emerald-500",
        destructive: "bg-destructive",
        slate: "bg-muted-foreground",
      };

      return (
        <Badge 
          variant="secondary" 
          className={`${colorClasses[config.color]} font-medium text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit shadow-sm`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${dotClasses[config.color]} ${config.pulse ? "animate-pulse" : ""}`} />
          {config.label}
        </Badge>
      );
    },
  },
  {
    id: "actions",
    header: "ACTIONS",
    cell: ({ row }) => {
      const course = row.original;
      return (
        <div className="flex items-center justify-end gap-1">
          <Link href={`/admin/course-moderation/${course.id}`}>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted/50">
              <Eye className="h-4 w-4" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      );
    },
  },
];

interface CourseModerationTableProps {
  data: AdminCourse[];
}

export default function CourseModerationTable({ data }: CourseModerationTableProps) {
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
      <div className="overflow-x-auto">
        <div className="min-w-[1000px]">
           <DataTable 
              columns={columns} 
              data={data} 
              headerClassName="bg-muted/30 border-y border-border/50"
           />
        </div>
      </div>
    </div>
  );
}
