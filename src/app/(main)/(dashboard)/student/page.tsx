"use client";

import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { CourseService } from "@/services/courseService";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useMyLearning } from "@/features/my-learning/hooks/useMyLearning";
import {
  ResumeCourseCard,
  ResumeCourse,
} from "@/components/dashboard/ResumeCourseCard";
import { CourseProgressCard } from "@/components/dashboard/CourseProgressCard";
import { CourseCard, CourseCardProps } from "@/components/dashboard/CourseCard";
import { RecommendedCourseCard } from "@/components/dashboard/RecommendedCourseCard";
import { TrendingCourseCard } from "@/components/dashboard/TrendingCourseCard";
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
import Link from "next/link";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";

export default function StudentDashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [showDecisionModal, setShowDecisionModal] = useState(false);

  const { enrolledCourses, isLoading: isLoadingEnrolled } = useMyLearning();

  const mostFrequentCategoryId = useMemo(() => {
    if (!enrolledCourses.length) return undefined;

    const categoryCounts: Record<string, number> = {};
    enrolledCourses.forEach((course) => {
      if (course.categoryId) {
        categoryCounts[course.categoryId] =
          (categoryCounts[course.categoryId] || 0) + 1;
      }
    });

    return Object.keys(categoryCounts).reduce(
      (a, b) => {
        if (!a) return b;
        if (!b) return a;
        return categoryCounts[a] > categoryCounts[b] ? a : b;
      },
      undefined as string | undefined,
    );
  }, [enrolledCourses]);

  const { data: trendingCourses = [], isLoading: isLoadingTrending } = useQuery<
    Course[]
  >({
    queryKey: ["trending-courses"],
    queryFn: async () => {
      const res: any = await CourseService.getTrending();
      if (res && !Array.isArray(res) && res.courses) {
        return res.courses;
      }
      return Array.isArray(res) ? res : [];
    },
  });

  const { data: recommendedCourses = [], isLoading: isLoadingRecommended } =
    useQuery<Course[]>({
      queryKey: ["recommended-courses", mostFrequentCategoryId],
      queryFn: async () => {
        const res: any = await CourseService.getRecommended({
          categoryId: mostFrequentCategoryId,
        });
        if (res && !Array.isArray(res) && res.courses) {
          return res.courses;
        }
        return Array.isArray(res) ? res : [];
      },
      enabled: !isLoadingEnrolled,
    });

  const { data: categoriesResponse, isLoading: isLoadingCategories } = useQuery(
    {
      queryKey: ["categories"],
      queryFn: async () => {
        const res = await CategoryService.getAll();
        return res.data;
      },
    },
  );

  const categories: Category[] =
    (categoriesResponse as unknown as Category[]) || [];

  const teacherProfile = user?.teacherProfile;

  const { notifications, markAsRead, refetch } = useNotifications(true);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const activeVerificationNotif = useMemo(() => {
    return notifications.find(
      (n: any) =>
        n.type === "VERIFICATION" &&
        (n.data?.status === "APPROVED" || n.data?.status === "REJECTED"),
    );
  }, [notifications]);

  useEffect(() => {
    if (activeVerificationNotif && activeVerificationNotif.id) {
      setShowDecisionModal(true);
    } else {
      setShowDecisionModal(false);
    }
  }, [activeVerificationNotif]);

  const completedCourses = useMemo(() => {
    return enrolledCourses.filter((c) => c.progress === 100);
  }, [enrolledCourses]);

  const completedCount = completedCourses.length;

  const activeCourses = useMemo(() => {
    return enrolledCourses.filter((c) => c.progress < 100);
  }, [enrolledCourses]);

  const resumeCourseData = useMemo(() => {
    if (activeCourses.length === 0) return null;
    return activeCourses[0];
  }, [activeCourses]);

  const resumeCourse: ResumeCourse | null = resumeCourseData
    ? {
        id: resumeCourseData.id,
        category: resumeCourseData.category,
        title: resumeCourseData.title,
        description: resumeCourseData.description || "",
        thumbnailUrl: resumeCourseData.thumbnailUrl,
        progress: resumeCourseData.progress,
        currentLesson: resumeCourseData.currentLesson || "Start Learning",
      }
    : null;

  const mapToCardProps = (course: any): CourseCardProps => {
    return {
      id: course.id,
      slug: course.slug,
      title: course.title,
      instructor:
        course.instructor || course.teacher?.name || "Unknown Instructor",
      thumbnailUrl: course.thumbnailUrl || "/placeholder-course.jpg",
      rating: course.rating || 0,
      price:
        typeof course.price === "number"
          ? course.price
          : course.price
            ? Number(course.price)
            : 0,
      discountPrice:
        course.discountPrice !== undefined
          ? course.discountPrice === null
            ? undefined
            : Number(course.discountPrice)
          : course.discount_price
            ? Number(course.discount_price)
            : undefined,
      currency: course.currency,
      isBestseller:
        course.isBestseller ??
        (course.rating >= 4.0 &&
          (course.enrollments || course.students || 0) > 10),
      category: course.category?.name || course.category || "General",
      description: course.shortDescription || course.description || "",
      shortDescription: course.shortDescription || course.description || "",
      students: course.enrollments || course.students || 0,
      enrollments: course.enrollments || course.students || 0,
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
    <RoleGuard allowedRoles={["STUDENT", "TEACHER", "INSTRUCTOR"]}>
      <div className="space-y-8 md:space-y-12 px-4 md:px-8 max-w-7xl mx-auto pb-16 pt-6 md:pt-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-foreground text-left">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-muted-foreground text-sm mt-1 text-left">
              Ready to continue your learning journey?
            </p>
          </div>
          {completedCount > 0 && (
            <div className="hidden md:flex bg-card border border-border/50 rounded-2xl shadow-sm px-6 py-4 items-center gap-5 hover:border-primary/30 transition-colors self-auto">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-0.5">
                  Completed
                </p>
                <p className="text-xl font-extrabold text-foreground leading-none">
                  {completedCount}{" "}
                  <span className="text-muted-foreground text-sm font-semibold whitespace-nowrap">
                    Courses
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>

        {activeCourses.length === 0 ? (
          completedCourses.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-lg md:text-xl font-bold text-foreground">
                  Recently Completed
                </h2>
                <Link
                  href="/my-learning"
                  className="text-sm font-bold text-primary hover:underline flex items-center"
                >
                  View All <span className="ml-1">›</span>
                </Link>
              </div>
              <div className="flex md:grid overflow-x-auto md:overflow-visible gap-4 md:gap-6 pb-6 md:pb-0 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth md:grid-cols-2 lg:grid-cols-4">
                {completedCourses.slice(0, 3).map((course) => (
                  <div
                    key={course.id}
                    className="min-w-[280px] md:min-w-0 flex-shrink-0"
                  >
                    <CourseProgressCard course={course} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl overflow-hidden shadow-sm">
              <DashboardHero />
            </div>
          )
        ) : (
          resumeCourse && (
            <div className="space-y-4">
              <h2 className="text-lg md:text-xl font-bold text-foreground px-1">
                Pick up where you left off
              </h2>
              <ResumeCourseCard course={resumeCourse} />
            </div>
          )
        )}

        {/* Enrolled Courses (Active Only) */}
        {activeCourses.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-lg md:text-xl font-bold text-foreground">
                Your Active Courses
              </h2>
              <Link
                href="/my-learning"
                className="text-sm font-bold text-primary hover:underline flex items-center"
              >
                View All <span className="ml-1">›</span>
              </Link>
            </div>
            <div className="flex md:grid overflow-x-auto md:overflow-visible gap-4 md:gap-6 pb-6 md:pb-0 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth md:grid-cols-2 lg:grid-cols-4">
              {activeCourses.slice(0, 3).map((course) => (
                <div
                  key={course.id}
                  className="min-w-[280px] md:min-w-0 w-[80%] sm:w-full mx-auto flex-shrink-0"
                >
                  <CourseProgressCard key={course.id} course={course} />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4 md:space-y-6 pt-6 md:pt-10 border-t border-border/50">
          <h2 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
            Topics recommended for you
          </h2>
          <div className="flex overflow-x-auto pb-4 md:pb-0 md:flex-wrap gap-2 md:gap-3 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {categories.slice(0, 10).map((category) => (
              <Button
                key={category.id}
                variant="outline"
                className="h-9 md:h-11 px-4 md:px-6 text-xs md:text-sm font-bold border-border/50 hover:border-primary/50 hover:bg-primary/5 hover:text-primary text-foreground rounded-full transition-all whitespace-nowrap shrink-0 md:shrink"
                onClick={() =>
                  router.push(`/courses?category=${category.slug}`)
                }
              >
                {category.name}
              </Button>
            ))}
            {categories.length > 10 && (
              <Button
                variant="outline"
                className="h-9 w-9 md:h-11 md:w-11 rounded-full border-border/50 p-0 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all shrink-0 md:shrink"
                onClick={() => router.push("/courses")}
              >
                <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
              </Button>
            )}
          </div>
        </div>

        {recommendedCourses.length > 0 && (
          <div className="space-y-4 md:space-y-6 pt-6 md:pt-10 border-t border-border/50">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-foreground">
                Recommended For You
              </h2>
              <Link
                href="/courses"
                className="text-sm font-bold text-primary hover:underline flex items-center"
              >
                View All <span className="ml-1">›</span>
              </Link>
            </div>
            <div className="flex md:grid overflow-x-auto md:overflow-visible gap-4 md:gap-6 pb-6 md:pb-0 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth md:grid-cols-2 lg:grid-cols-4">
              {recommendedCourses.map((course: Course) => (
                <div
                  key={course.id}
                  className="min-w-[280px] md:min-w-0 w-[80%] sm:w-full mx-auto flex-shrink-0"
                >
                  <CourseCard course={mapToCardProps(course)} />
                </div>
              ))}
            </div>
          </div>
        )}

        {trendingCourses.length > 0 && (
          <div className="space-y-4 md:space-y-6 pt-6 md:pt-10 border-t border-border/50">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-foreground">
                Trending Courses
              </h2>
              <Link
                href="/courses"
                className="text-sm font-bold text-primary hover:underline flex items-center"
              >
                View All <span className="ml-1">›</span>
              </Link>
            </div>
            <div className="flex md:grid overflow-x-auto md:overflow-visible gap-4 md:gap-6 pb-6 md:pb-0 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 scroll-smooth md:grid-cols-2 lg:grid-cols-4">
              {trendingCourses.map((course: Course) => (
                <div
                  key={course.id}
                  className="min-w-[280px] md:min-w-0 w-[80%] sm:w-full mx-auto flex-shrink-0"
                >
                  <CourseCard course={mapToCardProps(course)} />
                </div>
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
        status={
          activeVerificationNotif?.data?.status === "APPROVED"
            ? "approved"
            : "rejected"
        }
        rejectionReason={activeVerificationNotif?.data?.notes || ""}
      />
    </RoleGuard>
  );
}
