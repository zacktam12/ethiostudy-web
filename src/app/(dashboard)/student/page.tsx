"use client";

import { useState, useEffect } from "react";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { ResumeCourseCard, ResumeCourse } from "@/components/dashboard/ResumeCourseCard";
import { CourseProgressCard, EnrolledCourse } from "@/components/dashboard/CourseProgressCard";
import { CourseCard, CourseCardProps } from "@/components/dashboard/CourseCard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";
import RoleGuard from "@/features/auth/components/RoleGuard";
import { ApplicationDecisionModal } from "@/components/teach/ApplicationDecisionModal";


// Mock Data
const resumeCourse: ResumeCourse = {
    id: "active-1",
    category: "Mathematics • Grade 12",
    title: "Introduction to Calculus",
    description: "Continue exploring derivatives and their applications in real-world scenarios. You are currently on Lesson 4.2.",
    imageUrl: "/img2.jpg",
    progress: 65,
    currentLesson: "Lesson 4.2"
};

const enrolledCourses: EnrolledCourse[] = [
  {
    id: "1",
    category: "LITERATURE",
    categoryColor: "text-primary",
    title: "Amharic Literature History",
    description: "Explore the golden age of Ethiopian literature and poetry.",
    instructor: "Dr. Kebede",
    imageUrl: "/course1.jpg", 
    progress: 10,
    totalLessons: 120,
    completedLessons: 12,
  },
  {
    id: "2",
    category: "COMPUTER SCIENCE",
    categoryColor: "text-primary",
    title: "Python for Beginners",
    description: "Master the basics of Python programming, from variables to loops.",
    instructor: "Maximilian Schwarzmüller",
    imageUrl: "/course2.jpg",
    progress: 90,
    totalLessons: 20,
    completedLessons: 18,
  },
   {
    id: "3",
    category: "PHYSICS",
    categoryColor: "text-primary",
    title: "Grade 11 Physics",
    description: "Mechanics, Thermodynamics, and Electromagnetism basics.",
    instructor: "Kirill Eremenko",
    imageUrl: "/course3.jpg", 
    progress: 0,
    totalLessons: 60,
    completedLessons: 0,
  },
];

const recommendedTopics = [
    "Ethical Hacking", "ChatGPT", "Penetration Testing", "Generative AI (GenAI)", "Machine Learning",
    "Python", "Artificial Intelligence (AI)", "Data Science", "Cybersecurity", "Kali Linux"
];

const trendingCourses: CourseCardProps[] = [
  {
    id: "t1",
    title: "AI Engineer Agentic Track: The Complete Agent & MCP Course",
    instructor: "Ed Donner, Ligency",
    imageUrl: "/img1.jpg",
    rating: 4.7,
    ratingCount: 29661,
    currentPrice: 9.99,
    originalPrice: 19.99,
    isPremium: true,
    isBestseller: true,
    slug: ""
  },
  {
    id: "t2",
    title: "Ultimate AWS Certified Solutions Architect Associate",
    instructor: "Stephane Maarek | AWS Certified Cloud...",
    imageUrl: "/course2.jpg",
    rating: 4.7,
    ratingCount: 280817,
    currentPrice: 12.99,
    originalPrice: 89.99,
    isPremium: true,
    isBestseller: true,
    slug: ""
  },
   {
     id: "t3",
     title: "[NEW] Ultimate AWS Certified Cloud Practitioner CLF-C02...",
     instructor: "Stephane Maarek | AWS Certified Cloud...",
     imageUrl: "/course3.jpg",
     rating: 4.7,
     ratingCount: 279051,
     currentPrice: 12.99,
     originalPrice: 89.99,
     isPremium: true,
     isBestseller: true,
     slug: ""
   },
    {
      id: "t4",
      title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA...",
      instructor: "Ligency, Ed Donner",
      imageUrl: "/course4.jpg",
      rating: 4.7,
      ratingCount: 27081,
      currentPrice: 9.99,
      originalPrice: 64.99,
      isPremium: true,
      isBestseller: true,
      slug: ""
    },
];

const recommendedCourses: CourseCardProps[] = [
  {
    id: "4",
    title: "Entrepreneurship 101",
    description: "Learn how to start and grow a business from scratch with no funding.",
    instructor: "Business",
    imageUrl: "/course4.jpg",
    rating: 4.5,
    ratingCount: 1240,
    currentPrice: 19.99,
    originalPrice: 49.99,
    isBestseller: true,
    slug: ""
  },
  {
    id: "5",
    title: "Chemistry Lab Safety",
    description: "Essential safety protocols for working in chemical laboratories.",
    instructor: "Science",
    imageUrl: "/img2.jpg",
    rating: 4.8,
    ratingCount: 8500,
    currentPrice: 14.99,
    originalPrice: 29.99,
    slug: ""
  },
   {
     id: "6",
     title: "Geography for Exams",
     description: "Comprehensive guide to ace your geography final exams.",
     instructor: "Prep",
     imageUrl: "/img3.jpg",
     rating: 4.2,
     ratingCount: 3200,
     currentPrice: 0,
     isPremium: false,
     slug: ""
   },
    {
      id: "7",
      title: "Study Skills Masterclass",
      description: "Techniques to improve your memory, reading speed, and focus.",
      instructor: "Personal Dev",
      imageUrl: "/img4.jpg",
      rating: 4.9,
      ratingCount: 1500,
      currentPrice: 49.99,
      originalPrice: 99.99,
      isPremium: true,
      slug: ""
    },
];


export default function StudentDashboardPage() {
  const { user } = useAuth();
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  const completedCount = 12; // Mock

  const teacherProfile = user?.teacherProfile;
  const applicationStatus = teacherProfile?.status;
  const rejectionReason = teacherProfile?.verifications?.[0]?.adminNotes || undefined;

  useEffect(() => {
    // Show modal if application is approved or rejected
    if ((applicationStatus === "APPROVED" || applicationStatus === "REJECTED") && user?.id) {
        // Check if user has already seen this notification
        const key = `app-decision-seen-${user.id}`;
        const hasSeen = localStorage.getItem(key);
        
        if (!hasSeen) {
            setShowDecisionModal(true);
        }
    }
  }, [applicationStatus, user?.id]);


  return (
    <RoleGuard allowedRoles={['STUDENT', 'TEACHER', 'INSTRUCTOR']}>
    <div className="space-y-10 px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2 text-foreground">
             Welcome back, {user?.name}!
          </h1>
        </div>
        <Card className="border-none shadow-sm bg-card pt-6">
            <CardContent className="flex items-center space-x-4 px-4">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider">Completed</p>
                    <p className="text-lg font-bold text-foreground">{completedCount} Courses</p>
                </div>
            </CardContent>
        </Card>
      </div>

      {/* Hero Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground">Pick up where you left off</h2>
        <ResumeCourseCard course={resumeCourse} />
      </div>

      {/* Enrolled Courses */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
           <h2 className="text-xl font-bold text-foreground">Your Courses</h2>
           <a href="#" className="text-sm font-bold text-primary hover:underline flex items-center">
             View All <span className="ml-1">›</span>
           </a>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {enrolledCourses.map((course) => (
            <CourseProgressCard key={course.id} course={course} />
          ))}
        </div>
      </div>
       <div className="text-xl font-bold text-foreground pt-6">What to learn next</div>
       

      {/* More Recommendations */}
      <div className="space-y-4">
         <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            Recommended For you
         </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recommendedCourses.map((course) => (
             <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>

      {/* Topics Recommended */}
       <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground">Topics recommended for you</h2>
        <div className="flex flex-wrap gap-3">
            {recommendedTopics.map((topic) => (
                <Button key={topic} variant="outline" className="h-12 px-6 text-base font-semibold border-border hover:border-foreground hover:bg-accent/50 text-foreground">
                    {topic}
                </Button>
            ))}
            <Button variant="ghost" className="h-12 w-12 rounded-full border border-border p-0 text-muted-foreground hover:text-foreground">
                <ChevronRight className="h-6 w-6" />
            </Button>
        </div>
      </div>

       {/* Trending Courses */}
       <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground">Trending courses</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trendingCourses.map((course) => (
             <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
      </div>

      {/* Application Decision Modal */}
      <ApplicationDecisionModal 
        isOpen={showDecisionModal} 
        onClose={() => {
            if (user?.id) {
                localStorage.setItem(`app-decision-seen-${user.id}`, 'true');
            }
            setShowDecisionModal(false);
        }}
        status={applicationStatus === "APPROVED" ? "approved" : "rejected"}
        rejectionReason={rejectionReason || ""}
      />

    </RoleGuard>
  );
}
