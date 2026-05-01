"use client";

import React from "react";
import { Wallet, Clock, BanknoteIcon, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface StatsCardsProps {
  wallet?: any;
  pendingAmount: number;
  withdrawnAmount: number;
  pendingRequestsCount: number;
  showBalance: boolean;
}

export function StatsCards({ 
  wallet, 
  pendingAmount, 
  withdrawnAmount, 
  pendingRequestsCount, 
  showBalance 
}: StatsCardsProps) {
  const statsCards = [
    {
      title: "Available Balance",
      value: wallet?.availableBalance || 0,
      icon: Wallet,
      color: "emerald",
      badge: "Ready to withdraw",
    },
    {
      title: "Pending Payouts",
      value: pendingAmount,
      icon: Clock,
      color: "amber",
      badge: `${pendingRequestsCount} transactions`,
    },
    {
      title: "Total Withdrawn",
      value: withdrawnAmount,
      icon: BanknoteIcon,
      color: "blue",
      badge: "Lifetime",
    },
    {
      title: "Total Earnings",
      value: wallet?.totalEarnings || 0,
      icon: TrendingUp,
      color: "purple",
      badge: "All time",
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {statsCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="relative overflow-hidden border-0 shadow-sm bg-gradient-to-br from-background to-muted/20">
            <CardContent className="p-3 sm:p-6 h-full flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-sm font-medium text-muted-foreground mb-1 truncate">{stat.title}</p>
                  <p className="text-lg sm:text-2xl font-bold tracking-tight truncate max-w-full">
                    {showBalance ? `ETB ${stat.value.toLocaleString()}` : '••••••'}
                  </p>
                  <Badge 
                    variant="secondary" 
                    className={`mt-1.5 sm:mt-2 bg-${stat.color}-100/80 text-${stat.color}-800 border-${stat.color}-200 text-[9px] sm:text-xs truncate max-w-full`}
                  >
                    {stat.badge}
                  </Badge>
                </div>
                <div className={`p-2 sm:p-3 rounded-xl bg-${stat.color}-500/10 shrink-0`}>
                  <Icon className={`h-4 w-4 sm:h-5 sm:w-5 text-${stat.color}-600`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
