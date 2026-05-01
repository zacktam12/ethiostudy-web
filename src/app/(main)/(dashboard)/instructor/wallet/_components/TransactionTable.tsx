"use client";

import React from "react";
import { History, Calendar, Building2, Eye, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface TransactionTableProps {
  requests: any[];
  onViewDetails: (tx: any) => void;
}

export function TransactionTable({ requests, onViewDetails }: TransactionTableProps) {
  const getStatusBadge = (status: string) => {
    const config = {
      PAID: { color: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800", icon: CheckCircle2 },
      APPROVED: { color: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800", icon: CheckCircle2 },
      PENDING: { color: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800", icon: Clock },
      REJECTED: { color: "bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800", icon: AlertCircle }
    };
    return config[status as keyof typeof config] || config.PENDING;
  };

  return (
    <Card className="border-0 shadow-sm pt-2 sm:pt-6">
      <CardHeader className="p-4 sm:p-6 pb-2">
        <div className="min-w-0">
          <CardTitle className="text-base sm:text-lg flex items-center gap-2 truncate">
            <History className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
            Transaction History
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            View all your past and pending withdrawal requests
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-0 sm:p-6 sm:pt-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Bank Account</th>
                <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Reference</th>
                <th className="text-right py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {requests?.map((item) => {
                const status = getStatusBadge(item.status);
                const StatusIcon = status.icon;
                
                return (
                  <tr key={item.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{format(new Date(item.requestedAt), "MMM dd, yyyy")}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold">ETB {item.amount.toLocaleString()}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{item.bankName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={`${status.color} gap-1`}>
                        <StatusIcon className="h-3 w-3" />
                        {item.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <code className="text-xs bg-muted px-2 py-1 rounded">
                        {item.transactionRef || "—"}
                      </code>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="sm:opacity-0 group-hover:opacity-100"
                        onClick={() => onViewDetails(item)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                    </td>
                  </tr>
                );
              })}
              {(!requests || requests.length === 0) && (
                <tr>
                  <td colSpan={6} className="text-center py-12">
                    <div className="flex flex-col items-center justify-center text-muted-foreground">
                      <History className="h-12 w-12 mb-3 opacity-20" />
                      <p className="text-base font-medium text-foreground">No transactions yet</p>
                      <p className="text-sm">Your withdrawal history will appear here</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
