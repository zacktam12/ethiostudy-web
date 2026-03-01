"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPlatformStats } from "../mocks/adminAnalyticsMock";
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
import { cn } from "@/lib/utils";

interface PlatformStatsSectionProps {
  stats: AdminPlatformStats;
}

export function PlatformStatsSection({ stats }: PlatformStatsSectionProps) {
  const statItems = [
    { 
      title: "Revenue", 
      value: `$${(stats.totalRevenue / 100).toLocaleString()}`, 
      icon: DollarSign, 
      growth: 12.5,
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-500"
    },
    { 
      title: "Teacher Earn", 
      value: `$${(stats.totalTeacherEarnings / 100).toLocaleString()}`, 
      icon: Wallet, 
      growth: 8.2,
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-500"
    },
    { 
      title: "Platform Fee", 
      value: `$${(stats.totalPlatformFees / 100).toLocaleString()}`, 
      icon: Building2, 
      growth: 15.1,
      iconBg: "bg-purple-500/10",
      iconColor: "text-purple-500"
    },
    { 
      title: "Enrollments", 
      value: stats.totalEnrollments.toLocaleString(), 
      icon: Users, 
      growth: 5.4,
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-500"
    },
    { 
      title: "Students", 
      value: stats.totalStudents.toLocaleString(), 
      icon: GraduationCap, 
      growth: -2.1,
      iconBg: "bg-gray-500/10",
      iconColor: "text-gray-500"
    },
    { 
      title: "Teachers", 
      value: stats.totalTeachers.toLocaleString(), 
      icon: UserCheck, 
      growth: 4.0,
      iconBg: "bg-primary/10",
      iconColor: "text-primary"
    },
    { 
      title: "Courses", 
      value: stats.totalCourses.toLocaleString(), 
      icon: Video, 
      growth: 1.5,
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-500"
    },
    { 
      title: "Avg Rating", 
      value: stats.averageRating.toFixed(1), 
      icon: Star, 
      growth: 0.0,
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
        color: "text-rose-500",
        bg: "bg-rose-500/10",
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
                {growth.text} {item.growth !== 0 ? 'vs last month' : ''}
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