"use client";

import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useMyLearning } from "@/features/my-learning/hooks/useMyLearning";
import { ResumeCourseCard, ResumeCourse } from "@/components/dashboard/ResumeCourseCard";
import { CourseProgressCard } from "@/components/dashboard/CourseProgressCard";
import { CourseCard, CourseCardProps } from "@/components/dashboard/CourseCard";
import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight, Loader2 } from "lucide-react";
import RoleGuard from "@/features/auth/components/RoleGuard";
import { ApplicationDecisionModal } from "@/components/teach/ApplicationDecisionModal";
import { Course } from "@/features/courses/types";
import { CategoryService } from "@/services/category.service";
import { Category } from "@/features/categories/types";



import { useRouter } from "next/navigation";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";

export default function StudentDashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  
  const { enrolledCourses, isLoading: isLoadingEnrolled } = useMyLearning();
  
  const mostFrequentCategoryId = useMemo(() => {
    if (!enrolledCourses.length) return undefined;
    
    const categoryCounts: Record<string, number> = {};
    enrolledCourses.forEach(course => {
        if (course.categoryId) {
            categoryCounts[course.categoryId] = (categoryCounts[course.categoryId] || 0) + 1;
        }
    });
    
    // Find the category with maximum occurrence
    return Object.keys(categoryCounts).reduce((a, b) => {
        if (!a) return b;
        if (!b) return a;
        return categoryCounts[a] > categoryCounts[b] ? a : b;
    }, undefined as string | undefined);
  }, [enrolledCourses]);

  const { data: trendingCourses = [], isLoading: isLoadingTrending } = useQuery<Course[]>({
    queryKey: ['trending-courses'],
    queryFn: async () => {
        const res: any = await CourseService.getTrending();
        // Handle if response is { courses: [...], pagination: ... } or just [...]
        if (res && !Array.isArray(res) && res.courses) {
            return res.courses;
        }
        return Array.isArray(res) ? res : [];
    }
  });

  const { data: recommendedCourses = [], isLoading: isLoadingRecommended } = useQuery<Course[]>({
    queryKey: ['recommended-courses', mostFrequentCategoryId],
    queryFn: async () => {
        const res: any = await CourseService.getRecommended({ categoryId: mostFrequentCategoryId });
        if (res && !Array.isArray(res) && res.courses) {
            return res.courses;
        }
        return Array.isArray(res) ? res : [];
    },
    enabled: !isLoadingEnrolled // Wait for enrolled courses to load
  });

  const { data: categoriesResponse, isLoading: isLoadingCategories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await CategoryService.getAll();
      return res.data;
    }
  });

  const categories: Category[] = (categoriesResponse as unknown as Category[]) || [];



  const teacherProfile = user?.teacherProfile;

  const { notifications, markAsRead, refetch } = useNotifications(true);

  useEffect(() => {
    // Force a fresh fetch of notifications when landing on the dashboard
    // This resolves issues where cached notifications delay the modal appearance
    refetch();
  }, [refetch]);

  const activeVerificationNotif = useMemo(() => {
    console.log("Checking notifications for approval modal:", notifications);
    return notifications.find(
      (n: any) => n.type === 'VERIFICATION' && (n.data?.status === 'APPROVED' || n.data?.status === 'REJECTED')
    );
  }, [notifications]);

  useEffect(() => {
    if (activeVerificationNotif && activeVerificationNotif.id) {
        setShowDecisionModal(true);
    } else {
        setShowDecisionModal(false);
    }
  }, [activeVerificationNotif]);

  const completedCount = useMemo(() => {
    return enrolledCourses.filter(c => c.progress === 100).length;
  }, [enrolledCourses]);

  const activeCourses = useMemo(() => {
    return enrolledCourses.filter(c => c.progress < 100);
  }, [enrolledCourses]);

  const resumeCourseData = useMemo(() => {
    if (activeCourses.length === 0) return null;
    // Find the most recently accessed course that isn't completed, or just the first active one
    return activeCourses[0];
  }, [activeCourses]);

  const resumeCourse: ResumeCourse | null = resumeCourseData ? {
      id: resumeCourseData.id,
      category: resumeCourseData.category,
      title: resumeCourseData.title,
      description: resumeCourseData.description || "",
      thumbnailUrl: resumeCourseData.thumbnailUrl,
      progress: resumeCourseData.progress,
      currentLesson: resumeCourseData.currentLesson || "Start Learning"
  } : null;

  const mapToCardProps = (course: any): CourseCardProps => {
    // console.log("Mapping course:", course.title, "Short:", course.shortDescription, "Sub:", course.subtitle);
    return {
    id: course.id,
    slug: course.slug,
    title: course.title,
    // Handle both 'instructor' string and 'teacher' object
    instructor: course.instructor || course.teacher?.name || "Unknown Instructor",
    thumbnailUrl: course.thumbnailUrl || "/placeholder-course.jpg",
    rating: course.rating || 0,
    ratingCount: course.ratingCount || 0,
    price: typeof course.price === 'number' ? course.price : (course.price ? Number(course.price) : 0),
    discountPrice: course.discountPrice !== undefined ? (course.discountPrice === null ? undefined : Number(course.discountPrice)) : (course.discount_price ? Number(course.discount_price) : undefined),
    currency: course.currency,
    // Derived or existing flags
    isPremium: course.isPremium ?? (course.price > 0),
    isBestseller: course.isBestseller ?? (course.rating >= 4.0 && (course.enrollments || course.students || 0) > 10),
    category: course.category?.name || course.category || "General",
    // Prioritize shortDescription, then subtitle, then description
    description: course.shortDescription || course.subtitle || course.description || "",
    students: course.enrollments || course.students || 0
    };
  };

  if (isLoadingEnrolled || isLoadingTrending || isLoadingRecommended) {
      return (
          <div className="flex h-[50vh] items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
      );
  }

  return (
    <RoleGuard allowedRoles={['STUDENT', 'TEACHER', 'INSTRUCTOR']}>
    <div className="space-y-12 px-8 max-w-7xl mx-auto pb-16 pt-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight flex items-center gap-2 text-foreground">
             Welcome back, {user?.name}!
          </h1>
        </div>
        <div className="bg-card border border-border/50 rounded-2xl shadow-sm px-6 py-4 flex items-center gap-5 hover:border-primary/30 transition-colors">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6 text-primary" />
            </div>
            <div>
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-0.5">Completed</p>
                <p className="text-xl font-extrabold text-foreground leading-none">{completedCount} <span className="text-muted-foreground text-sm font-semibold">Courses</span></p>
            </div>
        </div>
      </div>

      {/* Hero Section / Onboarding */}
      {activeCourses.length === 0 ? (
        <DashboardHero />
      ) : (
        resumeCourse && (
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-foreground">Pick up where you left off</h2>
                <ResumeCourseCard course={resumeCourse} />
            </div>
        )
      )}

      {/* Enrolled Courses (Active Only) */}
      {activeCourses.length > 0 && (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Your Active Courses</h2>
            <a href="/my-learning" className="text-sm font-bold text-primary hover:underline flex items-center">
                View All <span className="ml-1">›</span>
            </a>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeCourses.slice(0, 3).map((course) => (
                <CourseProgressCard key={course.id} course={course} />
            ))}
            </div>
        </div>
      )}
      

      

        <div className="space-y-6 pt-10 border-t border-border/50">
        <h2 className="text-2xl font-extrabold text-foreground tracking-tight">Topics recommended for you</h2>
        <div className="flex flex-wrap gap-3">
            {categories.slice(0, 10).map((category) => (
                <Button 
                    key={category.id} 
                    variant="outline" 
                    className="h-11 px-6 text-sm font-bold border-border/50 hover:border-primary/50 hover:bg-primary/5 hover:text-primary text-foreground rounded-full transition-all"
                    onClick={() => router.push(`/courses?category=${category.slug}`)}
                >
                    {category.name}
                </Button>
            ))}
            {categories.length > 10 && (
                <Button 
                    variant="outline" 
                    className="h-11 w-11 rounded-full border-border/50 p-0 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all"
                    onClick={() => router.push('/courses')}
                >
                    <ChevronRight className="h-6 w-6" />
                </Button>
            )}
        </div>
      </div>


      {recommendedCourses.length > 0 && (
        <div className="space-y-6 pt-10 border-t border-border/50">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
                Recommended For you
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedCourses.map((course: Course) => (
                <CourseCard key={course.id} course={mapToCardProps(course)} />
            ))}
            </div>
        </div>
      )}



       {trendingCourses.length > 0 && (
        <div className="space-y-6 pt-10 border-t border-border/50">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">Trending courses</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trendingCourses.map((course: Course) => (
                <CourseCard key={course.id} course={mapToCardProps(course)} />
            ))}
            </div>
        </div>
       )}
      </div>

      <ApplicationDecisionModal 
        isOpen={showDecisionModal} 
        onClose={async () => {
            if (activeVerificationNotif?.id) {
                try {
                    await markAsRead(activeVerificationNotif.id);
                } catch (error) {
                    console.error("Failed to mark notification as read:", error);
                }
            }
            setShowDecisionModal(false);
        }}
        status={activeVerificationNotif?.data?.status === "APPROVED" ? "approved" : "rejected"}
        rejectionReason={activeVerificationNotif?.data?.notes || ""}
      />

    </RoleGuard>
  );
}
