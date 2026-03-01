"use client";

import { use } from "react";
import Link from "next/link";
import { format } from "date-fns";
import RoleGuard from "@/features/auth/components/RoleGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  XCircle, 
  User, 
  Mail, 
  Building2, 
  CreditCard,
  FileText,
  Calendar,
  AlertCircle,
  Download
} from "lucide-react";
import { payoutsMockData } from "../mocks/payoutsMock";

export default function PayoutDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Retrieve the ID parameter safely using `use()` natively.
  const resolvedParams = use(params);
  const payoutId = resolvedParams.id;
  
  // Find the requested payout in the mock data
  const payout = payoutsMockData.recentPayouts.find((p) => p.id === payoutId);

  if (!payout) {
    return (
      <RoleGuard allowedRoles={['ADMIN']}>
        <div className="flex flex-col items-center justify-center p-12 text-center h-[60vh]">
          <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold tracking-tight">Payout Not Found</h2>
          <p className="text-muted-foreground mt-2 max-w-sm">
            We couldn't find a payout request matching ID "{payoutId}".
          </p>
          <Button asChild className="mt-6" variant="outline">
            <Link href="/admin/payouts">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Payouts
            </Link>
          </Button>
        </div>
      </RoleGuard>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-emerald-200/50 py-1.5 px-3"><CheckCircle className="w-4 h-4 mr-1.5" /> Completed</Badge>;
      case "PENDING":
        return <Badge className="bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 border-amber-200/50 py-1.5 px-3"><Clock className="w-4 h-4 mr-1.5" /> Pending Review</Badge>;
      case "PROCESSING":
        return <Badge className="bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 border-blue-200/50 py-1.5 px-3"><Clock className="w-4 h-4 mr-1.5 animate-spin-slow" /> Processing</Badge>;
      case "REJECTED":
        return <Badge className="bg-red-500/10 text-red-600 hover:bg-red-500/20 border-red-200/50 py-1.5 px-3"><XCircle className="w-4 h-4 mr-1.5" /> Rejected</Badge>;
      default:
        return <Badge variant="outline" className="py-1.5 px-3">{status}</Badge>;
    }
  };

  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <div className="space-y-6 pb-12 max-w-5xl mx-auto">
        {/* Navigation & Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild className="-ml-2 text-muted-foreground">
            <Link href="/admin/payouts">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Payouts
            </Link>
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" /> Download Receipt
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
              Payout Details
            </h1>
            <p className="text-muted-foreground mt-1 flex items-center font-mono text-sm">
              <FileText className="h-4 w-4 mr-1.5" /> {payout.id}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-muted-foreground">Amount Requested</p>
              <p className="text-3xl font-bold text-foreground">ETB {payout.amount.toLocaleString()}</p>
            </div>
            {getStatusBadge(payout.status)}
          </div>
        </div>

        {/* Action Bar for Pending Requests */}
        {payout.status === "PENDING" && (
          <Card className="pt-6 bg-blue-50/50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900 shadow-sm">
            <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-blue-800 dark:text-blue-300 font-medium">
                This request is pending review. Please verify the details before processing.
              </p>
              <div className="flex gap-3 w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto text-red-600 border-red-200 hover:bg-red-50">
                  Reject Request
                </Button>
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                  Approve & Process
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-sm pt-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center">
                <User className="w-5 h-5 mr-2 text-muted-foreground" />
                Instructor Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 mb-2">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                  {payout.instructor.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-lg">{payout.instructor.name}</p>
                  <Button variant="link" className="p-0 h-auto text-xs text-blue-600">View Full Profile</Button>
                </div>
              </div>
              <Separator />
              <div className="space-y-3">
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-muted-foreground font-medium col-span-1">Email:</span>
                  <span className="col-span-2 flex items-center">
                    <Mail className="w-3.5 h-3.5 mr-1.5 text-muted-foreground" />
                    {payout.instructor.email}
                  </span>
                </div>
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-muted-foreground font-medium col-span-1">Member Since:</span>
                  <span className="col-span-2 flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1.5 text-muted-foreground" />
                    Jan 12, 2024
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm pt-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center">
                <Building2 className="w-5 h-5 mr-2 text-muted-foreground" />
                Payment Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-muted-foreground font-medium col-span-1">Method:</span>
                  <span className="col-span-2 font-medium">{payout.method}</span>
                </div>
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-muted-foreground font-medium col-span-1">Account No:</span>
                  <span className="col-span-2 font-mono flex items-center">
                    <CreditCard className="w-3.5 h-3.5 mr-1.5 text-muted-foreground" />
                    {payout.accountNumber}
                  </span>
                </div>
                <div className="grid grid-cols-3 text-sm">
                  <span className="text-muted-foreground font-medium col-span-1">Requested On:</span>
                  <span className="col-span-2">
                    {format(new Date(payout.date), "MMMM dd, yyyy 'at' hh:mm a")}
                  </span>
                </div>
                {payout.status === "COMPLETED" && (
                  <div className="grid grid-cols-3 text-sm">
                    <span className="text-muted-foreground font-medium col-span-1">Reference:</span>
                    <span className="col-span-2 font-mono text-emerald-600">
                      TXN-{Math.floor(Math.random() * 100000000)}
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        
      </div>
    </RoleGuard>
  );
}
