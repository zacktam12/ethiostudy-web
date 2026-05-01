"use client";

import RoleGuard from "@/features/auth/components/RoleGuard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  DollarSign, 
  TrendingUp, 
  Wallet, 
  Clock, 
  ArrowUpRight,
  CheckCircle,
  Loader2
} from "lucide-react";
import { PayoutsTable } from "./components/PayoutsTable";
import { useAllPayoutRequests } from "@/features/payouts/hooks/useAdminPayouts";

export default function PayoutsPage() {
  const { data: requests, isLoading, error } = useAllPayoutRequests();

  const totalDisbursed = requests?.filter(r => r.status === "PAID").reduce((sum, r) => sum + r.amount, 0) || 0;
  const pendingRequests = requests?.filter(r => r.status === "PENDING" || r.status === "APPROVED") || [];
  const pendingAmount = pendingRequests.reduce((sum, r) => sum + r.amount, 0) || 0;
  
  const uniqueInstructors = new Set(requests?.map(r => r.teacherId)).size || 0;
  
  const resolvedRequests = requests?.filter(r => r.status === "PAID" || r.status === "REJECTED") || [];
  const successRate = resolvedRequests.length > 0 
    ? Math.round((resolvedRequests.filter(r => r.status === "PAID").length / resolvedRequests.length) * 100) 
    : 100;

  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Payouts</h1>
            <p className="text-sm text-muted-foreground">Manage instructor payouts, review requests, and monitor disbursement history.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Card className="pt-3 md:pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 z-10 relative px-4 md:px-6">
              <CardTitle className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Disbursed</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative px-4 md:px-6 pb-4 md:pb-6">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                ETB {totalDisbursed.toLocaleString()}
              </div>
              <p className="text-[10px] md:text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                Lifetime volume
              </p>
            </CardContent>
            <div className="absolute right-3 md:right-6 top-3 md:top-6 p-1.5 md:p-3 text-white bg-green-500 rounded-md md:rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <DollarSign className="h-3.5 w-3.5 md:h-5 md:w-5" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl group-hover:bg-green-500/20 transition-colors" />
          </Card>

          <Card className="pt-3 md:pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 z-10 relative px-4 md:px-6">
              <CardTitle className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">Pending Payouts</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative px-4 md:px-6 pb-4 md:pb-6">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                ETB {pendingAmount.toLocaleString()}
              </div>
              <p className="text-[10px] md:text-xs text-amber-600 dark:text-amber-400 font-medium mt-1 flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {pendingRequests.length} requests
              </p>
            </CardContent>
            <div className="absolute right-3 md:right-6 top-3 md:top-6 p-1.5 md:p-3 text-white bg-amber-500 rounded-md md:rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Wallet className="h-3.5 w-3.5 md:h-5 md:w-5" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-colors" />
          </Card>

          <Card className="pt-3 md:pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 z-10 relative px-4 md:px-6">
              <CardTitle className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">Active Instructors</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative px-4 md:px-6 pb-4 md:pb-6">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                 {uniqueInstructors}
              </div>
              <p className="text-[10px] md:text-xs text-blue-600 dark:text-blue-400 font-medium mt-1 flex items-center">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                Requesting
              </p>
            </CardContent>
            <div className="absolute right-3 md:right-6 top-3 md:top-6 p-1.5 md:p-3 text-white bg-blue-500 rounded-md md:rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <TrendingUp className="h-3.5 w-3.5 md:h-5 md:w-5" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors" />
          </Card>

          <Card className="pt-3 md:pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 z-10 relative px-4 md:px-6">
              <CardTitle className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">Success Rate</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative px-4 md:px-6 pb-4 md:pb-6">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                 {successRate}%
              </div>
              <p className="text-[10px] md:text-xs text-muted-foreground font-medium mt-1 flex items-center">
                Efficiency
              </p>
            </CardContent>
            <div className="absolute right-3 md:right-6 top-3 md:top-6 p-1.5 md:p-3 text-primary-foreground bg-primary rounded-md md:rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <CheckCircle className="h-3.5 w-3.5 md:h-5 md:w-5" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
          </Card>
        </div>

        <div className="space-y-8">
           <div className="lg:col-span-2 space-y-8">
             <Card className="border-border shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between bg-card py-5 px-6 border-b border-border/50">
                  <div>
                    <CardTitle className="text-base font-bold text-foreground">Recent Payout Requests</CardTitle>
                    <CardDescription>Review and process pending payouts to instructors.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="p-0 min-h-[400px]">
                  {isLoading ? (
                    <div className="flex items-center justify-center h-[400px]">
                      <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : error ? (
                    <div className="flex items-center justify-center h-[400px] text-red-500">
                      Failed to load payout requests.
                    </div>
                  ) : (
                    <PayoutsTable data={requests || []} />
                  )}
                </CardContent>
             </Card>
           </div>
        </div>
      </div>
    </RoleGuard>
  );
}
