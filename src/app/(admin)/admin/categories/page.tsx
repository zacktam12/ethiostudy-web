"use client";

import { useState } from "react";
import { Plus, ChevronLeft, ChevronRight, Search, Check, ChevronsUpDown } from "lucide-react";
import { CategoryTable } from "@/features/categories/components/CategoryTable";
import { CategoryForm } from "@/features/categories/components/CategoryForm";
import { useCategories } from "@/features/categories/hooks/useCategories";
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
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export default function AdminCategoriesPage() {
  const { data: categories, isLoading } = useCategories();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedParentId, setSelectedParentId] = useState<string>("all");
  const [showHasCourses, setShowHasCourses] = useState(false);
  const [open, setOpen] = useState(false);
  const pageSize = 10;

  const filteredCategories = categories?.filter((category) => {
    const matchesSearch = 
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.slug.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesParent = selectedParentId === "all" || category.parentId === selectedParentId;
    const matchesCourses = !showHasCourses || (category.courseCount || 0) > 0;

    return matchesSearch && matchesParent && matchesCourses;
  }) || [];

  const totalPages = Math.ceil(filteredCategories.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedCategories = filteredCategories.slice(startIndex, startIndex + pageSize);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleParentChange = (value: string) => {
    setSelectedParentId(value);
    setCurrentPage(1);
  };

  const handleHasCoursesChange = (checked: boolean) => {
    setShowHasCourses(checked);
    setCurrentPage(1);
  };

  const parentOptions = categories?.filter(c => !c.parentId) || [];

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

          <div className="flex items-center gap-4">
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className="w-[200px] justify-between"
                >
                  {selectedParentId === "all"
                    ? "Filter by Parent"
                    : parentOptions.find((parent) => parent.id === selectedParentId)?.name || "Filter by Parent"}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[200px] p-0">
                <Command>
                  <CommandInput placeholder="Search parent..." />
                  <CommandList>
                    <CommandEmpty>No parent found.</CommandEmpty>
                    <CommandGroup>
                      <CommandItem
                        value="all"
                        onSelect={() => {
                          handleParentChange("all");
                          setOpen(false);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            selectedParentId === "all" ? "opacity-100" : "opacity-0"
                          )}
                        />
                        All Parents
                      </CommandItem>
                      {parentOptions.map((parent) => (
                        <CommandItem
                          key={parent.id}
                          value={parent.name}
                          onSelect={() => {
                            handleParentChange(parent.id);
                            setOpen(false);
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              selectedParentId === parent.id ? "opacity-100" : "opacity-0"
                            )}
                          />
                          {parent.name}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>

            <div className="flex items-center space-x-2">
              <Switch 
                id="has-courses" 
                checked={showHasCourses}
                onCheckedChange={handleHasCoursesChange}
              />
              <Label htmlFor="has-courses">Has Courses Only</Label>
            </div>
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
            <CategoryTable categories={paginatedCategories} />
            
            <div className="flex items-center justify-end space-x-2 py-4">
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
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage >= totalPages || totalPages === 0}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
            {filteredCategories.length > 0 && (
               <div className="text-center text-sm text-muted-foreground">
                 Page {currentPage} of {totalPages || 1}
               </div>
            )}
          </>
        )}
      </div>
    </RoleGuard>
  );
}
