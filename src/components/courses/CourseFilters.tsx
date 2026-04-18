"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { Check, ChevronDown, LayoutGrid, List, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuGroup
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCategories } from "@/features/categories/hooks/useCategories";



const LEVELS = ["Beginner", "Intermediate", "Advanced"];

const RATINGS = ["4.5 & up", "4.0 & up", "3.5 & up"];

const PRICE_RANGES = ["Free", "Paid"];

export function CourseFilters({ totalResults }: { totalResults: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: categories } = useCategories();

  // Helper to create new search params string
  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (params.get(name) === value) {
        params.delete(name);
      } else {
        params.set(name, value);
      }
      params.delete("page");
      return params.toString();
    },
    [searchParams]
  );
  
  const handleFilterChange = (key: string, value: string) => {
      router.push(`?${createQueryString(key, value)}`, { scroll: false });
  };

  const clearAllFilters = () => {
    router.push("/courses");
  };

  const currentCategory = searchParams.get("category");
  const currentLevel = searchParams.get("level");
  const currentPrice = searchParams.get("price");
  const currentRating = searchParams.get("rating");

  const hasFilters = !!(currentCategory || currentLevel || currentPrice || currentRating);

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl lg:text-2xl font-extrabold text-foreground tracking-tight">
            {totalResults} Courses Found
        </h2>

        <div className="flex items-center gap-2 self-end md:self-auto">
            <span className="text-sm text-muted-foreground mr-2">Sort by:</span>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="font-bold text-sm h-8 px-2 hover:bg-transparent text-foreground">
                        {searchParams.get("sort") === "newest" ? "Newest" : 
                         searchParams.get("sort") === "rating" ? "Highest Rated" : 
                         searchParams.get("sort") === "price-asc" ? "Price: Low to High" :
                         searchParams.get("sort") === "price-desc" ? "Price: High to Low" :
                         "Most Popular"} 
                        <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleFilterChange("sort", "popularity")}>Most Popular</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleFilterChange("sort", "newest")}>Newest</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleFilterChange("sort", "rating")}>Highest Rated</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleFilterChange("sort", "price-asc")}>Price: Low to High</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleFilterChange("sort", "price-desc")}>Price: High to Low</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <div className="flex items-center border rounded-md ml-4 border-border">
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-none rounded-l-md bg-muted">
                    <LayoutGrid className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-9" />
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-none rounded-r-md">
                    <List className="h-4 w-4 text-muted-foreground" />
                </Button>
            </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-3">
            {/* Categories */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="rounded-full border-border/50 border h-11 px-6 font-bold hover:bg-muted/50 bg-card text-foreground shadow-sm">
                        Explore Topics <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 max-h-[300px] overflow-y-auto rounded-2xl">
                    <DropdownMenuLabel>Categories</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {categories?.map((cat) => (
                        <DropdownMenuCheckboxItem
                            key={cat.id}
                            checked={currentCategory === cat.slug}
                            onCheckedChange={() => handleFilterChange("category", cat.slug)}
                        >
                            {cat.name}
                        </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Level */}
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="rounded-full border-border/50 border h-11 px-6 font-bold hover:bg-muted/50 bg-card text-foreground shadow-sm">
                        Learning Journey <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 rounded-2xl">
                    <DropdownMenuLabel>Level</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {LEVELS.map((lvl) => (
                        <DropdownMenuCheckboxItem
                            key={lvl}
                            checked={currentLevel === lvl}
                            onCheckedChange={() => handleFilterChange("level", lvl)}
                        >
                            {lvl}
                        </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Ratings */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="rounded-full border-border/50 border h-11 px-6 font-bold hover:bg-muted/50 bg-card text-foreground shadow-sm">
                        Star Ratings <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 rounded-2xl">
                    <DropdownMenuLabel>Ratings</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {RATINGS.map((rating) => (
                        <DropdownMenuCheckboxItem
                            key={rating}
                            checked={currentRating === rating}
                            onCheckedChange={() => handleFilterChange("rating", rating)}
                        >
                            {rating}
                        </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

             {/* Price */}
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="rounded-full border-border/50 border h-11 px-6 font-bold hover:bg-muted/50 bg-card text-foreground shadow-sm">
                        Price Range <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 rounded-2xl">
                    <DropdownMenuLabel>Price</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {PRICE_RANGES.map((p) => (
                        <DropdownMenuCheckboxItem
                            key={p}
                            checked={currentPrice === p}
                            onCheckedChange={() => handleFilterChange("price", p)}
                        >
                            {p}
                        </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>

        {/* Active Filters */}
        {hasFilters && (
            <div className="flex flex-wrap items-center gap-2">
                {currentCategory && (
                    <Badge variant="secondary" className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border">
                        {currentCategory}
                        <button onClick={() => handleFilterChange("category", currentCategory)} className="ml-2 hover:bg-muted/20 rounded-full p-0.5">
                            <X className="h-3 w-3" />
                        </button>
                    </Badge>
                )}
                {currentLevel && (
                     <Badge variant="secondary" className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border">
                        {currentLevel}
                        <button onClick={() => handleFilterChange("level", currentLevel)} className="ml-2 hover:bg-muted/20 rounded-full p-0.5">
                            <X className="h-3 w-3" />
                        </button>
                    </Badge>
                )}
                {currentRating && (
                     <Badge variant="secondary" className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border">
                        {currentRating}
                        <button onClick={() => handleFilterChange("rating", currentRating)} className="ml-2 hover:bg-muted/20 rounded-full p-0.5">
                            <X className="h-3 w-3" />
                        </button>
                    </Badge>
                )}
                 {currentPrice && (
                     <Badge variant="secondary" className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border">
                        {currentPrice}
                        <button onClick={() => handleFilterChange("price", currentPrice)} className="ml-2 hover:bg-muted/20 rounded-full p-0.5">
                            <X className="h-3 w-3" />
                        </button>
                    </Badge>
                )}

                <Button 
                    variant="link" 
                    className="text-primary text-sm font-semibold h-auto p-0 ml-2"
                    onClick={clearAllFilters}
                >
                    Clear all
                </Button>
            </div>
        )}
      </div>
    </div>
  );
}
