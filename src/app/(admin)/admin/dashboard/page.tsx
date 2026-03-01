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
import { getFileUrl } from "@/lib/utils";

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: courses, isLoading: coursesLoading } = useAdminCourses({ limit: 5 });
  const { data: verifications, isLoading: verificationsLoading } = useAdminVerifications({ limit: 5 });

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
              <p className="text-xs text-muted-foreground mt-1">Verified Educators</p>
            </CardContent>
            <div className="absolute right-6 top-6 p-3 text-white bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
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
              <p className="text-xs text-amber-600 font-medium mt-1">Actions Required</p>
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
            <div className="absolute right-6 top-6 p-3 text-white bg-purple-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <DollarSign className="h-5 w-5" />
            </div>
          </Card>
        </div>

        {/* Dashboard Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           {/* Recent Course Moderation */}
           <Card className="border-border/50 shadow-sm rounded-2xl overflow-hidden bg-card transition-all hover:shadow-md">
             <CardHeader className="flex flex-row items-center justify-between bg-muted/30 border-b border-border/50 py-4">
               <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Course Moderation Queue
               </CardTitle>
               <Button variant="ghost" size="sm" asChild className="text-primary hover:text-primary hover:bg-primary/5 text-xs font-bold gap-1 group">
                 <Link href="/admin/course-moderation">
                    VIEW ALL <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                 </Link>
               </Button>
             </CardHeader>
             <CardContent className="p-0">
               {coursesLoading ? (
                 <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>
               ) : (
                 <div className="divide-y divide-border/50">
                    {courses?.courses.map((course) => (
                      <div key={course.id} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center overflow-hidden shrink-0">
                               {(course.thumbnailUrl || course.thumbnail) ? (
                                 <img 
                                   src={getFileUrl(course.thumbnailUrl || course.thumbnail)} 
                                   alt={course.title} 
                                   className="w-full h-full object-cover" 
                                 />
                               ) : (
                                 <span className="text-[10px] font-bold text-primary">ES</span>
                               )}
                            </div>
                            <div>
                               <p className="text-sm font-bold text-foreground line-clamp-1">{course.title}</p>
                               <p className="text-[10px] text-muted-foreground uppercase font-bold mt-0.5">{course.teacher.name}</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-3">
                            <span className="text-[10px] text-muted-foreground font-medium">
                               {format(new Date(course.createdAt), "MMM dd")}
                            </span>
                            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                         </div>
                      </div>
                    ))}
                    {(!courses?.courses || courses.courses.length === 0) && (
                      <div className="p-12 text-center text-muted-foreground text-sm">No courses pending moderation</div>
                    )}
                 </div>
               )}
             </CardContent>
           </Card>

           {/* Recent Teacher Verifications */}
           <Card className="border-border/50 shadow-sm rounded-2xl overflow-hidden bg-card transition-all hover:shadow-md">
             <CardHeader className="flex flex-row items-center justify-between bg-muted/30 border-b border-border/50 py-4">
               <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" />
                  Teacher Applications
               </CardTitle>
               <Button variant="ghost" size="sm" asChild className="text-primary hover:text-primary hover:bg-primary/5 text-xs font-bold gap-1 group">
                 <Link href="/admin/teacher-verification">
                    VIEW ALL <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                 </Link>
               </Button>
             </CardHeader>
             <CardContent className="p-0">
               {verificationsLoading ? (
                 <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>
               ) : (
                 <div className="divide-y divide-border/50">
                    {verifications?.verifications.map((v) => (
                      <div key={v.id} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-[10px] font-bold text-emerald-600">
                               {v.teacher.name.split(' ').map((n: string) => n[0]).join('')}
                            </div>
                            <div>
                               <p className="text-sm font-bold text-foreground line-clamp-1">{v.teacher.name}</p>
                               <p className="text-[10px] text-muted-foreground uppercase font-bold mt-0.5">{v.documentType}</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-3">
                            <span className="text-[10px] text-muted-foreground font-medium">
                               {format(new Date(v.submittedAt), "MMM dd")}
                            </span>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-primary hover:bg-primary/10" asChild>
                               <Link href={`/admin/teacher-verification/${v.id}`}>
                                 <ArrowRight className="h-4 w-4" />
                               </Link>
                            </Button>
                         </div>
                      </div>
                    ))}
                    {(!verifications?.verifications || verifications.verifications.length === 0) && (
                      <div className="p-12 text-center text-muted-foreground text-sm">No pending teacher applications</div>
                    )}
                 </div>
               )}
             </CardContent>
           </Card>
        </div>
      </div>
    </RoleGuard>
  );
}
