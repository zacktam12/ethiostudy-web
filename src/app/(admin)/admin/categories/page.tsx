"use client";

import { useState } from "react";
import { Plus, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { CategoryTable } from "@/features/categories/components/CategoryTable";
import { CategoryForm } from "@/features/categories/components/CategoryForm";
import { usePaginatedCategories } from "@/features/categories/hooks/useCategories";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import RoleGuard from "@/features/auth/components/RoleGuard";
import { Input } from "@/components/ui/input";

export default function AdminCategoriesPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [debouncedSearch, setDebouncedSearch] = useState("");
  
  useState(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 500);
    return () => clearTimeout(timer);
  });

  const { data: paginatedResponse, isLoading } = usePaginatedCategories({
    page: currentPage,
    limit: pageSize,
    search: debouncedSearch || undefined
  });

  const categories = paginatedResponse?.data || [];
  const meta = paginatedResponse?.meta || { total: 0, page: 1, limit: pageSize, totalPages: 1 };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to page 1 on search
  };

  return (
    <RoleGuard allowedRoles={["ADMIN"]}>
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
            <p className="text-muted-foreground">
              Manage course categories and subcategories.
            </p>
          </div>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Category
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Category</DialogTitle>
              </DialogHeader>
              <CategoryForm onSuccess={() => setIsCreateOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:gap-6">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search categories..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="pl-8"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-muted rounded animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            <CategoryTable categories={categories} />
            
            <div className="flex items-center justify-between py-4">
              <div className="text-sm text-muted-foreground">
                 Showing {categories.length} of {meta.total} categories
              </div>
              <div className="space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="inline-flex items-center justify-center px-4 text-sm font-medium">
                  Page {currentPage} of {meta.totalPages || 1}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, meta.totalPages))}
                  disabled={currentPage >= meta.totalPages || meta.totalPages === 0}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </RoleGuard>
  );
}
