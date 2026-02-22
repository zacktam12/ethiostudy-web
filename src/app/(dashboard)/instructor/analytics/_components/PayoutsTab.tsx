"use client";

import React from "react";
import { Wallet, CreditCard, Landmark, Download, Smartphone, Building2, DownloadCloud, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockRecentPayouts } from "./mockAnalysisData";

export function PayoutsTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="pt-6 border-border/50 shadow-sm bg-gradient-to-br from-emerald-500/5 to-transparent">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-emerald-500/10">
                <Wallet className="h-5 w-5 text-emerald-500" />
              </div>
              <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">Available</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Current Balance</p>
            <p className="text-2xl font-bold text-foreground">$12,450</p>
            <Button size="sm" className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600">
              Withdraw Funds
            </Button>
          </CardContent>
        </Card>

        <Card className="pt-6 border-border/50 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <CreditCard className="h-5 w-5 text-blue-500" />
              </div>
              <span className="text-xs text-muted-foreground">This month</span>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Pending Payouts</p>
            <p className="text-2xl font-bold text-foreground">$3,280</p>
            <p className="text-xs text-muted-foreground mt-2">3 transactions pending</p>
          </CardContent>
        </Card>

        <Card className="pt-6 border-border/50 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Landmark className="h-5 w-5 text-purple-500" />
              </div>
              <span className="text-xs text-muted-foreground">All time</span>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Total Withdrawn</p>
            <p className="text-2xl font-bold text-foreground">$45,890</p>
            <p className="text-xs text-muted-foreground mt-2">Across 12 payouts</p>
          </CardContent>
        </Card>
      </div>

      <Card className="pt-6 border-border/50 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold">Recent Payouts</CardTitle>
            <CardDescription>Your transaction history</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Download Statement
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/30">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Date</th>
                  <th className="px-4 py-3 text-left font-semibold">Amount</th>
                  <th className="px-4 py-3 text-left font-semibold">Method</th>
                  <th className="px-4 py-3 text-left font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">Receipt</th>
                </tr>
              </thead>
              <tbody>
                {mockRecentPayouts.map((item) => (
                  <tr key={item.id} className="border-b border-border/30 hover:bg-muted/10 transition-colors">
                    <td className="px-4 py-4 font-medium text-foreground">{item.date}</td>
                    <td className="px-4 py-4 font-bold text-foreground">{item.amount}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {item.method === "Telebirr" ? (
                          <Smartphone className="h-4 w-4 text-blue-500" />
                        ) : (
                          <Building2 className="h-4 w-4 text-slate-500" />
                        )}
                        <span className={item.method === "Telebirr" ? "text-blue-600 font-medium" : "text-slate-600 font-medium"}>
                          {item.method}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Badge className={
                        item.status === 'Completed' 
                          ? 'bg-emerald-100 text-emerald-700 border-emerald-200' 
                          : 'bg-amber-100 text-amber-700 border-amber-200'
                      }>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <DownloadCloud className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
        <CardFooter className="border-t border-border/30 px-6 py-4">
          <div className="flex items-center justify-between w-full">
            <p className="text-xs text-muted-foreground">Showing 5 of 12 transactions</p>
            <Button variant="link" className="text-xs gap-1">
              View All
              <ArrowUpRight className="h-3 w-3" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
