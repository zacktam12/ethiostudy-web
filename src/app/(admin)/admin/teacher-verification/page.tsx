"use client";

import { useAdminVerifications } from "@/features/admin/hooks/useAdminVerifications";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/common/DataTable";
import { ColumnDef } from "@tanstack/react-table";
import { AdminTeacherVerification } from "@/features/admin/types";
import { Eye, CheckCircle2, XCircle, Loader2, UserCheck, FileText, Calendar } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";

const columns: ColumnDef<AdminTeacherVerification>[] = [
  {
    accessorKey: "teacher.name",
    header: "TEACHER",
    cell: ({ row }) => {
      const teacher = row.original.teacher;
      return (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-primary shadow-sm overflow-hidden shrink-0">
             {teacher.name.split(' ').map((n: string) => n[0]).join('')}
          </div>
          <div className="flex flex-col">
            <span className="text-foreground font-medium text-sm leading-none">{teacher.name}</span>
            <span className="text-[10px] text-muted-foreground mt-1">{teacher.email}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "documentType",
    header: "DOCUMENT",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <FileText className="h-4 w-4 text-muted-foreground/60" />
        <span className="text-sm font-medium">{row.original.documentType}</span>
      </div>
    ),
  },
  {
    accessorKey: "submittedAt",
    header: "SUBMITTED",
    cell: ({ row }) => (
      <div className="flex items-center gap-2 text-muted-foreground">
        <Calendar className="h-4 w-4" />
        <span className="text-sm">{format(new Date(row.original.submittedAt), "MMM dd, yyyy")}</span>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "STATUS",
    cell: ({ row }) => {
      const status = row.original.status.toLowerCase();
      const config: Record<string, { label: string, color: string }> = {
        pending: { label: "Pending", color: "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-200/50" },
        approved: { label: "Approved", color: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200/50" },
        rejected: { label: "Rejected", color: "bg-destructive/10 text-destructive border-destructive/20" },
      };
      const { label, color } = config[status] || { label: status, color: "bg-muted text-muted-foreground" };
      
      return (
        <Badge variant="secondary" className={`${color} font-medium text-[10px] px-2.5 py-1 rounded-full border`}>
          {label}
        </Badge>
      );
    },
  },
  {
    id: "actions",
    header: () => <div className="text-right">ACTIONS</div>,
    cell: ({ row }) => (
      <div className="flex items-center justify-end gap-2">
        <Link href={`/admin/teacher-verification/${row.original.id}`}>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted/50">
            <Eye className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    ),
  },
];

export default function TeacherVerificationPage() {
  const { data, isLoading, error } = useAdminVerifications();

  return (
    <div className="container mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Teacher Verification</h1>
          <p className="text-muted-foreground">
            Review and approve instructor applications to ensure platform quality.
          </p>
        </div>
        <div className="w-96">
          <Card className="pt-6 w-full border-border shadow-sm overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Pending Requests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <UserCheck className="h-6 w-6 text-primary" />
                <span className="text-3xl font-bold text-foreground">
                  {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : data?.pagination.total || 0}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Requiring action</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="bg-card rounded-xl shadow-sm overflow-hidden border border-border/50 hover:shadow-md transition-shadow px-3">
        {isLoading ? (
          <div className="flex items-center justify-center p-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="p-10 text-center text-destructive bg-destructive/5 rounded-xl border border-destructive/20">
            <p className="font-bold">Failed to load verifications</p>
            <p className="text-sm opacity-80">{(error as any).message}</p>
          </div>
        ) : (
          <DataTable 
            columns={columns} 
            data={data?.verifications || []} 
            headerClassName="bg-muted/30 border-y border-border/50"
          />
        )}
      </div>
    </div>
  );
}
