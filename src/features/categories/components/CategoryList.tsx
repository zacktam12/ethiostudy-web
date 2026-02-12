"use client";

import { useCategories } from "../hooks/useCategories";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { Folder } from "lucide-react";

export function CategoryList() {
  const { data: categories, isLoading } = useCategories();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Skeleton key={i} className="h-24 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {categories?.map((category) => (
        <Link key={category.id} href={`/courses?category=${category.slug}`}>
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
            <CardContent className="flex flex-col items-center justify-center p-6 text-center h-full gap-2">
              <Folder className="h-8 w-8 text-primary/50" />
              <div className="space-y-1">
                  <h3 className="font-medium text-sm line-clamp-1" title={category.name}>
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                      {category.courseCount || 0} courses
                  </p>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
      {categories?.length === 0 && (
          <div className="col-span-full py-8 text-center text-muted-foreground">
              No categories found.
          </div>
      )}
    </div>
  );
}
