"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ModerationCourse } from "../mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, CheckCircle2, Flag } from "lucide-react";
import Link from "next/link";
import { DataTable } from "@/components/common/DataTable";

const columns: ColumnDef<ModerationCourse>[] = [
  {
    accessorKey: "title",
    header: "COURSE TITLE",
    cell: ({ row }) => {
      const course = row.original;
      return (
        <div className="flex items-center gap-3">
          <div className="w-16 h-12 bg-muted rounded overflow-hidden flex-shrink-0">
             {course.thumbnail ? (
               // eslint-disable-next-line @next/next/no-img-element
               <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
             ) : (
               <div className="w-full h-full bg-slate-200 dark:bg-slate-700" />
             )}
          </div>
          <div>
            <div className="font-bold text-foreground line-clamp-1">{course.title}</div>
            <div className="text-xs text-muted-foreground">{course.sectionsCount} Sections • {course.duration} Content</div>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "instructor.name",
    header: "INSTRUCTOR",
    cell: ({ row }) => {
      const instructor = row.original.instructor;
      return (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-primary shadow-sm overflow-hidden shrink-0">
             {instructor.name.split(' ').map(n => n[0]).join('')}
          </div>
          <span className="text-foreground font-medium">{instructor.name}</span>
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
    accessorKey: "submittedAt",
    header: "SUBMITTED",
    cell: ({ row }) => {
      const course = row.original;
      return (
        <div>
          <div className="text-foreground font-medium text-sm">{course.submittedAt}</div>
          <div className="text-[10px] text-muted-foreground uppercase">{course.submittedTime}</div>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "STATUS",
    cell: ({ row }) => {
      return (
        <Badge 
          variant="secondary" 
          className="bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border border-amber-200/50 dark:border-amber-800/50 font-medium text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit shadow-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          Pending-Review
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
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/50">
            <CheckCircle2 className="h-4 w-4" />
          </Button>
        </div>
      );
    },
  },
];

interface CourseModerationTableProps {
  data: ModerationCourse[];
}

export default function CourseModerationTable({ data }: CourseModerationTableProps) {
  return (
    <div className="bg-card rounded-xl shadow-sm overflow-hidden border border-border/50 hover:shadow-md transition-shadow px-3">
       <DataTable 
          columns={columns} 
          data={data} 
          headerClassName="bg-muted/30 border-y border-border/50"
       />
    </div>
  );
}
