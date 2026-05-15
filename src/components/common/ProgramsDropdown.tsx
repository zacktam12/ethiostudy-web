"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronDown, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProgramsDropdown() {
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
    <div 
      ref={wrapperRef} 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link
        href="/courses"
        onClick={() => setIsOpen(false)}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
      >
        Programs
        <ChevronDown className={cn(
          "h-4 w-4 transition-transform duration-200",
          isOpen ? "rotate-180 text-primary" : ""
        )} />
      </Link>

      {isOpen && (
        <div 
          className="absolute top-full left-0 mt-1 w-[320px] bg-popover text-popover-foreground rounded-xl border shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="p-5">
            {/* New Courses Section */}
            <div className="p-4 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-xl border border-primary/20 relative overflow-hidden group/card">
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover/card:scale-110 transition-transform duration-500">
                <Clock className="w-24 h-24 text-primary" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-lg bg-primary/20">
                    <Clock className="h-4 w-4 text-primary" />
                  </div>
                  <h4 className="text-sm font-bold text-primary tracking-tight">New Arrivals</h4>
                </div>
                
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                  Discover the latest expert-led courses added to our platform this week.
                </p>
                
                <Link
                  href="/courses?sort=newest"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 text-xs font-bold text-primary hover:gap-3 transition-all"
                >
                  Explore New Courses 
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t flex flex-col gap-2">
              <Link
                href="/courses"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-muted transition-colors text-xs font-semibold group/link"
              >
                <span>Browse All Programs</span>
                <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover/link:opacity-100 -translate-x-2 group-hover/link:translate-x-0 transition-all" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
