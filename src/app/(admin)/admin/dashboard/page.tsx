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
  Loader2, 
  DollarSign, 
  Activity,
  ArrowRight,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { format } from "date-fns";
import { getFileUrl, cn } from "@/lib/utils";
import { DashboardRevenueChart } from "./components/DashboardRevenueChart";
import { RevenueTrendChart } from "../analytics/components/RevenueTrendChart";
import { adminAnalyticsMock } from "../analytics/mocks/adminAnalyticsMock";

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: courses, isLoading: coursesLoading } = useAdminCourses({ limit: 5 });
  const { data: verifications, isLoading: verificationsLoading } = useAdminVerifications({ limit: 5 });
  const data = adminAnalyticsMock.data;

  const isLoading = statsLoading || coursesLoading || verificationsLoading;

  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <div className="space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Admin Overview</h1>
            <p className="text-muted-foreground mt-1">Monitor system performance, moderation queues, and user growth.</p>
          </div>
          <div className="flex gap-3">
             <Button variant="outline" size="sm" className="hidden md:flex gap-2">
                <Activity className="h-4 w-4" /> System Logs
             </Button>
             <Button size="sm" variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 border">
                Generate Report
             </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">
                {statsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : stats?.totalUsers.toLocaleString() || "0"}
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                +{stats?.growth.users || 0}% this month
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-blue-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Users className="h-5 w-5" />
            </div>
          </Card>

          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Instructors</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">
                 {statsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : stats?.activeInstructors.toLocaleString() || "0"}
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                Verified Educators
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-purple-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <UserCheck className="h-5 w-5" />
            </div>
          </Card>

          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">
                 {statsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (stats?.pendingCourses || 0) + (stats?.pendingVerifications || 0)}
              </div>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-1 flex items-center">
                Actions Required
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-amber-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <FileClock className="h-5 w-5" />
            </div>
          </Card>

          <Card className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative">
              <div className="text-2xl font-bold text-foreground">
                 {statsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : `ETB ${stats?.totalRevenue.toLocaleString() || "0"}`}
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center">
                 <TrendingUp className="h-3 w-3 mr-1" />
                 +{stats?.growth.revenue || 0}% growth
              </p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-green-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <DollarSign className="h-5 w-5" />
            </div>
          </Card>
        </div>

        {/* Chart Range */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2">
        <RevenueTrendChart data={data.revenueTrend} totalRevenue={data.platformStats.totalRevenue} />
           </div>
           
           {/* Pending Teacher Verifications Block from Mockup */}
           <div className="lg:col-span-1 ">
             <Card className="bg-primary/5 dark:bg-blue-950/20 h-full border-border/50 shadow-sm rounded-2xl flex flex-col items-start justify-start overflow-hidden transition-colors hover:shadow-md">
               <div className="px-8 pt-8 pb-4 w-full">
                <div className="flex items-center gap-4">
                <div className="bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg p-2 w-12 h-12 flex items-center justify-center">
                  <UserCheck className="h-5 w-5"/>
                </div>
                 
                 <h3 className="text-lg font-bold mb-2 text-foreground">Pending Teacher<br/>Verifications</h3>
                 </div>
                 <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                   There are <span className="font-bold text-blue-600 dark:text-blue-400">12 new teachers</span> awaiting profile verification and document review.
                 </p>
               </div>
               
               <div className="w-full mt-auto">
                 {/* Mock Pending Teachers List */}
                 <div className="flex flex-col border-y border-border/50 divide-y divide-border/50 bg-muted/20">
                   {[
                     { name: "Yared Tesfaye", type: "ID & Credentials" },
                     { name: "Liya Kebede", type: "Degree Certificate" },
                     { name: "Dawit Alemu", type: "Resume Review" }
                   ].map((teacher, i) => (
                     <div key={i} className="flex items-center justify-between px-6 py-3 hover:bg-muted/50 transition-colors">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-[10px]">
                           {teacher.name.split(' ').map(n => n[0]).join('')}
                         </div>
                         <div>
                           <p className="text-xs font-bold text-foreground">{teacher.name}</p>
                           <p className="text-[10px] text-muted-foreground">{teacher.type}</p>
                         </div>
                       </div>
                       <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20" asChild>
                         <Link href="/admin/teacher-verification">
                           <ArrowRight className="h-3 w-3" />
                         </Link>
                       </Button>
                     </div>
                   ))}
                 </div>
                 
                 <div className="px-6 py-4 bg-muted/30">
                   <Button variant="link" asChild className="p-0 h-auto text-blue-600 dark:text-blue-400 text-xs font-bold group">
                     <Link href="/admin/teacher-verification">
                       View Verification Queue <ArrowRight className="h-3 w-3 ml-1 transition-transform group-hover:translate-x-1" />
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
               <Button variant="link" size="sm" asChild className="text-primary font-bold p-0 h-auto">
                 <Link href="/admin/course-moderation">
                    View All
                 </Link>
               </Button>
             </CardHeader>
             <CardContent className="p-0 overflow-x-auto">
               {coursesLoading ? (
                 <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>
               ) : (
                 <table className="w-full text-left border-collapse min-w-[700px]">
                   <thead>
                     <tr className="bg-muted/50 border-b border-border/50">
                       <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">Course Title</th>
                       <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">Instructor</th>
                       <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">Category</th>
                       <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">Submission Date</th>
                       <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">Action</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-border/50">
                     {courses?.courses.map((course, idx) => {
                       // Deterministic pseudo-random generation for mock category styles since real categories might not be populated in this specific API fetch
                       const hash = course.title.length + idx;
                       let catStyle = "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400";
                       let mockCategory = "Languages";
                       
                       if (hash % 3 === 1) {
                         catStyle = "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400";
                         mockCategory = "Agriculture";
                       } else if (hash % 3 === 2) {
                         catStyle = "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400";
                         mockCategory = "Business";
                       }

                       // Use real category if available, otherwise fallback to mock
                       const displayCategory = (course as any).category?.name || mockCategory;

                       return (
                         <tr key={course.id} className="hover:bg-muted/50 transition-colors group">
                           <td className="px-6 py-4">
                             <div className="flex items-center gap-4">
                               <div className="w-10 h-10 rounded-lg bg-muted border border-border/50 flex flex-shrink-0 items-center justify-center overflow-hidden">
                                 {(course.thumbnailUrl || course.thumbnail) ? (
                                   <img 
                                     src={getFileUrl(course.thumbnailUrl || course.thumbnail)} 
                                     alt={course.title} 
                                     className="w-full h-full object-cover" 
                                   />
                                 ) : (
                                   <div className="w-full h-full bg-muted opactiy-50" />
                                 )}
                               </div>
                               <p className="text-sm font-semibold text-foreground max-w-[200px] truncate">{course.title}</p>
                             </div>
                           </td>
                           <td className="px-6 py-4">
                             <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">{course.teacher.name}</span>
                           </td>
                           <td className="px-6 py-4">
                             <span className={cn("text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap", catStyle)}>
                               {displayCategory}
                             </span>
                           </td>
                           <td className="px-6 py-4">
                             <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">
                               {format(new Date(course.createdAt), "MMM dd, yyyy")}
                             </span>
                           </td>
                           <td className="px-6 py-4">
                             <Button variant="link" className="text-primary font-bold p-0 h-auto" asChild>
                               <Link href={`/admin/course-moderation/${course.id}`}>Review</Link>
                             </Button>
                           </td>
                         </tr>
                       );
                     })}
                     {(!courses?.courses || courses.courses.length === 0) && (
                       <tr>
                         <td colSpan={5} className="p-12 text-center text-muted-foreground text-sm">
                           No courses pending moderation
                         </td>
                       </tr>
                     )}
                   </tbody>
                 </table>
               )}
             </CardContent>
           </Card>
        </div>
      </div>
    </RoleGuard>
  );
}
