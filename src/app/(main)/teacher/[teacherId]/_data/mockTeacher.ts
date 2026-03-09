import { ReactNode } from "react";

export interface Review {
  id: string;
  userName: string;
  userImage?: string;
  rating: number;
  date: string;
  content: string;
}

export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  rating: number;
  reviewsCount: number;
  studentsCount: number;
  price: number;
  originalPrice?: number;
  isPopular?: boolean;
  isTopRated?: boolean;
  isComingSoon?: boolean;
  comingSoonText?: string;
}

export interface Teacher {
  id: string;
  name: string;
  title: string;
  avatar: string;
  location: string;
  educationLabel: string;
  bio: string;
  stats: {
    totalReviews?: ReactNode | number | string;
    totalStudents: number | string;
    activeCourses: number | string;
    averageRating: number | string;
    experience: string;
  };
  expertise: string[];
  socialLinks: {
    website?: string;
    twitter?: string;
    linkedin?: string;
  };
  courses: Course[];
}

export const mockTeacher: Teacher = {
  id: "t123",
  name: "Dr. Abebe Bekele",
  title: "Senior Mathematics Instructor & Curriculum Developer",
  avatar: "https://i.pravatar.cc/150?u=abebe", // Placeholder
  location: "Addis Ababa, Ethiopia",
  educationLabel: "PhD in Applied Mathematics",
  bio: "Passionate educator with over 15 years of experience in helping students master complex mathematical concepts. Dedicated to making quality education accessible through EthioStudy. Specializing in Advanced Calculus, Linear Algebra, and preparing students for national university entrance exams.",
  stats: {
    totalStudents: "1,248",
    activeCourses: "14",
    averageRating: "4.9",
    experience: "15yr",
  },
  expertise: ["Advanced Calculus", "Linear Algebra", "Probability & Statistics", "Curriculum Design"],
  socialLinks: {
    linkedin: "https://linkedin.com/in/abebebekele",
    twitter: "https://twitter.com/abebebekele",
    website: "https://abebebekele.com",
  },
  courses: [
    {
      id: "c1",
      title: "Complete Grade 12 Advanced Calculus",
      thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop", // math-like image
      category: "MATHEMATICS",
      rating: 4.9,
      reviewsCount: 420,
      studentsCount: 850,
      price: 450,
      isPopular: true,
    },
    {
      id: "c2",
      title: "Entrance Exam: Math Intensive Boot Camp",
      thumbnail: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?q=80&w=2071&auto=format&fit=crop",
      category: "UNIVERSITY PREP",
      rating: 4.8,
      reviewsCount: 310,
      studentsCount: 620,
      price: 300,
      isPopular: true,
    },
    {
      id: "c3",
      title: "Mastering Trigonometry for Engineering",
      thumbnail: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=2070&auto=format&fit=crop",
      category: "CORE MATH",
      rating: 4.9,
      reviewsCount: 185,
      studentsCount: 345,
      price: 250,
      isPopular: true,
    },
    {
      id: "c4",
      title: "Introduction to Probability & Statistics",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
      category: "STATISTICS",
      rating: 5.0,
      reviewsCount: 85,
      studentsCount: 120,
      price: 400,
      isTopRated: true,
    },
    {
      id: "c5",
      title: "Advanced Geometry for Architecture",
      thumbnail: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=2070&auto=format&fit=crop",
      category: "CORE MATH",
      rating: 4.9,
      reviewsCount: 112,
      studentsCount: 205,
      price: 320,
      isTopRated: true,
    }
  ],
};
