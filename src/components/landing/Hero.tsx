"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap, BookOpen, Monitor } from "lucide-react";
import { usePlatformStats } from "@/features/public/hooks/usePlatformStats";

export default function Hero() {
    const { data: statsData, isLoading } = usePlatformStats();
  
  return (
    <div className="relative font-sans bg-background">
      <section className="relative overflow-hidden bg-course-hero-bg flex flex-col md:block min-h-[100dvh] md:min-h-[700px]">
        
        {/* Background Image */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[60%] z-0">
          <Image
            src="/images/ethiopian_students_hero_group.png"
            alt="Ethiopian students learning"
            fill
            priority
            className="object-cover object-center opacity-30 lg:opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-course-hero-bg via-course-hero-bg/50 to-transparent lg:via-course-hero-bg/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-course-hero-bg via-course-hero-bg/20 to-transparent md:hidden" />
        </div>

        {/* Main Hero Content */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10 pt-28 pb-12 md:pt-32 md:pb-48 flex-1 flex flex-col justify-center">
          <div className="w-full lg:w-3/5">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-course-hero-text mb-6">
              Learn Without Limits —<br className="hidden md:block" />
              From School to Career
            </h1>
            <p className="text-base md:text-lg text-course-hero-subtext mb-8 max-w-lg leading-relaxed">
              EthioStudy brings high school subjects, university courses, and career-ready skills into one modern learning platform — designed for Ethiopia.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/courses"
                className="inline-flex items-center justify-center bg-primary px-8 py-4 text-sm font-bold text-primary-foreground uppercase hover:opacity-90 transition text-center"
              >
                Explore Courses
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center border border-primary px-8 py-4 text-sm font-bold text-primary hover:bg-primary hover:text-white transition text-center bg-background/10 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none"
              >
                Start Learning
              </Link>
            </div>
            <div className="mt-12 text-sm text-course-hero-subtext flex flex-wrap gap-x-4 gap-y-2">
              <span><strong className="text-course-hero-text font-semibold">{statsData?.activeStudents}+</strong> students</span>
              <span className="hidden sm:inline">•</span>
              <span><strong className="text-course-hero-text font-semibold">{statsData?.professionalsUpskilled}+</strong> courses</span>
              <span className="hidden sm:inline">•</span>
              <span><strong className="text-course-hero-text font-semibold">4.8★</strong> rating</span>
            </div>
          </div>
        </div>

        <div className="w-full z-20 relative md:absolute md:bottom-0 md:left-0 border-t border-border/10 md:border-none bg-card/80 md:bg-transparent backdrop-blur-md md:backdrop-blur-none">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 divide-border/20 md:divide-none">
            
            <div className="md:bg-card/30 md:backdrop-blur-xs md:border-t md:border-r border-border p-6 md:p-8 flex items-start justify-between transition-colors duration-300">
              <div className="pr-4">
                <h3 className="text-lg font-bold text-card-foreground mb-2 group-hover:text-primary-foreground transition-colors">
                  High School Learning
                </h3>
                <p className="text-sm text-foreground/80 group-hover:text-primary-foreground/80 transition-colors">
                  Master subjects aligned with the Ethiopian curriculum.
                </p>
              </div>
              <div className="text-primary group-hover:text-primary-foreground transition-colors shrink-0">
                <GraduationCap className="w-8 h-8" strokeWidth={2} />
              </div>
            </div>

            <div className="md:bg-card/30 md:backdrop-blur-xs md:border-t md:border-r border-border p-6 md:p-8 flex items-start justify-between transition-colors duration-300">
              <div className="pr-4">
                <h3 className="text-lg font-bold text-card-foreground mb-2 group-hover:text-primary-foreground transition-colors">
                  University Courses
                </h3>
                <p className="text-sm text-foreground/80 group-hover:text-primary-foreground/80 transition-colors">
                  Learn key modules and prepare for exams with confidence.
                </p>
              </div>
              <div className="text-primary group-hover:text-primary-foreground transition-colors shrink-0">
                <BookOpen className="w-8 h-8" strokeWidth={2} />
              </div>
            </div>

            <div className="md:bg-card/30 md:backdrop-blur-xs md:border-t border-border p-6 md:p-8 flex items-start justify-between transition-colors duration-300">
              <div className="pr-4">
                <h3 className="text-lg font-bold text-card-foreground mb-2 group-hover:text-primary-foreground transition-colors">
                  Career Skills
                </h3>
                <p className="text-sm text-foreground/80 group-hover:text-primary-foreground/80 transition-colors">
                  Build real-world skills for jobs in tech, business, and more.
                </p>
              </div>
              <div className="text-primary group-hover:text-primary-foreground transition-colors shrink-0">
                <Monitor className="w-8 h-8" strokeWidth={2} />
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}