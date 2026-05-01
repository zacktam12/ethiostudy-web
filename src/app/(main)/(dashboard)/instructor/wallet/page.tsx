"use client";

import React, { useState, useEffect } from "react";
import { WalletDashboard } from "./_components/WalletDashboard";
import { Wallet, Info, Shield, Clock, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function WalletPage() {
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    if (localStorage.getItem("hidePayoutsInfoBanner") === "true") {
      setShowBanner(false);
    }
  }, []);

  const dismissBanner = () => {
    setShowBanner(false);
    localStorage.setItem("hidePayoutsInfoBanner", "true");
  };

  if (!showBanner === undefined) return null;

  return (
    <div className="space-y-5 sm:space-y-8 pb-8 sm:pb-12sm:px-0 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground truncate max-w-full">Wallet & Payouts</h1>
          <p className="text-muted-foreground mt-1 text-xs sm:text-sm font-medium">Securely manage your earnings and withdraw funds to your bank account.</p>
        </div>
      </div>
        {showBanner && (
          <Card className="border border-blue-500/10 bg-gradient-to-r from-blue-500/10 via-primary/5 to-transparent shadow-sm overflow-hidden relative rounded-2xl">
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-2 right-2 h-8 w-8 rounded-full text-blue-600/70 hover:text-blue-800 hover:bg-blue-500/10 dark:text-blue-400/70 dark:hover:text-blue-300 dark:hover:bg-blue-400/10 z-10"
              onClick={dismissBanner}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Dismiss</span>
            </Button>
            <CardContent className="p-0">
              <div className="relative flex items-start gap-3 sm:gap-4 p-3 sm:p-5 pr-10 sm:pr-12">
                <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,transparent,black)]" />
                <div className="p-1.5 sm:p-2.5 bg-blue-500/20 rounded-lg sm:rounded-xl shrink-0 backdrop-blur-sm mt-0.5 sm:mt-0">
                  <Info className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="space-y-0.5 sm:space-y-1.5 min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base text-blue-700 dark:text-blue-300 truncate">
                    How payouts work
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-600/80 dark:text-blue-400/80 max-w-3xl leading-relaxed">
                    When students purchase your courses, funds are automatically credited to your Available Balance. 
                    You can request a withdrawal to your verified bank account at any time. All transfers are processed 
                    securely and typically complete within 1-2 business days.
                  </p>
                  
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        <WalletDashboard />
      </div>
  );
}