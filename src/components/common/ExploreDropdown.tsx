"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { ChevronDown, BookOpen, Code, BarChart3, Palette, Camera, Music, Briefcase, Languages, Heart, Cpu, LineChart } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "programming": <Code className="h-5 w-5" />,
  "development": <Code className="h-5 w-5" />,
  "business": <Briefcase className="h-5 w-5" />,
  "design": <Palette className="h-5 w-5" />,
  "photography": <Camera className="h-5 w-5" />,
  "music": <Music className="h-5 w-5" />,
  "health": <Heart className="h-5 w-5" />,
  "technology": <Cpu className="h-5 w-5" />,
  "languages": <Languages className="h-5 w-5" />,
  "data": <BarChart3 className="h-5 w-5" />,
  "marketing": <LineChart className="h-5 w-5" />,
};

export function ExploreDropdown() {
  const { data: categories, isLoading } = useCategories();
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

  const getCategoryIcon = (slug: string, name: string) => {
    const lowerSlug = slug.toLowerCase();
    const lowerName = name.toLowerCase();
    
    for (const [key, icon] of Object.entries(CATEGORY_ICONS)) {
      if (lowerSlug.includes(key) || lowerName.includes(key)) {
        return icon;
      }
    }
    return <BookOpen className="h-5 w-5" />;
  };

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
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
      >
        Explore
        <ChevronDown className={cn(
          "h-4 w-4 transition-transform",
          isOpen ? "rotate-180 text-primary" : ""
        )} />
      </Link>

      {isOpen && (
        <div 
          className="absolute top-full left-0 mt-1 w-[850px] bg-popover text-popover-foreground rounded-2xl border shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold tracking-tight">Explore Categories</h3>
                <p className="text-sm text-muted-foreground">Find the perfect course for your goals</p>
              </div>
              <Link
                href="/courses"
                onClick={() => setIsOpen(false)}
                className="text-sm font-semibold text-primary hover:underline transition-all"
              >
                View All Courses
              </Link>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-14 bg-muted animate-pulse rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {categories?.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/courses?category=${cat.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-transparent hover:border-primary/20 hover:bg-primary/5 hover:shadow-sm transition-all text-left group"
                  >
                    <div className="p-2.5 rounded-lg bg-muted group-hover:bg-primary/10 group-hover:text-primary transition-colors shrink-0">
                      {getCategoryIcon(cat.slug, cat.name)}
                    </div>
                    <span className="text-[13px] font-semibold leading-snug">{cat.name}</span>
                  </Link>
                ))}
              </div>
            )}

            <div className="mt-6 pt-6 border-t flex items-center justify-between">
              <p className="text-xs text-muted-foreground font-medium">
                Over {categories?.length || 0} categories to choose from
              </p>
              <div className="flex gap-4">
                <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground/50">EthioStudy</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
