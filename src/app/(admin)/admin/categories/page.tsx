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
      <div className="container mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">Categories</h1>
            <p className="text-xs md:text-sm text-muted-foreground font-medium mt-1">
              Manage course categories and hierarchical subcategories.
            </p>
          </div>
        </div>

        <div className="flex flex-row items-center gap-3 py-2">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <Input
              placeholder="Search categories..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="pl-10 h-11 sm:h-10 rounded-xl border-border/50 bg-card focus-visible:ring-primary/20 transition-all text-xs sm:text-sm"
            />
          </div>
          
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="sm:mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Add Category</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-xl font-black uppercase tracking-tight">Create Category</DialogTitle>
              </DialogHeader>
              <CategoryForm onSuccess={() => setIsCreateOpen(false)} />
            </DialogContent>
          </Dialog>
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
            
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
              <div className="text-[10px] md:text-xs text-muted-foreground font-black uppercase tracking-widest order-2 sm:order-1">
                 Showing {categories.length} of {meta.total} categories
              </div>
              <div className="flex items-center gap-2 order-1 sm:order-2 w-full sm:w-auto justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="h-9 px-4 rounded-lg font-bold"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">Previous</span>
                </Button>
                <div className="min-w-[100px] text-center text-xs font-black uppercase tracking-tighter">
                  Page {currentPage} / {meta.totalPages || 1}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, meta.totalPages))}
                  disabled={currentPage >= meta.totalPages || meta.totalPages === 0}
                  className="h-9 px-4 rounded-lg font-bold"
                >
                  <span className="hidden sm:inline mr-1">Next</span>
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
