"use client";

import React, { useState } from "react";
import {
  Wallet,
  CreditCard,
  Landmark,
  Download,
  Smartphone,
  Building2,
  DownloadCloud,
  ArrowUpRight,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  History,
  ChevronRight,
  Copy,
  ExternalLink,
  Calendar,
  Filter,
  Eye,
  EyeOff,
  ArrowDownToLine,
  BanknoteIcon,
  Lock,
  Shield,
  Award,
  BarChart3,
  Info
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWallet, useMyPayoutRequests, useRequestPayout, useSaveBankDetails } from "@/features/payouts/hooks/usePayouts";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ETHIOPIAN_BANKS = [
  "Commercial Bank of Ethiopia (CBE)",
  "Awash Bank",
  "Dashen Bank",
  "Bank of Abyssinia",
  "Wegagen Bank",
  "United Bank (Hibret Bank)",
  "Nib International Bank",
  "Cooperative Bank of Oromia",
  "Lion International Bank",
  "Zemen Bank",
  "Oromia International Bank",
  "Buna International Bank",
  "Berhan International Bank",
  "Abay Bank",
  "Addis International Bank",
  "Debub Global Bank",
  "Enat Bank",
  "Amhara Bank",
  "ZamZam Bank",
  "Hijra Bank",
  "Gadaa Bank",
  "Tsehay Bank",
  "Telebirr",
  "CBE Birr",
  "M-Pesa"
];

// Internal components for forms
function BankDetailsForm({ wallet, onSaved }: { wallet: any; onSaved: () => void }) {
  const [bankName, setBankName] = useState(wallet?.savedBankName || "");
  const [accountName, setAccountName] = useState(wallet?.savedAccountName || "");
  const [accountNumber, setAccountNumber] = useState(wallet?.savedAccountNumber || "");
  const [confirmAccountNumber, setConfirmAccountNumber] = useState("");
  const { mutate, isPending } = useSaveBankDetails();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bankName) {
      alert("Please select a bank");
      return;
    }
    if (accountNumber !== confirmAccountNumber) {
      alert("Account numbers don't match");
      return;
    }
    mutate({ bankName, accountName, accountNumber }, {
      onSuccess: () => onSaved()
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="bankName" className="text-sm font-medium">
          Bank Name <span className="text-red-500">*</span>
        </Label>
        <Select value={bankName} onValueChange={setBankName} required>
          <SelectTrigger id="bankName" className="h-11">
            <SelectValue placeholder="Select your bank" />
          </SelectTrigger>
          <SelectContent>
            {ETHIOPIAN_BANKS.map((bank) => (
              <SelectItem key={bank} value={bank}>
                {bank}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="accountName" className="text-sm font-medium">
          Account Holder Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="accountName"
          required
          value={accountName}
          onChange={(e) => setAccountName(e.target.value)}
          placeholder="As it appears on your bank account"
          className="h-11"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Enter your full name exactly as it appears on your bank account
        </p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="accountNumber" className="text-sm font-medium">
          Account Number <span className="text-red-500">*</span>
        </Label>
        <Input
          id="accountNumber"
          required
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          placeholder="1000123456789"
          className="h-11 font-mono"
          maxLength={16}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmAccountNumber" className="text-sm font-medium">
          Confirm Account Number <span className="text-red-500">*</span>
        </Label>
        <Input
          id="confirmAccountNumber"
          required
          value={confirmAccountNumber}
          onChange={(e) => setConfirmAccountNumber(e.target.value)}
          placeholder="Re-enter account number"
          className="h-11 font-mono"
          maxLength={16}
        />
      </div>

      <Alert variant="default" className="bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800 mt-4">
        <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        <AlertTitle className="text-blue-700 dark:text-blue-300 text-sm font-medium">Secure Information</AlertTitle>
        <AlertDescription className="text-blue-600/80 dark:text-blue-400/80 text-xs">
          Your bank details are encrypted and only used for payout processing. We never share your information with third parties.
        </AlertDescription>
      </Alert>

      <Button 
        type="submit" 
        disabled={isPending} 
        className="w-full h-11 text-base font-medium mt-6"
      >
        {isPending ? (
          <>Saving Details...</>
        ) : (
          <>Save Bank Details</>
        )}
      </Button>
    </form>
  );
}

function RequestPayoutForm({ maxAmount, onSuccess }: { maxAmount: number; onSuccess: () => void }) {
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

  // Stats cards data
  const statsCards = [
    {
      title: "Available Balance",
      value: wallet?.availableBalance || 0,
      icon: Wallet,
      color: "emerald",
      badge: "Ready to withdraw",
      badgeColor: "emerald",
      progress: null
    },
    {
      title: "Pending Payouts",
      value: pendingAmount,
      icon: Clock,
      color: "amber",
      badge: `${pendingRequests.length} transactions`,
      badgeColor: "amber",
      progress: null
    },
    {
      title: "Total Withdrawn",
      value: withdrawnAmount,
      icon: BanknoteIcon,
      color: "blue",
      badge: "Lifetime",
      badgeColor: "blue",
      progress: null
    },
    {
      title: "Total Earnings",
      value: wallet?.totalEarnings || 0,
      icon: TrendingUp,
      color: "purple",
      badge: "All time",
      badgeColor: "purple",
      progress: null
    }
  ];

  const getStatusBadge = (status: string) => {
    const config = {
      PAID: { color: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800", icon: CheckCircle2 },
      APPROVED: { color: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800", icon: CheckCircle2 },
      PENDING: { color: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800", icon: Clock },
      REJECTED: { color: "bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800", icon: AlertCircle }
    };
    return config[status as keyof typeof config] || config.PENDING;
  };

  return (
    <div className="space-y-8">
      {/* Header Actions - Visually lifted into page.tsx header space */}
      <div className="flex justify-end w-full sm:-mt-20 relative z-10">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowBalance(!showBalance)}
            className="h-9"
          >
            {showBalance ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
            {showBalance ? "Hide" : "Show"} Balance
          </Button>
          <Dialog open={isBankModalOpen} onOpenChange={setIsBankModalOpen}>
            <DialogTrigger asChild>
              <Button variant="default" size="sm" className="h-9">
                <Building2 className="h-4 w-4 mr-2" />
                {hasBankDetails ? "Update Bank Details" : "Add Bank Account"}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle className="text-xl">
                  {hasBankDetails ? "Update Bank Details" : "Add Bank Account"}
                </DialogTitle>
                <DialogDescription>
                  Please provide your bank account information to receive payouts
                </DialogDescription>
              </DialogHeader>
              <BankDetailsForm wallet={wallet} onSaved={() => setIsBankModalOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Bank Status Alert */}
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

      {/* Stats Grid */}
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6">
        {/* Withdraw Card */}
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
                <Dialog open={isWithdrawModalOpen} onOpenChange={setIsWithdrawModalOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      size="lg"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-8"
                      onClick={(e) => {
                        e.preventDefault();
                        handleWithdrawClick();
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
                        onSuccess={() => setIsWithdrawModalOpen(false)} 
                      />
                    </DialogContent>
                  )}
                </Dialog>
              </div>

              {/* Quick stats */}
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
      </div>

      {/* Transaction History */}
      <Card className="border-0 shadow-sm pt-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <History className="h-5 w-5 text-primary" />
              Transaction History
            </CardTitle>
            <CardDescription>
              View all your past and pending withdrawal requests
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                  <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                  <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Bank Account</th>
                  <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Reference</th>
                  <th className="text-right py-4 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {requests?.map((item) => {
                  const status = getStatusBadge(item.status);
                  const StatusIcon = status.icon;
                  
                  return (
                    <tr key={item.id} className="hover:bg-muted/30 transition-colors group">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{format(new Date(item.requestedAt), "MMM dd, yyyy")}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold">ETB {item.amount.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{item.bankName}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <Badge className={`${status.color} gap-1`}>
                          <StatusIcon className="h-3 w-3" />
                          {item.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-4">
                        <code className="text-xs bg-muted px-2 py-1 rounded">
                          {item.transactionRef || "—"}
                        </code>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="opacity-0 group-hover:opacity-100"
                          onClick={() => setSelectedTx(item)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      </td>
                    </tr>
                  );
                })}
                {(!requests || requests.length === 0) && (
                  <tr>
                    <td colSpan={6} className="text-center py-12">
                      <div className="flex flex-col items-center justify-center text-muted-foreground">
                        <History className="h-12 w-12 mb-3 opacity-20" />
                        <p className="text-base font-medium text-foreground">No transactions yet</p>
                        <p className="text-sm">Your withdrawal history will appear here</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Transaction Details Modal */}
      {selectedTx && (
        <Dialog open={!!selectedTx} onOpenChange={(open) => !open && setSelectedTx(null)}>
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-xl">
                Transaction Details
                <Badge className={`${getStatusBadge(selectedTx.status).color} ml-2`}>
                  {selectedTx.status}
                </Badge>
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6 py-4">
              <div className="flex justify-between items-center p-4 bg-muted/30 rounded-xl border border-border/50">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Withdrawal Amount</p>
                  <p className="text-3xl font-bold tracking-tight text-foreground">
                    ETB {selectedTx.amount.toLocaleString()}
                  </p>
                </div>
                <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <ArrowDownToLine className="h-6 w-6 text-emerald-600" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" /> Requested On
                  </p>
                  <p className="font-medium text-sm">
                    {format(new Date(selectedTx.requestedAt), "MMM dd, yyyy • hh:mm a")}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> Processed On
                  </p>
                  <p className="font-medium text-sm">
                    {selectedTx.processedAt 
                      ? format(new Date(selectedTx.processedAt), "MMM dd, yyyy • hh:mm a") 
                      : "Pending"}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Landmark className="h-4 w-4 text-muted-foreground" />
                  Destination Bank
                </h4>
                <div className="grid grid-cols-2 gap-4 bg-muted/20 p-3 rounded-lg border border-border/30">
                  <div>
                    <p className="text-xs text-muted-foreground">Bank Name</p>
                    <p className="text-sm font-medium">{selectedTx.bankName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Account Number</p>
                    <p className="text-sm font-medium font-mono">{selectedTx.accountNumber}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground">Account Holder</p>
                    <p className="text-sm font-medium">{selectedTx.accountName}</p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Transaction Reference</p>
                  <p className="font-mono text-sm font-medium">
                    {selectedTx.transactionRef || "—"}
                  </p>
                </div>
              </div>

              {selectedTx.adminNotes && (
                <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900 rounded-lg p-4 space-y-2 mt-4">
                  <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300 flex items-center gap-2">
                    <Info className="h-4 w-4" />
                    Notes from Admin
                  </h4>
                  <p className="text-sm text-blue-700/90 dark:text-blue-400/90 whitespace-pre-wrap leading-relaxed">
                    {selectedTx.adminNotes}
                  </p>
                </div>
              )}
            </div>
            
            <DialogFooter className="sm:justify-between">
              <Button type="button" variant="ghost" onClick={() => setSelectedTx(null)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

    </div>
  );
}