"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";

export function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams?.get("search") || "");

  // Update local state if URL changes
  useEffect(() => {
    setValue(searchParams?.get("search") || "");
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      router.push(`/courses?search=${encodeURIComponent(value.trim())}`);
    } else {
        router.push('/courses');
    }
  };

  return (
    <form onSubmit={handleSearch} className="w-full">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search for anything"
        className="h-10 w-full rounded-full border border-input bg-transparent px-3 py-1 pl-10 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      />
    </form>
  );
}
