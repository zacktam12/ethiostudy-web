"use client";

import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  MoreHorizontal, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Copy,
  Check,
  CreditCard,
  Building2,
  Mail,
  User,
  ExternalLink
} from "lucide-react";
import { AdminPayoutRequest } from "@/features/payouts/types";
import { useUpdatePayoutStatus } from "@/features/payouts/hooks/useAdminPayouts";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { cn, getAvatarUrl } from "@/lib/utils";

interface StatusConfig {
  label: string;
  color: string;
  icon: any;
  animate?: boolean;
}

const STATUS_CONFIG: Record<string, StatusConfig> = {
  PAID: {
    label: "Paid",
    color: "bg-emerald-500/10 text-emerald-600 border-emerald-200/50",
    icon: CheckCircle,
  },
  PENDING: {
    label: "Pending",
    color: "bg-amber-500/10 text-amber-600 border-amber-200/50",
    icon: Clock,
  },
  APPROVED: {
    label: "Approved",
    color: "bg-blue-500/10 text-blue-600 border-blue-200/50",
    icon: Clock,
    animate: true,
  },
  REJECTED: {
    label: "Rejected",
    color: "bg-red-500/10 text-red-600 border-red-200/50",
    icon: XCircle,
  },
};

interface PayoutsTableProps {
  data: AdminPayoutRequest[];
}

export function PayoutsTable({ data }: PayoutsTableProps) {
  const router = useRouter();
  const [filter, setFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  const { mutate: updateStatus, isPending: isUpdating } = useUpdatePayoutStatus();
  
  const [actionPayout, setActionPayout] = useState<AdminPayoutRequest | null>(null);
  const [actionType, setActionType] = useState<'APPROVE' | 'PAY' | 'REJECT' | null>(null);
  
  const [adminNotes, setAdminNotes] = useState("");
  const [transactionRef, setTransactionRef] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter and search logic
  const filteredData = data.filter((payout) => {
    const matchesFilter = filter === "ALL" || payout.status === filter;
    const searchLower = searchQuery.toLowerCase();
    const instructorName = `${payout.teacher.user.firstName} ${payout.teacher.user.lastName}`.toLowerCase();
    
    const matchesSearch = 
      instructorName.includes(searchLower) ||
      payout.id.toLowerCase().includes(searchLower) ||
      payout.bankName.toLowerCase().includes(searchLower);
      
    return matchesFilter && matchesSearch;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleFilterChange = (status: string) => {
    setFilter(status);
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };
  
  const openActionDialog = (payout: AdminPayoutRequest, type: 'APPROVE' | 'PAY' | 'REJECT') => {
    setActionPayout(payout);
    setActionType(type);
    setAdminNotes("");
    setTransactionRef("");
  };

  const confirmAction = () => {
    if (!actionPayout || !actionType) return;
    
    let targetStatus: 'APPROVED' | 'PAID' | 'REJECTED';
    if (actionType === 'APPROVE') targetStatus = 'APPROVED';
    else if (actionType === 'PAY') targetStatus = 'PAID';
    else targetStatus = 'REJECTED';
    
    updateStatus(
      { 
        id: actionPayout.id, 
        data: { 
          status: targetStatus, 
          adminNotes: adminNotes || undefined, 
          transactionRef: transactionRef || undefined 
        } 
      },
      {
        onSuccess: () => {
          setActionPayout(null);
          setActionType(null);
        }
      }
    );
  };

  const getStatusBadge = (status: string) => {
    const config = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG] || {
      label: status,
      color: "bg-muted text-muted-foreground",
      icon: Clock,
      animate: false,
    };
    const Icon = config.icon;
    
    return (
      <Badge className={cn("gap-1.5 font-medium shadow-none border", config.color)}>
        <Icon className={cn("w-3.5 h-3.5", config.animate && "animate-pulse")} />
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 px-6 pb-2">
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, ID, or bank..."
            className="pl-10 h-10 w-full bg-muted/30 border-border/60 focus:bg-background transition-colors rounded-full shadow-sm"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        
        <div className="flex items-center p-1 bg-muted/40 rounded-full border border-border/50 shadow-sm overflow-x-auto w-full lg:w-auto hide-scrollbar">
          {["ALL", "PENDING", "APPROVED", "PAID", "REJECTED"].map((status) => (
            <button
              key={status}
              onClick={() => handleFilterChange(status)}
              className={`
                px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap
                ${filter === status 
                  ? "bg-background text-foreground shadow-sm ring-1 ring-border/50" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }
              `}
            >
              {status === "ALL" ? "All" : status.charAt(0) + status.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card border-y overflow-hidden">
        <div className="overflow-x-auto [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:bg-muted-foreground/20 [&::-webkit-scrollbar-track]:bg-transparent">
          <div className="min-w-[1000px]">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow className="hover:bg-transparent">
                <TableHead className="py-4 pl-6 font-semibold text-foreground uppercase tracking-wider text-[11px]">Instructor</TableHead>
                <TableHead className="py-4 font-semibold text-foreground uppercase tracking-wider text-[11px]">Amount</TableHead>
                <TableHead className="py-4 font-semibold text-foreground uppercase tracking-wider text-[11px]">Bank Info</TableHead>
                <TableHead className="py-4 font-semibold text-foreground uppercase tracking-wider text-[11px]">Status</TableHead>
                <TableHead className="py-4 font-semibold text-foreground uppercase tracking-wider text-[11px]">Requested Date</TableHead>
                <TableHead className="py-4 font-semibold text-foreground uppercase tracking-wider text-[11px]">ID / Ref</TableHead>
                <TableHead className="py-4 pr-6 text-right font-semibold text-foreground uppercase tracking-wider text-[11px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((payout) => (
                <TableRow 
                  key={payout.id} 
                  className="hover:bg-primary/[0.02] cursor-pointer group transition-colors duration-200"
                  onClick={() => router.push(`/admin/payouts/${payout.id}`)}
                >
                  <TableCell className="py-4 pl-6">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border border-border/50 text-xs font-bold">
                        <AvatarImage src={getAvatarUrl(payout.teacher.user.avatar)} alt={payout.teacher.user.firstName} />
                        <AvatarFallback className="bg-primary/5 text-primary">
                          {payout.teacher.user.firstName[0]}{payout.teacher.user.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <Link 
                          href={`/admin/teachers/${payout.teacherId}`}
                          className="font-semibold text-foreground leading-tight hover:text-primary transition-colors hover:underline underline-offset-2"
                        >
                          {payout.teacher.user.firstName} {payout.teacher.user.lastName}
                        </Link>
                        <span className="text-xs text-muted-foreground flex items-center mt-0.5">
                          <Mail className="w-3 h-3 mr-1 opacity-70" />
                          {payout.teacher.user.email}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-foreground text-sm">
                        ETB {payout.amount.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-muted-foreground uppercase font-medium tracking-wide">Withdrawal</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex flex-col relative group/bank">
                      <div className="flex items-center gap-1.5 font-medium text-foreground text-sm">
                        <Building2 className="w-3.5 h-3.5 text-muted-foreground" />
                        {payout.bankName}
                      </div>
                      <div className="flex items-center gap-1 mt-1 font-mono text-xs text-muted-foreground">
                        <CreditCard className="w-3 h-3" />
                        {payout.accountNumber}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-5 w-5 ml-1 opacity-0 group-hover/bank:opacity-100 transition-opacity"
                          onClick={(e) => copyToClipboard(payout.accountNumber, `bank-${payout.id}`, e)}
                        >
                          {copiedId === `bank-${payout.id}` ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    {getStatusBadge(payout.status)}
                  </TableCell>
                  <TableCell className="py-4 text-muted-foreground text-sm">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 opacity-60" />
                      {format(new Date(payout.requestedAt), "MMM dd, yyyy")}
                    </div>
                  </TableCell>
                  <TableCell className="py-4 font-mono text-[10px] text-muted-foreground">
                    <div className="flex flex-col">
                      <span className="text-foreground">ID: {payout.id.slice(0, 8)}...</span>
                      {payout.transactionRef && (
                        <span className="text-emerald-600 flex items-center mt-0.5">
                          Ref: {payout.transactionRef}
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="py-4 pr-6 text-right">
                    <div className="flex items-center justify-end" onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary transition-colors" asChild>
                        <Link href={`/admin/payouts/${payout.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[180px]">
                          <DropdownMenuLabel>Payout Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => router.push(`/admin/payouts/${payout.id}`)}>
                            <Eye className="mr-2 h-4 w-4" /> View Full Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => router.push(`/admin/teachers/${payout.teacherId}`)}>
                            <User className="mr-2 h-4 w-4" /> View Teacher Profile
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          
                          {payout.status === "PENDING" && (
                            <>
                              <DropdownMenuItem className="text-blue-600 focus:text-blue-600 focus:bg-blue-50" onClick={() => openActionDialog(payout, 'APPROVE')}>
                                <CheckCircle className="mr-2 h-4 w-4" /> Approve Request
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600 focus:text-red-600 focus:bg-red-50" onClick={() => openActionDialog(payout, 'REJECT')}>
                                <XCircle className="mr-2 h-4 w-4" /> Reject Request
                              </DropdownMenuItem>
                            </>
                          )}
                          
                          {payout.status === "APPROVED" && (
                            <>
                              <DropdownMenuItem className="text-emerald-600 focus:text-emerald-600 focus:bg-emerald-50" onClick={() => openActionDialog(payout, 'PAY')}>
                                <CheckCircle className="mr-2 h-4 w-4" /> Mark as Paid
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600 focus:text-red-600 focus:bg-red-50" onClick={() => openActionDialog(payout, 'REJECT')}>
                                <XCircle className="mr-2 h-4 w-4" /> Reject Request
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {paginatedData.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="h-[300px] text-center">
                    <div className="flex flex-col items-center justify-center max-w-[280px] mx-auto">
                      <div className="p-4 rounded-full bg-muted/40 mb-4 animate-in zoom-in-50 duration-500">
                        <Search className="h-8 w-8 text-muted-foreground opacity-30" />
                      </div>
                      <h3 className="font-bold text-lg text-foreground mb-1">No results matching your filters</h3>
                      <p className="text-muted-foreground text-sm">
                        Try adjusting your search terms or filter criteria to find what you are looking for.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          </div>
        </div>
      </div>

      {totalPages > 0 && (
        <div className="flex items-center justify-between px-6 py-4">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{startIndex + 1}</span>–<span className="font-semibold text-foreground">{Math.min(startIndex + itemsPerPage, filteredData.length)}</span> of <span className="font-semibold text-foreground">{filteredData.length}</span> payouts
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="h-9 px-3 gap-1 shadow-sm transition-all active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <div className="flex items-center justify-center min-w-[32px] h-9 text-sm font-bold bg-muted/50 rounded-md border text-foreground">
              {currentPage}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="h-9 px-3 gap-1 shadow-sm transition-all active:scale-95"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
      
      {/* Action Dialog */}
      <Dialog open={!!actionPayout} onOpenChange={(open) => !open && setActionPayout(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {actionType === 'APPROVE' && "Approve Payout"}
              {actionType === 'PAY' && "Mark Payout as Paid"}
              {actionType === 'REJECT' && "Reject Payout"}
            </DialogTitle>
            <DialogDescription>
              {actionType === 'APPROVE' && "This will approve the payout for internal processing."}
              {actionType === 'PAY' && "This confirms the funds have been transferred successfully."}
              {actionType === 'REJECT' && "This will reject the request and return funds to the instructor's balance."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="bg-muted p-3 rounded-md text-sm">
              <p><strong>Instructor:</strong> {actionPayout?.teacher.user.firstName} {actionPayout?.teacher.user.lastName}</p>
              <p><strong>Amount:</strong> ETB {actionPayout?.amount.toLocaleString()}</p>
            </div>
            
            {actionType === 'PAY' && (
              <div className="grid gap-2">
                <Label htmlFor="ref">Transaction Reference</Label>
                <Input 
                  id="ref" 
                  value={transactionRef} 
                  onChange={(e) => setTransactionRef(e.target.value)} 
                  placeholder="e.g. CHAPA-12345" 
                />
              </div>
            )}
            
            <div className="grid gap-2">
              <Label htmlFor="notes">Admin Notes (Optional)</Label>
              <Textarea 
                id="notes" 
                value={adminNotes} 
                onChange={(e) => setAdminNotes(e.target.value)} 
                placeholder="Add a note about this action..." 
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setActionPayout(null)}>Cancel</Button>
            <Button 
              disabled={isUpdating} 
              onClick={confirmAction}
              className={
                actionType === 'APPROVE' ? "bg-blue-600 hover:bg-blue-700 text-white" :
                actionType === 'PAY' ? "bg-emerald-600 hover:bg-emerald-700 text-white" :
                "bg-red-600 hover:bg-red-700 text-white"
              }
            >
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {actionType === 'APPROVE' && "Approve"}
              {actionType === 'PAY' && "Mark Paid"}
              {actionType === 'REJECT' && "Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
