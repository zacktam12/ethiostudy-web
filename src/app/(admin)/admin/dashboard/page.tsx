"use client";

import { useAdminStats } from "@/features/admin/hooks/useAdminStats";
import { useAdminCourses } from "@/features/admin/hooks/useAdminCourses";
import { useAdminVerifications } from "@/features/admin/hooks/useAdminVerifications";
import RoleGuard from "@/features/auth/components/RoleGuard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  UserCheck,
  FileClock,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Loader2,
  DollarSign,
  Activity,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { format } from "date-fns";
import { getFileUrl, cn, formatNumber, formatCurrency } from "@/lib/utils";
import { useAdminAnalytics } from "@/features/admin/hooks/useAdminAnalytics";
import { RevenueTrendChart } from "../analytics/components/RevenueTrendChart";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: pendingCoursesData, isLoading: coursesLoading } =
    useAdminCourses({ status: "PENDING_REVIEW", limit: 5 });
  const { data: verifications, isLoading: verificationsLoading } =
    useAdminVerifications({ limit: 5 });
  const { data: analyticsData, isLoading: analyticsLoading } =
    useAdminAnalytics(undefined, undefined, "monthly");

  const pendingCoursesCount = pendingCoursesData?.pagination.total ?? 0;

  const pendingVerificationsCount =
    verifications?.pagination?.total ??
    verifications?.verifications?.filter(
      (v) =>
        v.status.toLowerCase() === "pending" ||
        v.status.toLowerCase() === "pending_review",
    )?.length ??
    0;

  const isLoading =
    statsLoading || coursesLoading || verificationsLoading || analyticsLoading;

  return (
    <RoleGuard allowedRoles={["ADMIN"]}>
      <div className="space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="w-full md:w-auto">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Admin Overview
            </h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Monitor system performance, moderation queues, and user growth.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-3 md:gap-6 grid-cols-2 lg:grid-cols-4">
          <Card className="pt-3 md:pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 z-10 relative px-4 md:px-6">
              <CardTitle className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Total Users
              </CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative px-4 md:px-6 pb-4 md:pb-6">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                {analyticsLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  formatNumber(
                    (analyticsData?.platformStats.totalStudents ?? 0) +
                      (analyticsData?.platformStats.totalTeachers ?? 0),
                  )
                )}
              </div>
              <p
                className={cn(
                  "text-[10px] md:text-xs font-medium mt-1 flex items-center",
                  (stats?.growth.users || 0) >= 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-600 dark:text-red-400",
                )}
              >
                {(stats?.growth.users || 0) >= 0 ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {(stats?.growth.users || 0) > 0 ? "+" : ""}
                {stats?.growth.users || 0}%
                <span className="hidden sm:inline ml-1 text-muted-foreground/70">vs last month</span>
              </p>
            </CardContent>
            <div className="absolute right-3 md:right-6 top-3 md:top-6 p-1.5 md:p-3 text-white bg-blue-500 rounded-md md:rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Users className="h-3.5 w-3.5 md:h-5 md:w-5" />
            </div>
          </Card>

          <Card className="pt-3 md:pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 z-10 relative px-4 md:px-6">
              <CardTitle className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Instructors
              </CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative px-4 md:px-6 pb-4 md:pb-6">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                {analyticsLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  formatNumber(analyticsData?.platformStats.totalTeachers ?? 0)
                )}
              </div>
              <p className="text-[10px] md:text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                Verified
              </p>
            </CardContent>
            <div className="absolute right-3 md:right-6 top-3 md:top-6 p-1.5 md:p-3 text-white bg-purple-500 rounded-md md:rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <UserCheck className="h-3.5 w-3.5 md:h-5 md:w-5" />
            </div>
          </Card>

          <Card className="pt-3 md:pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 z-10 relative px-4 md:px-6">
              <CardTitle className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Pending
              </CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative px-4 md:px-6 pb-4 md:pb-6">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                {statsLoading || coursesLoading || verificationsLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  formatNumber(pendingCoursesCount + pendingVerificationsCount)
                )}
              </div>
              <p className="text-[10px] md:text-xs text-amber-600 dark:text-amber-400 font-medium mt-1 flex items-center">
                Review Required
              </p>
            </CardContent>
            <div className="absolute right-3 md:right-6 top-3 md:top-6 p-1.5 md:p-3 text-white bg-amber-500 rounded-md md:rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <FileClock className="h-3.5 w-3.5 md:h-5 md:w-5" />
            </div>
          </Card>

          <Card className="pt-3 md:pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-1 md:pb-2 z-10 relative px-4 md:px-6">
              <CardTitle className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Revenue
              </CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative px-4 md:px-6 pb-4 md:pb-6">
              <div className="text-xl md:text-2xl font-bold text-foreground">
                {analyticsLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  formatCurrency(analyticsData?.platformStats.totalRevenue ?? 0)
                )}
              </div>
              <p
                className={cn(
                  "text-[10px] md:text-xs font-medium mt-1 flex items-center",
                  (stats?.growth.revenue || 0) >= 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-600 dark:text-red-400",
                )}
              >
                {(stats?.growth.revenue || 0) >= 0 ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {(stats?.growth.revenue || 0) > 0 ? "+" : ""}
                {stats?.growth.revenue || 0}%
              </p>
            </CardContent>
            <div className="absolute right-3 md:right-6 top-3 md:top-6 p-1.5 md:p-3 text-white bg-green-500 rounded-md md:rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <DollarSign className="h-3.5 w-3.5 md:h-5 md:w-5" />
            </div>
          </Card>
        </div>

        {/* Chart Range */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {analyticsLoading || !analyticsData ? (
              <Card className="h-full min-h-[350px] flex items-center justify-center border-border/50 bg-card">
                <Loader2 className="animate-spin text-muted-foreground" />
              </Card>
            ) : (
              <RevenueTrendChart
                data={analyticsData.revenueTrend}
                totalRevenue={analyticsData.platformStats.totalRevenue}
                comparison={analyticsData.platformStats.comparison}
              />
            )}
          </div>

          {/* Pending Teacher Verifications Block from Mockup */}
          <div className="lg:col-span-1 ">
            <Card className="bg-primary/5 dark:bg-blue-950/20 h-full border-border/50 shadow-sm rounded-2xl flex flex-col items-start justify-start overflow-hidden transition-colors hover:shadow-md">
              <div className="px-5 pt-6 md:px-8 md:pt-8 pb-4 w-full">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg p-2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shrink-0">
                    <UserCheck className="h-5 w-5" />
                  </div>

                  <h3 className="text-base md:text-lg font-bold text-foreground leading-tight">
                    Pending Teacher
                    <span className="hidden md:inline"><br /></span>
                    <span className="md:hidden"> </span>
                    Verifications
                  </h3>
                </div>
                <p className="text-[11px] md:text-xs text-muted-foreground leading-relaxed mt-3 mb-2 md:mb-4">
                  There are{" "}
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    {pendingVerificationsCount} new teachers
                  </span>{" "}
                  awaiting profile verification.
                </p>
              </div>

              <div className="w-full mt-auto">
                {/* Pending Teachers List */}
                <div className="flex flex-col border-y border-border/50 divide-y divide-border/50 bg-muted/20">
                  {verificationsLoading ? (
                    <div className="p-8 flex justify-center">
                      <Loader2 className="animate-spin text-primary" />
                    </div>
                  ) : verifications?.verifications?.length === 0 ? (
                    <div className="p-8 text-center text-xs text-muted-foreground">
                      No pending verifications
                    </div>
                  ) : (
                    verifications?.verifications
                      ?.slice(0, 3)
                      .map((verification) => {
                        const teacher = verification.teacher;
                        const firstName =
                          teacher?.user?.firstName ||
                          (teacher as any)?.name?.split(" ")[0] ||
                          "?";
                        const lastName =
                          teacher?.user?.lastName ||
                          (teacher as any)?.name?.split(" ")[1] ||
                          "";
                        const fullName = teacher?.user
                          ? `${teacher.user.firstName} ${teacher.user.lastName}`
                          : (teacher as any)?.name || "Unknown User";
                        const documentType =
                          verification.documentType?.replace(/_/g, " ") ||
                          "Unknown Document";

                        return (
                          <div
                            key={verification.id}
                            className="flex items-center justify-between px-5 md:px-6 py-3 hover:bg-muted/50 transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-[10px] shrink-0">
                                {firstName[0]}
                                {lastName[0]}
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-foreground truncate">
                                  {fullName}
                                </p>
                                <p className="text-[10px] text-muted-foreground capitalize truncate">
                                  {documentType}
                                </p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 text-muted-foreground hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                              asChild
                            >
                              <Link
                                href={`/admin/teacher-verification/${verification.id}`}
                              >
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                            </Button>
                          </div>
                        );
                      })
                  )}
                </div>

                <div className="px-6 py-4 bg-muted/30">
                  <Button
                    variant="link"
                    asChild
                    className="p-0 h-auto text-blue-600 dark:text-blue-400 text-xs font-bold group"
                  >
                    <Link href="/admin/teacher-verification">
                      View Verification Queue{" "}
                      <ArrowRight className="h-3 w-3 ml-1 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Dashboard Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
          {/* Recent Course Moderation */}
          <Card className="border-border/50 shadow-sm rounded-2xl overflow-hidden bg-card transition-all hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between bg-card py-5 px-6 border-b border-border/50">
              <CardTitle className="text-base font-bold text-foreground">
                Pending Course Moderation
              </CardTitle>
              <Button
                variant="link"
                size="sm"
                asChild
                className="text-primary font-bold p-0 h-auto"
              >
                <Link href="/admin/course-moderation">View All</Link>
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              {coursesLoading ? (
                <div className="p-12 flex justify-center">
                  <Loader2 className="animate-spin text-primary" />
                </div>
              ) : (
                <>
                  {/* Table View with Horizontal Scroll */}
                  <div className="overflow-x-auto">
                    <div className="min-w-[800px]">
                      <Table className="w-full text-left border-collapse">
                        <TableHeader>
                          <TableRow className="bg-muted/50 border-b border-border/50">
                            <TableHead className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                              Course Title
                            </TableHead>
                            <TableHead className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                              Instructor
                            </TableHead>
                            <TableHead className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                              Category
                            </TableHead>
                            <TableHead className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                              Submission Date
                            </TableHead>
                            <TableHead className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                              Action
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody className="divide-y divide-border/50">
                          {pendingCoursesData?.courses.map((course) => (
                            <TableRow
                              key={course.id}
                              className="hover:bg-muted/50 transition-colors group"
                            >
                              <TableCell className="px-6 py-4">
                                <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 rounded-lg bg-muted border border-border/50 flex flex-shrink-0 items-center justify-center overflow-hidden">
                                    {course.thumbnailUrl || course.thumbnail ? (
                                      <img
                                        src={getFileUrl(
                                          course.thumbnailUrl || course.thumbnail,
                                        )}
                                        alt={course.title}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <div className="w-full h-full bg-muted opacity-50" />
                                    )}
                                  </div>
                                  <p className="text-sm font-semibold text-foreground max-w-[200px] truncate">
                                    {course.title}
                                  </p>
                                </div>
                              </TableCell>
                              <TableCell className="px-6 py-4">
                                <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">
                                  {course.teacher.name}
                                </span>
                              </TableCell>
                              <TableCell className="px-6 py-4">
                                <Badge
                                  variant="outline"
                                  className="bg-muted/50 text-muted-foreground border-border/50 px-2 py-0.5 font-bold text-[9px] tracking-widest uppercase"
                                >
                                  {course.category || "UNSPECIFIED"}
                                </Badge>
                              </TableCell>
                              <TableCell className="px-6 py-4">
                                <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">
                                  {format(
                                    new Date(course.createdAt),
                                    "MMM dd, yyyy",
                                  )}
                                </span>
                              </TableCell>
                              <TableCell className="px-6 py-4">
                                <Button
                                  variant="link"
                                  className="text-primary font-bold p-0 h-auto"
                                  asChild
                                >
                                  <Link
                                    href={`/admin/course-moderation/${course.id}`}
                                  >
                                    Review
                                  </Link>
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                          {(!pendingCoursesData?.courses ||
                            pendingCoursesData.courses.length === 0) && (
                            <TableRow>
                              <TableCell
                                colSpan={5}
                                className="p-12 text-center text-muted-foreground text-sm"
                              >
                                No courses pending moderation
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </RoleGuard>
  );
}
