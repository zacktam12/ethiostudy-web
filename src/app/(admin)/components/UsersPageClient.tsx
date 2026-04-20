"use client";

import { useState, useMemo, useEffect } from "react";
import { Search, UserPlus, Users, UserCog, ChevronRight, ChevronLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const mockUsers = [
  {
    id: "u1",
    name: "Selamawit Kebede",
    email: "selam.k@example.com",
    avatar: "/avatars/woman-1.jpg",
    role: "Student",
    status: "Active",
    joined: "Oct 12, 2023",
  },
  {
    id: "u2",
    name: "Dawit Tesfaye",
    email: "d.tesfaye@ethio.edu",
    avatar: "/avatars/man-1.jpg",
    role: "Teacher",
    status: "Active",
    joined: "Sep 28, 2023",
  },
  {
    id: "u3",
    name: "Mekdes Ayele",
    email: "m.ayele@outlook.com",
    avatar: "/avatars/woman-2.jpg",
    role: "Student",
    status: "Suspended",
    joined: "Aug 05, 2023",
  },
  {
    id: "u4",
    name: "Kidus Yohannes",
    email: "kidus.y@ethio.edu",
    avatar: "/avatars/man-2.jpg",
    role: "Admin",
    status: "Active",
    joined: "Jun 19, 2023",
  },
  ...Array.from({ length: 16 }, (_, i) => ({
    id: `u${i + 5}`,
    name: `User ${i + 5}`,
    email: `user${i + 5}@example.com`,
    avatar: `/avatars/placeholder-${(i % 5) + 1}.jpg`,
    role: ["Student", "Teacher", "Admin"][i % 3] as "Student" | "Teacher" | "Admin",
    status: ["Active", "Suspended"][i % 2] as "Active" | "Suspended",
    joined: "Mar 15, 2024",
  })),
];

type User = typeof mockUsers[number];
type Role = "All Roles" | "Admin" | "Teacher" | "Student";
type Status = "All Status" | "Active" | "Suspended";

export default function UsersPageClient() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role>("All Roles");
  const [statusFilter, setStatusFilter] = useState<Status>("All Status");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, roleFilter, statusFilter]);

  const filteredUsers = useMemo(() => {
    return mockUsers.filter((user) => {
      const matchesSearch =
        !search ||
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole = roleFilter === "All Roles" || user.role === roleFilter;
      const matchesStatus = statusFilter === "All Status" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [search, roleFilter, statusFilter]);

  const totalUsers = filteredUsers.length;
  const totalPages = Math.ceil(totalUsers / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalUsers);
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    const allSelectedOnPage = paginatedUsers.every((u) => selectedIds.has(u.id));

    if (allSelectedOnPage) {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        paginatedUsers.forEach((u) => next.delete(u.id));
        return next;
      });
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        paginatedUsers.forEach((u) => next.add(u.id));
        return next;
      });
    }
  };

  const changeRole = (id: string, newRole: User["role"]) => {
    alert(`Would update user ${id} role to ${newRole}`);
  };

  const toggleStatus = (id: string, current: User["status"]) => {
    const next = current === "Active" ? "Suspended" : "Active";
    alert(`Would ${next.toLowerCase()} user ${id}`);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Users</h1>
          <p className="text-muted-foreground mt-1">
            Manage, monitor and audit all student and teacher accounts.
          </p>
        </div>
        <Button className="gap-2">
          <UserPlus className="h-4 w-4" />
          Add New User
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        <UserStatCard title="Total Users" value="12,480" change="+12%" icon={<Users className="h-5 w-5" />} color="bg-blue-500" />
        <UserStatCard title="Active Now" value="1,240" change="+5.2%" icon={<UserCog className="h-5 w-5" />} color="bg-emerald-500" />
        <UserStatCard title="New Registrations (30d)" value="450" isNew icon={<UserPlus className="h-5 w-5" />} color="bg-amber-500" />
      </div>

      {/* Filters */}
      <Card className="border-border/50 shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <Select value={roleFilter} onValueChange={(v) => setRoleFilter(v as Role)}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="All Roles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Roles">All Roles</SelectItem>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Teacher">Teacher</SelectItem>
                  <SelectItem value="Student">Student</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as Status)}>
                <SelectTrigger className="w-full sm:w-40">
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

      {/* Users Table */}
      <Card className="border-border/50 shadow-sm overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between bg-muted/40 border-b border-border/50 py-4 px-6">
          <CardTitle className="text-base font-semibold">User List</CardTitle>
          <Button variant="outline" size="sm" onClick={() => alert("Export feature coming soon")}>
            Export
          </Button>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-225">
              <thead>
                <tr className="border-b border-border/50 bg-muted/30">
                  <th className="w-12 px-6 py-4 text-left">
                    <input
                      type="checkbox"
                      checked={selectedIds.size === paginatedUsers.length && paginatedUsers.length > 0}
                      onChange={toggleSelectAll}
                      className="h-4 w-4 rounded border-input"
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    User Details
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Role
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Joined Date
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-16 text-center text-muted-foreground">
                      No users found matching your filters.
                    </td>
                  </tr>
                ) : paginatedUsers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-16 text-center text-muted-foreground">
                      No users on this page.{" "}
                      <Button
                        variant="link"
                        className="text-primary hover:underline p-0 h-auto"
                        onClick={() => setCurrentPage(1)}
                      >
                        Go to first page
                      </Button>
                    </td>
                  </tr>
                ) : (
                  paginatedUsers.map((user) => {
                    const isSelected = selectedIds.has(user.id);
                    return (
                      <tr
                        key={user.id}
                        className={cn(
                          "hover:bg-muted/50 transition-colors",
                          isSelected && "bg-muted/70"
                        )}
                      >
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelect(user.id)}
                            className="h-4 w-4 rounded border-input"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-muted shrink-0" />
                            <div>
                              <div className="font-medium text-foreground">{user.name}</div>
                              <div className="text-sm text-muted-foreground">{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <Select value={user.role} onValueChange={(v) => changeRole(user.id, v as User["role"])}>
                            <SelectTrigger className="h-8 w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Student">Student</SelectItem>
                              <SelectItem value="Teacher">Teacher</SelectItem>
                              <SelectItem value="Admin">Admin</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="px-6 py-4">
                          <Badge
                            variant="outline"
                            className={cn(
                              "font-medium px-3 py-1",
                              user.status === "Active"
                                ? "bg-emerald-500/10 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-800/50"
                                : "bg-red-500/10 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-800/50"
                            )}
                          >
                            {user.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{user.joined}</td>
                        <td className="px-6 py-4 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            className={cn(
                              user.status === "Active"
                                ? "text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                                : "text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                            )}
                            onClick={() => toggleStatus(user.id, user.status)}
                          >
                            {user.status === "Active" ? "Suspend" : "Activate"}
                          </Button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Dynamic Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-border/50 text-sm text-muted-foreground bg-muted/20 gap-4">
            <div className="text-center sm:text-left">
              Showing <span className="font-medium">{startIndex + 1}</span> to{" "}
              <span className="font-medium">{endIndex}</span> of{" "}
              <span className="font-medium">{totalUsers.toLocaleString()}</span> users
            </div>

            {totalPages > 1 && (
              <div className="flex items-center gap-1 flex-wrap justify-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                {generatePageNumbers(currentPage, totalPages).map((page, idx) => (
                  <Button
                    key={idx}
                    variant={page === currentPage ? "default" : "outline"}
                    size="icon"
                    className={cn(
                      "h-8 w-8",
                      page === currentPage && "bg-orange-600 hover:bg-orange-600 text-white border-orange-600"
                    )}
                    disabled={page === "..."}
                    onClick={() => typeof page === "number" && setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                ))}

                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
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
    <Card className="pt-5 border-border/50 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
      <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent className="z-10 relative">
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p className={cn(
            "text-xs font-medium mt-1 flex items-center",
            isNew ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400"
          )}>
            {isNew ? null : <span className="mr-1">↑</span>}
            {change}
          </p>
        )}
      </CardContent>
      <div className={`absolute right-6 top-6 p-3 text-white ${color} rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
    </Card>
  );
}

function generatePageNumbers(current: number, total: number): (number | string)[] {
  const delta = 2;
  const range: number[] = [];
  const rangeWithDots: (number | string)[] = [];
  let l: number | undefined;

  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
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