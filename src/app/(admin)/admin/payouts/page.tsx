"use client";

import RoleGuard from "@/features/auth/components/RoleGuard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  DollarSign, 
  TrendingUp, 
  Wallet, 
  Clock, 
  ArrowUpRight,
  Download,
  Filter,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { payoutsMockData } from "./mocks/payoutsMock";
import { PayoutsTable } from "./components/PayoutsTable";

export default function PayoutsPage() {
  const data = payoutsMockData;

  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <div className="space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Payouts</h1>
            <p className="text-muted-foreground mt-1">Manage instructor payouts, review requests, and monitor disbursement history.</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
             <Button variant="outline" className="w-full sm:w-auto">
                <Filter className="h-4 w-4 mr-2" /> Filter
             </Button>
             <Button className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90">
                <Download className="h-4 w-4 mr-2" /> Export
             </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Disbursed</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">
                ETB {data.stats.totalDisbursed.toLocaleString()}
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12.5% from last month
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-green-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <DollarSign className="h-5 w-5" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl group-hover:bg-green-500/20 transition-colors" />
          </Card>

          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Payouts</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">
                ETB {data.stats.pendingPayouts.toLocaleString()}
              </div>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-1 flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                12 requests waiting
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-amber-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Wallet className="h-5 w-5" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-colors" />
          </Card>

          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Instructors</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">
                 {data.stats.activeInstructors}
              </div>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-1 flex items-center">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                Earning revenue
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-blue-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors" />
          </Card>

          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Success Rate</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">
                 {data.stats.payoutSuccessRate}%
              </div>
              <p className="text-xs text-muted-foreground font-medium mt-1 flex items-center">
                Processing efficiency
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-primary-foreground bg-primary rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
          </Card>
        </div>

        {/* Charts & Content Grid */}
        <div className="space-y-8">
           <div className="lg:col-span-2 space-y-8">
             {/* Payouts Table */}
             <Card className="border-border shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between bg-card py-5 px-6 border-b border-border/50">
                  <div>
                    <CardTitle className="text-base font-bold text-foreground">Recent Payout Requests</CardTitle>
                    <CardDescription>Review and process pending payouts to instructors.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <PayoutsTable data={data.recentPayouts} />
                </CardContent>
             </Card>
           </div>
           
           
           
        </div>
      </div>
    </RoleGuard>
  );
}
