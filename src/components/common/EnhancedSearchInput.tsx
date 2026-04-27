"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Clock, TrendingUp, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseService } from "@/services/courseService";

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

interface SearchSuggestion {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  instructor: string;
  category: string;
}

export function EnhancedSearchInput() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [value, setValue] = useState(searchParams?.get("search") || "");
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);
  const [debouncedValue, setDebouncedValue] = useState(value);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedValue(value.trim());
    }, 220);

    return () => window.clearTimeout(timer);
  }, [value]);

  const { data: suggestions = [], isFetching: isFetchingSuggestions } =
    useQuery({
      queryKey: ["search-suggestions", debouncedValue],
      enabled: debouncedValue.length >= 2,
      staleTime: 1000 * 60,
      queryFn: async (): Promise<SearchSuggestion[]> => {
        const response: any = await CourseService.getAll({
          page: 1,
          limit: 6,
          search: debouncedValue,
          query: debouncedValue,
          q: debouncedValue,
        });

        const rawCourses: any[] = Array.isArray(response)
          ? response
          : Array.isArray(response?.courses)
            ? response.courses
            : Array.isArray(response?.data?.courses)
              ? response.data.courses
              : [];

        return rawCourses.map((course: any) => ({
          id: String(course.id),
          slug: String(course.slug || course.id),
          title: String(course.title || "Untitled Course"),
          subtitle: String(
            course.shortDescription ||
              course.subtitle ||
              course.description ||
              "",
          ),
          instructor: String(
            course.instructor || course.teacher?.name || "Unknown Instructor",
          ),
          category: String(
            course.category?.name || course.category || "General",
          ),
        }));
      },
    });

  const { data: localCatalog = [] } = useQuery({
    queryKey: ["search-local-catalog"],
    enabled: isOpen,
    staleTime: 1000 * 60 * 10,
    queryFn: async (): Promise<SearchSuggestion[]> => {
      const response: any = await CourseService.getAll({
        page: 1,
        limit: 100,
        sort: "popularity",
      });

      const rawCourses: any[] = Array.isArray(response)
        ? response
        : Array.isArray(response?.courses)
          ? response.courses
          : Array.isArray(response?.data?.courses)
            ? response.data.courses
            : [];

      return rawCourses.map((course: any) => ({
        id: String(course.id),
        slug: String(course.slug || course.id),
        title: String(course.title || "Untitled Course"),
        subtitle: String(
          course.shortDescription ||
            course.subtitle ||
            course.description ||
            "",
        ),
        instructor: String(
          course.instructor || course.teacher?.name || "Unknown Instructor",
        ),
        category: String(course.category?.name || course.category || "General"),
      }));
    },
  });

  const mergedSuggestions = useMemo(() => {
    if (debouncedValue.length < 2) return [] as SearchSuggestion[];

    const normalizedQuery = debouncedValue.toLowerCase();
    const localMatches = localCatalog.filter((item) => {
      const searchableText =
        `${item.title} ${item.subtitle} ${item.instructor} ${item.category}`.toLowerCase();
      return searchableText.includes(normalizedQuery);
    });

    const merged = [...suggestions];
    for (const candidate of localMatches) {
      if (!merged.some((existing) => existing.id === candidate.id)) {
        merged.push(candidate);
      }
      if (merged.length >= 6) break;
    }

    return merged.slice(0, 6);
  }, [debouncedValue, localCatalog, suggestions]);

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
      const filtered = prev.filter(
        (s) => s.term.toLowerCase() !== term.toLowerCase(),
      );
      const updated = [newSearch, ...filtered].slice(0, 5);
      localStorage.setItem(
        "ethiostudy_recent_searches",
        JSON.stringify(updated),
      );
      return updated;
    });
  }, []);

  // Update local state if URL changes
  useEffect(() => {
    setValue(
      searchParams?.get("search") ||
        searchParams?.get("query") ||
        searchParams?.get("q") ||
        "",
    );
  }, [searchParams]);

  // If user clears search while on courses page, immediately restore full listing.
  useEffect(() => {
    const hasSearchParam =
      !!searchParams?.get("search") ||
      !!searchParams?.get("query") ||
      !!searchParams?.get("q");

    if (pathname === "/courses" && value.trim() === "" && hasSearchParam) {
      const params = new URLSearchParams(searchParams?.toString() || "");
      params.delete("search");
      params.delete("query");
      params.delete("q");
      params.delete("page");

      const queryString = params.toString();
      router.replace(queryString ? `/courses?${queryString}` : "/courses");
    }
  }, [value, pathname, router, searchParams]);

  // Click outside handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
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

    const params = new URLSearchParams(searchParams?.toString() || "");
    params.delete("search");
    params.delete("query");
    params.delete("q");
    params.delete("page");

    if (value.trim()) params.set("search", value.trim());

    const queryString = params.toString();
    router.push(queryString ? `/courses?${queryString}` : "/courses");
  };

  const handleRecentSearchClick = (term: string) => {
    setValue(term);
    saveRecentSearch(term);
    const params = new URLSearchParams(searchParams?.toString() || "");
    params.delete("search");
    params.delete("query");
    params.delete("q");
    params.delete("page");
    params.set("search", term);
    router.push(`/courses?${params.toString()}`);
    setIsOpen(false);
  };

  const handleTrendingClick = (term: string) => {
    setValue(term);
    saveRecentSearch(term);
    const params = new URLSearchParams(searchParams?.toString() || "");
    params.delete("search");
    params.delete("query");
    params.delete("q");
    params.delete("page");
    params.set("search", term);
    router.push(`/courses?${params.toString()}`);
    setIsOpen(false);
  };

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    saveRecentSearch(suggestion.title);
    setIsOpen(false);
    router.push(`/courses/${suggestion.slug}`);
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

  const hasQuery = value.trim().length > 0;
  const showSuggestions = hasQuery && value.trim().length >= 2;
  const showDropdown =
    isOpen && (showSuggestions || recentSearches.length > 0 || !value.trim());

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
        <Button type="submit" className="h-10 rounded-l-none rounded-r-md px-6">
          <Search className="h-4 w-4" />
        </Button>
      </form>

      {/* Dropdown with Recent Searches & Trending */}
      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover text-popover-foreground rounded-md border shadow-lg z-50 overflow-hidden">
          {/* Live Suggestions */}
          {showSuggestions && (
            <div className="py-2 border-b">
              <div className="px-4 py-1.5">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Suggested Courses
                </span>
              </div>

              {isFetchingSuggestions ? (
                <div className="px-4 py-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Searching courses...
                </div>
              ) : mergedSuggestions.length > 0 ? (
                <>
                  {mergedSuggestions.map((suggestion) => (
                    <button
                      key={suggestion.id}
                      type="button"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full text-left px-4 py-3 hover:bg-muted transition-colors"
                    >
                      <p className="text-sm font-medium line-clamp-1">
                        {suggestion.title}
                      </p>
                      {suggestion.subtitle && (
                        <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                          {suggestion.subtitle}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground mt-1">
                        {suggestion.instructor} • {suggestion.category}
                      </p>
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={handleSearch}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-primary hover:bg-muted transition-colors"
                  >
                    See all results for "{value.trim()}"
                  </button>
                </>
              ) : (
                <div className="px-4 py-3 text-sm text-muted-foreground">
                  No courses found for "{value.trim()}".
                </div>
              )}
            </div>
          )}

          {/* Recent Searches */}
          {recentSearches.length > 0 && !showSuggestions && (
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
          {recentSearches.length > 0 && !showSuggestions && (
            <div className="border-t" />
          )}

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
              {["Beginner", "Free Courses", "Highest Rated", "Newest"].map(
                (filter) => (
                  <button
                    key={filter}
                    onClick={() => {
                      const params = new URLSearchParams();
                      if (filter === "Beginner")
                        params.set("level", "Beginner");
                      if (filter === "Free Courses")
                        params.set("price", "Free");
                      if (filter === "Highest Rated")
                        params.set("sort", "rating");
                      if (filter === "Newest") params.set("sort", "newest");
                      router.push(`/courses?${params.toString()}`);
                      setIsOpen(false);
                    }}
                    className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-primary hover:bg-primary/5 transition-colors"
                  >
                    {filter}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
