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
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-8 space-y-10 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground">Wallet & Payouts</h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Securely manage your earnings and withdraw funds to your bank account.</p>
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
              <div className="relative flex items-start gap-4 p-5 pr-12">
                <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,transparent,black)]" />
                <div className="p-2.5 bg-blue-500/20 rounded-xl shrink-0 backdrop-blur-sm">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-semibold text-base text-blue-700 dark:text-blue-300">
                    How payouts work
                  </h3>
                  <p className="text-sm text-blue-600/80 dark:text-blue-400/80 max-w-3xl leading-relaxed">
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