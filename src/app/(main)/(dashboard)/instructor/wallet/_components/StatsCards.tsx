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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statsCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="relative overflow-hidden border-0 shadow-sm bg-gradient-to-br from-background to-muted/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold tracking-tight">
                    {showBalance ? `ETB ${stat.value.toLocaleString()}` : '••••••'}
                  </p>
                  <Badge 
                    variant="secondary" 
                    className={`mt-2 bg-${stat.color}-100/80 text-${stat.color}-800 border-${stat.color}-200`}
                  >
                    {stat.badge}
                  </Badge>
                </div>
                <div className={`p-3 rounded-xl bg-${stat.color}-500/10`}>
                  <Icon className={`h-5 w-5 text-${stat.color}-600`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
