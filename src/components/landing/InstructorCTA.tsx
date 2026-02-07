"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    image: "/teacher_smiling_classroom.png",
    quote: "Teaching on EthioStudy helped me reach thousands of motivated learners.",
    author: "Marta, Lead Data Scientist",
    role: "Instructor since 2023"
  },
  {
    image: "/img1.jpg",
    quote: "The platform's tools make it incredibly easy to structure my courses.",
    author: "Dawit, Senior Developer",
    role: "Instructor since 2024"
  },
  {
    image: "/img2.jpg",
    quote: "I've been able to monetize my expertise and build a personal brand.",
    author: "Tigist, Business Consultant",
    role: "Instructor since 2023"
  }
];

export default function InstructorCTA() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-muted/20 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-10 left-10 h-32 w-32 rounded-full bg-primary/5 -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-secondary/5 translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="mx-auto max-w-6xl px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-2xl border bg-background p-8 lg:p-12 shadow-lg">
          
          {/* Left Content */}
          <div className="max-w-lg">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Become an Instructor
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Share your expertise, inspire learners across Ethiopia, and earn by teaching what you know best.
            </p>

            {/* Benefit Points */}
            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-xs font-semibold text-primary">✓</span>
                </div>
                <span className="text-sm">Set your own schedule and prices</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-xs font-semibold text-primary">✓</span>
                </div>
                <span className="text-sm">Reach 10,000+ active learners</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-xs font-semibold text-primary">✓</span>
                </div>
                <span className="text-sm">Get support from our teaching team</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <Link href="/teacher-apply" className="inline-block">
                <Button 
                  size="default" 
                  className="h-10 px-6 font-medium transition-all hover:scale-105 active:scale-95"
                  aria-label="Apply to become an instructor"
                >
                  Apply to Teach
                </Button>
              </Link>
              
            </div>
          </div>

          {/* Right Visual - Carousel */}
          <div className="relative group">
            <div className="rounded-xl border bg-gradient-to-br from-muted/20 to-background p-3 shadow-md transition-all duration-500">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  key={testimonials[current].image}
                  src={testimonials[current].image}
                  alt={testimonials[current].author}
                  fill
                  className="object-cover animate-in fade-in duration-1000"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  quality={85}
                  priority={true}
                />
                
                {/* Navigation Arrows */}
                <button 
                  onClick={(e) => { e.preventDefault(); prev(); }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/30 text-white hover:bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button 
                  onClick={(e) => { e.preventDefault(); next(); }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/30 text-white hover:bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Dots Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {testimonials.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`h-1 rounded-full transition-all duration-300 ${idx === current ? "w-4 bg-white" : "w-1 bg-white/50"}`}
                    />
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <div className="mt-3 min-h-[4rem] transition-opacity duration-300">
                <p className="text-xs sm:text-sm font-medium text-foreground italic line-clamp-2">
                  "{testimonials[current].quote}"
                </p>
                <div className="mt-1 flex items-center justify-between">
                   <p className="text-xs font-semibold text-primary">
                    — {testimonials[current].author}
                  </p>
                  <span className="text-[10px] text-muted-foreground hidden sm:inline-block">
                    {testimonials[current].role}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}