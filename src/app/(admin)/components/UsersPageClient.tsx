"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Search,
  UserPlus,
  Users,
  UserCog,
  ChevronRight,
  ChevronLeft,
  TrendingUp,
  TrendingDown,
  MoreVertical,
  Shield,
  UserX,
  UserCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useUsers } from "@/features/admin/hooks/useUsers";
import {
  useSuspendUser,
  useUnsuspendUser,
  usePromoteUserToAdmin,
} from "@/features/admin/hooks/useUserActions";
import { useAdminStats } from "@/features/admin/hooks/useAdminStats";
import { useAdminAnalytics } from "@/features/admin/hooks/useAdminAnalytics";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";

type Role = "All Roles" | "Admin" | "Teacher" | "Student";
type Status = "All Status" | "Active" | "Suspended";

export default function UsersPageClient() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role>("All Roles");
  const [statusFilter, setStatusFilter] = useState<Status>("All Status");
  const [currentPage, setCurrentPage] = useState(1);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: "status" | "promote" | null;
    user: any | null;
    newValue: any;
  }>({
    isOpen: false,
    type: null,
    user: null,
    newValue: null,
  });

  const pageSize = 10;

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(handler);
  }, [search]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, roleFilter, statusFilter]);

  const { data: usersData, isLoading: usersLoading } = useUsers({
    page: currentPage,
    limit: pageSize,
    search: debouncedSearch || undefined,
    role: roleFilter !== "All Roles" ? roleFilter.toUpperCase() : undefined,
    isSuspended: statusFilter === "Suspended" ? true : undefined,
  });

  const { data: statsData } = useAdminStats();
  const { data: analyticsData } = useAdminAnalytics(
    undefined,
    undefined,
    "monthly",
  );

  const { data: suspendedData } = useUsers({
    isSuspended: "true",
    limit: 1,
  });

  const { data: instructorsData } = useUsers({
    role: "TEACHER",
    limit: 1,
  });

  const suspendMutation = useSuspendUser();
  const unsuspendMutation = useUnsuspendUser();
  const promoteUserMutation = usePromoteUserToAdmin();

  const totalUsers = usersData?.pagination?.total || 0;
  const totalPages = usersData?.pagination?.totalPages || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalUsers);

  const paginatedUsers = useMemo(() => {
    if (!usersData?.users) return [];
    if (statusFilter === "Active") {
      return usersData.users.filter((user: any) => !user.isSuspended);
    }
    return usersData.users;
  }, [usersData?.users, statusFilter]);

  const instructorsCount =
    analyticsData?.platformStats?.totalTeachers ??
    instructorsData?.pagination?.total ??
    0;
  const allUsersCount = analyticsData?.platformStats
    ? analyticsData.platformStats.totalStudents +
      analyticsData.platformStats.totalTeachers
    : totalUsers;

  const newRegistersCount = useMemo(() => {
    if (!usersData?.users) return 0;
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return usersData.users.filter(
      (u: any) => new Date(u.createdAt) >= thirtyDaysAgo,
    ).length;
  }, [usersData]);

  const suspendedCount = suspendedData?.pagination?.total || 0;

  const toggleStatus = (user: any) => {
    setConfirmModal({
      isOpen: true,
      type: "status",
      user,
      newValue: user.isSuspended ? "Active" : "Suspended",
    });
  };

  const promoteToAdmin = (user: any) => {
    setConfirmModal({
      isOpen: true,
      type: "promote",
      user,
      newValue: "Admin",
    });
  };

  const handleConfirm = () => {
    if (!confirmModal.user) return;

    if (confirmModal.type === "status") {
      if (confirmModal.newValue === "Suspended") {
        suspendMutation.mutate(confirmModal.user.id);
      } else {
        unsuspendMutation.mutate(confirmModal.user.id);
      }
    } else if (confirmModal.type === "promote") {
      promoteUserMutation.mutate(confirmModal.user.id);
    }

    setConfirmModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="space-y-6 pb-10 px-0 sm:px-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 px-4 sm:px-0">
        <div className="w-full md:w-auto">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Users
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Manage, monitor and audit all student and teacher accounts.
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-3 md:gap-6 grid-cols-2 lg:grid-cols-4 px-4 sm:px-0">
        <UserStatCard
          title="All Users"
          value={allUsersCount.toLocaleString()}
          icon={<Users className="h-3.5 w-3.5 md:h-5 md:w-5" />}
          color="bg-blue-500"
        />
        <UserStatCard
          title="Instructors"
          value={instructorsCount.toLocaleString()}
          icon={<UserCog className="h-3.5 w-3.5 md:h-5 md:w-5" />}
          color="bg-emerald-500"
        />
        <UserStatCard
          title="New (30d)"
          value={newRegistersCount.toString()}
          isNew
          icon={<UserPlus className="h-3.5 w-3.5 md:h-5 md:w-5" />}
          color="bg-amber-500"
        />
        <UserStatCard
          title="Suspended"
          value={suspendedCount.toString()}
          icon={<Users className="h-3.5 w-3.5 md:h-5 md:w-5" />}
          color="bg-red-500"
        />
      </div>

      {/* Filters */}
      <div className="px-4 sm:px-0">
        <Card className="border-border/50 shadow-sm overflow-hidden">
          <CardContent className="p-4 md:p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 h-11 lg:h-10"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Select
                  value={roleFilter}
                  onValueChange={(v) => setRoleFilter(v as Role)}
                >
                  <SelectTrigger className="w-full sm:w-40 h-11 lg:h-10">
                    <SelectValue placeholder="All Roles" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Roles">All Roles</SelectItem>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Teacher">Teacher</SelectItem>
                    <SelectItem value="Student">Student</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={statusFilter}
                  onValueChange={(v) => setStatusFilter(v as Status)}
                >
                  <SelectTrigger className="w-full sm:w-40 h-11 lg:h-10">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Status">All Status</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Users Table */}
      <Card className="border-border/50 shadow-sm overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between bg-muted/40 border-b border-border/50 py-4 px-6">
          <CardTitle className="text-base font-semibold">User List</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => alert("Export feature coming soon")}
          >
            Export
          </Button>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <div className="min-w-[1000px]">
              <Table className="w-full text-left border-collapse">
                <TableHeader>
                  <TableRow className="bg-muted/50 border-b border-border/50">
                    <TableHead className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                      User Details
                    </TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                      Role
                    </TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                      Status
                    </TableHead>
                    <TableHead className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                      Joined Date
                    </TableHead>
                    <TableHead className="px-6 py-4 text-right text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-border/50">
                  {usersLoading ? (
                    <TableRow>
                      <TableCell colSpan={5} className="py-16 text-center">
                        <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
                      </TableCell>
                    </TableRow>
                  ) : !paginatedUsers || paginatedUsers.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="py-16 text-center text-muted-foreground text-sm"
                      >
                        No users found matching your filters.
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedUsers.map((user: any) => (
                      <TableRow
                        key={user.id}
                        className="hover:bg-muted/50 transition-colors group"
                      >
                        <TableCell className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-muted shrink-0 flex items-center justify-center overflow-hidden font-bold text-muted-foreground border border-border/50">
                              {user.avatarUrl ? (
                                <img
                                  src={user.avatarUrl}
                                  alt={user.firstName}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span>
                                  {user.firstName?.[0]}
                                  {user.lastName?.[0]}
                                </span>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground truncate">
                                {user.firstName} {user.lastName}
                              </p>
                              <p className="text-sm text-muted-foreground truncate">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <Badge
                            variant="outline"
                            className="bg-muted/50 text-muted-foreground border-border/50 px-2 py-0.5 font-bold text-[10px] tracking-widest uppercase"
                          >
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <Badge
                            variant="outline"
                            className={cn(
                              "font-medium px-3 py-1 text-[10px] tracking-widest uppercase",
                              !user.isSuspended
                                ? "bg-emerald-500/10 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-800/50"
                                : "bg-red-500/10 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-800/50",
                            )}
                          >
                            {!user.isSuspended ? "Active" : "Suspended"}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">
                            {format(new Date(user.createdAt), "MMM dd, yyyy")}
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 rounded-full hover:bg-muted"
                              >
                                <MoreVertical className="h-4 w-4 text-muted-foreground" />
                                <span className="sr-only">Open menu</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              {user.role !== "ADMIN" && (
                                <DropdownMenuItem
                                  onClick={() => promoteToAdmin(user)}
                                  className="text-purple-600 focus:text-purple-700 focus:bg-purple-50 dark:focus:bg-purple-950/30 cursor-pointer"
                                  disabled={promoteUserMutation.isPending}
                                >
                                  <Shield className="mr-2 h-4 w-4" />
                                  <span>Promote to Admin</span>
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem
                                onClick={() => toggleStatus(user)}
                                className={cn(
                                  "cursor-pointer",
                                  !user.isSuspended
                                    ? "text-red-600 focus:text-red-700 focus:bg-red-50 dark:focus:bg-red-950/30"
                                    : "text-emerald-600 focus:text-emerald-700 focus:bg-emerald-50 dark:focus:bg-emerald-950/30"
                                )}
                                disabled={
                                  user.role === "ADMIN" ||
                                  suspendMutation.isPending ||
                                  unsuspendMutation.isPending
                                }
                              >
                                {!user.isSuspended ? (
                                  <>
                                    <UserX className="mr-2 h-4 w-4" />
                                    <span>Suspend User</span>
                                  </>
                                ) : (
                                  <>
                                    <UserCheck className="mr-2 h-4 w-4" />
                                    <span>Activate User</span>
                                  </>
                                )}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-border/50 text-sm text-muted-foreground bg-muted/20 gap-4">
            <div className="text-center sm:text-left">
              Showing <span className="font-medium">{startIndex + 1}</span> to{" "}
              <span className="font-medium">{endIndex}</span> of{" "}
              <span className="font-medium">{totalUsers.toLocaleString()}</span>{" "}
              users
            </div>

            {totalPages > 1 && (
              <div className="flex items-center gap-1 flex-wrap justify-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                {generatePageNumbers(currentPage, totalPages).map(
                  (page, idx) => (
                    <Button
                      key={idx}
                      variant={page === currentPage ? "default" : "outline"}
                      size="icon"
                      className={cn(
                        "h-8 w-8",
                        page === currentPage &&
                          "bg-orange-600 hover:bg-orange-600 text-white border-orange-600",
                      )}
                      disabled={page === "..."}
                      onClick={() =>
                        typeof page === "number" && setCurrentPage(page)
                      }
                    >
                      {page}
                    </Button>
                  ),
                )}

                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <AlertDialog
        open={confirmModal.isOpen}
        onOpenChange={(open) =>
          setConfirmModal((prev) => ({ ...prev, isOpen: open }))
        }
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold">
              {confirmModal.type === "status"
                ? "Confirm Status Change"
                : "Confirm Promotion to Admin"}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground pt-2">
              {confirmModal.type === "status" ? (
                <>
                  Are you sure you want to{" "}
                  <span
                    className={cn(
                      "font-bold uppercase",
                      confirmModal.newValue === "Active"
                        ? "text-emerald-600"
                        : "text-red-600",
                    )}
                  >
                    {confirmModal.newValue === "Active"
                      ? "Activate"
                      : "Suspend"}
                  </span>{" "}
                  account for{" "}
                  <span className="font-bold text-foreground">
                    {confirmModal.user?.firstName} {confirmModal.user?.lastName}
                  </span>
                  ?
                </>
              ) : (
                <>
                  Are you sure you want to promote{" "}
                  <span className="font-bold text-foreground">
                    {confirmModal.user?.firstName} {confirmModal.user?.lastName}
                  </span>{" "}
                  to{" "}
                  <span className="font-bold uppercase text-purple-600">
                    Admin
                  </span>
                  ? This will grant them full access to all admin-level
                  endpoints and dashboard capabilities.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6">
            <AlertDialogCancel className="font-bold">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirm}
              className={cn(
                "font-bold",
                confirmModal.type === "status" &&
                  confirmModal.newValue === "Suspended"
                  ? "bg-red-600 hover:bg-red-700 text-white"
                  : confirmModal.type === "promote"
                    ? "bg-purple-600 hover:bg-purple-700 text-white"
                    : "bg-primary hover:bg-primary/90",
              )}
              disabled={
                promoteUserMutation.isPending ||
                suspendMutation.isPending ||
                unsuspendMutation.isPending
              }
            >
              {confirmModal.type === "promote"
                ? "Promote to Admin"
                : "Confirm Changes"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function UserStatCard({
  title,
  value,
  change,
  isNew = false,
  icon,
  color,
}: {
  title: string;
  value: string;
  change?: string;
  isNew?: boolean;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <Card className="pt-3 md:pt-6 border-border/50 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
      <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 z-10 relative px-4 md:px-6">
        <CardTitle className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="z-10 relative px-4 md:px-6 pb-4 md:pb-6">
        <div className="text-xl md:text-2xl font-bold">{value}</div>
        {change && (
          <p
            className={cn(
              "text-[10px] md:text-xs font-medium mt-1 flex items-center",
              isNew
                ? "text-amber-600 dark:text-amber-400"
                : change.startsWith("-")
                  ? "text-red-600 dark:text-red-400"
                  : "text-emerald-600 dark:text-emerald-400",
            )}
          >
            {isNew ? null : change.startsWith("-") ? (
              <TrendingDown className="h-3 w-3 mr-1" />
            ) : (
              <TrendingUp className="h-3 w-3 mr-1" />
            )}
            {change.replace("-", "").replace("+", "")}
            <span className="hidden sm:inline ml-1 text-muted-foreground/70">
              vs last month
            </span>
          </p>
        )}
      </CardContent>
      <div
        className={`absolute right-3 md:right-6 top-3 md:top-6 p-1.5 md:p-3 text-white ${color} rounded-md md:rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
      >
        {icon}
      </div>
    </Card>
  );
}

function generatePageNumbers(
  current: number,
  total: number,
): (number | string)[] {
  const delta = 2;
  const range: number[] = [];
  const rangeWithDots: (number | string)[] = [];
  let l: number | undefined;

  for (let i = 1; i <= total; i++) {
    if (
      i === 1 ||
      i === total ||
      (i >= current - delta && i <= current + delta)
    ) {
      range.push(i);
    }
  }

  for (const i of range) {
    if (l) {
      if (i - l === 2) {
        rangeWithDots.push(l + 1);
      } else if (i - l !== 1) {
        rangeWithDots.push("...");
      }
    }
    rangeWithDots.push(i);
    l = i;
  }

  return rangeWithDots;
}
