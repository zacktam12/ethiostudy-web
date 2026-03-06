"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPlatformStats } from "@/features/admin/types/analytics";
import { 
  DollarSign, 
  Wallet, 
  Building2, 
  Users, 
  GraduationCap, 
  Video, 
  UserCheck, 
  Star,
  TrendingUp,
  TrendingDown,
  Minus
} from "lucide-react";
import { cn, formatCurrency, formatNumber } from "@/lib/utils";

interface PlatformStatsSectionProps {
  stats: AdminPlatformStats;
  timeRange?: string;
}

export function PlatformStatsSection({ stats, timeRange = "monthly" }: PlatformStatsSectionProps) {
  const statItems = [
    { 
      title: "Revenue", 
      value: formatCurrency(stats.totalRevenue), 
      icon: DollarSign, 
      growth: stats.comparison?.revenueGrowthRate || 0,
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-500"
    },
    { 
      title: "Teacher Earn", 
      value: formatCurrency(stats.totalTeacherEarnings), 
      icon: Wallet, 
      growth: stats.comparison?.teacherEarningsGrowthRate || 0,
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-500"
    },
    { 
      title: "Platform Fee", 
      value: formatCurrency(stats.totalPlatformFees), 
      icon: Building2, 
      growth: stats.comparison?.platformFeesGrowthRate || 0,
      iconBg: "bg-purple-500/10",
      iconColor: "text-purple-500"
    },
    { 
      title: "Enrollments", 
      value: formatNumber(stats.totalEnrollments), 
      icon: Users, 
      growth: stats.comparison?.enrollmentGrowthRate || 0,
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-500"
    },
    { 
      title: "Students", 
      value: formatNumber(stats.totalStudents), 
      icon: GraduationCap, 
      growth: 0,
      iconBg: "bg-gray-500/10",
      iconColor: "text-gray-500"
    },
    { 
      title: "Teachers", 
      value: formatNumber(stats.totalTeachers), 
      icon: UserCheck, 
      growth: stats.comparison?.teachersGrowthRate || 0,
      iconBg: "bg-primary/10",
      iconColor: "text-primary"
    },
    { 
      title: "Courses", 
      value: formatNumber(stats.totalCourses), 
      icon: Video, 
      growth: 0,
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-500"
    },
    { 
      title: "Avg Rating", 
      value: stats.averageRating.toFixed(1), 
      icon: Star, 
      growth: 0,
      iconBg: "bg-yellow-500/10",
      iconColor: "text-yellow-500"
    }
  ];

  const getGrowthIndicator = (growth: number) => {
    if (growth > 0) {
      return {
        icon: TrendingUp,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
        text: `+${growth}%`
      };
    } else if (growth < 0) {
      return {
        icon: TrendingDown,
        color: "text-red-500",
        bg: "bg-red-500/10",
        text: `${growth}%`
      };
    } else {
      return {
        icon: Minus,
        color: "text-muted-foreground",
        bg: "bg-muted/50",
        text: "0%"
      };
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {statItems.map((item, idx) => {
        const growth = getGrowthIndicator(item.growth);
        const GrowthIcon = growth.icon;
        
        const timeText = timeRange === 'daily' ? 'yesterday' : 
                         timeRange === 'weekly' ? 'last week' : 
                         timeRange === 'yearly' ? 'last year' : 'last month';
        
        // Extract the Tailwind color from the item's background class (e.g. bg-emerald-500/10 -> bg-emerald-500)
        // Since we have predefined items, let's map them explicitly or just string manipulate.
        const badgeBgColor = item.iconBg.replace('/10', '');
        
        return (
          <Card 
            key={idx} 
            className="pt-6 border-border shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow bg-card text-card-foreground"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2 z-10 relative px-6">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="z-10 relative px-6">
              <div className="text-2xl font-bold text-foreground">
                {item.value}
              </div>
              <p className={cn("text-xs font-medium mt-1 flex items-center", growth.color)}>
                <GrowthIcon className="h-3 w-3 mr-1" />
                {growth.text} {item.growth !== 0 ? `vs ${timeText}` : ''}
              </p>
            </CardContent>
            <div className={cn("absolute right-6 top-6 p-3 text-white rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform", badgeBgColor)}>
              <item.icon className="h-5 w-5" />
            </div>
          </Card>
        );
      })}
    </div>
  );
}