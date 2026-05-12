"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Category } from "../types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2, Eye } from "lucide-react";
import { toast } from "sonner";
import { DataTable } from "@/components/common/DataTable";
import { useDeleteCategory } from "../hooks/useCategories";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CategoryForm } from "./CategoryForm";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { format } from "date-fns";

interface CategoryTableProps {
  categories: Category[];
}

export function CategoryTable({ categories }: CategoryTableProps) {
  const deleteMutation = useDeleteCategory();
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [viewingCategory, setViewingCategory] = useState<Category | null>(null);

  const handleDelete = async (category: Category) => {
    if ((category.courseCount || 0) > 0) return;
    try {
      await deleteMutation.mutateAsync(category.id);
    } catch (error) {
      console.error("Failed to delete category:", error);
    }
  };

  const columns: ColumnDef<Category>[] = [
    {
      accessorKey: "name",
      header: "CATEGORY NAME",
      cell: ({ row }) => {
        const category = row.original;
        return (
          <div>
            <div className="font-bold text-foreground">{category.name}</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-tight">SLUG: {category.slug}</div>
          </div>
        );
      },
    },
    {
      accessorKey: "parentId",
      header: "PARENT",
      cell: ({ row }) => {
        const parentId = row.original.parentId;
        if (!parentId) return <span className="text-muted-foreground font-medium text-xs">Primary</span>;
        
        const parent = categories.find((c) => c.id === parentId);
        return (
          <Badge variant="outline" className="bg-muted/50 text-muted-foreground border-border/50 px-2 py-0.5 font-bold text-[9px] tracking-widest uppercase">
            {parent?.name || "Sub-category"}
          </Badge>
        );
      },
    },
    {
      accessorKey: "courseCount",
      header: "COURSES",
      cell: ({ row }) => {
        return (
          <div className="font-medium text-sm">
            {row.original.courseCount || 0}
          </div>
        );
      },
    },
    {
      accessorKey: "createdAt",
      header: "CREATED AT",
      cell: ({ row }) => {
        if (!row.original.createdAt) return <span className="text-muted-foreground">-</span>;
        const date = new Date(row.original.createdAt);
        return (
          <div>
            <div className="text-foreground font-medium text-sm">{format(date, "MMM dd, yyyy")}</div>
            <div className="text-[10px] text-muted-foreground uppercase">{format(date, "hh:mm a")}</div>
          </div>
        );
      },
    },
    {
      id: "actions",
      header: "ACTIONS",
      cell: ({ row }) => {
        const category = row.original;
        const hasCourses = (category.courseCount || 0) > 0;
        
        return (
          <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
            <Button 
               variant="ghost" 
               size="icon" 
               className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted/50"
               onClick={(e) => {
                 e.stopPropagation();
                 setViewingCategory(category);
               }}
            >
              <Eye className="h-4 w-4" />
            </Button>
            
            <Dialog open={isDialogOpen && editingCategory?.id === category.id} onOpenChange={(open) => {
                if (!open) setEditingCategory(null);
                setIsDialogOpen(open);
            }}>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  onClick={(e) => {
                      e.stopPropagation();
                      setEditingCategory(category);
                      setIsDialogOpen(true);
                  }}
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <DialogHeader>
                  <DialogTitle>Edit Category</DialogTitle>
                </DialogHeader>
                {editingCategory && (
                  <CategoryForm
                    initialData={editingCategory}
                    onSuccess={() => setIsDialogOpen(false)}
                  />
                )}
              </DialogContent>
            </Dialog>

            {hasCourses ? (
              <div 
                className="inline-block" 
                title="Cannot delete category with active courses"
                onClick={(e) => {
                  e.stopPropagation();
                  toast.error("Cannot delete category with active courses");
                }}
              >
                <Button 
                  variant="ghost" 
                  size="icon" 
                  disabled
                  className="h-8 w-8 text-red-500/50 cursor-not-allowed"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete the category
                      "{category.name}".
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel onClick={(e) => e.stopPropagation()}>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(category);
                      }}
                      className="bg-red-500 hover:bg-red-600"
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        );
      },
    }
  ];

  return (
    <>
      <div className="bg-card rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-all duration-300 overflow-hidden">
         <div className="overflow-x-auto [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:bg-muted-foreground/20 [&::-webkit-scrollbar-track]:bg-transparent">
            <div className="min-w-[800px]">
               <DataTable 
                  columns={columns} 
                  data={categories} 
                  headerClassName="bg-muted/30 border-y border-border/50 text-[10px] font-black uppercase tracking-widest"
                  hidePagination={true}
               />
            </div>
         </div>
      </div>

      <Dialog open={!!viewingCategory} onOpenChange={(open) => !open && setViewingCategory(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <DialogHeader>
            <DialogTitle>Category Details</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
             <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground">Name</h4>
                  <p>{viewingCategory?.name}</p>
                </div>
                <div>
                   <h4 className="font-semibold text-sm text-muted-foreground">Slug</h4>
                   <p>{viewingCategory?.slug}</p>
                </div>
                <div className="col-span-2">
                   <h4 className="font-semibold text-sm text-muted-foreground">Description</h4>
                   <p className="whitespace-pre-wrap">{viewingCategory?.description || "-"}</p>
                </div>
                <div>
                   <h4 className="font-semibold text-sm text-muted-foreground">Parent Category</h4>
                   <p>{categories.find((c) => c.id === viewingCategory?.parentId)?.name || (viewingCategory?.parentId ? "Sub-category" : "Primary")}</p>
                </div>
                <div>
                   <h4 className="font-semibold text-sm text-muted-foreground">Courses</h4>
                   <p>{viewingCategory?.courseCount || 0}</p>
                </div>
                <div>
                   <h4 className="font-semibold text-sm text-muted-foreground">Created At</h4>
                   <p>{viewingCategory?.createdAt ? new Date(viewingCategory.createdAt).toLocaleDateString() : "-"}</p>
                </div>
             </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
