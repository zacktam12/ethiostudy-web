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
  ChevronRight
} from "lucide-react";

interface Instructor {
  name: string;
  email: string;
  avatar: string;
}

interface Payout {
  id: string;
  instructor: Instructor;
  amount: number;
  method: string;
  accountNumber: string;
  status: string;
  date: string;
}

interface PayoutsTableProps {
  data: Payout[];
}

export function PayoutsTable({ data }: PayoutsTableProps) {
  const [filter, setFilter] = useState("PENDING");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter and search logic
  const filteredData = data.filter((payout) => {
    const matchesFilter = filter === "ALL" || payout.status === filter;
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      payout.instructor.name.toLowerCase().includes(searchLower) ||
      payout.id.toLowerCase().includes(searchLower) ||
      payout.method.toLowerCase().includes(searchLower);
      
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

  // Reset page to 1 when filters change
  const handleFilterChange = (status: string) => {
    setFilter(status);
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border-emerald-200/50"><CheckCircle className="w-3 h-3 mr-1" /> Completed</Badge>;
      case "PENDING":
        return <Badge className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border-amber-200/50"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
      case "PROCESSING":
        return <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-200/50"><Clock className="w-3 h-3 mr-1 animate-spin-slow" /> Processing</Badge>;
      case "REJECTED":
        return <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-200/50"><XCircle className="w-3 h-3 mr-1" /> Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 px-6 pt-6 pb-2">
        {/* Search Bar */}
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by instructor name, ID, or method..."
            className="pl-10 h-10 w-full bg-muted/30 border-border/60 focus:bg-background transition-colors rounded-full shadow-sm"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        
        {/* Status Filters */}
        <div className="flex items-center p-1 bg-muted/40 rounded-full border border-border/50 shadow-sm overflow-x-auto w-full lg:w-auto hide-scrollbar">
          {["ALL", "PENDING", "PROCESSING", "COMPLETED", "REJECTED"].map((status) => (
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
              {status === "ALL" ? "All Requests" : status.charAt(0) + status.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Table Content */}
      <div className="border-y overflow-hidden bg-card">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="font-bold">Transaction ID</TableHead>
              <TableHead className="font-bold">Instructor</TableHead>
              <TableHead className="font-bold">Account Info</TableHead>
              <TableHead className="font-bold text-right">Amount</TableHead>
              <TableHead className="font-bold border-l pl-4">Status</TableHead>
              <TableHead className="font-bold text-right">Date</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.map((payout) => (
              <TableRow key={payout.id} className="hover:bg-muted/50 transition-colors">
                <TableCell className="font-medium font-mono text-sm text-foreground">
                  <Link href={`/admin/payouts/${payout.id}`} className="hover:underline text-primary">
                    {payout.id}
                  </Link>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium text-foreground">{payout.instructor.name}</p>
                    <p className="text-xs text-muted-foreground">{payout.instructor.email}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium text-foreground">{payout.method}</p>
                    <p className="text-xs text-muted-foreground font-mono">{payout.accountNumber}</p>
                  </div>
                </TableCell>
                <TableCell className="text-right font-bold text-foreground">
                  ETB {payout.amount.toLocaleString()}
                </TableCell>
                <TableCell className="border-l pl-4">
                  {getStatusBadge(payout.status)}
                </TableCell>
                <TableCell className="text-right text-muted-foreground whitespace-nowrap text-sm">
                  {format(new Date(payout.date), "MMM dd, yyyy")}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                        <Link href={`/admin/payouts/${payout.id}`} className="cursor-pointer w-full">
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {payout.status === "PENDING" && (
                        <>
                          <DropdownMenuItem className="text-blue-600">
                            Process Payout
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            Reject Payout
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {paginatedData.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <Search className="h-8 w-8 mb-2 opacity-20" />
                    <p>No payouts found matching your criteria.</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-2">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{startIndex + 1}</span> to <span className="font-medium text-foreground">{Math.min(startIndex + itemsPerPage, filteredData.length)}</span> of <span className="font-medium text-foreground">{filteredData.length}</span> results
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="h-8 w-8 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Previous page</span>
            </Button>
            <div className="text-sm font-medium px-2">
              Page {currentPage} of {totalPages}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="h-8 w-8 p-0"
            >
              <ChevronRight className="h-4 w-4" />
              <span className="sr-only">Next page</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
