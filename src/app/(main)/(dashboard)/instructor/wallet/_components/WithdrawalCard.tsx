"use client";

import React, { useState } from "react";
import { Landmark, ArrowUpRight, ArrowDownToLine, Building2, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useRequestPayout } from "@/features/payouts/hooks/usePayouts";

interface RequestPayoutFormProps {
  maxAmount: number;
  onSuccess: () => void;
}

function RequestPayoutForm({ maxAmount, onSuccess }: RequestPayoutFormProps) {
  const [amount, setAmount] = useState<string>("");
  const { mutate, isPending } = useRequestPayout();
  const numericAmount = Number(amount) || 0;
  
  const isValidAmount = numericAmount >= 100 && numericAmount <= maxAmount;
  const percentageOfMax = Math.min((numericAmount / maxAmount) * 100, 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValidAmount) {
      mutate({ amount: numericAmount }, {
        onSuccess: () => onSuccess()
      });
    }
  };

  const quickAmounts = [500, 1000, 2500, 5000];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <Label htmlFor="amount" className="text-sm font-medium">
            Amount to Withdraw (ETB)
          </Label>
          <span className="text-xs text-muted-foreground">
            Available: <span className="font-semibold text-foreground">ETB {maxAmount.toLocaleString()}</span>
          </span>
        </div>
        
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">ETB</span>
          <Input
            id="amount"
            type="number"
            required
            min="100"
            max={maxAmount}
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="h-12 pl-12 text-lg font-medium"
          />
        </div>

        {amount && (
          <div className="space-y-1 mt-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className={numericAmount > maxAmount ? "text-red-500" : "text-emerald-600"}>
                {percentageOfMax.toFixed(0)}% of available
              </span>
            </div>
            <Progress 
              value={percentageOfMax} 
              className="h-1.5" 
              indicatorClassName={numericAmount > maxAmount ? "bg-red-500" : "bg-emerald-500"}
            />
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-3">
          {quickAmounts.map((amt) => (
            <Button
              key={amt}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setAmount(amt.toString())}
              disabled={amt > maxAmount}
              className={`text-xs ${amt > maxAmount ? 'opacity-50' : ''}`}
            >
              ETB {amt.toLocaleString()}
            </Button>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setAmount(maxAmount.toString())}
            disabled={maxAmount <= 0}
            className="text-xs"
          >
            Max
          </Button>
        </div>

        <div className="bg-muted/50 rounded-lg p-3 mt-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Minimum withdrawal</span>
            <span className="font-medium">ETB 100.00</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-muted-foreground">Processing time</span>
            <span className="font-medium">1-2 business days</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-muted-foreground">Transfer fee</span>
            <span className="font-medium text-emerald-600">Free</span>
          </div>
        </div>
      </div>

      <Separator />

      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={isPending || !isValidAmount}
          className="flex-1 h-11 bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          {isPending ? (
            <>Processing Request...</>
          ) : (
            <>Confirm Withdrawal</>
          )}
        </Button>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button type="button" variant="outline" size="icon" className="h-11 w-11">
                <Info className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs max-w-[200px]">Funds will be transferred to your saved bank account</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </form>
  );
}

interface WithdrawalCardProps {
  wallet?: any;
  hasBankDetails: boolean;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onWithdrawClick: () => void;
}

export function WithdrawalCard({ wallet, hasBankDetails, isOpen, onOpenChange, onWithdrawClick }: WithdrawalCardProps) {
  return (
    <Card className="pt-6 border-0 shadow-sm bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent">
     <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <ArrowDownToLine className="h-5 w-5 text-emerald-600" />
          Withdraw Funds
        </CardTitle>
        <CardDescription>
          Transfer your available balance to your bank account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border/50">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 rounded-lg">
                <Landmark className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="font-medium">Destination Bank Account</p>
                {hasBankDetails ? (
                  <p className="text-sm text-muted-foreground">
                    {wallet.savedBankName} ({wallet.savedAccountNumber})
                  </p>
                ) : (
                  <p className="text-sm text-amber-600">No bank account linked</p>
                )}
              </div>
            </div>
            {hasBankDetails && (
              <Badge variant="outline" className="bg-background">
                Verified
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Available to withdraw</p>
              <p className="text-2xl font-bold text-emerald-600">
                ETB {wallet?.availableBalance?.toLocaleString() || 0}
              </p>
            </div>
            <Dialog open={isOpen} onOpenChange={onOpenChange}>
              <DialogTrigger asChild>
                <Button 
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8"
                  onClick={(e) => {
                    e.preventDefault();
                    onWithdrawClick();
                  }}
                  disabled={!wallet?.availableBalance || wallet.availableBalance < 100}
                >
                  <ArrowUpRight className="h-4 w-4 mr-2" />
                  Withdraw
                </Button>
              </DialogTrigger>
              {hasBankDetails && (
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle className="text-xl">Request Withdrawal</DialogTitle>
                    <DialogDescription>
                      Funds will be sent to your registered bank account within 1-2 business days
                    </DialogDescription>
                  </DialogHeader>
                  <div className="p-4 bg-muted/30 rounded-lg mb-4">
                    <div className="flex items-center gap-3">
                      <Building2 className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{wallet?.savedBankName}</p>
                        <p className="text-sm text-muted-foreground">
                          Account: {wallet?.savedAccountNumber}
                        </p>
                      </div>
                    </div>
                  </div>
                  <RequestPayoutForm 
                    maxAmount={wallet?.availableBalance || 0} 
                    onSuccess={() => onOpenChange(false)} 
                  />
                </DialogContent>
              )}
            </Dialog>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="p-3 bg-muted/20 rounded-lg">
              <p className="text-xs text-muted-foreground">Processing time</p>
              <p className="font-medium text-sm mt-1">1-2 business days</p>
            </div>
            <div className="p-3 bg-muted/20 rounded-lg">
              <p className="text-xs text-muted-foreground">Minimum withdrawal</p>
              <p className="font-medium text-sm mt-1">ETB 100.00</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
