"use client";

import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { 
  ChevronRight, 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  Target,
  Rocket,
  Zap,
  Star
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useEnrollments } from "@/features/courses/hooks/useEnrollments";

const ALL_SLIDES = [
  // Slides for Enrolled Users
  {
    id: "welcome-back",
    title: "Welcome Back, Ready to Continue?",
    titleHighlight: "Your Learning Journey",
    description: "Pick up where you left off or discover new courses tailored to your interests.",
    icon: <Sparkles className="h-5 w-5" />,
    stat: "12 courses in progress",
    cta: "Continue Learning",
    ctaIcon: <Zap className="h-4 w-4" />,
    ctaLink: "/student/my-learning",
    bgGradient: "from-blue-600 to-indigo-700",
    pattern: "circuit",
    showFor: 'enrolled'
  },
  {
    id: "achievements",
    title: "Achievement Unlocked!",
    titleHighlight: "You're on Fire!",
    description: "You've completed 5 courses this month. Keep up the great work!",
    icon: <Target className="h-5 w-5" />,
    stat: "80% to next level",
    cta: "View Achievements",
    ctaIcon: <Star className="h-4 w-4" />,
    ctaLink: "/student/profile", // Assuming profile has achievements section
    bgGradient: "from-amber-500 to-orange-600",
    pattern: "dots",
    showFor: 'enrolled'
  },
  // Slides for New Users (Onboarding)
  {
    id: "start-journey",
    title: "Start Your Journey Today",
    titleHighlight: "Unlock Your Potential",
    description: "Join thousands of learners and master new skills with our expert-led courses.",
    icon: <Rocket className="h-5 w-5" />,
    stat: "Join 50k+ Students",
    cta: "Get Started",
    ctaIcon: <Zap className="h-4 w-4" />,
    ctaLink: "/courses",
    bgGradient: "from-blue-600 to-indigo-700",
    pattern: "circuit",
    showFor: 'new'
  },
  {
    id: "get-certified",
    title: "Prove Your Skills",
    titleHighlight: "Get Certified",
    description: "Earn recognized certificates to boost your career and showcase your expertise.",
    icon: <Target className="h-5 w-5" />,
    stat: "Industry Recognized",
    cta: "View Certifications",
    ctaIcon: <Star className="h-4 w-4" />,
    ctaLink: "/courses?certified=true", // Example filter
    bgGradient: "from-amber-500 to-orange-600",
    pattern: "dots",
    showFor: 'new'
  },
  // Common Slides (Always visible)
  {
    id: "new-courses",
    title: "New Courses Added",
    titleHighlight: "Fresh Content Weekly",
    description: "Explore our latest additions in technology, business, and creative arts.",
    icon: <BookOpen className="h-5 w-5" />,
    stat: "24 new courses",
    cta: "Explore New",
    ctaIcon: <Rocket className="h-4 w-4" />,
    ctaLink: "/courses?sort=newest",
    bgGradient: "from-emerald-600 to-teal-700",
    pattern: "waves",
    showFor: 'always'
  }
];

export function DashboardHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  
  // Fetch enrollments to determine if user is new or existing
  const { data: enrollments, isLoading } = useEnrollments();
  const hasEnrollments = enrollments && enrollments.length > 0;

  // Filter slides based on enrollment status
  const visibleSlides = useMemo(() => {
    if (isLoading) return ALL_SLIDES.filter(s => s.showFor === 'always' || s.showFor === 'new'); 
    
    return ALL_SLIDES.filter(slide => {
      if (slide.showFor === 'always') return true;
      if (hasEnrollments && (slide.showFor === 'enrolled')) return true;
      if (!hasEnrollments && (slide.showFor === 'new')) return true;
      return false;
    });
  }, [hasEnrollments, isLoading]);

  useEffect(() => {
    if (visibleSlides.length <= 1) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % visibleSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [visibleSlides.length]);

  // Reset current slide if it goes out of bounds (e.g. when slides change)
  useEffect(() => {
    if (currentSlide >= visibleSlides.length) {
      setCurrentSlide(0);
    }
  }, [visibleSlides.length, currentSlide]);

  const handleDotClick = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95
    })
  };

  const activeSlide = visibleSlides[currentSlide] || visibleSlides[0];

  return (
    <div className="relative overflow-hidden rounded-3xl h-[420px] bg-background border border-border/50 shadow-xl transition-all duration-500">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={activeSlide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.3 },
            scale: { duration: 0.3 }
          }}
          className={cn(
            "absolute inset-0",
            `bg-gradient-to-br ${activeSlide.bgGradient}`
          )}
        >
          {/* Subtle Background Patterns */}
          <div className="absolute inset-0 opacity-10 bg-[url('/grid-pattern.svg')] bg-center" />
          
          {/* Main Content */}
          <div className="relative h-full container mx-auto px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left Content */}
            <div className="flex-1 space-y-6 text-white z-20 max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-xs font-medium text-white/90">
                {activeSlide.icon}
                <span>{activeSlide.stat}</span>
              </div>

              {/* Title */}
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-white/80 uppercase tracking-widest text-[13px]">
                  {activeSlide.title}
                </h2>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter">
                  {activeSlide.titleHighlight}
                </h1>
              </div>

              {/* Description */}
              <p className="text-base text-white/90 max-w-lg leading-relaxed">
                {activeSlide.description}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="bg-white text-indigo-950 hover:bg-white/90 font-extrabold shadow-lg shadow-white/10 border-0 rounded-xl h-14 px-8 text-md transition-all hover:-translate-y-0.5"
                  asChild
                >
                  <Link href={activeSlide.ctaLink || '/courses'}>
                    {activeSlide.ctaIcon}
                    <span className="ml-2">{activeSlide.cta}</span>
                    <ArrowRight className="ml-3 h-5 w-5" />
                  </Link>
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white/50 rounded-xl h-14 px-8 font-bold transition-all"
                  asChild
                >
                  <Link href="/courses">
                    Browse Courses
                  </Link>
                </Button>
              </div>
            </div>

            
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress Indicators */}
      {visibleSlides.length > 1 && (
        <div className="absolute bottom-8 left-12 flex items-center gap-2 z-30">
          {visibleSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                index === currentSlide 
                  ? "w-10 bg-white" 
                  : "w-2 bg-white/40 hover:bg-white/60"
              )}
            />
          ))}
        </div>
      )}

      {/* Navigation arrows only if multiple slides */}
      {visibleSlides.length > 1 && (
        <>
          <button
            onClick={() => {
              setDirection(-1);
              setCurrentSlide((prev) => (prev - 1 + visibleSlides.length) % visibleSlides.length);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 h-10 w-10 rounded-sm bg-black/10 backdrop-blur-sm flex items-center justify-center text-white/70 hover:bg-black/20 hover:text-white transition-all"
          >
            <ChevronRight className="h-5 w-5 rotate-180" />
          </button>
          
          <button
            onClick={() => {
              setDirection(1);
              setCurrentSlide((prev) => (prev + 1) % visibleSlides.length);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 h-10 w-10 rounded-sm bg-black/10 backdrop-blur-sm flex items-center justify-center text-white/70 hover:bg-black/20 hover:text-white transition-all"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </div>
  );
}
