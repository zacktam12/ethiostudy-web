"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { MOCK_COURSES } from "@/lib/mock-courses";
import { Search } from "lucide-react";

export function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams?.get("search") || "");
  const [suggestions, setSuggestions] = useState<typeof MOCK_COURSES>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLFormElement>(null);

  // Update local state if URL changes
  useEffect(() => {
    setValue(searchParams?.get("search") || "");
  }, [searchParams]);

  // Click outside handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (value.trim()) {
      router.push(`/courses?search=${encodeURIComponent(value.trim())}`);
    } else {
        router.push('/courses');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setValue(newValue);

      if (newValue.trim().length > 0) {
          const searchLower = newValue.toLowerCase();
          const filtered = MOCK_COURSES.filter(course => 
              course.title.toLowerCase().includes(searchLower) ||
              course.instructor.toLowerCase().includes(searchLower) ||
              course.category.toLowerCase().includes(searchLower)
          ).slice(0, 5);
          setSuggestions(filtered);
          setShowSuggestions(true);
      } else {
          setSuggestions([]);
          setShowSuggestions(false);
      }
  };

  const handleSuggestionClick = (slug: string) => {
      // Navigate to course detail page
      router.push(`/courses/${slug}`);
      setShowSuggestions(false);
  };

  return (
    <form ref={wrapperRef} onSubmit={handleSearch} className="w-full relative">
      <input
        value={value}
        onChange={handleInputChange}
        onFocus={() => { if(value.trim()) setShowSuggestions(true); }}
        placeholder="Search for anything"
        className="h-9 w-full rounded-md border border-input/90 bg-muted/20 px-3 py-1 pl-10 text-sm shadow-none transition-all hover:bg-muted/40 hover:border-input focus-visible:bg-background focus-visible:border-primary focus-visible:outline-none focus-visible:ring-0"
      />
      
      {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-popover text-popover-foreground rounded-md border shadow-md z-50 overflow-hidden bg-white dark:bg-slate-950">
              <div className="py-1">
                  {suggestions.map((course) => (
                      <div 
                        key={course.id}
                        className="px-4 py-2 hover:bg-muted cursor-pointer flex items-center gap-3 text-sm"
                        onClick={() => handleSuggestionClick(course.slug)}
                      >
                          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
                          <div className="flex flex-col overflow-hidden">
                              <span className="truncate font-medium">{course.title}</span>
                              <span className="truncate text-xs text-muted-foreground">Course • {course.instructor}</span>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      )}
    </form>
  );
}
