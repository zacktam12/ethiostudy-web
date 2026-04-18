"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMyLearning } from "@/features/my-learning/hooks/useMyLearning";
import { CourseImage } from "@/components/ui/course-image";

export function MyLearningDropdown() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  
  const { enrolledCourses } = useMyLearning();
  const recentCourses = enrolledCourses?.slice(0, 3) || [];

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
        My Learning
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div 
          className="absolute top-full right-0 mt-1 w-[360px] bg-popover text-popover-foreground rounded-lg border shadow-xl z-50 overflow-hidden"
          onMouseLeave={() => setIsOpen(false)}
        >
          <div className="p-4 bg-muted/20 border-b">
             <h3 className="text-sm font-bold">Recent Courses</h3>
          </div>
          
          <div className="max-h-[280px] overflow-y-auto">
             {recentCourses.length > 0 ? (
                 recentCourses.map((course: any) => (
                    <div 
                        key={course.id} 
                        onClick={() => {
                            router.push(`/learn/${course.id}`);
                            setIsOpen(false);
                        }}
                        className="flex items-start gap-3 p-3 hover:bg-muted transition-colors cursor-pointer border-b last:border-0 group"
                    >
                        <div className="relative w-16 h-12 rounded bg-muted/50 overflow-hidden shrink-0">
                           <CourseImage
                              src={course.thumbnailUrl}
                              alt={course.title}
                              fill
                              className="object-cover transition-transform group-hover:scale-105"
                              sizes="64px"
                           />
                        </div>
                        <div className="flex-1 min-w-0">
                           <h4 className="text-sm font-semibold truncate leading-tight mb-1 group-hover:text-primary transition-colors">{course.title}</h4>
                           <div className="flex justify-between items-center text-xs font-bold text-muted-foreground group-hover:text-foreground transition-colors">
                              <span>{course.progress}% Completed</span>
                           </div>
                        </div>
                    </div>
                 ))
             ) : (
                 <div className="p-6 text-center text-sm text-muted-foreground font-medium">
                     You haven't enrolled in any courses yet.
                 </div>
             )}
          </div>

          <div className="p-3 bg-muted/30 border-t flex flex-col gap-2">
            <Button 
              onClick={() => {
                router.push("/my-learning");
                setIsOpen(false);
              }}
              variant="default"
              className="w-full text-sm font-bold h-10"
            >
              Go to My Learning
            </Button>
            <Button 
              onClick={() => {
                router.push("/wishlist");
                setIsOpen(false);
              }}
              variant="ghost"
              className="w-full text-sm font-bold text-muted-foreground flex items-center justify-center gap-2 hover:bg-muted hover:text-foreground h-10"
            >
              <Heart className="h-4 w-4" /> Wishlist
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
