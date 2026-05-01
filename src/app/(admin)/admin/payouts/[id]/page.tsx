"use client";

import { use, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import RoleGuard from "@/features/auth/components/RoleGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  XCircle, 
  User, 
  Mail, 
  Building2, 
  CreditCard,
  FileText,
  Calendar,
  AlertCircle,
  Loader2,
  AlertTriangle,
  Copy,
  Check
} from "lucide-react";
import { useAllPayoutRequests, useUpdatePayoutStatus } from "@/features/payouts/hooks/useAdminPayouts";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { cn, getAvatarUrl } from "@/lib/utils";

export default function PayoutDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const payoutId = resolvedParams.id;
  
  const { data: requests, isLoading } = useAllPayoutRequests();
  const { mutate: updateStatus, isPending: isUpdating } = useUpdatePayoutStatus();
  
  const [actionType, setActionType] = useState<'APPROVE' | 'PAY' | 'REJECT' | null>(null);
  const [adminNotes, setAdminNotes] = useState("");
  const [transactionRef, setTransactionRef] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const payout = requests?.find((p) => p.id === payoutId);

  const openActionDialog = (type: 'APPROVE' | 'PAY' | 'REJECT') => {
    setActionType(type);
    setAdminNotes(payout?.adminNotes || "");
    setTransactionRef(payout?.transactionRef || "");
  };

  const confirmAction = () => {
    if (!payoutId || !actionType) return;
    
    let targetStatus: 'APPROVED' | 'PAID' | 'REJECTED';
    if (actionType === 'APPROVE') targetStatus = 'APPROVED';
    else if (actionType === 'PAY') targetStatus = 'PAID';
    else targetStatus = 'REJECTED';
    
    updateStatus(
      { 
        id: payoutId, 
        data: { 
          status: targetStatus, 
          adminNotes: adminNotes || undefined, 
          transactionRef: transactionRef || undefined 
        } 
      },
      {
        onSuccess: () => {
          setActionType(null);
        }
      }
    );
  };

  if (isLoading) {
    return (
      <RoleGuard allowedRoles={['ADMIN']}>
        <div className="flex flex-col items-center justify-center p-12 h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mb-4" />
          <p className="text-muted-foreground">Loading payout details...</p>
        </div>
      </RoleGuard>
    );
  }

  if (!payout) {
    return (
      <RoleGuard allowedRoles={['ADMIN']}>
        <div className="flex flex-col items-center justify-center p-12 text-center h-[60vh]">
          <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold tracking-tight">Payout Not Found</h2>
          <p className="text-muted-foreground mt-2 max-w-sm">
            We couldn't find a payout request matching ID "{payoutId}".
          </p>
          <Button asChild className="mt-6" variant="outline">
            <Link href="/admin/payouts">
               <ArrowLeft className="mr-2 h-4 w-4" /> Back to Payouts
            </Link>
          </Button>
        </div>
      </RoleGuard>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PAID":
        return <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-emerald-200/50 py-1.5 px-3"><CheckCircle className="w-4 h-4 mr-1.5" /> Paid</Badge>;
      case "PENDING":
        return <Badge className="bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 border-amber-200/50 py-1.5 px-3"><Clock className="w-4 h-4 mr-1.5" /> Pending Review</Badge>;
      case "APPROVED":
        return <Badge className="bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 border-blue-200/50 py-1.5 px-3"><Clock className="w-4 h-4 mr-1.5 animate-pulse" /> Approved</Badge>;
      case "REJECTED":
        return <Badge className="bg-red-500/10 text-red-600 hover:bg-red-500/20 border-red-200/50 py-1.5 px-3"><XCircle className="w-4 h-4 mr-1.5" /> Rejected</Badge>;
      default:
        return <Badge variant="outline" className="py-1.5 px-3">{status}</Badge>;
    }
  };

  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <div className="space-y-4 pb-12 max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild className="-ml-2 text-muted-foreground">
            <Link href="/admin/payouts">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Payouts
            </Link>
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 px-1 md:px-0">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Payout Details
            </h1>
            <div className="text-muted-foreground flex flex-wrap items-center font-mono text-[10px] md:text-sm gap-1 bg-muted/50 md:bg-transparent p-2 md:p-0 rounded-lg">
              <FileText className="h-3 w-3 md:h-4 md:w-4 mr-1 shrink-0" /> 
              <span className="truncate max-w-[200px] md:max-w-none">{payout.id}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-muted-foreground/50 hover:text-foreground transition-colors shrink-0"
                onClick={() => copyToClipboard(payout.id, 'payout-id')}
              >
                {copiedId === 'payout-id' ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
              </Button>
            </div>
          </div>
          <div className="flex flex-row items-center justify-between lg:justify-end gap-4 p-4 rounded-2xl md:p-0 ">
            <div className="lg:text-right">
              <p className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">Amount Requested</p>
              <p className="text-xl md:text-3xl font-bold text-foreground">ETB {payout.amount.toLocaleString()}</p>
            </div>
            <div className="shrink-0">
              {getStatusBadge(payout.status)}
            </div>
          </div>
        </div>

        {payout.status !== "PENDING" || payout.adminNotes ? (
          <Card className={cn(
            "pt-6 border shadow-sm overflow-hidden",
            payout.status === "PAID" && "bg-emerald-50/50 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900",
            payout.status === "APPROVED" && "bg-blue-50/50 border-blue-100 dark:bg-blue-950/20 dark:border-blue-900",
            payout.status === "REJECTED" && "bg-red-50/50 border-red-100 dark:bg-red-950/20 dark:border-red-900",
            payout.status === "PENDING" && "bg-amber-50/30 border-amber-100 dark:bg-amber-950/10 dark:border-amber-900"
          )}>
            <CardContent className="p-6 space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-3 rounded-xl shadow-sm",
                    payout.status === "PAID" && "bg-emerald-500 text-white",
                    payout.status === "APPROVED" && "bg-blue-500 text-white",
                    payout.status === "REJECTED" && "bg-red-500 text-white",
                    payout.status === "PENDING" && "bg-amber-500 text-white"
                  )}>
                    {payout.status === "PAID" && <CheckCircle className="h-6 w-6" />}
                    {payout.status === "APPROVED" && <Clock className="h-6 w-6" />}
                    {payout.status === "REJECTED" && <XCircle className="h-6 w-6" />}
                    {payout.status === "PENDING" && <AlertCircle className="h-6 w-6" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">
                      {payout.status === "PAID" && "Payout Completed"}
                      {payout.status === "APPROVED" && "Payout Approved"}
                      {payout.status === "REJECTED" && "Payout Rejected"}
                      {payout.status === "PENDING" && "Pending Review"}
                    </h3>
                    <p className="text-sm text-foreground/80 mt-1">
                      {payout.status === "PAID" && "This payout has been successfully processed and funds have been transferred."}
                      {payout.status === "APPROVED" && "This request is approved. Once you have transferred the funds, mark it as paid."}
                      {payout.status === "REJECTED" && "This request was rejected. The instructor has been notified and funds returned to their balance."}
                      {payout.status === "PENDING" && "This request is pending review. Please verify the details and take action below."}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                      {payout.processedAt && (
                        <p className="text-sm text-muted-foreground flex items-center">
                          <Calendar className="h-3.5 w-3.5 mr-1.5" />
                          Processed: {format(new Date(payout.processedAt), "MMM dd, yyyy 'at' hh:mm a")}
                        </p>
                      )}
                      {!payout.processedAt && payout.status === "PENDING" && (
                         <p className="text-sm text-muted-foreground flex items-center">
                           <Clock className="h-3.5 w-3.5 mr-1.5" />
                           Waiting for admin review
                         </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                    {payout.status === "PENDING" && (
                      <>
                        <Button 
                          onClick={() => openActionDialog('APPROVE')} 
                          className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          Approve Request
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={() => openActionDialog('REJECT')} 
                          className="flex-1 sm:flex-none border-red-200 text-red-600 hover:bg-red-50"
                        >
                          Reject
                        </Button>
                      </>
                    )}
                    {payout.status === "APPROVED" && (
                      <>
                        <Button 
                          onClick={() => openActionDialog('PAY')} 
                          className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-700 text-white"
                        >
                          Mark as Paid
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={() => openActionDialog('REJECT')} 
                          className="flex-1 sm:flex-none border-red-200 text-red-600 hover:bg-red-50"
                        >
                          Reject
                        </Button>
                      </>
                    )}
                </div>
              </div>

              {payout.adminNotes && (
                <div className="bg-white/50 dark:bg-black/20 p-4 rounded-xl border border-border/50 shadow-inner">
                  <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                    <FileText className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Reviewer Notes</span>
                  </div>
                  <p className="text-sm italic leading-relaxed text-foreground/90">
                    "{payout.adminNotes}"
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <Card className="pt-6 bg-blue-50/50 border-blue-100 shadow-sm">
             <CardContent className="p-4 flex items-center justify-between">
                <p className="text-sm font-medium text-blue-800">No review activity recorded yet.</p>
                <div className="flex gap-2">
                   <Button onClick={() => openActionDialog('APPROVE')} size="sm">Approve</Button>
                   <Button variant="outline" onClick={() => openActionDialog('REJECT')} size="sm">Reject</Button>
                </div>
             </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-sm pt-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center">
                <User className="w-5 h-5 mr-2 text-muted-foreground" />
                Instructor Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 mb-2">
                <Avatar className="h-12 w-12 border border-border/50 text-lg font-bold">
                  <AvatarImage src={getAvatarUrl(payout.teacher.user.avatar)} alt={payout.teacher.user.firstName} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {payout.teacher.user.firstName[0]}{payout.teacher.user.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg">{payout.teacher.user.firstName} {payout.teacher.user.lastName}</p>
                  <Button variant="link" className="p-0 h-auto text-xs text-blue-600" asChild>
                    <Link href={`/admin/teachers/${payout.teacherId}`}>
                      View Full Profile
                    </Link>
                  </Button>
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm">
                  <span className="text-muted-foreground font-medium">Email:</span>
                  <div className="sm:col-span-2 flex items-center">
                    <Mail className="w-3.5 h-3.5 mr-1.5 text-muted-foreground shrink-0" />
                    <span className="truncate">{payout.teacher.user.email}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 ml-2 text-muted-foreground/50 hover:text-foreground transition-colors shrink-0"
                      onClick={() => copyToClipboard(payout.teacher.user.email, 'email')}
                    >
                      {copiedId === 'email' ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm pt-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center">
                <Building2 className="w-5 h-5 mr-2 text-muted-foreground" />
                Payment Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm">
                  <span className="text-muted-foreground font-medium">Method:</span>
                  <span className="sm:col-span-2 font-medium">{payout.bankName}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm">
                  <span className="text-muted-foreground font-medium">Account Name:</span>
                  <span className="sm:col-span-2">{payout.accountName}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm">
                  <span className="text-muted-foreground font-medium">Account No:</span>
                  <div className="sm:col-span-2 font-mono flex items-center">
                    <CreditCard className="w-3.5 h-3.5 mr-1.5 text-muted-foreground shrink-0" />
                    {payout.accountNumber}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 ml-2 text-muted-foreground/50 hover:text-foreground transition-colors shrink-0"
                      onClick={() => copyToClipboard(payout.accountNumber, 'account-no')}
                    >
                      {copiedId === 'account-no' ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm">
                  <span className="text-muted-foreground font-medium">Requested On:</span>
                  <span className="sm:col-span-2">
                    {format(new Date(payout.requestedAt), "MMMM dd, yyyy 'at' hh:mm a")}
                  </span>
                </div>
                {payout.status === "PAID" && payout.transactionRef && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm">
                    <span className="text-muted-foreground font-medium">Reference:</span>
                    <div className="sm:col-span-2 font-mono text-emerald-600 flex items-center">
                      <span className="truncate">{payout.transactionRef}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 ml-2 text-emerald-600/50 hover:text-emerald-600 transition-colors shrink-0"
                        onClick={() => copyToClipboard(payout.transactionRef!, 'ref')}
                      >
                        {copiedId === 'ref' ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Dialog */}
          <Dialog open={!!actionType} onOpenChange={(open) => !open && setActionType(null)}>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle className="text-xl flex items-center gap-2">
                  {actionType === 'APPROVE' && (
                    <>
                      <CheckCircle className="h-5 w-5 text-blue-500" />
                      Approve Payout
                    </>
                  )}
                  {actionType === 'PAY' && (
                    <>
                      <CheckCircle className="h-5 w-5 text-emerald-500" />
                      Mark as Paid
                    </>
                  )}
                  {actionType === 'REJECT' && (
                    <>
                      <XCircle className="h-5 w-5 text-red-500" />
                      Reject Payout
                    </>
                  )}
                </DialogTitle>
                <DialogDescription>
                  {actionType === 'APPROVE' && "This will approve the payout for processing."}
                  {actionType === 'PAY' && "Confirm that the funds have been transferred."}
                  {actionType === 'REJECT' && "This will reject the request and return funds to balance."}
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Instructor</span>
                    <span className="font-medium">{payout.teacher.user.firstName} {payout.teacher.user.lastName}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Amount</span>
                    <span className="font-bold text-lg text-foreground">ETB {payout.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Bank</span>
                    <span className="font-medium">{payout.bankName}</span>
                  </div>
                </div>

                {actionType === 'PAY' && (
                  <div className="space-y-2">
                    <Label htmlFor="ref" className="text-sm font-medium">
                      Transaction Reference <span className="text-muted-foreground text-xs">(Optional)</span>
                    </Label>
                    <Input
                      id="ref"
                      value={transactionRef}
                      onChange={(e) => setTransactionRef(e.target.value)}
                      placeholder="e.g., CHAPA-12345, Bank Transfer Ref"
                      className="h-11"
                    />
                    <p className="text-xs text-muted-foreground">
                      Add the transaction ID for tracking purposes
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-sm font-medium">
                    Admin Notes <span className="text-muted-foreground text-xs">(Optional)</span>
                  </Label>
                  <Textarea
                    id="notes"
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="Add any notes about this action..."
                    className="min-h-[100px]"
                  />
                </div>

                {actionType === 'REJECT' && (
                  <Alert variant="destructive" className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Warning</AlertTitle>
                    <AlertDescription className="text-xs">
                      Rejecting will notify the instructor and return funds to their available balance.
                    </AlertDescription>
                  </Alert>
                )}
              </div>

              <DialogFooter className="sm:justify-start">
                <Button
                  variant="outline"
                  onClick={() => setActionType(null)}
                  className="w-full sm:w-auto"
                >
                  Cancel
                </Button>
                <Button
                  onClick={confirmAction}
                  disabled={isUpdating}
                  className={`w-full sm:w-auto ${actionType === 'APPROVE' ? 'bg-blue-600 hover:bg-blue-700' :
                      actionType === 'PAY' ? 'bg-emerald-600 hover:bg-emerald-700' :
                        'bg-red-600 hover:bg-red-700'
                    }`}
                >
                  {isUpdating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      {actionType === 'APPROVE' && 'Approve Payout'}
                      {actionType === 'PAY' && 'Mark as Paid'}
                      {actionType === 'REJECT' && 'Reject Request'}
                    </>
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
      </div>
    </RoleGuard>
  );
}
