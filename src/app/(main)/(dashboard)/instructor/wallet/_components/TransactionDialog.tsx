"use client";

import React from "react";
import { Landmark, ArrowDownToLine, Calendar, Clock, Info, CheckCircle2, AlertCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";

interface TransactionDialogProps {
  tx: any | null;
  onClose: () => void;
}

export function TransactionDialog({ tx, onClose }: TransactionDialogProps) {
  if (!tx) return null;

  const getStatusBadge = (status: string) => {
    const config = {
      PAID: { color: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800", icon: CheckCircle2 },
      APPROVED: { color: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800", icon: CheckCircle2 },
      PENDING: { color: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800", icon: Clock },
      REJECTED: { color: "bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800", icon: AlertCircle }
    };
    return config[status as keyof typeof config] || config.PENDING;
  };

  const status = getStatusBadge(tx.status);

  return (
    <Dialog open={!!tx} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            Transaction Details
            <Badge className={`${status.color} ml-2`}>
              {tx.status}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex justify-between items-center p-4 bg-muted/30 rounded-xl border border-border/50">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Withdrawal Amount</p>
              <p className="text-3xl font-bold tracking-tight text-foreground">
                ETB {tx.amount.toLocaleString()}
              </p>
            </div>
            <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <ArrowDownToLine className="h-6 w-6 text-emerald-600" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> Requested On
              </p>
              <p className="font-medium text-sm">
                {format(new Date(tx.requestedAt), "MMM dd, yyyy • hh:mm a")}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> Processed On
              </p>
              <p className="font-medium text-sm">
                {tx.processedAt 
                  ? format(new Date(tx.processedAt), "MMM dd, yyyy • hh:mm a") 
                  : "Pending"}
              </p>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Landmark className="h-4 w-4 text-muted-foreground" />
              Destination Bank
            </h4>
            <div className="grid grid-cols-2 gap-4 bg-muted/20 p-3 rounded-lg border border-border/30">
              <div>
                <p className="text-xs text-muted-foreground">Bank Name</p>
                <p className="text-sm font-medium">{tx.bankName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Account Number</p>
                <p className="text-sm font-medium font-mono">{tx.accountNumber}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-muted-foreground">Account Holder</p>
                <p className="text-sm font-medium">{tx.accountName}</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Transaction Reference</p>
              <p className="font-mono text-sm font-medium">
                {tx.transactionRef || "—"}
              </p>
            </div>
          </div>

          {tx.adminNotes && (
            <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900 rounded-lg p-4 space-y-2 mt-4">
              <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300 flex items-center gap-2">
                <Info className="h-4 w-4" />
                Notes from Admin
              </h4>
              <p className="text-sm text-blue-700/90 dark:text-blue-400/90 whitespace-pre-wrap leading-relaxed">
                {tx.adminNotes}
              </p>
            </div>
          )}
        </div>
        
        <DialogFooter className="sm:justify-between">
          <Button type="button" variant="ghost" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
