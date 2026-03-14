"use client";

import { Building2, Shield } from "lucide-react";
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

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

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

const bankDetailsSchema = z.object({
  bankName: z.string().min(1, "Please select a bank"),
  accountName: z.string().min(3, "Account name must be at least 3 characters"),
  accountNumber: z.string().min(1, "Account number is required"),
  confirmAccountNumber: z.string().min(1, "Please confirm your account number"),
}).refine((data) => data.accountNumber === data.confirmAccountNumber, {
  message: "Account numbers don't match",
  path: ["confirmAccountNumber"],
}).refine((data) => {
  // Common Banks: 13 digits
  const isWallet = ["Telebirr", "CBE Birr", "M-Pesa"].includes(data.bankName);
  if (!isWallet) {
    return /^\d{13}$/.test(data.accountNumber);
  }
  
  // Telebirr & CBE Birr: 10 digits starting with 09
  if (["Telebirr", "CBE Birr"].includes(data.bankName)) {
    return /^09\d{8}$/.test(data.accountNumber);
  }
  
  // M-Pesa: 10 digits starting with 07
  if (data.bankName === "M-Pesa") {
    return /^07\d{8}$/.test(data.accountNumber);
  }
  
  return true;
}, {
  message: "Invalid account number format for the selected bank/wallet",
  path: ["accountNumber"],
});

type BankDetailsFormValues = z.infer<typeof bankDetailsSchema>;

function BankDetailsForm({ wallet, onSaved }: BankDetailsFormProps) {
  const { mutate, isPending } = useSaveBankDetails();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<BankDetailsFormValues>({
    resolver: zodResolver(bankDetailsSchema),
    defaultValues: {
      bankName: wallet?.savedBankName || "",
      accountName: wallet?.savedAccountName || "",
      accountNumber: wallet?.savedAccountNumber || "",
      confirmAccountNumber: wallet?.savedAccountNumber || "",
    }
  });

  const selectedBank = watch("bankName");

  const onSubmit = (data: BankDetailsFormValues) => {
    mutate({ 
      bankName: data.bankName, 
      accountName: data.accountName, 
      accountNumber: data.accountNumber 
    }, {
      onSuccess: () => onSaved()
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="bankName" className="text-sm font-medium">
          Bank Name <span className="text-red-500">*</span>
        </Label>
        <Select 
          value={selectedBank} 
          onValueChange={(val) => {
            setValue("bankName", val, { shouldValidate: true });
          }}
        >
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
        {errors.bankName && (
          <p className="text-xs text-red-500 font-medium">{errors.bankName.message}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="accountName" className="text-sm font-medium">
          Account Holder Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="accountName"
          {...register("accountName")}
          placeholder="As it appears on your bank account"
          className="h-11"
        />
        {errors.accountName ? (
          <p className="text-xs text-red-500 font-medium">{errors.accountName.message}</p>
        ) : (
          <p className="text-xs text-muted-foreground mt-1">
            Enter your full name exactly as it appears on your bank account
          </p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="accountNumber" className="text-sm font-medium">
          Account Number / Phone <span className="text-red-500">*</span>
        </Label>
        <Input
          id="accountNumber"
          {...register("accountNumber")}
          placeholder={["Telebirr", "CBE Birr", "M-Pesa"].includes(selectedBank) ? "09xxxxxxxx" : "1000123456789"}
          className="h-11 font-mono"
          maxLength={16}
        />
        {errors.accountNumber && (
          <p className="text-xs text-red-500 font-medium">{errors.accountNumber.message}</p>
        )}
        {selectedBank && !errors.accountNumber && (
          <p className="text-[10px] text-muted-foreground">
            {["Telebirr", "CBE Birr"].includes(selectedBank) && "Required: 10 digits starting with 09"}
            {selectedBank === "M-Pesa" && "Required: 10 digits starting with 07"}
            {!["Telebirr", "CBE Birr", "M-Pesa"].includes(selectedBank) && "Required: Exactly 13 digits"}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmAccountNumber" className="text-sm font-medium">
          Confirm Account Number <span className="text-red-500">*</span>
        </Label>
        <Input
          id="confirmAccountNumber"
          {...register("confirmAccountNumber")}
          placeholder="Re-enter account number"
          className="h-11 font-mono"
          maxLength={16}
        />
        {errors.confirmAccountNumber && (
          <p className="text-xs text-red-500 font-medium">{errors.confirmAccountNumber.message}</p>
        )}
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
