"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { ChevronDown, BookOpen, TrendingUp, Star, Clock, ArrowRight } from "lucide-react";

const POPULAR_COURSES = [
  { title: "Complete Web Development Bootcamp", students: "2.5k+ students", rating: 4.8 },
  { title: "Data Science Fundamentals", students: "1.8k+ students", rating: 4.7 },
  { title: "Digital Marketing Mastery", students: "1.2k+ students", rating: 4.6 },
];

export function ProgramsDropdown() {
  const router = useRouter();
  const { data: categories } = useCategories();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        Programs
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div 
          className="absolute top-full left-0 mt-1 w-[500px] bg-popover text-popover-foreground rounded-lg border shadow-xl z-50 overflow-hidden"
          onMouseLeave={() => setIsOpen(false)}
        >
          <div className="flex">
            {/* Left Section - Categories */}
            <div className="w-56 bg-muted/30 border-r p-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Browse by Category
              </h3>
              <div className="space-y-1">
                {categories?.slice(0, 6).map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      router.push(`/courses?category=${cat.slug}`);
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-muted transition-colors text-left"
                  >
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                    {cat.name}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  router.push("/courses");
                  setIsOpen(false);
                }}
                className="w-full mt-3 text-left text-sm text-primary hover:underline font-medium flex items-center gap-1"
              >
                View All <ArrowRight className="h-3 w-3" />
              </button>
            </div>

            {/* Right Section - Popular & New */}
            <div className="flex-1 p-4">
              {/* Popular Courses */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold">Most Popular</h3>
                </div>
                <div className="space-y-2">
                  {POPULAR_COURSES.map((course, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        router.push(`/courses?search=${encodeURIComponent(course.title)}`);
                        setIsOpen(false);
                      }}
                      className="w-full text-left p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                      <p className="text-sm font-medium line-clamp-1">{course.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{course.students}</span>
                        <span className="flex items-center gap-0.5 text-xs text-amber-500">
                          <Star className="h-3 w-3 fill-current" />
                          {course.rating}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* New Courses Banner */}
              <div className="p-3 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="h-4 w-4 text-primary" />
                  <h4 className="text-sm font-semibold text-primary">New Arrivals</h4>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  Check out the latest courses added this week
                </p>
                <button
                  onClick={() => {
                    router.push("/courses?sort=newest");
                    setIsOpen(false);
                  }}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Explore New Courses →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
