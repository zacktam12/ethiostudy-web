"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import { Search, Clock, TrendingUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const TRENDING_SEARCHES = [
  "Programming",
  "Data Science",
  "Business",
  "Design",
  "Marketing",
  "Photography",
];

interface RecentSearch {
  term: string;
  timestamp: number;
}

export function EnhancedSearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [value, setValue] = useState(searchParams?.get("search") || "");
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load recent searches from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("ethiostudy_recent_searches");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setRecentSearches(parsed.slice(0, 5));
      } catch {
        setRecentSearches([]);
      }
    }
  }, []);

  // Save recent search
  const saveRecentSearch = useCallback((term: string) => {
    if (!term.trim()) return;
    
    const newSearch: RecentSearch = {
      term: term.trim(),
      timestamp: Date.now(),
    };
    
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.term.toLowerCase() !== term.toLowerCase());
      const updated = [newSearch, ...filtered].slice(0, 5);
      localStorage.setItem("ethiostudy_recent_searches", JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Update local state if URL changes
  useEffect(() => {
    setValue(searchParams?.get("search") || "");
  }, [searchParams]);

  // Click outside handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    setIsOpen(false);
    
    if (value.trim()) {
      saveRecentSearch(value.trim());
    }
    
    const params = new URLSearchParams();
    if (value.trim()) params.set("search", value.trim());
    
    router.push(`/courses?${params.toString()}`);
  };

  const handleRecentSearchClick = (term: string) => {
    setValue(term);
    saveRecentSearch(term);
    const params = new URLSearchParams();
    params.set("search", term);
    router.push(`/courses?${params.toString()}`);
    setIsOpen(false);
  };

  const handleTrendingClick = (term: string) => {
    setValue(term);
    saveRecentSearch(term);
    const params = new URLSearchParams();
    params.set("search", term);
    router.push(`/courses?${params.toString()}`);
    setIsOpen(false);
  };

  const clearRecentSearches = () => {
    localStorage.removeItem("ethiostudy_recent_searches");
    setRecentSearches([]);
  };

  const removeRecentSearch = (e: React.MouseEvent, term: string) => {
    e.stopPropagation();
    const updated = recentSearches.filter((s) => s.term !== term);
    setRecentSearches(updated);
    localStorage.setItem("ethiostudy_recent_searches", JSON.stringify(updated));
  };

  const showDropdown = isOpen && (recentSearches.length > 0 || !value.trim());

  return (
    <div ref={wrapperRef} className="w-full relative">
      <form onSubmit={handleSearch} className="flex w-full">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder="Search for anything"
            className="h-10 w-full rounded-l-md rounded-r-none border border-input bg-background pl-10 pr-4 text-sm shadow-none transition-all focus-visible:outline-none focus-visible:border-primary focus-visible:ring-0"
          />
        </div>

        {/* Search Button */}
        <Button 
          type="submit" 
          className="h-10 rounded-l-none rounded-r-md px-6"
        >
          <Search className="h-4 w-4" />
        </Button>
      </form>

      {/* Dropdown with Recent Searches & Trending */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover text-popover-foreground rounded-md border shadow-lg z-50 overflow-hidden">
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="py-2">
              <div className="flex items-center justify-between px-4 py-1.5">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Recent Searches
                </span>
                <button
                  onClick={clearRecentSearches}
                  className="text-xs text-primary hover:underline"
                >
                  Clear
                </button>
              </div>
              {recentSearches.map((search) => (
                <div
                  key={search.term}
                  onClick={() => handleRecentSearchClick(search.term)}
                  className="flex items-center justify-between px-4 py-2.5 hover:bg-muted cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{search.term}</span>
                  </div>
                  <button
                    onClick={(e) => removeRecentSearch(e, search.term)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-muted-foreground/20 rounded"
                  >
                    <X className="h-3 w-3 text-muted-foreground" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Divider */}
          {recentSearches.length > 0 && <div className="border-t" />}

          {/* Trending Searches */}
          <div className="py-2">
            <div className="px-4 py-1.5">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Trending Now
              </span>
            </div>
            {TRENDING_SEARCHES.map((term) => (
              <div
                key={term}
                onClick={() => handleTrendingClick(term)}
                className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted cursor-pointer"
              >
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{term}</span>
              </div>
            ))}
          </div>

          {/* Quick Filters */}
          <div className="border-t" />
          <div className="py-2">
            <div className="px-4 py-1.5">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Quick Filters
              </span>
            </div>
            <div className="flex flex-wrap gap-2 px-4 pb-2">
              {["Beginner", "Free Courses", "Highest Rated", "Newest"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => {
                    const params = new URLSearchParams();
                    if (filter === "Beginner") params.set("level", "Beginner");
                    if (filter === "Free Courses") params.set("price", "Free");
                    if (filter === "Highest Rated") params.set("sort", "rating");
                    if (filter === "Newest") params.set("sort", "newest");
                    router.push(`/courses?${params.toString()}`);
                    setIsOpen(false);
                  }}
                  className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
