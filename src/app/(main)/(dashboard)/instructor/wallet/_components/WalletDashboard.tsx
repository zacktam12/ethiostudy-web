"use client";

import React, { useState } from "react";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWallet, useMyPayoutRequests } from "@/features/payouts/hooks/usePayouts";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { StatsCards } from "./StatsCards";
import { WithdrawalCard } from "./WithdrawalCard";
import { TransactionTable } from "./TransactionTable";
import { TransactionDialog } from "./TransactionDialog";
import { BankDetailsDialog } from "./BankDetailsDialog";

export function WalletDashboard() {
  const { data: wallet, isLoading: isLoadingWallet } = useWallet();
  const { data: requests, isLoading: isLoadingRequests } = useMyPayoutRequests();
  
  const [isBankModalOpen, setIsBankModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [selectedTx, setSelectedTx] = useState<any | null>(null);

  if (isLoadingWallet || isLoadingRequests) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-[140px] w-full rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Skeleton className="h-[300px] w-full rounded-xl lg:col-span-2" />
          <Skeleton className="h-[300px] w-full rounded-xl" />
        </div>
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>
    );
  }

  const pendingRequests = requests?.filter(r => r.status === "PENDING" || r.status === "APPROVED") || [];
  const pendingAmount = pendingRequests.reduce((sum, req) => sum + req.amount, 0);
  const completedRequests = requests?.filter(r => r.status === "PAID") || [];
  const withdrawnAmount = completedRequests.reduce((sum, req) => sum + req.amount, 0);
  
  const hasBankDetails = !!(wallet?.savedBankName && wallet?.savedAccountName && wallet?.savedAccountNumber);

  const handleWithdrawClick = () => {
    if (!hasBankDetails) {
      setIsBankModalOpen(true);
    } else {
      setIsWithdrawModalOpen(true);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex w-full sm:justify-end sm:-mt-20 relative z-10">
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowBalance(!showBalance)}
            className="h-9 flex-1 sm:flex-none"
          >
            {showBalance ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
            {showBalance ? "Hide" : "Show"} Balance
          </Button>

          <BankDetailsDialog 
            wallet={wallet} 
            hasBankDetails={hasBankDetails}
            isOpen={isBankModalOpen}
            onOpenChange={setIsBankModalOpen}
          />
        </div>
      </div>

      {!hasBankDetails && (
        <Alert variant="default" className="bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800">
          <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <AlertTitle className="text-amber-800 dark:text-amber-300">Bank Details Required</AlertTitle>
          <AlertDescription className="text-amber-700 dark:text-amber-400">
            You need to add your bank details before you can withdraw funds. 
            <Button 
              variant="link" 
              className="text-amber-800 dark:text-amber-300 font-semibold px-1 h-auto underline"
              onClick={() => setIsBankModalOpen(true)}
            >
              Add bank details now
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <StatsCards 
        wallet={wallet}
        pendingAmount={pendingAmount}
        withdrawnAmount={withdrawnAmount}
        pendingRequestsCount={pendingRequests.length}
        showBalance={showBalance}
      />

      <div className="grid grid-cols-1 gap-6">
        <WithdrawalCard 
          wallet={wallet}
          hasBankDetails={hasBankDetails}
          isOpen={isWithdrawModalOpen}
          onOpenChange={setIsWithdrawModalOpen}
          onWithdrawClick={handleWithdrawClick}
        />
      </div>

      <TransactionTable 
        requests={requests || []} 
        onViewDetails={setSelectedTx} 
      />

      <TransactionDialog 
        tx={selectedTx} 
        onClose={() => setSelectedTx(null)} 
      />
    </div>
  );
}