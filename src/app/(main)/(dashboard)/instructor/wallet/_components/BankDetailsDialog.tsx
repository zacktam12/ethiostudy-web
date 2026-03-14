"use client";

import React, { useState } from "react";
import { Landmark, Building2, Shield } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSaveBankDetails } from "@/features/payouts/hooks/usePayouts";

const ETHIOPIAN_BANKS = [
  "Commercial Bank of Ethiopia (CBE)",
  "Awash Bank",
  "Dashen Bank",
  "Bank of Abyssinia",
  "Cooperative Bank of Oromia",
  "Zemen Bank",
  "Oromia International Bank",
  "Berhan International Bank",
  "Telebirr",
  "CBE Birr",
  "M-Pesa"
];

interface BankDetailsFormProps {
  wallet: any;
  onSaved: () => void;
}

function BankDetailsForm({ wallet, onSaved }: BankDetailsFormProps) {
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

interface BankDetailsDialogProps {
  wallet: any;
  hasBankDetails: boolean;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BankDetailsDialog({ wallet, hasBankDetails, isOpen, onOpenChange }: BankDetailsDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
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
        <BankDetailsForm wallet={wallet} onSaved={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
